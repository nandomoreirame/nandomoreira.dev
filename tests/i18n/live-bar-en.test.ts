import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import BackToTop from '../../src/components/layout/BackToTop.astro';
import LiveBar from '../../src/components/layout/LiveBar.astro';
import { ptLeftovers } from '../helpers/pt-leftovers';

describe('live bar and back-to-top in English', () => {
  it('LiveBar with locale en keeps the English offers hidden for now', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(LiveBar, {
      props: { locale: 'en' },
      request: new Request('https://nandomoreira.dev/en'),
    });

    expect(html).toMatch(/data-live-bar[^>]*\bhidden\b/);
    expect(html).toContain('AVAILABLE: I’m available for new projects');
    expect(html).toContain('WEBSITES AND STORES: Get your website or online store live in 5 business days');
    expect(html).toContain('AUDIT: Audit and repair for AI-built apps');
    expect(html).toContain('href="/en/contact"');
    expect(html).toContain('href="/en/services"');
    expect(html).toContain('href="/en/services/ai-app-audit"');
    expect(html).not.toContain('/api/live-bar');
    expect(ptLeftovers(html)).toEqual([]);
  });

  it('BackToTop in English names the control Back to top', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(BackToTop, {
      props: { locale: 'en' },
    });

    expect(html).toContain('aria-label="Back to top"');
    expect(ptLeftovers(html)).toEqual([]);
  });
});
