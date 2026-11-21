import type { APIRoute } from 'astro';
import { requireSite } from '../lib/aeo/urls';
import { markdownResponse } from '../lib/ai-view/response';

export const prerender = false;

export const GET: APIRoute = async ({ params, site }) => markdownResponse(requireSite(site), params.path ?? '');
