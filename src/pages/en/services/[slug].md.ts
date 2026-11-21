import type { APIRoute } from 'astro';
import { requireSite } from '../../../lib/aeo/urls';
import { markdownResponse } from '../../../lib/ai-view/response';

export const prerender = false;

/** /en/services/<slug>.md, which the SSR /en/services/[slug] route would otherwise catch. */
export const GET: APIRoute = async ({ params, site }) => markdownResponse(requireSite(site), `en/services/${params.slug ?? ''}`);
