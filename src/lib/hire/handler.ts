import type { JourneyData } from '../analytics/journey';
import type { Recorder } from '../analytics/recorder';
import type { ThankYouSender } from '../mail/thank-you';
import { thankYouMail } from '../mail/thank-you';
import { isEmailContact, isReachableContact } from '../sales/contact';
import { quoteOriginOf, salesFormToPayload, salesOriginOf } from '../sales/form';
import { contactOriginOf, type FormOutcome, formRedirect, formToPayload, quoteRedirect } from './form';
import type { Notifier } from './notify';
import { BodyTimeoutError, BodyTooLargeError, readLimitedText } from './read-body';
import { type Limiter, clientIpOf } from './rate-limit';
import { hireSchema, isHoneypotFilled } from './schema';
import { originAllowed } from '../security/origin';
import { type BriefingStore, toStoredBriefing } from './store';

export interface Dependencies {
  store: BriefingStore;
  notifier: Notifier;
  limiter: Limiter;
  now: () => Date;
  /** Overridable so a test can prove the slow-read cutoff without waiting for it. */
  readTimeoutMs?: number;
  /** Optional so tests and a site without the analytics secret behave as before. */
  analytics?: Pick<Recorder, 'record' | 'journey'>;
  /** Optional: confirmation to the visitor after a form briefing with an e-mail. */
  thankYou?: ThankYouSender;
  /** Form posts only. JSON briefings from agents never solve a captcha. */
  captcha?: { required: boolean; verify: (token: string, remoteIp: string) => Promise<boolean> };
  /** When set, a present Origin header must be one of these. Absent is allowed. */
  origins?: readonly string[];
  /** Shared hourly window across instances. A store failure is an error, not a pass. */
  hourly?: { allow: (ip: string, now: Date) => Promise<boolean> };
}

/**
 * Every response body is built from this table, never from a caught error.
 * A driver message, a stack or a collection name must never reach the caller
 * (REQ-007), and the only way to guarantee that is to never interpolate one.
 */
const RESPONSES = {
  methodNotAllowed: [405, 'Method not allowed. POST a JSON briefing.'],
  tooLarge: [413, 'Request body is too large.'],
  malformed: [400, 'Request body must be valid JSON.'],
  timeout: [408, 'Request body took too long to arrive.'],
  invalid: [400, 'Request body does not match the expected fields.'],
  rateLimited: [429, 'Too many requests. Try again later.'],
  unavailable: [503, 'The briefing could not be stored. Try again later.'],
} as const;

const json = (status: number, payload: Record<string, unknown>): Response =>
  new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

/** The human form gets a redirect back to /contato instead of a JSON body. */
const FORM_OUTCOMES: Record<keyof typeof RESPONSES, FormOutcome> = {
  methodNotAllowed: 'erro',
  tooLarge: 'invalido',
  malformed: 'invalido',
  timeout: 'erro',
  invalid: 'invalido',
  rateLimited: 'limite',
  unavailable: 'erro',
};

const isForm = (request: Request): boolean =>
  (request.headers.get('content-type') ?? '').startsWith('application/x-www-form-urlencoded');

/**
 * Shaped like a Firestore document id, because a fixed placeholder would make
 * the honeypot response observably different from a real one and reveal the
 * trap after a single probe (REQ-004).
 */
const ID_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const syntheticId = (): string =>
  Array.from({ length: 20 }, () => ID_ALPHABET[Math.floor(Math.random() * ID_ALPHABET.length)]).join('');

export const handleHire = async (
  request: Request,
  { store, notifier, limiter, now, readTimeoutMs, analytics, thankYou, captcha, origins, hourly }: Dependencies,
): Promise<Response> => {
  const fromForm = isForm(request);

  // Sales pages and the English contact form post with ?origem=; salesBase
  // picks the schema, returnBase picks the redirect (never an open redirect).
  const url = new URL(request.url);
  const quoteBase = fromForm ? quoteOriginOf(url) : undefined;
  const salesBase = quoteBase ?? (fromForm ? salesOriginOf(url) : undefined);
  const returnBase = fromForm ? (salesBase ?? contactOriginOf(url)) : undefined;
  // The quote dialog reads `?orcamento=#quote-dialog`; every other form reads `?envio=`.
  const redirect = (outcome: FormOutcome): Response =>
    quoteBase ? quoteRedirect(outcome, quoteBase) : formRedirect(outcome, returnBase);

  const fail = (kind: keyof typeof RESPONSES): Response => {
    if (fromForm) return redirect(FORM_OUTCOMES[kind]);
    const [status, message] = RESPONSES[kind];

    return json(status, { error: message });
  };

  // 202: received and stored. Delivery of the notification is not the caller's problem.
  const accepted = (id: string): Response =>
    fromForm ? redirect('ok') : json(202, { status: 'accepted', id, message: 'Briefing received.' });

  if (request.method !== 'POST') return fail('methodNotAllowed');

  const sourceIp = clientIpOf(request.headers);

  if (!limiter.check(sourceIp)) return fail('rateLimited');
  if (origins && !originAllowed(request.headers.get('origin'), origins)) {
    return fromForm ? redirect('erro') : json(403, { error: 'Request origin is not allowed.' });
  }
  if (hourly && fromForm) {
    try {
      if (!(await hourly.allow(sourceIp, now()))) return redirect('limite');
    } catch {
      return redirect('erro');
    }
  }

  let raw: string;
  try {
    raw = await readLimitedText(request, readTimeoutMs);
  } catch (error) {
    if (error instanceof BodyTooLargeError) return fail('tooLarge');
    if (error instanceof BodyTimeoutError) return fail('timeout');

    return fail('malformed');
  }

  let parsed: unknown;
  let turnstileToken = '';
  try {
    const params = fromForm ? new URLSearchParams(raw) : undefined;
    if (params) turnstileToken = params.get('cf-turnstile-response') ?? '';
    parsed = params ? (salesBase ? salesFormToPayload(params) : formToPayload(params)) : JSON.parse(raw);
  } catch {
    return fail('malformed');
  }

  if (fromForm && captcha?.required) {
    try {
      if (!(await captcha.verify(turnstileToken, sourceIp))) return redirect('captcha');
    } catch {
      return redirect('erro');
    }
  }

  const result = hireSchema.safeParse(parsed);

  // The Zod issue list is deliberately not echoed: it repeats the field names
  // and limits, which is a map of the validation for whoever is probing.
  if (!result.success) return fail('invalid');

  // REQ-023 of sales-landing: only the sales form; /contato and agents keep the free-text contact.
  if (salesBase && !isReachableContact(result.data.contact)) return fail('invalid');

  /**
   * A filled honeypot is answered as if accepted. Rejecting it would tell the
   * attacker which field is the trap, and the next attempt would omit it
   * (REQ-004). Nothing is stored and nothing is sent.
   */
  if (isHoneypotFilled(result.data)) {
    // Content stays out of the log; the line exists so a real visitor whose
    // autofill tripped the trap shows up as more than an empty database.
    console.warn(`hire: honeypot hit (${fromForm ? 'form' : 'json'})`);
    return accepted(syntheticId());
  }

  const briefing = toStoredBriefing({
    payload: result.data,
    sourceIp,
    userAgent: request.headers.get('user-agent'),
    now: now(),
  });

  let id: string;
  try {
    id = await store.save(briefing);
  } catch {
    // Without persistence there is nothing to notify about, so the error is
    // honest here, unlike a failed notification below (REQ-002, REQ-007).
    return fail('unavailable');
  }

  let journey: JourneyData | undefined;
  if (analytics) {
    // Measuring never costs the lead (REQ-006, REQ-012): the record is already
    // stored, so an analytics failure here must not turn into an error the
    // caller would retry, duplicating it.
    try {
      await analytics.record(request, {
        kind: 'conversion',
        path: '/api/hire',
        source: 'api',
        referrer: request.headers.get('referer'),
        conversion: { type: 'hire', refId: id },
      });
      journey = await analytics.journey(request);
    } catch {
      journey = undefined;
    }
  }

  try {
    await (journey ? notifier.send(briefing, id, journey) : notifier.send(briefing, id));
    await store.markNotified(id);
  } catch {
    /**
     * The briefing survived and says `notified: false`, so it can be recovered.
     * Punishing the caller for the mail provider's outage would make them
     * retry and duplicate a record that was already stored (REQ-006).
     */
  }

  // Form only, and only when the contact is an e-mail: agents and WhatsApp
  // contacts never get an automatic confirmation.
  if (fromForm && thankYou && isEmailContact(briefing.contact)) {
    try {
      // A sales page asked for a quote: its mail names the service and the way to a proposal.
      const mail = salesBase
        ? await thankYouMail({ name: briefing.from, kind: 'quote', service: briefing.service })
        : await thankYouMail({ name: briefing.from, kind: 'briefing' });
      await thankYou(briefing.contact.trim(), mail);
    } catch {
      console.warn('hire: thank-you could not be sent');
    }
  }

  return accepted(id);
};
