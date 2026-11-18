import { beforeEach, describe, expect, it, vi } from 'vitest';
import { type Dependencies, handleHire } from '../../src/lib/hire/handler';
import { FORM_HONEYPOT } from '../../src/lib/hire/form';
import type { StoredBriefing } from '../../src/lib/hire/store';
import { quoteOriginOf, salesFormToPayload, salesOriginOf, salesVisitOf } from '../../src/lib/sales/form';

const saved: StoredBriefing[] = [];

const deps = (overrides: Partial<Dependencies> = {}): Dependencies => ({
  store: {
    save: vi.fn(async (briefing: StoredBriefing) => {
      saved.push(briefing);
      return 'doc-1';
    }),
    markNotified: vi.fn(async () => undefined),
  },
  notifier: { send: vi.fn(async () => undefined) },
  limiter: { check: () => true, size: () => 0 },
  now: () => new Date('2026-10-18T12:00:00.000Z'),
  ...overrides,
});

const post = (query: string, fields: Array<[string, string]>, overrides: Partial<Dependencies> = {}) =>
  handleHire(
    new Request(`https://nandomoreira.dev/api/hire${query}`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(fields).toString(),
    }),
    deps(overrides),
  );

const postJson = (body: Record<string, unknown>, overrides: Partial<Dependencies> = {}) =>
  handleHire(
    new Request('https://nandomoreira.dev/api/hire', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    deps(overrides),
  );

const lead: Array<[string, string]> = [
  ['nome', 'Ada'],
  ['contato', '11 91234-5678'],
  ['servico', 'website'],
  ['mensagem', ''],
  [FORM_HONEYPOT, ''],
];

beforeEach(() => {
  saved.length = 0;
});

const visit = (query: string) => salesVisitOf(new URLSearchParams(query));

describe('salesVisitOf', () => {
  it('reads a visit from the landing or a detail page', () => {
    expect(visit('origem=landing')).toEqual({ origin: 'landing', service: undefined });
    expect(visit('origem=auditoria-apps-ia&servico=ai-app-audit')).toEqual({
      origin: 'auditoria-apps-ia',
      service: 'ai-app-audit',
    });
  });

  it('takes a known service even without an origin', () => {
    expect(visit('servico=landing-page')).toEqual({ origin: undefined, service: 'landing-page' });
  });

  it('ignores anything outside the closed lists', () => {
    expect(visit('')).toBeUndefined();
    expect(visit('origem=https://evil.example')).toBeUndefined();
    expect(visit('servico=toString')).toBeUndefined();
    expect(visit('origem=landing&servico=nada')).toEqual({ origin: 'landing', service: undefined });
  });
});

describe('salesOriginOf', () => {
  it('maps the landing and each detail slug to its page', () => {
    expect(salesOriginOf(new URL('https://x/api/hire?origem=landing'))).toBe('/servicos');
    expect(salesOriginOf(new URL('https://x/api/hire?origem=auditoria-apps-ia'))).toBe('/servicos/auditoria-apps-ia');
  });

  it('ignores anything outside the closed list (no open redirect)', () => {
    for (const value of ['https://evil.example', '//evil.example', 'site-institucional', '']) {
      expect(salesOriginOf(new URL(`https://x/api/hire?origem=${encodeURIComponent(value)}`)), value).toBeUndefined();
    }
    expect(salesOriginOf(new URL('https://x/api/hire'))).toBeUndefined();
  });
});

describe('salesFormToPayload', () => {
  it('maps contato and servico onto the API payload', () => {
    expect(salesFormToPayload(new URLSearchParams([...lead.slice(0, 3), ['mensagem', 'Tenho uma clínica.']]))).toEqual({
      from: 'Ada',
      contact: '11 91234-5678',
      service: 'website',
      brief: 'Tenho uma clínica.',
    });
  });

  it('fills an empty message with the chosen service, since brief is required', () => {
    expect(salesFormToPayload(new URLSearchParams(lead)).brief).toBe('Interesse: Site institucional');
  });

  it('falls back to "not sure yet" when no service came either', () => {
    const params = new URLSearchParams([
      ['nome', 'Ada'],
      ['contato', 'ada@example.com'],
      ['mensagem', '  '],
    ]);
    expect(salesFormToPayload(params).brief).toBe('Interesse: Ainda não sei');
  });
});

describe('handleHire from a sales page', () => {
  it('stores the lead and goes back to the landing with ok', async () => {
    const response = await post('?origem=landing', lead);

    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/servicos?envio=ok#envio');
    expect(saved[0]?.service).toBe('website');
  });

  it('returns to the detail page it came from', async () => {
    const response = await post('?origem=auditoria-apps-ia', lead);
    expect(response.headers.get('location')).toBe('/servicos/auditoria-apps-ia?envio=ok#envio');
  });

  it('redirects with limite on the landing when rate limited before the body is read', async () => {
    const response = await post('?origem=landing', lead, {
      limiter: { check: () => false, size: () => 0 },
    });
    expect(response.headers.get('location')).toBe('/servicos?envio=limite#envio');
  });

  it('redirects with limite on the detail page when rate limited', async () => {
    const response = await post('?origem=auditoria-apps-ia', lead, {
      limiter: { check: () => false, size: () => 0 },
    });
    expect(response.headers.get('location')).toBe('/servicos/auditoria-apps-ia?envio=limite#envio');
  });

  it('refuses a contact that is neither e-mail nor phone', async () => {
    const fields = lead.map(([key, value]): [string, string] => [key, key === 'contato' ? 'me chama' : value]);
    const response = await post('?origem=landing', fields);

    expect(response.headers.get('location')).toBe('/servicos?envio=invalido#envio');
    expect(saved).toHaveLength(0);
  });

  it('refuses an unreachable contact on the detail page too', async () => {
    const fields = lead.map(([key, value]): [string, string] => [key, key === 'contato' ? 'me chama' : value]);
    const response = await post('?origem=auditoria-apps-ia', fields);

    expect(response.headers.get('location')).toBe('/servicos/auditoria-apps-ia?envio=invalido#envio');
    expect(saved).toHaveLength(0);
  });

  it('sends an unknown origin with sales fields back to /contato without the contact rule', async () => {
    const response = await post('?origem=https%3A%2F%2Fevil.example', [
      ['nome', 'Ada'],
      ['contato', 'me chama'],
      ['servico', 'website'],
      ['mensagem', 'Oi'],
    ]);
    expect(response.headers.get('location')).toBe('/contato?envio=ok#envio');
    expect(saved).toHaveLength(1);
    expect(saved[0]?.contact).toBe('me chama');
  });

  it('keeps free-text contact on /contato (sales contact rule is sales-only)', async () => {
    const response = await post('', [
      ['nome', 'Ada'],
      ['email', 'me chama'],
      ['mensagem', 'Oi'],
    ]);
    expect(response.headers.get('location')).toBe('/contato?envio=ok#envio');
    expect(saved).toHaveLength(1);
    expect(saved[0]?.contact).toBe('me chama');
  });

  it('accepts free-text contact on a JSON POST (agents keep the free-text rule)', async () => {
    const response = await postJson({ from: 'Ada', contact: 'me chama', brief: 'Oi' });
    expect(response.status).toBe(202);
    expect(saved).toHaveLength(1);
    expect(saved[0]?.contact).toBe('me chama');
  });
});

describe('quote dialog form handling', () => {
  it('redirects quote dialog submissions with orcamento query and hash', async () => {
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?modal=orcamento&origem=/portfolio'))).toBe(
      '/portfolio',
    );
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?modal=orcamento&origem=//evil.com'))).toBe(
      '/servicos',
    );
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?modal=orcamento&origem=https://evil.com'))).toBe(
      '/servicos',
    );
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?modal=orcamento&origem=/a?x=1%23y'))).toBe('/a');
    expect(quoteOriginOf(new URL('https://nandomoreira.dev/api/hire?origem=/portfolio'))).toBeUndefined();

    const fields: Array<[string, string]> = [
      ['nome', 'Ada'],
      ['contato', '11 91234-5678'],
      ['servico', 'ai-app-audit'],
      ['mensagem', ''],
    ];
    const ok = await post('?modal=orcamento&origem=/servicos/auditoria-apps-ia', fields);
    expect(ok.status).toBe(303);
    expect(ok.headers.get('location')).toBe('/servicos/auditoria-apps-ia?orcamento=ok#quote-dialog');
    expect(saved[0]?.service).toBe('ai-app-audit');

    const bad = await post(
      '?modal=orcamento&origem=/portfolio',
      fields.map(([k, v]): [string, string] => [k, k === 'contato' ? 'me chama' : v]),
    );
    expect(bad.headers.get('location')).toBe('/portfolio?orcamento=invalido#quote-dialog');

    const limited = await post('?modal=orcamento&origem=/portfolio', fields, {
      limiter: { check: () => false, size: () => 0 },
    });
    expect(limited.headers.get('location')).toBe('/portfolio?orcamento=limite#quote-dialog');
  });

  it('accepts the ai-governance service from the dialog', async () => {
    const response = await post('?modal=orcamento&origem=/servicos', [
      ['nome', 'Ada'],
      ['contato', 'ada@example.com'],
      ['servico', 'ai-governance'],
    ]);
    expect(response.headers.get('location')).toBe('/servicos?orcamento=ok#quote-dialog');
    expect(saved[0]?.service).toBe('ai-governance');
  });
});
