import { describe, expect, it } from 'vitest';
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
