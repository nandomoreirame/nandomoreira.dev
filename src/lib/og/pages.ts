import type { ArtMotif } from '../../content/motifs';
import type { Block } from '../../content/blocks';
import { collectionOfBlock } from '../catalog/groups';
import { COLLECTION_COPY, collectionCopy } from '../catalog/collection-copy';
import { getAllPosts, getAllProjects, getProfile } from '../content';
import { toLongDate } from '../format/date';
import { EN_PUBLISHED } from '../i18n/live';
import { messagesFor } from '../i18n/messages';
import { withLocale, type Locale } from '../i18n/locale';
import { BLOG_COPY, blogCopy } from '../posts/blog-copy';
import { detailFor, detailSlugs } from '../sales/catalog';
import { salesPath } from '../sales/host';
import { salesCopy } from '../sales/copy';

/** What the share card of one page shows. */
export interface OgPage {
  /** `index` for the home, else the page path without the leading slash. */
  key: string;
  title: string;
  eyebrow: string;
  art: { slug: string; block: Block; art?: ArtMotif } | { slug: string; block?: undefined; art: ArtMotif };
}

export const ogKey = (path: string): string => (path === '/' ? 'index' : path.replace(/^\/+/, ''));

/** Root-relative URL of the generated card for a page path. */
export const ogImagePath = (path: string): string => `/og/${ogKey(path)}.png`;

/** Posts without a declared drawing (covers, the archive) still get one, stable per slug. */
const FALLBACK_MOTIFS: ArtMotif[] = ['terminal', 'wave', 'orbit', 'mosaic', 'timeline'];
const motifFor = (slug: string): ArtMotif =>
  FALLBACK_MOTIFS[[...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0) % FALLBACK_MOTIFS.length]!;

const staticPage = (path: string, title: string, eyebrow: string, art: ArtMotif): OgPage => ({
  key: ogKey(path),
  title,
  eyebrow,
  art: { slug: ogKey(path), art },
});

const serviceDetailOgPages = (locale: Locale, eyebrow: string): OgPage[] =>
  detailSlugs(locale).map(slug => {
    const service = detailFor(slug, locale)!;
    return staticPage(salesPath(slug, undefined, locale), service.title, eyebrow, 'terminal');
  });

/**
 * English share cards for static pages, cases and posts. Empty while English
 * is not live so production builds skip the PNGs until the flag flips.
 */
export const englishOgPages = async (live: boolean = EN_PUBLISHED): Promise<OgPage[]> => {
  if (!live) return [];

  const [profile, projects, posts] = await Promise.all([getProfile('en'), getAllProjects('en'), getAllPosts('en')]);
  const t = messagesFor('en');
  const contactTitle = t.contactPage.description.replace(/\.\s.*$/, '');

  return [
    staticPage('/en', profile.headline, 'Portfolio, lab and blog', 'orbit'),
    staticPage('/en/portfolio', collectionCopy('portfolio', 'en').title, t.nav.portfolio, 'storefront'),
    staticPage('/en/lab', collectionCopy('lab', 'en').title, t.nav.lab, 'wireframe'),
    staticPage('/en/about', profile.headline, t.nav.about, 'mosaic'),
    staticPage('/en/contact', contactTitle, t.nav.contact, 'wave'),
    ...serviceDetailOgPages('en', 'Services'),
    staticPage('/en/mcp', t.mcpPage.heading, t.nav.mcp, 'terminal'),
    staticPage('/en/about/setup', t.setupPage.heading, t.nav.setup, 'windows'),
    staticPage('/en/about/now', t.nowPage.heading, t.nav.now, 'timeline'),
    staticPage('/en/privacy', t.privacyPage.title, t.footer.privacy, 'panels'),
    staticPage('/en/resume', t.resume.title, t.resume.title, 'timeline'),
    staticPage('/en/posts', blogCopy('en').title, t.nav.blog, 'calendar'),
    staticPage('/en/services', salesCopy('en').hub.hero.title, 'Services', 'wireframe'),
    ...projects.map(project => {
      const collection = collectionOfBlock(project.block);
      const path = withLocale(`/${collection}/${project.slug}`, 'en');
      return {
        key: ogKey(path),
        title: project.title,
        eyebrow: collection === 'lab' ? t.nav.lab : t.nav.portfolio,
        art: { slug: project.slug, block: project.block, art: project.art },
      };
    }),
    ...posts.map(post => ({
      key: ogKey(withLocale(`/${post.slug}`, 'en')),
      title: post.title,
      eyebrow: `${post.archived ? t.posts.archived : t.nav.blog} · ${toLongDate(post.date, 'en')}`,
      art: { slug: post.slug, art: post.art ?? motifFor(post.slug) },
    })),
  ];
};

/**
 * Every page that gets a share card: each HTML page of the sitemap plus the
 * résumé. Noindex pages (the AI view, the 404) reuse the home card.
 */
export const ogPages = async (): Promise<OgPage[]> => {
  const [profile, projects, posts] = await Promise.all([getProfile(), getAllProjects(), getAllPosts()]);
  const years = [...new Set(posts.filter(post => post.archived).map(post => post.date.slice(0, 4)))];

  const pt: OgPage[] = [
    staticPage('/', profile.headline, 'Portfólio, lab e blog', 'orbit'),
    staticPage('/portfolio', COLLECTION_COPY.portfolio.title, 'Portfólio', 'storefront'),
    staticPage('/lab', COLLECTION_COPY.lab.title, 'Lab', 'wireframe'),
    staticPage('/sobre', profile.headline, 'Sobre', 'mosaic'),
    staticPage('/contato', 'Fale comigo sobre um projeto, uma vaga ou uma proposta', 'Contato', 'wave'),
    ...serviceDetailOgPages('pt-BR', 'Serviços'),
    staticPage('/mcp', 'Este site fala com Agentes de IA', 'MCP', 'terminal'),
    staticPage('/sobre/setup', 'O que eu uso', 'Setup', 'windows'),
    staticPage('/sobre/agora', 'O que estou fazendo agora', 'Agora', 'timeline'),
    staticPage('/releases', 'As versões deste site desde 2015', 'Versões', 'gantt'),
    staticPage('/releases/17', 'O que entrou em cada dia da versão 17', 'Lançamentos', 'timeline'),
    staticPage('/privacidade', 'Política de privacidade', 'Privacidade', 'panels'),
    staticPage(
      '/servicos',
      'Seu site, sua loja ou seu sistema, do primeiro papo até estar no ar',
      'Serviços',
      'storefront',
    ),
    staticPage('/posts', BLOG_COPY.title, 'Blog', 'calendar'),
    staticPage('/posts/arquivo', 'Textos de 2015 a 2019, mantidos como registro', 'Arquivo', 'gantt'),
    ...years.map(year => staticPage(`/posts/arquivo/${year}`, `Textos de ${year}`, 'Arquivo', 'calendar')),
    ...projects.map(project => {
      const collection = collectionOfBlock(project.block);
      return {
        key: `${collection}/${project.slug}`,
        title: project.title,
        eyebrow: collection === 'lab' ? 'Lab' : 'Portfólio',
        art: { slug: project.slug, block: project.block, art: project.art },
      };
    }),
    ...posts.map(post => ({
      key: post.slug,
      title: post.title,
      eyebrow: `${post.archived ? 'Arquivo' : 'Blog'} · ${toLongDate(post.date)}`,
      art: { slug: post.slug, art: post.art ?? motifFor(post.slug) },
    })),
  ];

  return [...pt, ...(await englishOgPages())];
};
