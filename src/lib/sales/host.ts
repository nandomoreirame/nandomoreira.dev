import type { Locale } from '../i18n/locale';
import { EN_PUBLISHED } from '../i18n/live';

/** The retired sales subdomain. It now only redirects to the services hub. */
export const SALES_HOST = 'contrate.nandomoreira.dev';

/** Retired: the subdomain no longer serves pages (services-hub, REQ-005). */
export const SALES_HOST_LIVE = false;

/** Local and homelab stand-ins of the retired subdomain; they redirect like the real one. */
export const SALES_DEV_HOST = 'contrate.nandomoreira.local';
export const SALES_STAGING_HOST = 'contrate.home.nandomoreira.me';

const STAGING_MAIN_HOST = 'site.home.nandomoreira.me';

export const SALES_BASE = '/servicos';
export const SALES_BASE_EN = '/en/services';
const MAIN_ORIGIN = 'https://nandomoreira.dev';

/** Main hosts that redirect the legacy audit paths. */
const MAIN_HOSTS = new Set(['nandomoreira.dev', 'www.nandomoreira.dev']);

/** Detail slugs that survive the retirement; any other legacy slug lands on the hub. */
const AUDIT_SLUG = 'auditoria-apps-ia';
const AUDIT_SLUG_EN = 'ai-app-audit';

/** Root-relative path of a sales page. The flag argument is kept for callers; it no longer matters. */
export const salesPath = (slug?: string, _live: boolean = SALES_HOST_LIVE, locale: Locale = 'pt-BR'): string => {
  const base = locale === 'en' ? SALES_BASE_EN : SALES_BASE;
  return slug ? `${base}/${slug}` : base;
};

/** Absolute URL of a sales page on the main host: canonical, sitemap and links. */
export const salesUrl = (slug?: string, live: boolean = SALES_HOST_LIVE, locale: Locale = 'pt-BR'): string =>
  `${MAIN_ORIGIN}${salesPath(slug, live, locale)}`;

/** Link to a sales page from the main site; every environment serves it on its own host. */
export const salesLink = (
  _url: URL,
  slug?: string,
  live: boolean = SALES_HOST_LIVE,
  locale: Locale = 'pt-BR',
): string => salesPath(slug, live, locale);

export type SalesRoute = { redirect: string } | undefined;

const isRetiredHost = (hostname: string): boolean =>
  hostname === SALES_HOST || hostname === SALES_DEV_HOST || hostname === SALES_STAGING_HOST;

/** Main origin a retired host sends visitors to, keeping scheme and port on dev and staging. */
const mainOriginFor = (url: URL): string => {
  const port = url.port ? `:${url.port}` : '';
  if (url.hostname === SALES_DEV_HOST) return `${url.protocol}//localhost${port}`;
  if (url.hostname === SALES_STAGING_HOST) return `${url.protocol}//${STAGING_MAIN_HOST}${port}`;
  return MAIN_ORIGIN;
};

/** Paths of the retired host that must keep answering: API, links, pixel and assets. */
const passesThrough = (path: string): boolean =>
  /^\/(api|go|_astro)(\/|$)/.test(path) || path === '/v.gif' || /\.[a-z0-9]+$/i.test(path);

/** Redirect for a request that arrived on the retired subdomain. */
const retiredHostRoute = (url: URL, path: string, en: boolean): SalesRoute => {
  if (passesThrough(path)) return undefined;
  const origin = mainOriginFor(url);
  const english = en && (path === '/en' || path.startsWith('/en/'));
  if (english) {
    const slug = path.slice('/en/'.length);
    return { redirect: `${origin}${salesPath(slug === AUDIT_SLUG_EN ? slug : undefined, false, 'en')}${url.search}` };
  }
  const slug = path.slice(1);
  return { redirect: `${origin}${salesPath(slug === AUDIT_SLUG ? slug : undefined)}${url.search}` };
};

/**
 * What the middleware does with a request: 301 from the retired subdomain to the
 * hub, and 301 from the legacy audit paths to the new sub-pages.
 */
export const salesRouting = (url: URL, _live: boolean = SALES_HOST_LIVE, en: boolean = EN_PUBLISHED): SalesRoute => {
  // A trailing slash names the same page; strip it once for every branch below.
  const path = url.pathname.length > 1 ? url.pathname.replace(/\/$/, '') : url.pathname;
  if (isRetiredHost(url.hostname)) return retiredHostRoute(url, path, en);

  const mainHost = MAIN_HOSTS.has(url.hostname) || url.hostname === 'localhost' || url.hostname === STAGING_MAIN_HOST;
  if (!mainHost) return undefined;
  if (path === `/${AUDIT_SLUG}`) return { redirect: `${salesPath(AUDIT_SLUG)}${url.search}` };
  if (en && path === `/en/${AUDIT_SLUG_EN}`)
    return { redirect: `${salesPath(AUDIT_SLUG_EN, false, 'en')}${url.search}` };
  return undefined;
};
