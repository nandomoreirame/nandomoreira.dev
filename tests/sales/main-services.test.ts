import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Services from '../../src/pages/servicos/index.astro';
import EnglishServices from '../../src/pages/en/services/index.astro';
import { salesRouting } from '../../src/lib/sales/host';

describe('services on the main site', () => {
  it.each([
    ['/servicos', Services, '/contato', 'Produto web completo'],
    ['/en/services', EnglishServices, '/en/contact', 'Complete web product'],
  ] as const)('renders %s with the sales composition in the main layout', async (path, page, contact, service) => {
    const url = new URL(path, 'https://nandomoreira.dev');
    expect(salesRouting(url)).toBeUndefined();
    const html = await (await AstroContainer.create()).renderToString(page, { request: new Request(url) });
    expect(html).toContain('data-live-bar');
    expect(html).toContain(`rel="canonical" href="${url.href}"`);
    expect(html).toContain(`href="${contact}"`);
    expect(html).toContain(service);
    expect(html).toContain('data-hero-art');
    expect(html).toContain('data-parallax-root');
    const situationLinks = [...html.matchAll(/href="#(servico-[a-z-]+)"/g)];
    expect(situationLinks).toHaveLength(6);
    for (const [, anchor] of situationLinks) expect(html).toContain(`id="${anchor}"`);
    const order = [
      'hero-title',
      'situacao-title',
      'servicos-title',
      'etapas-full',
      'ferramentas-title',
      'projetos-title',
      'depoimentos-title',
      'trabalhos-title',
      'sobre-title',
      'duvidas-title',
      'orcamento-heading',
    ];
    const positions = order.map(id => html.indexOf(`id="${id}"`));
    expect(positions.every(position => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    expect(html).toContain('data-sales-cta');
    expect([...html.matchAll(/data-sales-cta/g)]).toHaveLength(3);
  });

  it('retains the sales landing form on the sales host', async () => {
    const html = await (await AstroContainer.create()).renderToString(Services, {
      request: new Request('https://contrate.nandomoreira.dev/servicos'),
    });
    expect(html).toContain('data-hero-art');
    expect(html).toContain('id="contato-title"');
    expect(html).toContain('href="#contato"');
  });
});
