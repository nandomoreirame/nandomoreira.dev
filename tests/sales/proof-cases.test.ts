import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import CasePage from '../../src/components/pages/CasePage.astro';
import { collectionOfBlock } from '../../src/lib/catalog/groups';
import { getProject } from '../../src/lib/content';
import { messagesFor } from '../../src/lib/i18n/messages';
import { servicesFor } from '../../src/lib/sales/catalog';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { renderHub, section } from '../helpers/services-pages-render';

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
      expect(html).toContain('data-art');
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
  return [...proofs.matchAll(/<a[^>]*data-proof-link[^>]*href="([^"]+)"|<a[^>]*href="([^"]+)"[^>]*data-proof-link/g)].map(
    match => (match[1] ?? match[2])!.split('/').pop(),
  );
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
