import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import SiteNav from '../../src/components/layout/SiteNav.astro';
import { messagesFor } from '../../src/lib/i18n/messages';
import { servicesFor } from '../../src/lib/sales/catalog';

const render = async (locale: 'pt-BR' | 'en' = 'pt-BR') =>
  (await AstroContainer.create()).renderToString(SiteNav, { props: { locale, hasPosts: true } });

const desktop = (html: string) => html.slice(0, html.indexOf('id="site-menu"'));
/** The Services item, from its own tag up to the next top-level menu item. */
const dropdown = (html: string) => {
  const nav = desktop(html);
  const start = nav.indexOf('data-nav-dropdown');
  if (start < 0) return '';
  const end = nav.indexOf('<li class="flex items-center gap-xs lg:gap-sm"', start);
  return nav.slice(start, end < 0 ? undefined : end);
};

describe('services dropdown in the main menu', () => {
  it('opens under Services with every service page and the hub', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const block = dropdown(await render(locale));
      const services = servicesFor(locale).filter(service => service.href);
      expect(services).toHaveLength(5);
      expect(block, locale).toContain('data-nav-panel');
      for (const service of services) {
        expect(block).toContain(`href="${service.href}"`);
        expect(block).toContain(service.title);
      }
      expect(block).toContain(messagesFor(locale).nav.allServices);
      expect(block).toContain(`href="${locale === 'en' ? '/en/services' : '/servicos'}"`);
    }
  });

  it('lists what the client receives in the featured audit card, without the long summary', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const block = dropdown(await render(locale));
      const [audit] = servicesFor(locale);
      for (const item of audit.receives.slice(0, 3)) expect(block, locale).toContain(item);
      expect(block).not.toContain(audit.summary);
    }
  });

  it('keeps the Services link itself pointing to the hub', async () => {
    const block = dropdown(await render());
    expect(block).toMatch(/<a[^>]*href="\/servicos"[^>]*aria-haspopup="true"|<a[^>]*aria-haspopup="true"[^>]*href="\/servicos"/);
  });

  it('opens with CSS alone and animates both ways, still for reduced motion', async () => {
    expect(desktop(await render())).not.toContain('<script');
    const css = readFileSync('src/components/layout/SiteNav.astro', 'utf8').match(/<style>[\s\S]*?<\/style>/)?.[0] ?? '';
    expect(css).toMatch(/:hover/);
    expect(css).toMatch(/:focus-within/);
    expect(css).toMatch(/transition/);
    expect(css).toMatch(/visibility/);
    expect(css).toMatch(/prefers-reduced-motion/);
  });

  it('leaves the mobile menu as a flat list', async () => {
    const html = await render();
    const mobile = html.slice(html.indexOf('id="site-menu"'));
    expect(mobile).not.toContain('data-nav-panel');
  });
});
