import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ServiceDetail from '../../src/components/sales/ServiceDetail.astro';
import { describe, expect, it } from 'vitest';
import { proofCardsFor } from '../../src/lib/sales/proof-cards';
import { closingCta, serviceClosingCtaPage } from '../../src/lib/catalog/closing-cta';
import { detailFor, detailSlugs } from '../../src/lib/sales/catalog';
import { clientPattern, confidentialClientNames } from '../helpers/confidential-clients';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { renderAudit, renderDetail, section } from '../helpers/services-pages-render';
import { serviceSchema } from '../../src/lib/sales/catalog-schema';

describe('detail schema', () => {
  it('accepts labels and proofs without anatomy or addons', () => {
    const item = { title: 'Title', text: 'Text' };
    const labels = { included: 'Included', excluded: 'Excluded', potentialLead: 'Potential' };
    const proofs = ['encantos-brincantes'];
    const parsed = serviceSchema.parse({
      slug: 'example',
      service: 'website',
      icon: 'lucide:globe',
      title: 'Example',
      summary: 'Summary',
      audience: 'Audience',
      receives: ['Design', 'Code', 'Instructions'],
      detail: {
        hero: { title: 'Title', lead: 'Lead', cta: 'Contact' },
        fit: [item, item, item, item],
        included: [item],
        underTheHood: ['Technical detail'],
        faq: [{ question: 'Question', answer: 'Answer' }],
        labels,
        proofs,
      },
    });

    expect(parsed.detail?.labels).toEqual(labels);
    expect(parsed.detail?.proofs).toEqual(proofs);
  });
});

it('reads offer headings from detail labels', async () => {
  for (const [slug, locale] of [['auditoria-apps-ia', 'pt-BR'], ['ai-app-audit', 'en']] as const) {
    const labels = detailFor(slug, locale)?.detail.labels;
    expect(labels).toBeDefined();
    const html = await renderAudit(locale);
    expect(section(html, 'assessment')).toContain(labels!.included);
    expect(section(html, 'audit-excluded')).toContain(labels!.excluded);
    expect(section(html, 'audit-potential')).toContain(labels!.potentialLead);
  }
});

it('builds redacted proof cards in the given order', async () => {
  const cards = await proofCardsFor(['operations-console', 'encantos-brincantes'], 'pt-BR');
  expect(cards.map(card => card.slug)).toEqual(['operations-console', 'encantos-brincantes']);
  expect(cards[0].confidential).toBe(true);
  expect(cards[1].href).toBe('/portfolio/encantos-brincantes');
});

it('renders the proof section from detail proofs', async () => {
  const audit = detailFor('auditoria-apps-ia')!;
  const html = await (await AstroContainer.create()).renderToString(ServiceDetail, {
    props: {
      locale: 'pt-BR',
      service: {
        ...audit,
        detail: { ...audit.detail, proofs: ['operations-console', 'encantos-brincantes'] },
      },
    },
  });
  const proofs = section(html, 'detail-proofs');
  expect(proofs.match(/data-proof-card/g)).toHaveLength(2);
  expect(proofs).toContain('Confidencial');
  expect(proofs).not.toMatch(/bragstack|amnesia-claude-code/i);
});

it('shows the hero art on every detail page', async () => {
  for (const locale of ['pt-BR', 'en'] as const) {
    const hero = section(await renderAudit(locale), 'detail-title');
    expect(hero).toContain('data-hero-art');
    expect(hero).toContain('data-parallax-root');
  }
});

it('gives each service its own closing card', () => {
  for (const service of ['web-product', 'automation', 'ai-governance', 'website'] as const) {
    for (const locale of ['pt-BR', 'en'] as const) {
      const card = closingCta(service, locale);
      expect(card).toMatchObject({ quoteOnly: true, quoteService: service });
      expect(card.text).toMatch(locale === 'en' ? /30 minutes/ : /30 minutos/);
    }
  }
});

const PAGES = [
  ['sistemas-web', 'web-systems', 'web-product'],
  ['ia-dados-automacao', 'ai-data-automation', 'automation'],
  ['governanca-ia', 'ai-governance', 'ai-governance'],
  ['sites-lojas-virtuais', 'websites-stores', 'website'],
] as const;

describe.each(PAGES)('%s detail page', (pt, en, service) => {
  const variants = [[pt, 'pt-BR'], [en, 'en']] as const;

  it('publishes the four new detail pages in both locales', async () => {
    for (const [slug, locale] of variants) {
      expect(detailFor(slug, locale)?.href).toBeTruthy();
      expect((await renderDetail(slug, locale)).status).toBe(200);
    }
  });

  it('renders the detail sections in order', async () => {
    const order = [
      'detail-title', 'symptoms', 'assessment', 'audit-process', 'audit-stages', 'audit-receives',
      'audit-potential', 'audit-excluded', 'detail-proofs', 'audit-about', 'audit-faq-title',
    ];
    for (const [slug, locale] of variants) {
      const { html } = await renderDetail(slug, locale);
      const positions = order.map(id => html.indexOf(`aria-labelledby="${id}"`));
      expect(positions.every(position => position >= 0)).toBe(true);
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
      const hero = section(html, 'detail-title');
      expect(hero).toContain('data-hero-art');
      expect(hero).toContain('data-parallax-root');
      const { caseSlug, detail } = detailFor(slug, locale)!;
      expect(detail.proofs?.[0]).toBe(caseSlug);
      const proof = section(html, 'detail-proofs');
      expect(proof.match(/data-proof-card/g)).toHaveLength(detail.proofs?.length ?? 0);
      for (const name of confidentialClientNames()) expect(proof).not.toMatch(clientPattern(name));
    }
  });

  it('starts every workflow with the free 30-minute conversation', () => {
    expect(detailFor(pt)?.detail.workflow?.[0]?.points).toContain('30 minutos, sem custo.');
    expect(detailFor(en, 'en')?.detail.workflow?.[0]?.points).toContain('30 minutes, at no cost.');
  });

  it('preselects the page service on every quote CTA', async () => {
    for (const [slug, locale] of variants) {
      const { html } = await renderDetail(slug, locale);
      const article = html.match(/<article\b[^>]*>[\s\S]*?<\/article>/)?.[0] ?? '';
      const ctas = article.match(/<button[^>]*commandfor="quote-dialog"[^>]*>/g) ?? [];
      expect(ctas).toHaveLength(3);
      for (const cta of ctas) expect(cta).toContain(`data-quote-service="${service}"`);
    }
  });

  it('keeps prices and deadlines off the new pages', async () => {
    for (const [slug, locale] of variants) {
      const text = visibleText((await renderDetail(slug, locale)).html);
      expect(inventedNumbersIn(text)).toEqual([]);
      expect(text).not.toMatch(/R\$|dias úteis|business days/);
    }
  });

  it('keeps the new pages bilingual without Portuguese leakage', async () => {
    const ptDetail = detailFor(pt)!.detail;
    const enDetail = detailFor(en, 'en')!.detail;
    expect(Object.keys(enDetail).sort()).toEqual(Object.keys(ptDetail).sort());
    expect(ptLeftovers((await renderDetail(en, 'en')).html)).toEqual([]);
  });
});

it('shows the store testimonial only on the sites page', async () => {
  for (const [index, locale] of [[0, 'pt-BR'], [1, 'en']] as const) {
    for (const page of PAGES) {
      const { html } = await renderDetail(page[index], locale);
      if (page[2] === 'website') {
        const proof = section(html, 'detail-proofs');
        expect(proof.match(/data-testimonial=/g)).toHaveLength(1);
        expect(proof).toContain('data-testimonial="atelie-eh-pique"');
        expect(proof).toContain('Yara Santiago');
        expect(proof).not.toContain('Edson Luiz');
      } else {
        expect(html).not.toContain('data-testimonial');
      }
    }
    expect(await renderAudit(locale)).not.toContain('data-testimonial');
  }
});

it('alternates surfaces on the new detail pages', async () => {
  for (const [pt, en] of PAGES) {
    for (const [slug, locale] of [[pt, 'pt-BR'], [en, 'en']] as const) {
      const { html } = await renderDetail(slug, locale);
      const ids = [
        'detail-title', 'symptoms', 'assessment', 'audit-process', 'audit-stages', 'audit-receives',
        'audit-potential', 'audit-excluded', 'detail-proofs', 'audit-about', 'audit-faq-title',
      ];
      const surfaces = ids.map(id => {
        const opening = section(html, id).split('>')[0]!;
        expect(opening).not.toBe('');
        return /\bclass="[^"]*\bbg-surface\b/.test(opening);
      });
      expect(surfaces).toEqual(ids.map((_, index) => index % 2 === 1));
    }
  }
}, 15000);

it('links from the proof section to the other service details', async () => {
  for (const [slug, locale] of [['sistemas-web', 'pt-BR'], ['web-systems', 'en']] as const) {
    const { html } = await renderDetail(slug, locale);
    const proof = section(html, 'detail-proofs');
    const nav = proof.match(/<nav aria-labelledby="other-services-title"[\s\S]*?<\/nav>/)?.[0] ?? '';
    expect(nav).toContain(locale === 'en' ? 'Other services' : 'Outros serviços');
    for (const other of detailSlugs(locale)) {
      const href = detailFor(other, locale)!.href;
      if (other === slug) expect(nav).not.toContain(`href="${href}"`);
      else expect(nav).toContain(`href="${href}"`);
    }
  }
});

it('selects a closing card only for services with dedicated copy', () => {
  expect(serviceClosingCtaPage('ai-app-audit')).toBe('audit');
  expect(serviceClosingCtaPage('web-product')).toBe('web-product');
  expect(serviceClosingCtaPage('blog')).toBe('services');
});

it('keeps workflow points aligned with website design and launch', () => {
  for (const [slug, locale, approval, launch] of [
    ['sites-lojas-virtuais', 'pt-BR', /aprova/i, /domínio/i],
    ['websites-stores', 'en', /approv/i, /domain/i],
  ] as const) {
    const workflow = detailFor(slug, locale)!.detail.workflow!;
    expect(workflow[2]?.points?.join(' ')).toMatch(approval);
    expect(workflow[2]?.points?.join(' ')).not.toMatch(launch);
    expect(workflow[3]?.points?.join(' ')).toMatch(launch);
  }
});

it('keeps workflow points aligned with the governance workshop and handover', () => {
  for (const [slug, locale, practice, rollout] of [
    ['governanca-ia', 'pt-BR', /prática/i, /repositório/i],
    ['ai-governance', 'en', /practice/i, /repository/i],
  ] as const) {
    const workflow = detailFor(slug, locale)!.detail.workflow!;
    expect(workflow[2]?.points?.join(' ')).toMatch(practice);
    expect(workflow[2]?.points?.join(' ')).not.toMatch(rollout);
    expect(workflow[3]?.points?.join(' ')).toMatch(rollout);
  }
});

it('gives the closing quote card an accessible section name', async () => {
  for (const [pt, en, service] of PAGES) {
    for (const [slug, locale] of [[pt, 'pt-BR'], [en, 'en']] as const) {
      const { html } = await renderDetail(slug, locale);
      const card = section(html, 'orcamento-heading');
      expect(card).toContain('id="orcamento-heading"');
      expect(card).toContain(closingCta(service, locale).title);
    }
  }
}, 15000);
