import { describe, expect, it } from 'vitest';
import { SALES_SERVICES } from '../../src/lib/sales/catalog';
import { SALES_SLUGS_EN, salesSlugIn } from '../../src/lib/sales/i18n';

describe('English sales slugs', () => {
  it('maps the services once in both directions', () => {
    expect(SALES_SLUGS_EN).toEqual({
      'site-institucional': 'website',
      'landing-page': 'landing-page',
      blog: 'blog',
      'loja-virtual': 'online-store',
      'produto-web': 'web-product',
      'automacao-ia': 'ai-automation',
      'auditoria-apps-ia': 'ai-app-audit',
    });
    expect(Object.keys(SALES_SLUGS_EN).sort()).toEqual(SALES_SERVICES.map(s => s.slug).sort());
    expect(new Set(Object.values(SALES_SLUGS_EN)).size).toBe(SALES_SERVICES.length);
    for (const [pt, en] of Object.entries(SALES_SLUGS_EN)) {
      expect(salesSlugIn(pt, 'en')).toBe(en);
      expect(salesSlugIn(en, 'pt-BR')).toBe(pt);
    }
  });

  it.each(['nope', '__proto__', 'constructor', 'toString', ''])('rejects unknown slug %s', slug => {
    expect(salesSlugIn(slug, 'en')).toBeUndefined();
    expect(salesSlugIn(slug, 'pt-BR')).toBeUndefined();
  });
});
