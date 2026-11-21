import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import CasePage from '../../src/components/pages/CasePage.astro';
import { collectionOfBlock } from '../../src/lib/catalog/groups';
import { getProject } from '../../src/lib/content';
import { messagesFor } from '../../src/lib/i18n/messages';
import { servicesFor } from '../../src/lib/sales/catalog';
import { proofCardsFor } from '../../src/lib/sales/proof-cards';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { renderDetail, renderHub, section } from '../helpers/services-pages-render';

const LOCALES = ['pt-BR', 'en'] as const;

const renderCase = async (slug: string, locale: 'pt-BR' | 'en') => {
  const project = (await getProject(slug, locale))!;
  const collection = collectionOfBlock(project.block);
  const prefix = locale === 'en' ? '/en' : '';
  const html = await (await AstroContainer.create()).renderToString(CasePage, {
    props: { project, collection, locale },
    request: new Request(`https://nandomoreira.dev${prefix}/${collection}/${slug}`),
  });
  return { project, html };
};

describe('case screenshots', () => {
  it.each(LOCALES)('uses approved demo thumbnails for confidential cases in %s', async locale => {
    const cards = await proofCardsFor(['operations-console', 'document-storage', 'ai-dev-framework'], locale);
    expect(cards.map(card => card.image?.src)).toEqual([
      '/portfolio/operations-console/board.webp',
      '/portfolio/document-storage/project-grid.webp',
      undefined,
    ]);
    expect(cards[2]?.art).toContain('<svg');
  });

  it.each([
    ['sites-lojas-virtuais', 'pt-BR'],
    ['websites-stores', 'en'],
  ] as const)('uses the localized project screenshot on %s and keeps it in the case gallery', async (slug, locale) => {
    const { project, html: caseHtml } = await renderCase('camilla-saboia', locale);
    const image = project.images![0]!;
    const { html: serviceHtml } = await renderDetail(slug, locale);
    const proofs = section(serviceHtml, 'detail-proofs');

    expect(proofs).toContain(`src="${image.src}"`);
    expect(proofs).toContain(`alt="${image.alt}"`);
    const href = locale === 'en' ? '/en/portfolio/camilla-saboia' : '/portfolio/camilla-saboia';
    expect(proofs).toMatch(new RegExp(`<h3[^>]*>\\s*<a[^>]*href="${href}"[^>]*>Camilla Saboia</a>`));
    expect(proofs).toMatch(
      new RegExp(`<a[^>]*href="${href}"[^>]*hover:border-primary[^>]*>[\\s\\S]*?<img[^>]*src="${image.src}"`),
    );
    expect(caseHtml.slice(0, caseHtml.indexOf('<h1'))).not.toContain(`src="${image.src}"`);
    expect(caseHtml).toMatch(new RegExp(`<figure[^>]*>[\\s\\S]*?<img[^>]*src="${image.src}"`));
  });

  it('keeps generated art in the service card when there is no screenshot', async () => {
    const proofs = section(await renderHub(), 'provas-title');
    expect(proofs).toMatch(/data-proof-art[^>]*aria-hidden="true"[^>]*>\s*<svg/);
  });
});

describe('financial-normalization wording', () => {
  it('says the financial service was delivered to production', async () => {
    const pt = (await getProject('financial-normalization'))!;
    const en = (await getProject('financial-normalization', 'en'))!;
    expect(pt.outcome).toMatch(/entregue em produção/i);
    expect(pt.outcome).not.toMatch(/em produção na Liquid AI/i);
    expect(en.outcome).toMatch(/delivered to production/i);
    expect(en.outcome).not.toMatch(/in production at Liquid AI/i);
  });
});

describe('operations console case', () => {
  it('renders the operations console as a confidential case in both locales', async () => {
    for (const locale of LOCALES) {
      const { project, html } = await renderCase('operations-console', locale);
      expect(project.confidential).toBe(true);
      expect(project.block).toBe('professional');
      expect(project.liveUrl ?? null).toBeNull();
      expect(project.repoUrl ?? null).toBeNull();
      expect(html).toContain(messagesFor(locale).catalog.confidentialNotice);
      expect(html).not.toContain('art-banner');
      if (locale === 'en') expect(ptLeftovers(`<p>${project.summary} ${project.outcome}</p>`)).toEqual([]);
    }
  });
});

describe('AI development framework case', () => {
  it('renders the AI framework as a confidential case in both locales', async () => {
    for (const locale of LOCALES) {
      const { project, html } = await renderCase('ai-dev-framework', locale);
      expect(project.confidential).toBe(true);
      expect(project.block).toBe('professional');
      expect(project.liveUrl ?? null).toBeNull();
      expect(project.repoUrl ?? null).toBeNull();
      expect(html).toContain(messagesFor(locale).catalog.confidentialNotice);
      if (locale === 'en') expect(ptLeftovers(`<p>${project.summary} ${project.outcome}</p>`)).toEqual([]);
    }
  });

  it('keeps README targets out of the AI framework case', async () => {
    for (const locale of LOCALES) {
      const { project, html } = await renderCase('ai-dev-framework', locale);
      const text = `${project.summary} ${project.problem} ${project.decisions} ${project.outcome} ${visibleText(html)}`;
      expect(text).not.toMatch(/\d+\s*%/);
      expect(text).not.toMatch(/[≥≤]/);
      expect(text).not.toMatch(/-\s?\d{2}\s?%/);
    }
  });
});

const hubCases = async (locale: 'pt-BR' | 'en') => {
  const html = await renderHub(locale);
  const proofs = section(html, 'provas-title');
  return [...proofs.matchAll(/<h3[^>]*>\s*<a[^>]*href="([^"]+)"/g)].map(match => match[1]!.split('/').pop());
};

const ORDER = ['operations-console', 'financial-normalization', 'ai-dev-framework', 'encantos-brincantes'];

describe('hub proof cases', () => {
  it('shows the four proof cases in service order on the hub', async () => {
    for (const locale of LOCALES) {
      expect(await hubCases(locale)).toEqual(ORDER);
    }
  });

  it('keeps the new proof copy bilingual and free of invented numbers', async () => {
    const proofs = section(await renderHub('en'), 'provas-title');
    expect(ptLeftovers(proofs)).toEqual([]);
    expect(inventedNumbersIn(visibleText(proofs))).toEqual([]);
  });
});

describe('catalog proving cases', () => {
  it('points the catalog services at the new proving cases', () => {
    for (const locale of LOCALES) {
      const slugs = servicesFor(locale).map(service => service.caseSlug).filter(Boolean);
      expect(slugs).toEqual(ORDER);
    }
  });
});

const SOURCES = [
  'src/content/profile/profile.md',
  'src/content/profile-en/profile.md',
  'src/components/ui/ServiceCards.astro',
  'src/lib/sales/copy.ts',
  'src/lib/sales/copy-en.ts',
  'src/lib/sales/catalog.ts',
  'src/lib/sales/catalog-en.ts',
];

describe('services references', () => {
  it('drops BragStack and Amnesia from every services reference', () => {
    for (const path of SOURCES) {
      const source = readFileSync(path, 'utf8');
      expect(source, path).not.toMatch(/\bbragstack\b|amnesia-claude-code/);
    }
    const profile = readFileSync('src/content/profile/profile.md', 'utf8');
    expect(profile).toContain('caseSlug: operations-console');
    expect(profile).toContain('caseSlug: ai-dev-framework');
  });
});

describe('discontinued cases', () => {
  it('marks BragStack and Amnesia as discontinued with live case pages', async () => {
    for (const slug of ['bragstack', 'amnesia-claude-code']) {
      for (const locale of LOCALES) {
        const { project, html } = await renderCase(slug, locale);
        expect(project.discontinued).toBe(true);
        expect(html).toContain(messagesFor(locale).catalog.discontinued);
        expect(html).not.toContain('bragstack.app"');
        expect(html).not.toContain('github.com/nandomoreirame/amnesia-claude-code"');
      }
    }
  });
});
