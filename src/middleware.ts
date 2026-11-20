import { defineMiddleware } from 'astro:middleware';
import { measureRequest } from './lib/analytics/measure';
import { recorder } from './lib/analytics/runtime';
import { aboutPageRedirect } from './lib/i18n/about-redirects';
import { handleListingView } from './lib/posts/listing-view';
import { salesRouting } from './lib/sales/host';
import { robotsTagFor } from './lib/seo/backend-host';

export const onRequest = defineMiddleware(async (context, next) => {
  // The listing view is a preference, not a page. The form posts here so the
  // address bar stays on the listing; the origin check already ran ahead of this.
  if (
    context.request.method === 'POST' &&
    (context.url.pathname === '/posts' || context.url.pathname === '/en/posts')
  ) {
    return handleListingView(context.request, context.url);
  }

  // The retired sales subdomain and the legacy audit paths answer 301.
  const sales = salesRouting(context.url);
  if (sales) {
    return new Response(null, { status: 301, headers: { location: sales.redirect } });
  }

  const response = aboutPageRedirect(context.url) ?? (await next());

  await measureRequest(recorder, {
    request: context.request,
    url: context.url,
    isPrerendered: context.isPrerendered,
    response,
  });

  const tag = robotsTagFor(context.url.hostname);
  if (!tag) return response;

  // Redirect responses carry immutable headers; copy them instead of failing.
  const headers = new Headers(response.headers);
  headers.set('x-robots-tag', tag);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
});
