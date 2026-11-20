import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { markdownForPath } from '../../src/lib/ai-view/registry';
import { buildAiIndex } from '../../src/lib/aeo/ai-index';
import { buildSitemap } from '../../src/lib/aeo/sitemap';
import { getProfile } from '../../src/lib/content';

const site = new URL('https://nandomoreira.dev');

describe('/sobre/agora machine surfaces', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('registers the AI view at /sobre/agora and /sobre/agora.md', async () => {
    const page = await markdownForPath(site, 'sobre/agora');

    expect(page?.humanPath).toBe('/sobre/agora');
    expect(page?.mdPath).toBe('/sobre/agora.md');
    expect(page?.markdown).toContain('title: Agora');
  });

  it('lists /sobre/agora in the sitemap and in the AI index', async () => {
    expect(buildSitemap({ site, projects: [] })).toContain('<loc>https://nandomoreira.dev/sobre/agora</loc>');

    const index = buildAiIndex({ site, profile: await getProfile(), projects: [], posts: [] });
    const pages = index.entries.filter(entry => entry.type === 'page');

    expect(pages).toContainEqual({
      type: 'page',
      url: 'https://nandomoreira.dev/sobre/agora',
      title: 'Now',
    });
  });

  it('keeps /sobre/agora on the client-js gate and the AEO route checks', () => {
    expect(readFileSync('tests/design-system/no-client-js.build-test.ts', 'utf8')).toContain("'/sobre/agora'");
    const script = readFileSync('scripts/verify-aeo-routes.sh', 'utf8');
    expect(script).toMatch(/check "\/sobre\/agora\.md"\s+"text\/markdown"\s+"title: Agora"/);
    expect(script).toMatch(/check "\/sobre\/agora\/ia"\s+"text\/html"\s+'name="robots" content="noindex"'/);
  });
});
