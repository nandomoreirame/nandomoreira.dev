import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import EnglishServices from '../../src/pages/en/services/index.astro';
import Services from '../../src/pages/servicos/index.astro';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { servicesFor } from '../../src/lib/sales/catalog';
import { renderHub } from '../helpers/services-pages-render';
import { ptLeftovers } from '../helpers/pt-leftovers';

const ORDER = [
  'hero-title',
  'destaque-auditoria-title',
  'servicos-title',
  'metodo-title',
  'provas-title',
  'duvidas-title',
  'orcamento-heading',
];

describe('Services hub page', () => {
  it('renders /servicos and /en/services with the hub sections in order', async () => {
    const container = await AstroContainer.create();
    const ptHtml = await container.renderToString(Services, {
      request: new Request('https://nandomoreira.dev/servicos'),
    });
    const positions = ORDER.map(id => ptHtml.indexOf(`id="${id}"`));
    expect(positions.every(p => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(ptHtml.match(/<h1\b/g)).toHaveLength(1);
    expect(ptHtml).not.toContain('data-live-bar');
    expect(ptHtml).toContain('rel="canonical" href="https://nandomoreira.dev/servicos"');
    expect(ptHtml).toContain('href="/servicos/auditoria-apps-ia"');
    expect(ptHtml).toContain('commandfor="quote-dialog"');
    expect(ptHtml).toContain('data-quote-service="web-product"');
    const ptCards = ptHtml.match(/<section id="servicos"[\s\S]*?<\/section>/)?.[0] ?? '';
    expect(ptCards).not.toContain('Ver o trabalho que prova');
    expect(ptCards).not.toContain('/portfolio/operations-console');
    const ptProofs = ptHtml.match(/<section[^>]*aria-labelledby="provas-title"[\s\S]*?<\/section>/)?.[0] ?? '';
    expect(ptProofs).toContain('/portfolio/operations-console');
    expect(ptProofs).toContain('/portfolio/financial-normalization');
    expect(ptProofs).toContain('/portfolio/ai-dev-framework');
    expect(ptProofs).toContain('/portfolio/encantos-brincantes');

    const enHtml = await container.renderToString(EnglishServices, {
      request: new Request('https://nandomoreira.dev/en/services'),
    });
    expect(ORDER.every(id => enHtml.includes(`id="${id}"`))).toBe(true);
    expect(enHtml).toContain('href="/en/services/ai-app-audit"');
    const cards = enHtml.match(/<section id="servicos"[\s\S]*?<\/section>/)?.[0] ?? '';
    expect(cards).not.toContain('See the work that proves it');
    expect(cards).not.toContain('Ver o trabalho que prova');
    expect(cards).not.toContain('/en/portfolio/operations-console');
    const enProofs = enHtml.match(/<section[^>]*aria-labelledby="provas-title"[\s\S]*?<\/section>/)?.[0] ?? '';
    expect(enProofs).toContain('/en/portfolio/operations-console');
    expect(ptLeftovers(enHtml)).toEqual([]);
  });

  it.each([
    ['/servicos', Services],
    ['/en/services', EnglishServices],
  ] as const)('renders the interactive hero art and uses the site corner stack on %s', async (path, page) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(page, {
      request: new Request(`https://nandomoreira.dev${path}`),
    });
    const hero = html.match(/<section[^>]*aria-labelledby="hero-title"[\s\S]*?<\/section>/)?.[0];
    expect(hero).toContain('data-parallax-root');
    expect(hero).toContain('data-hero-art');
    expect(hero).toContain('data-parallax');
    expect(html).toContain('data-corner-actions');
    expect(html).toContain('data-back-to-top');
    expect(html).not.toContain('bg-whatsapp');
    expect(html).not.toMatch(/<a[^>]*href="#topo"/);
    expect(html).toContain('data-command-palette');
  });

  it.each([
    ['/servicos', Services],
    ['/en/services', EnglishServices],
  ] as const)('keeps the final quote card inside the page container on %s', async (path, page) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(page, {
      request: new Request(`https://nandomoreira.dev${path}`),
    });
    expect(html).toMatch(
      /<div class="mx-auto w-full max-w-page px-lg md:px-20 lg:px-40"><section class="[^"]*\bmy-3xl\b[^"]*" aria-labelledby="orcamento-heading">/,
    );
  });

  it.each([
    ['/servicos', Services],
    ['/en/services', EnglishServices],
  ] as const)('shows no invented figure on %s', async (path, page) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(page, {
      request: new Request(`https://nandomoreira.dev${path}`),
    });
    expect(inventedNumbersIn(visibleText(html))).toEqual([]);
  });

  it('shows the dialog result after a quote submission', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Services, {
      request: new Request('https://nandomoreira.dev/servicos?orcamento=ok'),
    });
    expect(html).toMatch(/<dialog[^>]*id="quote-dialog"[^>]*open/);
  });
});

it('links every hub card to its detail page', async () => {
  for (const locale of ['pt-BR', 'en'] as const) {
    const html = await renderHub(locale);
    for (const service of servicesFor(locale)) {
      expect(service.href).toBeTruthy();
      expect(html).toContain(`href="${service.href}"`);
    }
  }
});
