import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import LegacyAudit from '../../src/pages/auditoria-apps-ia.astro';
import LegacyEnglishAudit from '../../src/pages/en/ai-app-audit.astro';
import EnDetail from '../../src/pages/en/services/[slug].astro';
import Detail from '../../src/pages/servicos/[slug].astro';

describe('service detail sub-pages', () => {
  it('serves the AI app audit sub-page and returns 404 for unpublished slugs', async () => {
    const container = await AstroContainer.create();
    const ptOk = await container.renderToResponse(Detail, {
      params: { slug: 'auditoria-apps-ia' },
      request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
    });
    expect(ptOk.status).toBe(200);
    const ptHtml = await ptOk.text();
    expect(ptHtml).toContain('Auditoria e correção de apps feitas com IA');
    expect(ptHtml).not.toContain('Voltar para serviços');
    expect(ptHtml).not.toMatch(/aria-label="Trilha/);
    expect(ptHtml).toContain('rel="canonical" href="https://nandomoreira.dev/servicos/auditoria-apps-ia"');
    expect(ptHtml).toContain('"@type":"Service"');

    const enOk = await container.renderToResponse(EnDetail, {
      params: { slug: 'ai-app-audit' },
      request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
    });
    expect(enOk.status).toBe(200);
    const enHtml = await enOk.text();
    expect(enHtml).not.toContain('Back to services');
    expect(enHtml).not.toMatch(/aria-label="Breadcrumb"/);

    const ptMissing = await container.renderToResponse(Detail, {
      params: { slug: 'site-institucional' },
      request: new Request('https://nandomoreira.dev/servicos/site-institucional'),
    });
    expect(ptMissing.status).toBe(404);
    const enMissing = await container.renderToResponse(EnDetail, {
      params: { slug: 'website' },
      request: new Request('https://nandomoreira.dev/en/services/website'),
    });
    expect(enMissing.status).toBe(404);
  });

  it.each([
    [LegacyAudit, 'https://nandomoreira.dev/auditoria-apps-ia', '/servicos/auditoria-apps-ia'],
    [LegacyEnglishAudit, 'https://nandomoreira.dev/en/ai-app-audit', '/en/services/ai-app-audit'],
  ] as const)('redirects the legacy audit page %#', async (component, url, target) => {
    const response = await (await AstroContainer.create()).renderToResponse(component, { request: new Request(url) });
    expect(response.status).toBe(301);
    expect(response.headers.get('location')).toBe(target);
  });
});
