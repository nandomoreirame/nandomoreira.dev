import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { approvedOfferTexts } from '../../src/lib/sales/approved-offer-texts';
import { inventedNumbersIn } from '../helpers/invented-numbers';

describe('approved offer texts', () => {
  it('allowlists published offer figures and rejects other amounts', () => {
    const texts = approvedOfferTexts();
    expect(texts.length).toBeGreaterThan(0);
    const ptFacts = (detailFor('auditoria-apps-ia')?.detail.offerFacts ?? [])
      .map((fact) => `${fact.label} ${fact.value}`)
      .join(' ');
    const enFacts = (detailFor('ai-app-audit', 'en')?.detail.offerFacts ?? [])
      .map((fact) => `${fact.label} ${fact.value}`)
      .join(' ');
    expect(inventedNumbersIn(ptFacts)).toEqual([]);
    expect(inventedNumbersIn(enFacts)).toEqual([]);
    expect(inventedNumbersIn('A partir de R$ 800')).toContain('brl amount');
  });
});
