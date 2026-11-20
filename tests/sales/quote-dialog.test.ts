import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import AuditPage from '../../src/components/pages/AuditPage.astro';
import HomePage from '../../src/components/pages/HomePage.astro';

describe('global QuoteDialog and CTA triggers', () => {
  it('renders quote-dialog in BaseLayout and wires quote CTAs', async () => {
    const container = await AstroContainer.create();
    const homeHtml = await container.renderToString(HomePage, {
      request: new Request('https://nandomoreira.dev/'),
    });
    expect(homeHtml).toContain('id="quote-dialog"');
    expect(homeHtml).toContain('command="show-modal"');
    expect(homeHtml).toContain('commandfor="quote-dialog"');
    expect(homeHtml).not.toMatch(/<dialog[^>]*id="quote-dialog"[^>]*\sopen/);
    expect(homeHtml).toMatch(/action="\/api\/hire\?modal=orcamento&(#38;|amp;)?origem=%2F"/);
    const dialog = homeHtml.match(/<dialog[^>]*id="quote-dialog"[\s\S]*?<\/dialog>/)?.[0] ?? '';
    expect(dialog).toContain('Prefiro conversar pelo WhatsApp');
    expect(dialog.indexOf('Prefiro conversar pelo WhatsApp')).toBeLessThan(dialog.indexOf('<form'));


    const reopenedHtml = await container.renderToString(AuditPage, {
      request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia?orcamento=ok'),
    });
    expect(reopenedHtml).toMatch(/<dialog[^>]*id="quote-dialog"[^>]*open/);
    expect(reopenedHtml).toContain('data-quote-service="ai-app-audit"');
  });

  it('renders the dialog in English with an English close label', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(AuditPage, {
      props: { locale: 'en' },
      request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
    });
    expect(html).toContain('id="quote-dialog"');
    expect(html).toContain('aria-label="Close"');
  });

  it('syncs the preselected service from the CTA without a second script', () => {
    const source = readFileSync('src/components/layout/SiteControls.astro', 'utf8');
    expect(source).toContain('data-quote-service');
    expect(source).toContain('vendas-servico');
    expect(source).toContain('showModal');
  });
});
