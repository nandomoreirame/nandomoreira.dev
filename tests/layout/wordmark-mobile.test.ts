import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Wordmark from '../../src/components/layout/Wordmark.astro';

const render = async () =>
  (await AstroContainer.create()).renderToString(Wordmark, { props: { name: 'nandomoreira.dev', accent: 'moreira' } });

describe('Wordmark on mobile', () => {
  it('shows ndm.dev below lg, with only the m in the accent colour', async () => {
    const html = await render();
    expect(html).toMatch(/<span class="lg:hidden">nd<span class="text-primary">m<\/span>\.dev<\/span>/);
  });

  it('keeps the full brand from lg up', async () => {
    const html = await render();
    expect(html).toMatch(/<span class="max-lg:hidden">nando<span class="text-primary">moreira<\/span>\.dev<\/span>/);
  });
});
