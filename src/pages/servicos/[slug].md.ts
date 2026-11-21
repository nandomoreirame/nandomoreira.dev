import type { APIRoute } from 'astro';
import { requireSite } from '../../lib/aeo/urls';
import { markdownResponse } from '../../lib/ai-view/response';

export const prerender = false;

/** /servicos/<slug>.md, which the SSR /servicos/[slug] route would otherwise catch. */
export const GET: APIRoute = async ({ params, site }) => markdownResponse(requireSite(site), `servicos/${params.slug ?? ''}`);
