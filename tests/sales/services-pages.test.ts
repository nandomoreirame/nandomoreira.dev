import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { TITLE_SEPARATOR } from '../../src/lib/seo/meta';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import EnDetail from '../../src/pages/en/services/[slug].astro';
import Detail from '../../src/pages/servicos/[slug].astro';

const render = async (component: typeof Detail, url: string, slug: string) => {
  const response = await (await AstroContainer.create()).renderToResponse(component, {
    params: { slug },
    request: new Request(url),
  });
  return { status: response.status, html: await response.text() };
};

describe('audit detail page offer', () => {
  it('splits the audit H1 from the document title and JSON-LD name', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html).toContain(`<h1`);
    expect(html).toContain(pt.detail.hero.title);
    expect(html).toContain(`<title>`);
    expect(html).toContain(`${pt.title}${TITLE_SEPARATOR}Fernando Moreira`);
    expect(html).toContain('"@type":"Service"');
    expect(html).toContain(`"name":"${pt.title}"`);
    expect(html).not.toContain('Voltar para serviços');
    expect(html).not.toMatch(/aria-label="Trilha/);
  });

  it('renders the audit offer hero, stages, and diagnosis quote CTA', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    for (const fact of pt.detail.offerFacts ?? []) {
      expect(html).toContain(fact.value);
    }
    for (const stage of pt.detail.stages ?? []) {
      expect(html).toContain(stage.title);
    }
    for (const item of pt.detail.excluded ?? []) {
      expect(html).toContain(item);
    }
    expect(html).toContain(pt.detail.hero.cta);
    expect(html).toContain('commandfor="quote-dialog"');
    expect(html).toMatch(/data-quote-service="ai-app-audit"|quoteService="ai-app-audit"/);
    expect(inventedNumbersIn(visibleText(html))).toEqual([]);
  });

  it('renders the audit workflow and aligned FAQ', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html).toMatch(/Como vai funcionar|How it works/i);
    for (const step of pt.detail.workflow ?? []) {
      expect(html).toContain(step.title);
    }
    for (const item of pt.detail.faq) {
      expect(html).toContain(item.question);
      expect(html).toContain(item.answer);
    }
  });

  it('renders a CSS sticky diagnosis CTA on the audit page', async () => {
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html).toMatch(/sticky/);
    expect(html).toContain('commandfor="quote-dialog"');
    expect(html).not.toMatch(/src="\/src\/components\/layout\/SiteControls/);
  });

  it('renders published detail pages through one template and 404s unpublished slugs', async () => {
    const { status: ok } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    const { status: enOk } = await render(EnDetail, 'https://nandomoreira.dev/en/services/ai-app-audit', 'ai-app-audit');
    const { status: missing } = await render(Detail, 'https://nandomoreira.dev/servicos/produtos-web', 'produtos-web');
    expect(ok).toBe(200);
    expect(enOk).toBe(200);
    expect(missing).toBe(404);
  });
});
