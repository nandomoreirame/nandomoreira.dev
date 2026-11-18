import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Services from '../../src/pages/servicos/index.astro';
import EnglishServices from '../../src/pages/en/services/index.astro';
import { salesRouting } from '../../src/lib/sales/host';

describe('services on the main site', () => {
  it.each([
    ['/servicos', Services, '/contato', 'Produto web completo'],
    ['/en/services', EnglishServices, '/en/contact', 'Complete web product'],
  ] as const)('renders %s in the main site layout', async (path, page, contact, service) => {
    const url = new URL(path, 'https://nandomoreira.dev');
    expect(salesRouting(url)).toBeUndefined();
    const html = await (await AstroContainer.create()).renderToString(page, { request: new Request(url) });
    expect(html).toContain('data-live-bar');
    expect(html).toContain(`rel="canonical" href="${url.href}"`);
    expect(html).toContain(`href="${contact}"`);
    expect(html).toContain(service);
    const situationLinks = [...html.matchAll(/href="#(servico-[a-z-]+)"/g)];
    expect(situationLinks).toHaveLength(6);
    for (const [, anchor] of situationLinks) expect(html).toContain(`id="${anchor}"`);
    expect(html).not.toContain('data-hero-art');
  });

  it('retains the sales landing on the sales host', async () => {
    const html = await (await AstroContainer.create()).renderToString(Services, {
      request: new Request('https://contrate.nandomoreira.dev/servicos'),
    });
    expect(html).toContain('data-hero-art');
  });
});
