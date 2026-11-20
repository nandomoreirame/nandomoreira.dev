const LEGACY_ABOUT_PATHS = new Map([
  ['/en/now', '/en/about/now'],
  ['/en/now.md', '/en/about/now.md'],
  ['/en/now/ia', '/en/about/now/ia'],
  ['/en/setup', '/en/about/setup'],
  ['/en/setup.md', '/en/about/setup.md'],
  ['/en/setup/ia', '/en/about/setup/ia'],
  ['/now', '/sobre/agora'],
  ['/now.md', '/sobre/agora.md'],
  ['/now/ia', '/sobre/agora/ia'],
  ['/sobre/now', '/sobre/agora'],
  ['/sobre/now.md', '/sobre/agora.md'],
  ['/sobre/now/ia', '/sobre/agora/ia'],
  ['/agora', '/sobre/agora'],
  ['/setup', '/sobre/setup'],
  ['/setup.md', '/sobre/setup.md'],
  ['/setup/ia', '/sobre/setup/ia'],
  ['/apps-que-uso', '/sobre/setup'],
]);

export function aboutPageRedirect(url: URL): Response | undefined {
  const destination = LEGACY_ABOUT_PATHS.get(url.pathname.replace(/\/$/, ''));
  if (!destination) return undefined;

  return new Response(null, { status: 301, headers: { location: destination + url.search } });
}
