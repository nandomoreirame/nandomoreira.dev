import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { detailFor, servicesFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import EnServices from '../../src/pages/en/services/index.astro';
import Services from '../../src/pages/servicos/index.astro';
import { TITLE_SEPARATOR } from '../../src/lib/seo/meta';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import EnDetail from '../../src/pages/en/services/[slug].astro';
import Detail from '../../src/pages/servicos/[slug].astro';

const render = async (component: typeof Detail, url: string, slug: string) => {
  const response = await (
    await AstroContainer.create()
  ).renderToResponse(component, {
    params: { slug },
    request: new Request(url),
  });
  return { status: response.status, html: await response.text() };
};

describe('audit detail page offer', () => {
  it('splits the audit H1 from the document title and JSON-LD name', async () => {
    const pt = detailFor('auditoria-apps-ia')!;
    const { html } = await render(Detail, 'https://nandomoreira.dev/servicos/auditoria-apps-ia', 'auditoria-apps-ia');
    expect(html.match(/<h1[^>]*>([^<]+)<\/h1>/g)).toHaveLength(1);
    expect(html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1]).toBe(pt.detail.hero.title);
    expect(html).toContain(`<title>${pt.title}${TITLE_SEPARATOR}Fernando Moreira</title>`);
    const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/g)].map(match =>
      JSON.parse(match[1]),
    );
    expect(jsonLd.find(entry => entry['@type'] === 'Service')?.name).toBe(pt.title);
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
      expect(html).toContain(item.title);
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
    const sticky = html.match(/<div class="[^"]*\bsticky\b[^"]*" data-detail-cta[^>]*>[\s\S]*?<\/div>/)?.[0];
    expect(sticky).toContain('commandfor="quote-dialog"');
    expect(sticky).toContain('data-quote-service="ai-app-audit"');
    const page = html.match(/<article[\s\S]*?<\/article>/)?.[0] ?? '';
    expect(page).toContain('data-detail-cta');
    const scripts = page.match(/<script[\s\S]*?<\/script>/g) ?? [];
    expect(
      scripts.every(script => script.includes('data-stage-stepper') || script.includes('StageStepper.astro')),
    ).toBe(true);
  });

  it('renders published detail pages through one template and 404s unpublished slugs', async () => {
    const { status: ok } = await render(
      Detail,
      'https://nandomoreira.dev/servicos/auditoria-apps-ia',
      'auditoria-apps-ia',
    );
    const { status: enOk } = await render(
      EnDetail,
      'https://nandomoreira.dev/en/services/ai-app-audit',
      'ai-app-audit',
    );
    const { status: missing } = await render(Detail, 'https://nandomoreira.dev/servicos/sistemas-web', 'sistemas-web');
    expect(ok).toBe(200);
    expect(enOk).toBe(200);
    expect(missing).toBe(404);
  });
});

const htmlOf = async () => {
  const response = await (
    await AstroContainer.create()
  ).renderToResponse(Services, {
    request: new Request('https://nandomoreira.dev/servicos'),
  });
  return response.text();
};

describe('services hub redesign', () => {
  it('redesigns the services hub offer and section order', async () => {
    const html = await htmlOf();
    const hub = salesCopy('pt-BR').hub;
    expect(html).toContain(hub.hero.title);
    expect(html).toContain('data-parallax-root');
    expect(html).toContain('data-hero-art');
    const order = [
      'hero-title',
      'destaque-auditoria-title',
      'servicos-title',
      'metodo-title',
      'provas-title',
      'depoimentos-title',
      'duvidas-title',
      'orcamento-heading',
    ].map(id => html.indexOf(`id="${id}"`));
    expect(order.every(index => index >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(html).toContain(hub.featured.cta);
    expect(html).toContain('commandfor="quote-dialog"');
    expect(inventedNumbersIn(visibleText(html))).toEqual([]);
  });

  it('links hub service cards only when href is set', async () => {
    const html = await htmlOf();
    const [audit, ...others] = servicesFor('pt-BR');
    expect(html).toContain(`href="${audit.href}"`);
    for (const service of others) {
      expect(service.href).toBeUndefined();
      expect(html).not.toMatch(new RegExp(`href="/servicos/${service.slug}"`));
    }
    expect(html).not.toMatch(/<a[^>]+id="[^"]*produtos-web/);
  });
});

describe('services pages i18n', () => {
  it('renders English services pages with full offer fields and no Portuguese leakage', async () => {
    const container = await AstroContainer.create();
    const hubHtml = await (
      await container.renderToResponse(EnServices, {
        request: new Request('https://nandomoreira.dev/en/services'),
      })
    ).text();
    const auditHtml = await (
      await container.renderToResponse(EnDetail, {
        params: { slug: 'ai-app-audit' },
        request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
      })
    ).text();
    const hub = salesCopy('en').hub;
    const audit = detailFor('ai-app-audit', 'en')!;
    expect(hubHtml).toContain(hub.hero.title);
    expect(hubHtml).toContain(hub.featured.cta);
    expect(auditHtml).toContain(audit.detail.hero.title);
    expect(auditHtml).toContain(audit.detail.hero.cta);
    for (const step of audit.detail.workflow ?? []) {
      expect(auditHtml).toContain(step.title);
    }
    for (const fact of audit.detail.offerFacts ?? []) {
      for (const html of [hubHtml, auditHtml]) {
        expect(html).toContain(fact.label);
        expect(html).toContain(fact.value);
      }
    }
    expect(ptLeftovers(hubHtml)).toEqual([]);
    expect(ptLeftovers(auditHtml)).toEqual([]);
    expect(`${hubHtml}${auditHtml}`).not.toMatch(/Pedir orçamento|Como vai funcionar|A partir de R\$/);
  });
});

describe('services pages invented numbers', () => {
  it('allowlists published offer figures and rejects other amounts', async () => {
    const container = await AstroContainer.create();
    const pages = [
      await (
        await container.renderToResponse(Services, { request: new Request('https://nandomoreira.dev/servicos') })
      ).text(),
      await (
        await container.renderToResponse(EnServices, { request: new Request('https://nandomoreira.dev/en/services') })
      ).text(),
      await (
        await container.renderToResponse(Detail, {
          params: { slug: 'auditoria-apps-ia' },
          request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
        })
      ).text(),
      await (
        await container.renderToResponse(EnDetail, {
          params: { slug: 'ai-app-audit' },
          request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
        })
      ).text(),
    ];
    for (const html of pages) {
      const visible = visibleText(html);
      expect(inventedNumbersIn(visible)).toEqual([]);
      expect(inventedNumbersIn(`${visible} R$ 800`)).toContain('brl amount');
      expect(inventedNumbersIn(`${visible} 99%`)).toContain('percentage');
    }
  });
});
