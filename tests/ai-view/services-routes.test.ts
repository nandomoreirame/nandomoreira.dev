import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import type { APIContext } from 'astro';
import { describe, expect, it } from 'vitest';
import { GET as ptMarkdown } from '../../src/pages/servicos/[slug].md.ts';
import { GET as enMarkdown } from '../../src/pages/en/services/[slug].md.ts';
import PtHubAi from '../../src/pages/servicos/ia.astro';
import EnHubAi from '../../src/pages/en/services/ia.astro';
import { salesCopy } from '../../src/lib/sales/copy';

const site = new URL('https://nandomoreira.dev');
const call = (handler: typeof ptMarkdown, slug: string) =>
  handler({ params: { slug }, site } as unknown as APIContext);

describe('services AI view routes beat the SSR detail route', () => {
  it('serves each detail as markdown with a canonical link to the human page', async () => {
    for (const [handler, slug, human] of [
      [ptMarkdown, 'sistemas-web', '/servicos/sistemas-web'],
      [enMarkdown, 'web-systems', '/en/services/web-systems'],
    ] as const) {
      const response = await call(handler, slug);
      expect(response.status, slug).toBe(200);
      expect(response.headers.get('content-type')).toBe('text/markdown; charset=utf-8');
      expect(response.headers.get('link')).toBe(`<https://nandomoreira.dev${human}>; rel="canonical"`);
      expect(await response.text()).toContain(`url: https://nandomoreira.dev${human}`);
    }
  });

  it('answers 404 for an unknown service markdown', async () => {
    expect((await call(ptMarkdown, 'nao-existe')).status).toBe(404);
    expect((await call(enMarkdown, 'missing')).status).toBe(404);
  });

  it('renders the hub AI view at /servicos/ia and /en/services/ia', async () => {
    const container = await AstroContainer.create();
    for (const [Page, url, locale] of [
      [PtHubAi, 'https://nandomoreira.dev/servicos/ia', 'pt-BR'],
      [EnHubAi, 'https://nandomoreira.dev/en/services/ia', 'en'],
    ] as const) {
      const response = await container.renderToResponse(Page, { request: new Request(url) });
      expect(response.status, url).toBe(200);
      const html = await response.text();
      expect(html).toContain(salesCopy(locale).hub.title);
      expect(html).toContain('noindex');
    }
  });
});
