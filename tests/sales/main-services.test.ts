import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import EnglishServices from '../../src/pages/en/services/index.astro';
import Services from '../../src/pages/servicos/index.astro';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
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
  it('renders /servicos and /en/services with the 7 hub sections', async () => {
    const container = await AstroContainer.create();
    const ptHtml = await container.renderToString(Services, {
      request: new Request('https://nandomoreira.dev/servicos'),
    });
    const positions = ORDER.map(id => ptHtml.indexOf(`id="${id}"`));
    expect(positions.every(p => p >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(ptHtml.match(/<h1\b/g)).toHaveLength(1);
    expect(ptHtml).toContain('data-live-bar');
    expect(ptHtml).toContain('rel="canonical" href="https://nandomoreira.dev/servicos"');
    expect(ptHtml).toContain('href="/servicos/auditoria-apps-ia"');
    expect(ptHtml).toContain('commandfor="quote-dialog"');
    expect(ptHtml).toContain('data-quote-service="web-product"');
    expect(ptHtml).toContain('/portfolio/bragstack');
    expect(ptHtml).toContain('/portfolio/financial-normalization');
    expect(ptHtml).toContain('/lab/amnesia-claude-code');
    expect(ptHtml).toContain('/portfolio/encantos-brincantes');

    const enHtml = await container.renderToString(EnglishServices, {
      request: new Request('https://nandomoreira.dev/en/services'),
    });
    expect(ORDER.every(id => enHtml.includes(`id="${id}"`))).toBe(true);
    expect(enHtml).toContain('href="/en/services/ai-app-audit"');
    const cards = enHtml.match(/<section id="servicos"[\s\S]*?<\/section>/)?.[0];
    expect(cards).toMatch(/<a href="\/en\/portfolio\/bragstack"[^>]*>See the work that proves it: Bragstack/i);
    expect(cards).not.toContain('Ver o trabalho que prova');
    expect(ptLeftovers(enHtml)).toEqual([]);
  });

  it.each([
    ['/servicos', Services],
    ['/en/services', EnglishServices],
  ] as const)('renders the hero artwork and a working back-to-top link on %s', async (path, page) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(page, {
      request: new Request(`https://nandomoreira.dev${path}`),
    });
    const hero = html.match(/<section[^>]*aria-labelledby="hero-title"[\s\S]*?<\/section>/)?.[0];
    expect(hero).toContain('id="topo"');
    expect(hero).toContain('data-parallax-root');
    expect(hero).toContain('data-hero-art');
    expect(html).toMatch(/<a[^>]*href="#topo"[^>]*aria-label="/);
    expect(html).toContain('data-command-palette');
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
