import { canonicalUrl } from '../aeo/urls';
import { markdownForPath } from './registry';

/** The <page>.md response for a registry path: markdown, or a plain 404. */
export const markdownResponse = async (site: URL, path: string): Promise<Response> => {
  const page = await markdownForPath(site, path);

  if (!page) {
    return new Response('Not found', {
      status: 404,
      headers: { 'content-type': 'text/plain; charset=utf-8' },
    });
  }

  return new Response(page.markdown, {
    status: 200,
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      // The markdown mirrors a human page; search engines should rank that one.
      link: `<${canonicalUrl(site, page.humanPath)}>; rel="canonical"`,
    },
  });
};
