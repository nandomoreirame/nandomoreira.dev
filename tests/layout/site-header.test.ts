import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SiteHeader from '../../src/components/layout/SiteHeader.astro';

const render = async (props: Record<string, unknown> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(SiteHeader, {
    props: { name: 'Fernando Moreira Costa', ...props },
  });
};

describe('SiteHeader', () => {
  it('is a banner landmark wrapping the navigation', async () => {
    const html = await render();

    expect(html).toContain('<header');
    expect(html).toContain('<nav');
  });

  it('shows the profile name as the wordmark, linked to the home page', async () => {
    const html = await render();

    expect(html).toContain('Fernando Moreira Costa');
    expect(html).toMatch(/<a[^>]*href="\/"[^>]*>[\s\S]*?Fernando Moreira Costa[\s\S]*?<\/a>/);
  });

  it('paints the accent of the brand in the primary colour, keeping the text whole', async () => {
    const html = await render({ name: 'nandomoreira.dev', accent: 'moreira' });
    const link = html.match(/<a[^>]*href="\/"[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';

    expect(link).toMatch(/<span class="text-primary">moreira<\/span>/);
    // The full brand (from lg up) stays one unbroken text; ndm.dev is the narrow-screen copy.
    const full = link.match(/<span class="max-lg:hidden">[\s\S]*?\.dev<\/span>/)?.[0] ?? '';
    expect(full.replace(/<[^>]+>/g, '').replace(/\s+/g, '')).toBe('nandomoreira.dev');
  });

  it('opens the wordmark with the brand mark, hidden from screen readers and without a status dot', async () => {
    const html = await render({ name: 'nandomoreira.dev', accent: 'moreira' });
    const links = html.match(/<a[^>]*href="\/"[^>]*>[\s\S]*?<\/a>/g) ?? [];

    // Desktop wordmark and the copy inside the mobile menu.
    expect(links.length).toBe(2);
    for (const link of links) {
      expect(link).toMatch(/<img[^>]*src="\/brand-mark\.png"[^>]*alt=""/);
      expect(link).not.toContain('data-status-dot');
      expect(link.indexOf('brand-mark')).toBeLessThan(link.indexOf('nando'));
    }
  });

  it('sets the wordmark in the mono face, like a prompt', async () => {
    const html = await render({ name: 'nandomoreira.dev' });
    const link = html.match(/<a[^>]*href="\/"[^>]*>/)?.[0] ?? '';

    expect(link).toContain('font-mono');
    expect(link).not.toContain('font-serif');
  });

  it.each([
    ['pt-BR', '/curriculo', 'Currículo'],
    ['en', '/en/resume', 'Resume'],
  ] as const)('shows the localized resume link (%s) with a file icon in the header', async (locale, href, label) => {
    const html = await render({ locale });
    const pill = html.match(new RegExp(`<a[^>]*href="${href}"[^>]*data-header-resume[^>]*>[\\s\\S]*?<\\/a>`))?.[0] ?? '';
    const tag = pill.match(/<a[^>]*>/)?.[0] ?? '';

    expect(pill).toContain(`aria-label="${label}"`);
    expect(pill).toContain(`>${label}</span>`);
    expect(pill).toContain('data-icon="lucide:file-text"');
    expect(pill).not.toContain('data-status-dot');
    expect(pill).not.toContain('•');
    expect(tag).toMatch(/class="[^"]*\binline-flex\b/);
    expect(tag).not.toMatch(/\bhidden\b/);
    // No auto margin: the header row distributes its controls at narrow widths.
    expect(tag).not.toContain('ml-auto');
  });

  it('keeps the menu toggle after the resume link below md', async () => {
    const html = await render();
    expect(html).toMatch(
      /<div[^>]*class="[^"]*\bmax-md:order-last\b[^"]*"[^>]*>\s*<button[^>]*popovertarget="site-menu"/,
    );
  });

  it('shows the resume link without availability data', async () => {
    const html = await render();
    expect(html).toContain('data-header-resume');
    expect(html).toContain('data-menu-resume');
  });

  it('places the wordmark before the navigation, so it reads on the left', async () => {
    const html = await render();

    expect(html.indexOf('Fernando Moreira Costa')).toBeLessThan(html.indexOf('<nav'));
  });

  it('keeps the logo and menu together and pushes the controls to the right from md', async () => {
    const html = await render();
    const controls = html.indexOf('data-header-actions');
    expect(html.indexOf('contents md:flex md:items-center md:gap-lg')).toBeLessThan(html.indexOf('<nav'));
    expect(controls).toBeGreaterThan(html.indexOf('<nav'));
    expect(html.indexOf('data-header-resume')).toBeGreaterThan(controls);
  });

  it('keeps the logo left and groups mobile controls on the right', async () => {
    const html = await render();
    const row = html.match(/<header[\s\S]*?<div([^>]*)>[\s\S]*?href="\/"/)?.[1] ?? '';

    expect(row).toMatch(/\bflex\b/);
    expect(row).toMatch(/\bitems-center\b/);
    expect(row).not.toContain('justify-between');
    expect(row).not.toMatch(/\bflex-col\b/);
    expect(html).toMatch(/aria-label="Abrir menu"/);
    expect(html).toMatch(/class="[^"]*max-md:order-last max-md:ml-auto/);
  });

  it('caps its inner row at the frame token, keeping the hairline full-bleed and always on', async () => {
    const html = await render();

    // The border sits on <header>; the container lives on the row inside it, so
    // the rule spans the viewport while the content stays on the frame.
    expect(html).toMatch(/<header[^>]*\bborder-b\b[^>]*\bborder-border\b/);
    expect(html).not.toMatch(/<header[^>]*\bborder-transparent\b/);
    expect(html).toContain('max-w-frame');
  });

  // Since 2026-11-21 the switch is in the bar, right of the resume link.
  // The bar's toggle lives outside the menu; below md it hides and the menu's copy takes over.
  const barOf = (html: string) => html.slice(html.indexOf('</nav></div></div>'));

  it('carries the bar theme switch right of the resume link (theme-modes, REQ-004)', async () => {
    const html = await render();
    const bar = barOf(html);
    expect(bar.match(/<button[^>]*data-theme-toggle[^>]*>/g) ?? []).toHaveLength(1);
    const pill = bar.indexOf('data-header-resume');
    const toggle = bar.search(/<button[^>]*data-theme-toggle/);
    expect(pill).toBeGreaterThan(-1);
    expect(toggle).toBeGreaterThan(pill);
  });

  it('keeps the theme switch in the bar alongside the resume link', async () => {
    const html = await render();
    expect(barOf(html).match(/<button[^>]*data-theme-toggle[^>]*>/g) ?? []).toHaveLength(1);
  });

  it('keeps the language switch in the bar on every width and hides only the theme switch below md', async () => {
    const bar = barOf(await render());
    expect(bar.match(/<button[^>]*data-theme-toggle[^>]*>/)?.[0]).toContain('max-md:hidden');
    expect(bar.match(/<a[^>]*data-language-switch[^>]*>/)?.[0]).not.toContain('max-md:hidden');
  });

  it('uses the compact wrapped row below md', async () => {
    const row = (await render()).match(/<header[^>]*>\s*<div class="([^"]*)"/)?.[1] ?? '';
    expect(row).toContain('max-md:flex-wrap');
    expect(row).toContain('gap-xs');
    expect(row).toContain('md:gap-xs');
    expect(row).toContain('md:px-md');
  });

  it.each([
    ['pt-BR', '/servicos', '/sobre/agora', '/sobre/setup'],
    ['en', '/en/services', '/en/about/now', '/en/about/setup'],
  ] as const)('links to Services from both %s menus', async (locale, sales, now, setup) => {
    const html = await render({ locale });
    // Desktop link, the dropdown's "all services" link and the mobile link.
    expect(html.split(`href="${sales}"`)).toHaveLength(4);
    expect(html).not.toContain(`href="${now}"`);
    expect(html).not.toContain(`href="${setup}"`);
  });

  it('forwards the posts flag and the current route to the navigation', async () => {
    const html = await render({ hasPosts: true, current: '/portfolio' });

    expect(html).toContain('href="/posts"');
    expect(html).toContain('aria-current="page"');
  });
});

describe('AVAILABILITY_SHORT', () => {
  it('gives the header a one-word status per state', async () => {
    const { AVAILABILITY_SHORT } = await import('../../src/lib/layout/availability');
    expect(AVAILABILITY_SHORT).toEqual({ open: 'Disponível', limited: 'Limitado', closed: 'Indisponível' });
  });
});

describe('SiteHeader mobile menu', () => {
  it('keeps the resume link in the open menu, between the wordmark and the close button', async () => {
    const html = await render();
    const menu = html.slice(html.indexOf('id="site-menu"'));
    const row = menu.slice(0, menu.indexOf('aria-label="Fechar menu"'));
    const pill = row.match(/<a[^>]*data-menu-resume[^>]*>[\s\S]*?<\/a>/)?.[0] ?? '';

    expect(row.indexOf('href="/"')).toBeLessThan(row.indexOf('data-menu-resume'));
    expect(pill).toMatch(/href="\/curriculo"/);
    expect(pill).toContain('aria-label="Currículo"');
    expect(pill).toContain('data-icon="lucide:file-text"');
    expect(pill.match(/<a[^>]*>/)?.[0]).not.toContain('ml-auto');
    expect(pill).not.toContain('slot=');
  });

  it('shows the resume link in the menu even when availability is missing', async () => {
    expect(await render()).toContain('data-menu-resume');
  });
});

describe('SiteHeader mobile menu switches', () => {
  it('puts the theme switch after the resume link and leaves the language switch in the bar', async () => {
    const html = await render();
    const menu = html.slice(html.indexOf('id="site-menu"'));
    const row = menu.slice(0, menu.indexOf('aria-label="Fechar menu"'));
    expect(row).not.toContain('data-language-switch');
    expect(row.search(/<button[^>]*data-theme-toggle/)).toBeGreaterThan(row.indexOf('data-menu-resume'));
  });

  it('never squeezes the close button and wraps the menu row instead of overflowing', async () => {
    const html = await render();
    expect(html.match(/<button[^>]*aria-label="Fechar menu"[^>]*>/)?.[0]).toContain('shrink-0');
    const menuRow = html.match(/id="site-menu"[^>]*>\s*<div class="([^"]*)"/)?.[1] ?? '';
    expect(menuRow).toContain('flex-wrap');
    expect(menuRow).toContain('gap-xs');
    expect(menuRow).toContain('justify-between');
    const actions = html.match(/<div[^>]*data-menu-actions[^>]*>/)?.[0] ?? '';
    expect(actions).toContain('ml-auto');
    expect(actions).toContain('gap-md');
  });
});

describe('SiteHeader mobile touch targets', () => {
  it('gives mobile icon buttons 44px targets', async () => {
    const html = await render();
    for (const label of ['Abrir menu', 'Fechar menu']) {
      const button = html.match(new RegExp(`<button[^>]*aria-label="${label}"[^>]*>`))?.[0] ?? '';
      expect(button).toContain('h-11');
      expect(button).toContain('w-11');
      expect(button).not.toContain('size-11');
    }
    const menu = html.slice(html.indexOf('id="site-menu"'));
    const toggle = menu.match(/<button[^>]*data-theme-toggle[^>]*>/)?.[0] ?? '';
    expect(toggle).toContain('size-11');
    const language = html.match(/<a[^>]*data-language-switch[^>]*>/)?.[0] ?? '';
    expect(language).toContain('max-md:w-11');
    expect(language).toContain('max-md:justify-center');
    expect(language).toContain('lg:ml-0');
  });

  it('keeps space between the language switch and menu icon below md', async () => {
    const bar = (await render()).slice(
      (await render()).indexOf('</nav></div></div>'),
    );
    expect(bar.match(/<div[^>]*data-header-actions[^>]*>/)?.[0]).toContain('gap-sm');
  });
});

describe('ResumePill padding', () => {
  it('keeps 12px of side padding on narrow screens and 16px from sm', async () => {
    const tag =
      (await render()).match(/<a[^>]*data-header-resume[^>]*>/)?.[0] ?? '';
    expect(tag).toMatch(/\bpx-3\b/);
    expect(tag).toMatch(/\bsm:px-md\b/);
    expect(tag).toContain('max-md:min-h-11');
  });
});
