import { describe, expect, it } from 'vitest';
import { salesFormOrigin, salesFormToPayload, salesOriginOf } from '../../src/lib/sales/form';
import { handleHire } from '../../src/lib/hire/handler';

const at = (origin: string) =>
  new URL(`https://contrate.nandomoreira.dev/api/hire?origem=${encodeURIComponent(origin)}`);
describe('English sales form', () => {
  it('returns to English pages while preserving the Portuguese defaults', () => {
    expect(salesOriginOf(at('landing-en'), true)).toBe('/en/services');
    expect(salesOriginOf(at('ai-app-audit'), true)).toBe('/en/services/ai-app-audit');
    expect(salesOriginOf(at('landing'), true)).toBe('/servicos');
    expect(salesOriginOf(at('auditoria-apps-ia'), true)).toBe('/servicos/auditoria-apps-ia');
    expect(salesOriginOf(at('landing-en'), false)).toBeUndefined();
    expect(salesOriginOf(at('ai-app-audit'), false)).toBeUndefined();
  });
  it.each(['https://evil.example', '/en', '__proto__', 'constructor', 'nope'])('rejects unknown origin %s', origin => {
    expect(salesOriginOf(at(origin), true)).toBeUndefined();
  });
  it('maps form origins only for published details', () => {
    expect(salesFormOrigin('ai-governance', 'en')).toBe('ai-governance');
    expect(salesFormOrigin('ai-app-audit', 'en')).toBe('ai-app-audit');
    expect(salesFormOrigin('auditoria-apps-ia', 'pt-BR')).toBe('auditoria-apps-ia');
    expect(salesOriginOf(at('ai-governance'), true)).toBe('/en/services/ai-governance');
    expect(salesOriginOf(at('web-systems'), true)).toBe('/en/services/web-systems');
  });
  it('keeps the automatic briefing in Portuguese', () => {
    const payload = salesFormToPayload(
      new URLSearchParams({ nome: 'Ada', contato: 'ada@example.org', servico: 'website' }),
    );
    expect(payload.brief).toBe('Interesse: Site institucional');
  });
  it('redirects validation failures to the English form using the real handler', async () => {
    const response = await handleHire(
      new Request(at('landing-en'), {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: 'nome=&contato=invalid',
      }),
      {
        store: {
          save: async () => {
            throw new Error('must not save invalid input');
          },
          markNotified: async () => undefined,
        },
        notifier: { send: async () => undefined },
        limiter: { check: () => true, size: () => 0 },
        now: () => new Date('2026-11-13T12:00:00Z'),
      },
    );
    expect(response.status).toBe(303);
    expect(response.headers.get('location')).toBe('/en/services?envio=invalido#envio');
  });
});
