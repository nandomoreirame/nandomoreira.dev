import { expect, it } from 'vitest';
import { buildAgentsMd } from '../../src/lib/aeo/agents-md';
import { buildAiIndex } from '../../src/lib/aeo/ai-index';
import { buildLlmsFullTxt } from '../../src/lib/aeo/llms-full-txt';
import { buildLlmsTxt } from '../../src/lib/aeo/llms-txt';
import { getProfile } from '../../src/lib/content';
import { sitemapEntries } from '../../src/lib/aeo/sitemap';
import { staticCounterpart } from '../../src/lib/i18n/routes';
import { ogPages } from '../../src/lib/og/pages';
import { detailFor, detailSlugs } from '../../src/lib/sales/catalog';
import { SALES_SLUGS_EN } from '../../src/lib/sales/i18n';
import { metaDescription, TITLE_SEPARATOR } from '../../src/lib/seo/meta';
import { renderDetail } from '../helpers/services-pages-render';

it('lists every detail page in sitemap, route pairs and og pages', async () => {
  const keys = (await ogPages()).map(page => page.key);
  const sitemapPaths = sitemapEntries({ projects: [], enLive: true }).map(entry => entry.path);
  for (const slug of detailSlugs('pt-BR')) {
    const pt = `/servicos/${slug}`;
    const en = `/en/services/${SALES_SLUGS_EN[slug]}`;
    const pair = { 'pt-BR': pt, en };
    for (const path of [pt, en]) {
      expect(staticCounterpart(path)).toEqual(pair);
      expect(sitemapPaths).toContain(path);
      expect(keys).toContain(path.slice(1));
    }
  }
});

it('gives each detail page its own head metadata', async () => {
  for (const ptSlug of detailSlugs('pt-BR')) {
    const enSlug = SALES_SLUGS_EN[ptSlug]!;
    const pt = `/servicos/${ptSlug}`;
    const en = `/en/services/${enSlug}`;
    for (const [slug, locale, path] of [[ptSlug, 'pt-BR', pt], [enSlug, 'en', en]] as const) {
      const { html } = await renderDetail(slug, locale);
      const { title, detail } = detailFor(slug, locale)!;
      expect(html).toContain(`<title>${title}${TITLE_SEPARATOR}Fernando Moreira</title>`);
      const description = detailFor(slug, locale)!.service === 'ai-app-audit'
        ? metaDescription(detail.hero.lead)
        : detail.hero.lead;
      expect(html).toContain(`name="description" content="${description}"`);
      expect(html).toContain(`property="og:description" content="${detail.hero.lead}"`);
      expect(html).toContain(`rel="canonical" href="https://nandomoreira.dev${path}"`);
      expect(html).toContain(`hreflang="en" href="https://nandomoreira.dev${en}"`);
      expect(html).toContain(`hreflang="pt-BR" href="https://nandomoreira.dev${pt}"`);
      expect(html).toContain(`property="og:image" content="https://nandomoreira.dev/og${path}.png"`);
    }
  }
}, 15000);

it('emits Service and FAQPage JSON-LD on detail pages', async () => {
  for (const locale of ['pt-BR', 'en'] as const) {
    for (const slug of detailSlugs(locale)) {
      const { html } = await renderDetail(slug, locale);
      const { title, detail, href } = detailFor(slug, locale)!;
      const blocks = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([^<]+)<\/script>/g)]
        .map(match => JSON.parse(match[1]!));
      expect(blocks.find(block => block['@type'] === 'Service')).toMatchObject({
        name: title,
        url: `https://nandomoreira.dev${href}`,
        inLanguage: locale,
      });
      expect(blocks.find(block => block['@type'] === 'FAQPage')).toMatchObject({
        inLanguage: locale,
        mainEntity: detail.faq.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      });
    }
  }
}, 15000);

it('lists the detail pages in the machine indexes', async () => {
  const site = new URL('https://nandomoreira.dev');
  const input = { site, profile: await getProfile('en'), projects: [] };
  const textIndexes = [buildLlmsTxt(input), buildLlmsFullTxt(input), buildAgentsMd(input)];
  const jsonIndex = buildAiIndex(input);
  for (const slug of detailSlugs('en')) {
    const { title, summary, href } = detailFor(slug, 'en')!;
    const url = new URL(href!, site).href;
    for (const index of textIndexes) expect(index).toContain(`[${title}](${url}): ${summary}`);
    expect(jsonIndex.entries).toContainEqual({ type: 'page', title, summary, url });
  }
});
