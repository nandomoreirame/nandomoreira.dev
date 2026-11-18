import { describe, expect, it } from 'vitest';
import { buildSitemap, sitemapEntries } from '../../src/lib/aeo/sitemap';
import { ogPages } from '../../src/lib/og/pages';

describe('updated service URLs across sitemap, OG and search', () => {
  it('lists /servicos and /servicos/auditoria-apps-ia on the main host', async () => {
    const xml = buildSitemap({
      site: new URL('https://nandomoreira.dev'),
      projects: [],
      posts: [],
      enLive: true,
      pairs: [],
    });
    expect(xml).toContain('https://nandomoreira.dev/en/services');
    expect(xml).toContain('https://nandomoreira.dev/en/services/ai-app-audit');
    expect(xml).not.toContain('contrate.nandomoreira.dev');

    const paths = sitemapEntries({ projects: [], enLive: true }).map(e => e.path);
    expect(paths).toContain('/servicos');
    expect(paths).toContain('/servicos/auditoria-apps-ia');
    expect(paths).toContain('/en/services');
    expect(paths).toContain('/en/services/ai-app-audit');
    expect(paths).not.toContain('/auditoria-apps-ia');
    expect(paths).not.toContain('/servicos/site-institucional');

    const keys = (await ogPages()).map(p => p.key);
    expect(keys).toContain('servicos');
    expect(keys).toContain('servicos/auditoria-apps-ia');
    expect(keys).not.toContain('auditoria-apps-ia');
  });
});
