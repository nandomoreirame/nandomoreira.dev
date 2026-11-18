import type { Locale } from '../i18n/locale';
import { EN_PUBLISHED } from '../i18n/live';
import { salesSlugIn } from './i18n';
import { formToPayload } from '../hire/form';
import { detailSlugs } from './catalog';
import { salesPath } from './host';
import { SERVICE_LABELS, type Service, isService } from './service-labels';

/**
 * The page a sales form came from, read from the action's `?origem=`: it is
 * in the URL, so even a failure before the body is read (rate limit) can go
 * back to the right page. Only known values map to a path.
 */
/** Coinciding public slugs need a distinct English form origin. */
export const salesFormOrigin = (slug: string, locale: Locale): string | undefined => {
  const pt = salesSlugIn(slug, 'pt-BR');
  const en = salesSlugIn(slug, 'en');
  if (!pt || !en) return undefined;
  return locale === 'pt-BR' ? pt : pt === en ? `${en}-en` : en;
};

export const salesOriginOf = (url: URL, en: boolean = EN_PUBLISHED): string | undefined => {
  const origin = url.searchParams.get('origem');
  if (origin === 'landing') return salesPath();
  if (origin && detailSlugs().includes(origin)) return salesPath(origin);
  if (!en) return undefined;
  if (origin === 'landing-en') return salesPath(undefined, undefined, 'en');
  const slug = detailSlugs('en').find(candidate => salesFormOrigin(candidate, 'en') === origin);
  return slug ? salesPath(slug, undefined, 'en') : undefined;
};

/** Paths the quote dialog may return to: one leading slash, no scheme, backslash or control character. */
const SAFE_PATH = /^\/(?!\/)[^\\\s\u0000-\u001f]*$/;

/**
 * The page a quote dialog submission came from (`?modal=orcamento&origem=<path>`).
 * Only a same-site root-relative path is kept, without query or hash; anything
 * else falls back to the services hub, so the redirect is never open.
 * Undefined when the request is not a quote dialog submission.
 */
export const quoteOriginOf = (url: URL, en: boolean = EN_PUBLISHED): string | undefined => {
  if (url.searchParams.get('modal') !== 'orcamento') return undefined;
  const origin = url.searchParams.get('origem') ?? '';
  const fallback = en && origin.startsWith('/en') ? salesPath(undefined, false, 'en') : salesPath();
  if (!SAFE_PATH.test(origin)) return fallback;
  const path = new URL(origin, 'https://nandomoreira.dev').pathname;
  return !en && (path === '/en' || path.startsWith('/en/')) ? salesPath() : path;
};

/** The message is optional on the sales form, but `brief` is required by the schema. */
export const salesFormToPayload = (params: URLSearchParams): Record<string, unknown> => {
  const payload = formToPayload(params);
  const brief = typeof payload.brief === 'string' ? payload.brief.trim() : '';

  if (brief === '') {
    const service = isService(payload.service) ? payload.service : 'undecided';
    payload.brief = `Interesse: ${SERVICE_LABELS[service]}`;
  }

  return payload;
};

/** A visit to /contato that a sales page sent, read from its query. */
export interface SalesVisit {
  /** `landing` or a detail slug. */
  origin?: string;
  service?: Service;
}

/**
 * Only known values count: the origin is the landing or a detail page, the
 * service one of the API slugs. Anything else is a plain visit.
 */
export const salesVisitOf = (params: URLSearchParams): SalesVisit | undefined => {
  const raw = params.get('origem');
  const origin = raw === 'landing' || (raw !== null && detailSlugs().includes(raw)) ? raw : undefined;
  const value = params.get('servico');
  const service = isService(value) ? value : undefined;
  return origin || service ? { origin, service } : undefined;
};
