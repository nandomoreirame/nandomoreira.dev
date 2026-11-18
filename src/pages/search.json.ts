import type { APIRoute } from 'astro';
import { getAllProjects, getArchivedPosts, getCurrentPosts } from '../lib/content';
import { routeFor } from '../lib/i18n/routes';
import { SALES_SERVICES, serviceAnchor } from '../lib/sales/catalog';
import { buildSearchIndex } from '../lib/search/build-index';

/** The command palette index (docs/specs/command-palette, D3): fetched on first open. */
export const prerender = true;

export const GET: APIRoute = async () => {
  const [current, archived, projects] = await Promise.all([getCurrentPosts(), getArchivedPosts(), getAllProjects()]);
  const landingUrl = routeFor('/servicos', 'pt-BR');
  const index = buildSearchIndex({
    current,
    archived,
    projects,
    services: SALES_SERVICES.map(service => ({
      title: service.title,
      summary: service.summary,
      url: service.href ?? `${landingUrl}#${serviceAnchor(service.slug)}`,
    })),
    landingUrl,
  });
  return new Response(JSON.stringify(index), { headers: { 'content-type': 'application/json; charset=utf-8' } });
};
