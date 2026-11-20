import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SalesHero from '../../src/components/sales/SalesHero.astro';
import Detail from '../../src/pages/servicos/[slug].astro';
import Landing from '../../src/pages/servicos/index.astro';

const cards = (html: string) =>
  [...html.matchAll(/<[^>]*\bclass="([^"]*)"[^>]*>/g)]
    .filter(match => !match[0].includes('data-hero-art'))
    .map(match => match[1]!)
    .filter(
      cls =>
        /(?:^|\s)border(?:\s|$)/.test(cls) && /\bborder-border(?!-)\b/.test(cls) && /\bbg-surface(?!-)\b/.test(cls),
    );

describe('card hover on the sales pages', () => {
  it('keeps the unpublished service cards visually static on the hub', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Landing, {
      request: new Request('https://nandomoreira.dev/servicos'),
    });
    const section = html.match(/<section id="servicos"[\s\S]*?<\/section>/)?.[0] ?? '';
    const list = cards(section);
    expect(list).toHaveLength(4);
    for (const card of list) {
      expect(card, card).not.toMatch(/hover:|focus-visible:|cursor-pointer/);
    }
  });

  it('softens the audit detail card borders on hover', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(Detail, {
      params: { slug: 'auditoria-apps-ia' },
      request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
    });
    // The standard closing CTA card (A-02) is static on every page, so the check stops before it.
    const list = cards(html.slice(0, html.indexOf('aria-labelledby="orcamento-heading"')));
    expect(list.length).toBeGreaterThanOrEqual(6);
    for (const card of list) {
      expect(card, card).toContain('hover:border-border-strong');
      expect(card, card).toContain('transition-[border-color]');
    }
  });

  it.each([
    ['/servicos', Landing, {}],
    ['/servicos/auditoria-apps-ia', Detail, { slug: 'auditoria-apps-ia' }],
  ])('%s has no noop hover on already-strong borders', async (path, page, params) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(page as never, {
      params,
      request: new Request(`https://nandomoreira.dev${path}`),
    });
    const strongWithHover = [...html.matchAll(/class="([^"]*)"/g)]
      .map(match => match[1]!)
      .filter(cls => {
        const tokens = cls.split(/\s+/);
        return tokens.includes('border-border-strong') && tokens.includes('hover:border-border-strong');
      });
    expect(strongWithHover).toEqual([]);
  });

  it('keeps the hero frame still and lifts only the windows inside it', async () => {
    const html = await (await AstroContainer.create()).renderToString(SalesHero);
    const frame = html.match(/<div[^>]*data-hero-art[^>]*>/)?.[0] ?? '';
    expect(frame).not.toBe('');
    expect(frame).not.toContain('hover:border');
    const start = html.indexOf('data-hero-art');
    const art = html.slice(start, html.indexOf('</section>', start));
    expect(art.match(/hover:border-(border-strong|primary)/g)).toHaveLength(3);
  });
});
