import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Services from '../../src/components/home/Services.astro';
import Contato from '../../src/pages/contato.astro';

describe('entry points to the sales landing', () => {
  it.each(['pt-BR', 'en'] as const)('keeps sales links out of the %s home service cards section', async locale => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Services, {
      props: { services: [], projects: [], locale },
    });
    expect(html).not.toMatch(/href="\/(?:servicos|en\/services)(?:\/|")/);
  });

  it('links from /contato', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Contato, {
      request: new Request('https://nandomoreira.dev/contato'),
    });
    expect(html).toContain('href="/servicos"');
  });

  it.each([
    ['http://localhost:4321/', '/servicos'],
    ['https://site.home.nandomoreira.me/', '/servicos'],
  ])('links from %s to the local services path', async (from, to) => {
    const container = await AstroContainer.create();
    const contato = await container.renderToString(Contato, { request: new Request(`${from}contato`) });
    expect(contato).toContain(`href="${to}"`);
  });
});
