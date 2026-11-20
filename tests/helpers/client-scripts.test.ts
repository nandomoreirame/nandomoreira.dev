import { randomBytes } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { detailSlugs } from '../../src/lib/sales/catalog';
import { THEME_BOOT_BUDGET_BYTES, THEME_BOOT_SCRIPT } from '../../src/lib/theme/boot';
import {
  GISCUS_BUDGET_BYTES,
  GISCUS_MARKER,
  TURNSTILE_MARKER,
  PALETTE_BUDGET_BYTES,
  PALETTE_MARKER,
  STAGE_STEPPER_BUDGET_BYTES,
  STAGE_STEPPER_MARKER,
  STAGE_STEPPER_ROUTES,
  executableScripts,
  paletteChunkViolations,
  scriptViolations,
} from './client-scripts';

const SITE_CONTROLS = "document.querySelectorAll('[data-copied]')";
const PREVIEW = "document.querySelectorAll('[data-now-preview]')";
const GISCUS = `document.querySelector('[${GISCUS_MARKER}]')`;

describe('executableScripts', () => {
  it('ignores JSON-LD data blocks', () => {
    const html = '<script type="application/ld+json">{"@type":"Person"}</script>';
    expect(executableScripts(html)).toEqual([]);
  });

  it('returns inline scripts, which is how Astro ships a small component script', () => {
    expect(executableScripts(`<script type="module">${SITE_CONTROLS}</script>`)).toEqual([SITE_CONTROLS]);
  });

  it('reads an external script through the given reader', () => {
    const html = '<script type="module" src="/_astro/x.js"></script>';
    expect(executableScripts(html, () => SITE_CONTROLS)).toEqual([SITE_CONTROLS]);
  });
});

describe('scriptViolations', () => {
  it('accepts the shared site controls on the listings and on a case page', () => {
    expect(
      scriptViolations([
        { route: '/lab', scripts: [SITE_CONTROLS] },
        { route: '/portfolio/financial-normalization', scripts: [SITE_CONTROLS] },
      ]),
    ).toEqual([]);
  });

  it('rejects any other script, inline or not', () => {
    expect(scriptViolations([{ route: '/sobre', scripts: ['console.log(1)'] }])).toEqual([
      '/sobre: script outside the allowlist',
    ]);
  });

  it('accepts the shared site controls on every page, since it covers the whole site', () => {
    expect(
      scriptViolations([
        { route: '/', scripts: [SITE_CONTROLS] },
        { route: '/sobre', scripts: [SITE_CONTROLS] },
        { route: '/fluxo-rpi-claude-code-grok-codex', scripts: [SITE_CONTROLS] },
      ]),
    ).toEqual([]);
  });

  it('rejects the shared site controls above 2304 B gzip', () => {
    const bloated = `${SITE_CONTROLS};${randomBytes(3000).toString('hex')}`;
    const [violation] = scriptViolations([{ route: '/lab', scripts: [bloated] }]);
    expect(violation).toMatch(/^\/lab: shared controls script is \d+ B gzip, budget 2304$/);
  });

  it('accepts the shared site controls with the palette loader, up to 2304 B gzip', () => {
    // Random hex compresses to about half: ~3600 chars land near 1.9 KB gzip, above the old 1536.
    const loaded = `${SITE_CONTROLS};${randomBytes(1800).toString('hex')}`;
    expect(scriptViolations([{ route: '/lab', scripts: [loaded] }])).toEqual([]);
  });

  it('accepts the audio preview script on /sobre/agora and /en/about/now, beside the shared site controls', () => {
    expect(scriptViolations([{ route: '/sobre/agora', scripts: [SITE_CONTROLS, PREVIEW] }])).toEqual([]);
    expect(scriptViolations([{ route: '/en/about/now', scripts: [SITE_CONTROLS, PREVIEW] }])).toEqual([]);
  });

  it('rejects the audio preview script on any other page', () => {
    expect(scriptViolations([{ route: '/sobre', scripts: [SITE_CONTROLS, PREVIEW] }])).toEqual([
      '/sobre: audio preview outside /sobre/agora',
    ]);
  });

  it('rejects the audio preview above 1 KB gzip', () => {
    const bloated = `${PREVIEW};${randomBytes(3000).toString('hex')}`;
    const [violation] = scriptViolations([{ route: '/sobre/agora', scripts: [bloated] }]);
    expect(violation).toMatch(/^\/sobre\/agora: audio preview is \d+ B gzip, budget 1024$/);
  });

  it('rejects a script for the static announcement bar', () => {
    expect(scriptViolations([{ route: '/sobre', scripts: ["fetch('/api/live-bar')"] }])).toEqual([
      '/sobre: script outside the allowlist',
    ]);
  });

  it('accepts the giscus loader within budget and rejects a larger one', () => {
    expect(scriptViolations([{ route: '/um-post', scripts: [GISCUS] }])).toEqual([]);
    const bloated = `${GISCUS};${randomBytes(GISCUS_BUDGET_BYTES * 2).toString('base64')}`;
    const [violation] = scriptViolations([{ route: '/um-post', scripts: [bloated] }]);
    expect(violation).toMatch(new RegExp(`^/um-post: giscus loader is \\d+ B gzip, budget ${GISCUS_BUDGET_BYTES}$`));
  });

  it('accepts the Turnstile loader only from Cloudflare and within budget', () => {
    const tag = `src="https://challenges.cloudflare.com/turnstile/v0/api.js" ${TURNSTILE_MARKER}`;
    expect(scriptViolations([{ route: '/contato', scripts: [tag] }])).toEqual([]);
    expect(scriptViolations([{ route: '/posts', scripts: [tag] }])).toEqual([]);
    expect(
      scriptViolations([{ route: '/contato', scripts: [`src="https://evil.example/api.js" ${TURNSTILE_MARKER}`] }]),
    ).toEqual(['/contato: turnstile loader from an unexpected host']);
    const bloated = `${tag}${randomBytes(2000).toString('hex')}`;
    const [violation] = scriptViolations([{ route: '/contato', scripts: [bloated] }]);
    expect(violation).toMatch(/^\/contato: turnstile loader is \d+ B gzip, budget 512$/);
  });

  it('still rejects an unnamed script beside the giscus loader', () => {
    expect(scriptViolations([{ route: '/um-post', scripts: [GISCUS, 'console.log(1)'] }])).toEqual([
      '/um-post: script outside the allowlist',
    ]);
  });

  it('still rejects a third, unnamed script on /sobre/agora', () => {
    expect(scriptViolations([{ route: '/sobre/agora', scripts: [SITE_CONTROLS, PREVIEW, 'console.log(1)'] }])).toEqual([
      '/sobre/agora: script outside the allowlist',
    ]);
  });
});

describe('command palette exception', () => {
  it('refuses the palette as a script on the page itself', () => {
    expect(scriptViolations([{ route: '/', scripts: [`document.querySelector('[${PALETTE_MARKER}]')`] }])).toEqual([
      '/: script outside the allowlist',
    ]);
  });

  it('accepts an on-demand chunk within budget and refuses a bigger one', () => {
    expect(paletteChunkViolations([{ file: 'palette.js', body: `/*${PALETTE_MARKER}*/` }])).toEqual([]);
    // Random bytes do not compress, so the gzip size really exceeds the budget; the marker stays intact.
    const big = `${PALETTE_MARKER}${randomBytes(PALETTE_BUDGET_BYTES * 2).toString('base64')}`;
    expect(paletteChunkViolations([{ file: 'palette.js', body: big }])[0]).toMatch(
      /palette\.js: command palette is \d+ B gzip, budget 4096/,
    );
  });

  it('ignores an oversized chunk without the palette marker', () => {
    const other = randomBytes(PALETTE_BUDGET_BYTES * 2).toString('base64');
    expect(paletteChunkViolations([{ file: 'vendor.js', body: other }])).toEqual([]);
  });
});

describe('theme boot exception (theme-modes, REQ-010)', () => {
  it('accepts the theme boot on every page', () => {
    expect(
      scriptViolations([
        { route: '/', scripts: [THEME_BOOT_SCRIPT] },
        { route: '/sobre', scripts: [THEME_BOOT_SCRIPT] },
        { route: '/portfolio/forja', scripts: [THEME_BOOT_SCRIPT] },
      ]),
    ).toEqual([]);
  });

  it('rejects a theme boot over budget', () => {
    const bloated = `${THEME_BOOT_SCRIPT}/*${randomBytes(THEME_BOOT_BUDGET_BYTES * 2).toString('base64')}*/`;
    const [violation] = scriptViolations([{ route: '/', scripts: [bloated] }]);
    expect(violation).toMatch(/^\/: theme boot is \d+ B gzip, budget 512$/);
  });
});

describe('stage stepper script exception', () => {
  const body = `document.querySelectorAll('[${STAGE_STEPPER_MARKER}]').forEach(root => root.addEventListener('click', () => {}));`;

  it('allows the stage stepper script on detail pages within budget', () => {
    const pages = [...STAGE_STEPPER_ROUTES].map(route => ({ route, scripts: [body] }));
    expect(pages.map(({ route }) => route)).toEqual(expect.arrayContaining([
      '/servicos/auditoria-apps-ia', '/en/services/ai-app-audit',
      '/servicos/fixture-service', '/en/services/fixture-service',
    ]));
    expect(scriptViolations(pages)).toEqual([]);
    expect(STAGE_STEPPER_BUDGET_BYTES).toBe(512);
  });

  it('rejects the stage stepper script on other routes and over budget', () => {
    expect(scriptViolations([{ route: '/servicos', scripts: [body] }])).toHaveLength(1);
    const bloated = `${body};${randomBytes(1200).toString('hex')}`;
    const [route] = [...STAGE_STEPPER_ROUTES];
    expect(scriptViolations([{ route, scripts: [bloated] }])).toHaveLength(1);
  });
});

vi.mock(import('../../src/lib/sales/catalog'), async importOriginal => {
  const { detailSlugs: publishedSlugs, ...catalog } = await importOriginal();
  const detailSlugs: typeof publishedSlugs = locale => [...publishedSlugs(locale), 'fixture-service'];
  return { ...catalog, detailSlugs };
});

it('allows the stage stepper on every published detail route', () => {
  for (const slug of detailSlugs('pt-BR')) {
    expect(STAGE_STEPPER_ROUTES.has(`/servicos/${slug}`)).toBe(true);
  }
  for (const slug of detailSlugs('en')) {
    expect(STAGE_STEPPER_ROUTES.has(`/en/services/${slug}`)).toBe(true);
  }
  expect(STAGE_STEPPER_BUDGET_BYTES).toBe(512);
});
