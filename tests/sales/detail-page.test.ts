import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import AuditPage from '../../src/pages/auditoria-apps-ia.astro';
import EnglishAuditPage from '../../src/pages/en/ai-app-audit.astro';
import Detail from '../../src/pages/servicos/[slug].astro';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';

const render = async (slug: string) => {
  const container = await AstroContainer.create();
  return container.renderToResponse(Detail, {
    params: { slug },
    request: new Request(`https://nandomoreira.dev/servicos/${slug}`),
  });
};

describe('/servicos/site-institucional', () => {
  it('answers 200 with breadcrumb and one h1', async () => {
    const response = await render('site-institucional');
    const html = await response.text();
    expect(response.status).toBe(200);
    expect(html).toContain('aria-label="Trilha"');
    expect(html.match(/<h1/g)).toHaveLength(1);
  });

  it('builds an accessible comparison table', async () => {
    const html = await (await render('site-institucional')).text();
    expect(html).toContain('<caption');
    expect(html.match(/scope="col"/g)?.length).toBeGreaterThanOrEqual(3);
    expect(html.match(/scope="row"/g)).toHaveLength(4);
  });

  it('lists the editing panel among the add-ons', async () => {
    expect(await (await render('site-institucional')).text()).toContain('Painel de edição');
  });

  it('shows none of the Stitch hosting figures', async () => {
    expect(inventedNumbersIn(visibleText(await (await render('site-institucional')).text()))).toEqual([]);
  });

  it('preselects its own service in the form and posts as itself', async () => {
    const html = await (await render('site-institucional')).text();
    expect(html).toContain('action="/api/hire?origem=site-institucional"');
    expect(html).toMatch(/<option[^>]*value="website"[^>]*selected/);
  });
});

describe('/servicos/<other>', () => {
  it.each(['loja-virtual', 'nada-aqui'])('answers 404 for %s', async slug => {
    expect((await render(slug)).status).toBe(404);
  });
});

describe('AI app audit on the main site', () => {
  it.each([
    ['/auditoria-apps-ia', AuditPage, '/contato', 'Auditoria e correção de apps feitas com IA'],
    ['/en/ai-app-audit', EnglishAuditPage, '/en/contact', 'Audit and repair for AI-built apps'],
  ] as const)('renders %s with a main-site canonical and contact link', async (path, component, contact, title) => {
    const response = await (await AstroContainer.create()).renderToResponse(component, {
      request: new Request(`http://localhost:4321${path}`),
    });
    expect(response.status).toBe(200);
    const html = await response.text();
    expect(html).toContain(title);
    expect(html).toContain(`rel="canonical" href="https://nandomoreira.dev${path}"`);
    expect(html).toContain(`href="${contact}?servico=ai-app-audit#form-heading"`);
  });

  it('removes the offer from the sales routes', async () => {
    expect((await render('auditoria-apps-ia')).status).toBe(404);
  });
});
