import { describe, expect, it } from 'vitest';
import { renderHub, section } from '../helpers/services-pages-render';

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
