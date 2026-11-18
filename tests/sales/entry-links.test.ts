import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Services from '../../src/components/home/Services.astro';
import Contato from '../../src/pages/contato.astro';

describe('entry points to the sales landing', () => {
  it('links from the home services section, without a second primary CTA', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Services, {
      props: { services: [], projects: [] },
    });
    expect(html).toContain('href="/servicos"');
    expect(html).toContain('Para o seu negócio');
    expect(html).not.toContain('bg-primary');
  });

  it.each([
    ['pt-BR', 'servicos/auditoria-apps-ia'],
    ['en', 'en/services/ai-app-audit'],
  ] as const)('links straight to the audit offer from the %s home', async (locale, path) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Services, {
      props: { services: [], projects: [], locale },
      request: new Request('https://nandomoreira.dev/'),
    });
    expect(html).toContain(`href="/${path}"`);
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
    const home = await container.renderToString(Services, {
      props: { services: [], projects: [] },
      request: new Request(from),
    });
    const contato = await container.renderToString(Contato, { request: new Request(`${from}contato`) });
    expect(home).toContain(`href="${to}"`);
    expect(contato).toContain(`href="${to}"`);
  });
});
