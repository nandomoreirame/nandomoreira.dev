import { existsSync, readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import BaseLayout from '../../src/layouts/BaseLayout.astro';

describe('language suggestion removed', () => {
  it('no longer ships the LanguageSuggestion component', () => {
    expect(existsSync('src/components/layout/LanguageSuggestion.astro')).toBe(false);
  });

  it('keeps the site chrome free of the suggestion banner', async () => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(BaseLayout, {
      props: { title: 'T', description: 'D', locale: 'en' },
      request: new Request('https://nandomoreira.dev/en'),
    });
    expect(html).not.toContain('data-lang-suggest');
    expect(html).not.toContain('data-lang-dismiss');
  });

  it('drops the reveal script from SiteControls', () => {
    const script = readFileSync('src/components/layout/SiteControls.astro', 'utf8');
    expect(script).not.toContain('data-lang-suggest');
    expect(script).not.toContain('lang-suggest');
  });
});
