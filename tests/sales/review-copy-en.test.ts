import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, it } from 'vitest';
import StepsTimeline from '../../src/components/sales/StepsTimeline.astro';
import { visibleText } from '../helpers/pt-leftovers';

it('localizes the compact process header', async () => {
  const html = await (
    await AstroContainer.create()
  ).renderToString(StepsTimeline, {
    props: { locale: 'en', variant: 'compact' },
  });
  expect(html).toContain('Transparent process');
  expect(html).toContain('How we work, in 7 steps');
  expect(visibleText(html)).not.toMatch(/Metodologia|Como vamos fazer|etapas/);
});
