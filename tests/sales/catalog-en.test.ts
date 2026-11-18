import { describe, expect, it } from 'vitest';
import { SALES_SERVICES, serviceSchema } from '../../src/lib/sales/catalog';
import { SALES_SERVICES_EN } from '../../src/lib/sales/catalog-en';
import { SALES_SLUGS_EN } from '../../src/lib/sales/i18n';
import { ptLeftovers } from '../helpers/pt-leftovers';

describe('English sales catalog', () => {
  it('preserves identifiers, icons, order and case links', () => {
    expect(SALES_SERVICES_EN.map(s => [s.service, s.icon, s.caseSlug])).toEqual(
      SALES_SERVICES.map(s => [s.service, s.icon, s.caseSlug]),
    );
    expect(SALES_SERVICES_EN.map(s => s.slug)).toEqual(SALES_SERVICES.map(s => SALES_SLUGS_EN[s.slug]));
    for (const en of SALES_SERVICES_EN) expect(serviceSchema.safeParse(en).success).toBe(true);
    expect(ptLeftovers(`<p>${JSON.stringify(SALES_SERVICES_EN)}</p>`)).toEqual([]);
  });
});
