import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import BackToTop from '../../src/components/layout/BackToTop.astro';
import LiveBar from '../../src/components/layout/LiveBar.astro';
import { ptLeftovers } from '../helpers/pt-leftovers';

describe('live bar and back-to-top in English', () => {
  it('shows the audit before the other offers in English', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(LiveBar, {
      props: { locale: 'en' },
      request: new Request('https://nandomoreira.dev/en'),
    });

    expect(html).not.toMatch(/data-live-bar[^>]*\s+hidden(?=\s|=|>)/);
    expect(html).toContain('AVAILABLE: I’m available for new projects');
    expect(html).toContain(
      'WEBSITES AND STORES: Websites, landing pages and online stores with a timeline in the proposal',
    );
    expect(html).not.toMatch(/online store live in 5 business days/i);
    expect(html.indexOf('href="/en/services/ai-app-audit"')).toBeLessThan(html.indexOf('href="/en/contact"'));
    expect(html).toContain('AUDIT: Security and quality assessment for AI-built apps');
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
