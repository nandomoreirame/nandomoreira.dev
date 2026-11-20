import { describe, expect, it } from 'vitest';
import { proofCardsFor } from '../../src/lib/sales/proof-cards';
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
