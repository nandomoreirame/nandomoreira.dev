import { gzipSync } from 'node:zlib';
import { GISCUS_LOADER_MARKER } from '../../src/lib/posts/giscus-loader';
import { detailSlugs } from '../../src/lib/sales/catalog';
import { SALES_BASE, SALES_BASE_EN } from '../../src/lib/sales/host';
import { THEME_BOOT_BUDGET_BYTES, THEME_BOOT_MARKER } from '../../src/lib/theme/boot';

export interface PageScripts {
  route: string;
  scripts: string[];
}

export const SITE_CONTROLS_MARKER = 'data-copied';
// Raised from 1536 on 2026-10-19 (command-palette): Vite wraps the loader's import() in __vitePreload (~717 B gzip).
export const SITE_CONTROLS_BUDGET_BYTES = 2304;

/**
 * Every executable script of a page: inline bodies, plus external ones read
 * through `readSrc`. JSON-LD is data, not code, and is skipped. Inline matters:
 * Astro inlines a small component script, so a gate that only lists files in
 * dist/client/_astro never sees it.
 */
export const executableScripts = (html: string, readSrc?: (src: string) => string): string[] =>
  [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, attrs]) => !/type\s*=\s*["']application\/ld\+json["']/i.test(attrs))
    .map(([, attrs, body]) => {
      // Remote on purpose. Reading it as a file under dist/client would throw.
      if (attrs.includes('data-turnstile-loader')) return attrs;
      const src = attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
      return src && readSrc ? readSrc(src) : body.trim();
    });

/** Second named exception: the audio preview, on /sobre/agora and /en/about/now only (docs/specs/now-page, REQ-027). */
export const NOW_PREVIEW_MARKER = 'data-now-preview';
export const NOW_PREVIEW_ROUTE = '/sobre/agora';
export const NOW_PREVIEW_ROUTES = new Set(['/sobre/agora', '/en/about/now']);
export const NOW_PREVIEW_BUDGET_BYTES = 1024;

/** The site-wide exceptions (generative-case-art REQ-012, theme-modes REQ-010) plus the /sobre/agora one. */
export const scriptViolations = (pages: PageScripts[]): string[] =>
  pages.flatMap(({ route, scripts }) =>
    scripts.flatMap(script => {
      // Fourth named exception: the theme boot, inline in <head> on every page.
      if (script.includes(THEME_BOOT_MARKER)) {
        const size = gzipSync(script).length;
        return size > THEME_BOOT_BUDGET_BYTES
          ? [`${route}: theme boot is ${size} B gzip, budget ${THEME_BOOT_BUDGET_BYTES}`]
          : [];
      }
      if (script.includes(GISCUS_MARKER)) {
        const size = gzipSync(script).length;
        return size > GISCUS_BUDGET_BYTES
          ? [`${route}: giscus loader is ${size} B gzip, budget ${GISCUS_BUDGET_BYTES}`]
          : [];
      }
      if (script.includes(TURNSTILE_MARKER)) {
        if (!script.includes(TURNSTILE_SRC)) return [`${route}: turnstile loader from an unexpected host`];
        const size = gzipSync(script).length;
        return size > TURNSTILE_BUDGET_BYTES
          ? [`${route}: turnstile loader is ${size} B gzip, budget ${TURNSTILE_BUDGET_BYTES}`]
          : [];
      }
      if (script.includes(NOW_PREVIEW_MARKER)) {
        if (!NOW_PREVIEW_ROUTES.has(route)) return [`${route}: audio preview outside ${NOW_PREVIEW_ROUTE}`];
        const size = gzipSync(script).length;
        return size > NOW_PREVIEW_BUDGET_BYTES
          ? [`${route}: audio preview is ${size} B gzip, budget ${NOW_PREVIEW_BUDGET_BYTES}`]
          : [];
      }
      // Seventh named exception (services-pages REQ-027): stage stepper on audit pages only.
      if (script.includes(STAGE_STEPPER_MARKER)) {
        if (!STAGE_STEPPER_ROUTES.has(route)) {
          return [`${route}: stage stepper outside the audit detail pages`];
        }
        const size = gzipSync(script).length;
        return size > STAGE_STEPPER_BUDGET_BYTES
          ? [`${route}: stage stepper is ${size} B gzip, budget ${STAGE_STEPPER_BUDGET_BYTES}`]
          : [];
      }
      if (!script.includes(SITE_CONTROLS_MARKER)) return [`${route}: script outside the allowlist`];
      // The controls cover the whole site since 2026-10-08: any page may carry it.
      const problems: string[] = [];
      const size = gzipSync(script).length;
      if (size > SITE_CONTROLS_BUDGET_BYTES) {
        problems.push(`${route}: shared controls script is ${size} B gzip, budget ${SITE_CONTROLS_BUDGET_BYTES}`);
      }
      return problems;
    }),
  );

/** Fifth named exception (docs/specs/giscus-comments, REQ-004): the loader, within budget. The external widget is not part of the page. */
export const GISCUS_MARKER = GISCUS_LOADER_MARKER;
export const GISCUS_BUDGET_BYTES = 2048;

/** Sixth named exception (newsletter-antispam, D5, 2026-11-03): the Turnstile loader, only from Cloudflare. */
export const TURNSTILE_MARKER = 'data-turnstile-loader';
export const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
export const TURNSTILE_BUDGET_BYTES = 512;

/** Third named exception (docs/specs/command-palette, D1): an on-demand chunk, never a page script. */
export const PALETTE_MARKER = 'data-command-palette';
export const PALETTE_BUDGET_BYTES = 4096;

/** Seventh named exception (docs/specs/services-pages, REQ-027): stage stepper on published service details (service-detail-pages, REQ-112). */
export const STAGE_STEPPER_MARKER = 'data-stage-stepper';
export const STAGE_STEPPER_BUDGET_BYTES = 512;
export const STAGE_STEPPER_ROUTES = new Set([
  ...detailSlugs('pt-BR').map(slug => `${SALES_BASE}/${slug}`),
  ...detailSlugs('en').map(slug => `${SALES_BASE_EN}/${slug}`),
]);

export const paletteChunkViolations = (chunks: Array<{ file: string; body: string }>): string[] =>
  chunks
    .filter(({ body }) => body.includes(PALETTE_MARKER))
    .flatMap(({ file, body }) => {
      const size = gzipSync(body).length;
      return size > PALETTE_BUDGET_BYTES
        ? [`${file}: command palette is ${size} B gzip, budget ${PALETTE_BUDGET_BYTES}`]
        : [];
    });
