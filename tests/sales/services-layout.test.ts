import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ProcessColumns from '../../src/components/sales/ProcessColumns.astro';
import StageStepper from '../../src/components/sales/StageStepper.astro';
import { closingCta } from '../../src/lib/catalog/closing-cta';
import { detailFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { renderAudit, section } from '../helpers/services-pages-render';

const render = async (component: Parameters<AstroContainer['renderToString']>[0], props: Record<string, unknown>) =>
  (await AstroContainer.create()).renderToString(component, { props });

const arrowTags = (html: string) => html.match(/<[^>]*data-step-arrow[^>]*>/g) ?? [];

describe('process columns look', () => {
  it('uses a subtle amber header and gives each arrow its own column', async () => {
    const { method } = salesCopy('pt-BR').hub;
    const html = await render(ProcessColumns, { steps: method.steps, stageLabel: method.stageLabel });
    const header = html.match(/<div[^>]*data-step-header[^>]*>/g) ?? [];
    expect(header).toHaveLength(method.steps.length);
    for (const tag of header) {
      expect(tag).toContain('bg-primary/10');
      expect(tag).toContain('border-primary/30');
      expect(tag).toContain('text-primary');
      expect(tag).not.toMatch(/\bbg-primary\s/);
      expect(tag).not.toContain('text-primary-foreground');
    }
    const arrows = arrowTags(html);
    expect(arrows).toHaveLength(method.steps.length - 1);
    for (const arrow of arrows) {
      expect(arrow).toMatch(/^<li\b/);
      expect(arrow).toContain('aria-hidden="true"');
      expect(arrow).toContain('lg:w-12');
      expect(arrow).not.toContain('absolute');
    }
  });
});

describe('stage stepper arrows', () => {
  it('gives each stepper arrow its own column with real space', async () => {
    const stages = detailFor('auditoria-apps-ia')!.detail.stages!;
    const html = await render(StageStepper, { stages, stageLabel: 'Etapa', idPrefix: 'test-stage' });
    const arrows = arrowTags(html);
    expect(arrows).toHaveLength(stages.length - 1);
    for (const arrow of arrows) {
      expect(arrow).toContain('aria-hidden="true"');
      expect(arrow).toContain('md:w-12');
      expect(arrow).not.toContain('absolute');
    }
    expect(html).toContain('md:flex-row');
  });
});

const containerDiv = /^<section[^>]*>\s*<div class="[^"]*\bmx-auto\b[^"]*\bmax-w-page\b[^"]*\bpx-lg\b[^"]*\bpy-2xl\b[^"]*\blg:py-3xl\b/;
const order = [
  'detail-title',
  'symptoms',
  'assessment',
  'audit-process',
  'audit-stages',
  'audit-receives',
  'audit-potential',
  'audit-excluded',
  'audit-about',
];

describe('audit page layout', () => {
  it.each(['pt-BR', 'en'] as const)('renders full-bleed sections with the hub container (%s)', async locale => {
    const html = await renderAudit(locale);
    const article = html.match(/<article[^>]*>/)?.[0] ?? '';
    expect(article).not.toBe('');
    expect(article).not.toContain('max-w-page');
    const surfaces = order.map(id => {
      const block = section(html, id);
      expect(block, id).toMatch(containerDiv);
      const open = block.match(/^<section[^>]*>/)?.[0] ?? '';
      expect(open, id).not.toMatch(/\bpx-lg\b/);
      return /\bbg-surface\b/.test(open);
    });
    surfaces.slice(1).forEach((value, index) => expect(value, order[index + 1]).not.toBe(surfaces[index]));
  });

  it.each(['pt-BR', 'en'] as const)('reuses the hub FAQ list (%s)', async locale => {
    const html = await renderAudit(locale);
    const faq = html.match(/<section id="audit-faq"[\s\S]*?<\/section>/)?.[0] ?? '';
    const { detail } = detailFor(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale)!;
    expect(faq).toContain(salesCopy(locale).detail.faq);
    expect(faq.match(/<details/g) ?? []).toHaveLength(detail.faq.length);
    for (const summary of faq.match(/<summary[^>]*>/g) ?? []) expect(summary).toContain('list-none');
    expect(faq).toContain('group-open:rotate-180');
    expect(faq).toMatch(/max-w-narrow/);
  });

  it.each(['pt-BR', 'en'] as const)('closes with the standard CTA card for the audit (%s)', async locale => {
    const html = await renderAudit(locale);
    const copy = closingCta('audit', locale);
    expect(html).toMatch(
      /<div class="mx-auto w-full max-w-page px-lg"[^>]*><section class="[^"]*my-3xl[^"]*" aria-labelledby="orcamento-heading">/,
    );
    const card = html.match(/<section[^>]*aria-labelledby="orcamento-heading"[\s\S]*?<\/section>/)?.[0] ?? '';
    expect(card).toContain(copy.title);
    expect(card).toMatch(/<button[^>]*command="show-modal"[^>]*commandfor="quote-dialog"[^>]*data-quote-service="ai-app-audit"|<button[^>]*data-quote-service="ai-app-audit"[^>]*/);
    expect(card).not.toContain('href="/contato"');
    if (locale === 'en') expect(ptLeftovers(card)).toEqual([]);
  });

  it('keeps the sticky diagnosis CTA on mobile only', async () => {
    const html = await renderAudit();
    const sticky = html.match(/<div class="[^"]*" data-detail-cta[^>]*>/)?.[0] ?? '';
    expect(sticky).toContain('sticky');
    expect(sticky).toContain('md:hidden');
    expect(sticky).not.toContain('md:static');
  });
});

describe('audit scope and author sections', () => {
  it.each(['pt-BR', 'en'] as const)('shows each excluded item as an icon card with the reason (%s)', async locale => {
    const html = await renderAudit(locale);
    const { detail } = detailFor(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale)!;
    const block = section(html, 'audit-excluded');
    const excluded = detail.excluded ?? [];
    expect(excluded.length).toBeGreaterThan(0);
    expect(block).not.toContain('list-disc');
    const cards = block.match(/<li[^>]*data-excluded-item[^>]*>[\s\S]*?<\/li>/g) ?? [];
    expect(cards).toHaveLength(excluded.length);
    cards.forEach((card, index) => {
      const item = excluded[index]!;
      expect(card).toMatch(/<li[^>]*rounded-md[^>]*border border-border/);
      expect(card).toContain(`data-icon="${item.icon}"`);
      expect(card).toMatch(new RegExp(`<h3[^>]*>${item.title}</h3>`));
      expect(card).toContain(item.text);
      expect(card).toContain(salesCopy(locale).detail.excludedTag);
    });
    expect(block).toMatch(/md:grid-cols-3/);
    if (locale === 'en') expect(ptLeftovers(block)).toEqual([]);
  });

  it.each(['pt-BR', 'en'] as const)('puts the author photo on the right of who handles the work (%s)', async locale => {
    const html = await renderAudit(locale);
    const copy = salesCopy(locale);
    const block = section(html, 'audit-about');
    expect(block).toMatch(/<div class="[^"]*\bgrid\b[^"]*\bmd:grid-cols-\[[^"]*"/);
    const img = block.match(/<img[^>]*data-about-photo[^>]*>/)?.[0] ?? '';
    expect(img).toContain('src="/servicos/fernando.webp"');
    expect(img).toContain(`alt="${copy.about.photoAlt}"`);
    expect(img).toMatch(/rounded-md/);
    expect(img).toMatch(/border border-primary/);
    expect(img).toContain('loading="lazy"');
    expect(block.indexOf(copy.detail.rpiLink)).toBeGreaterThan(-1);
    expect(block.indexOf(copy.detail.rpiLink)).toBeLessThan(block.indexOf('data-about-photo'));
    expect(block).toContain(`href="${copy.detail.rpiHref}"`);
  });
});
