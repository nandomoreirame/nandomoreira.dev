import { describe, expect, it } from 'vitest';
import { salesLink, salesPath, salesRouting, salesUrl } from '../../src/lib/sales/host';

const at = (url: string) => salesRouting(new URL(url), false, true);

describe('English sales routing', () => {
  it.each([
    'https://contrate.nandomoreira.dev',
    'http://contrate.nandomoreira.local:4321',
    'https://contrate.home.nandomoreira.me',
  ])('redirects English paths on %s to the English hub', origin => {
    expect(at(`${origin}/en`)).toMatchObject({ redirect: expect.stringMatching(/\/en\/services$/) });
    expect(at(`${origin}/en/website/`)).toMatchObject({ redirect: expect.stringMatching(/\/en\/services$/) });
  });

  it('keeps the query and the audit sub-page', () => {
    expect(at('https://contrate.nandomoreira.dev/en?envio=ok')).toEqual({
      redirect: 'https://nandomoreira.dev/en/services?envio=ok',
    });
    expect(at('https://contrate.nandomoreira.dev/en/ai-app-audit')).toEqual({
      redirect: 'https://nandomoreira.dev/en/services/ai-app-audit',
    });
  });

  it('leaves the hub and unrelated paths alone and respects the English rollback', () => {
    expect(at('https://nandomoreira.dev/en/services')).toBeUndefined();
    expect(at('https://nandomoreira.dev/en/about')).toBeUndefined();
    expect(at('https://contrate.nandomoreira.dev/en/a.css')).toBeUndefined();
    expect(salesRouting(new URL('https://contrate.nandomoreira.dev/en'), false, false)).toEqual({
      redirect: 'https://nandomoreira.dev/servicos',
    });
  });

  it('builds localized links on the main host', () => {
    expect(salesPath(undefined, false, 'en')).toBe('/en/services');
    expect(salesPath('ai-app-audit', false, 'en')).toBe('/en/services/ai-app-audit');
    expect(salesUrl('ai-app-audit', false, 'en')).toBe('https://nandomoreira.dev/en/services/ai-app-audit');
    expect(salesLink(new URL('http://localhost:4321/en'), 'ai-app-audit', false, 'en')).toBe(
      '/en/services/ai-app-audit',
    );
  });
});
