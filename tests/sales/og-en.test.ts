import { describe, expect, it } from 'vitest';
import { AI_APP_AUDIT_EN } from '../../src/lib/audit/offer';
import { englishOgPages } from '../../src/lib/og/pages';
import { salesCopy } from '../../src/lib/sales/copy';

describe('English sales share cards', () => {
  it('includes the services hub and the AI app audit sub-page with translated titles', async () => {
    const pages = await englishOgPages(true);
    expect(pages.find(page => page.key === 'en/services')).toMatchObject({
      eyebrow: 'Services',
      title: salesCopy('en').hub.hero.title,
    });
    expect(pages.find(page => page.key === 'en/services/ai-app-audit')).toMatchObject({
      title: AI_APP_AUDIT_EN.title,
      eyebrow: 'Services',
    });
    expect(await englishOgPages(false)).toEqual([]);
  });
});
