import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ProcessColumns from '../../src/components/sales/ProcessColumns.astro';
import { salesCopy } from '../../src/lib/sales/copy';
import { count, renderHub, section } from '../helpers/services-pages-render';

const renderColumns = async () => {
  const { method } = salesCopy('pt-BR').hub;
  const html = await (
    await AstroContainer.create()
  ).renderToString(ProcessColumns, {
    props: { steps: method.steps, stageLabel: method.stageLabel },
  });
  return { html, method };
};

describe('services adjustments', () => {
  it('keeps the hero art and the standard closing CTA card', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await renderHub(locale);
      const hero = section(html, 'hero-title');
      expect(hero).toContain('data-parallax-root');
      expect(hero).toContain('data-hero-art');
      expect(html).toMatch(
        /<div class="mx-auto w-full max-w-page px-lg"><section class="[^"]*my-3xl[^"]*" aria-labelledby="orcamento-heading">/,
      );
      expect(html).toMatch(/<button[^>]*command="show-modal"[^>]*commandfor="quote-dialog"/);
    }
  });
});

describe('process columns', () => {
  it('renders process columns with labels, points, summaries and arrows', async () => {
    const { html, method } = await renderColumns();
    expect(html).toMatch(/<ol[^>]*data-process-columns/);
    expect(count(html, /data-process-step/g)).toBe(method.steps.length);
    method.steps.forEach((step, index) => {
      expect(html).toContain(`${method.stageLabel} ${String(index + 1).padStart(2, '0')}`);
      expect(html).toContain(step.title);
      for (const point of step.points) expect(html).toContain(point);
      expect(html).toContain(step.summary);
    });
    expect(html).toContain('<svg');
  });

  it('stacks process columns below lg with decorative connectors', async () => {
    const { html, method } = await renderColumns();
    expect(html).toContain('lg:grid-cols-4');
    const arrows = html.match(/<[^>]*data-step-arrow[^>]*>/g) ?? [];
    expect(arrows).toHaveLength(method.steps.length - 1);
    for (const arrow of arrows) expect(arrow).toContain('aria-hidden="true"');
    expect(html).toContain('hidden lg:block');
    expect(html).toContain('lg:hidden');
  });
});
