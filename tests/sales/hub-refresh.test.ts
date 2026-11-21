import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Testimonials from '../../src/components/sales/Testimonials.astro';
import { serviceAnchor, servicesFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import { testimonialsFor } from '../../src/lib/sales/proof';
import { renderHub } from '../helpers/services-pages-render';
import { existsSync } from 'node:fs';

const servicesSection = (html: string) => html.match(/<section id="servicos"[\s\S]*?<\/section>/)?.[0] ?? '';

describe('services hub refresh', () => {
  it('lists the five services in the home grid, the audit two columns wide', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await renderHub(locale);
      const block = servicesSection(html);
      const cards = [...block.matchAll(/<li[^>]*data-service-card[^>]*>/g)].map(match => match[0]);
      expect(cards).toHaveLength(5);
      expect(cards[0]).toMatch(/md:col-span-2/);
      expect(cards[0]).toMatch(/lg:col-span-2/);
      for (const card of cards.slice(1)) expect(card).not.toContain('col-span');
      for (const service of servicesFor(locale)) {
        expect(block).toContain(`id="${serviceAnchor(service.slug)}"`);
        expect(block).toContain(`href="${service.href}"`);
      }
      expect(html).not.toContain('id="destaque-auditoria-title"');
    }
  });

  it('lets the case art follow the pointer on the hub', async () => {
    const html = await renderHub('pt-BR');
    const arts = [...html.matchAll(/(<div[^>]*data-proof-art[^>]*>)\s*<svg/g)].map(match => match[1]);
    expect(arts.length).toBeGreaterThan(0);
    for (const art of arts) expect(art).toMatch(/\bdata-art\b/);
  });

  it('calls the proof sections Cases in both locales', () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const copy = salesCopy(locale);
      expect(copy.detail.proofs).toBe('Cases');
      expect(copy.hub.proofs.title).toBe('Cases');
    }
  });

  it('sets the testimonials as quotes, not cards, each with its own weight', async () => {
    const html = await (await AstroContainer.create()).renderToString(Testimonials, { props: { locale: 'pt-BR' } });
    const figures = [...html.matchAll(/<figure[^>]*>/g)].map(match => match[0]);
    expect(figures).toHaveLength(testimonialsFor('pt-BR').length);
    for (const figure of figures) {
      expect(figure).not.toMatch(/\brounded-md\b/);
      expect(figure).not.toMatch(/\bbg-surface\b/);
    }
    expect(figures[0]).toContain('data-testimonial-weight="lead"');
    for (const figure of figures.slice(1)) expect(figure).toContain('data-testimonial-weight="aside"');
  });

  it('shows each author photo beside the quote, decorative next to the name', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
    const html = await (await AstroContainer.create()).renderToString(Testimonials, { props: { locale } });
    for (const item of testimonialsFor(locale)) {
      expect(item.photo, item.name).toMatch(/^\/servicos\/depoimentos\/[a-z-]+\.webp$/);
      expect(existsSync(`public${item.photo}`), item.photo).toBe(true);
      const img = html.match(new RegExp(`<img[^>]*src="${item.photo}"[^>]*>`))?.[0] ?? '';
      expect(img, item.name).toContain('alt=""');
      expect(img).toMatch(/width="\d+"/);
      expect(img).toMatch(/height="\d+"/);
      expect(img).toContain('loading="lazy"');
    }
    }
  });
});
