import { existsSync, readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SiteNav from '../../src/components/layout/SiteNav.astro';

const render = async (props: Record<string, unknown> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(SiteNav, { props });
};

describe('Agora navigation', () => {
  it('follows the main menu order with Services before Portfolio', async () => {
    const html = await render({ hasPosts: true });
    const desktop = html.slice(0, html.indexOf('id="site-menu"'));
    const order = ['/sobre', '/servicos', '/posts', '/portfolio', '/lab', '/mcp', '/contato'].map(path =>
      desktop.indexOf(`href="${path}"`),
    );
    expect(order.every(index => index >= 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('highlights the About section on the Now page', async () => {
    const html = await render({ current: '/sobre/agora', section: '/sobre', hasPosts: true });
    expect(html).toMatch(/<a[^>]*href="\/sobre"[^>]*aria-current="true"/);
  });

  it('redirects /agora to /sobre/agora from middleware, not from a page', () => {
    expect(readFileSync('src/lib/i18n/about-redirects.ts', 'utf8')).toContain("'/agora', '/sobre/agora'");
    expect(existsSync('src/pages/agora.astro')).toBe(false);
  });
});
