import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ServiceDetail from '../../src/components/sales/ServiceDetail.astro';
import { describe, expect, it } from 'vitest';
import { proofCardsFor } from '../../src/lib/sales/proof-cards';
import { closingCta } from '../../src/lib/catalog/closing-cta';
import { detailFor } from '../../src/lib/sales/catalog';
import { renderAudit, section } from '../helpers/services-pages-render';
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
