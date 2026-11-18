import { describe, expect, it } from 'vitest';
import { SERVICES } from '../../src/lib/hire/schema';
import { SALES_SERVICES, detailSlugs, serviceAnchor } from '../../src/lib/sales/catalog';
import { SALES_SERVICES_EN } from '../../src/lib/sales/catalog-en';

const CORE = ['ai-app-audit', 'web-product', 'automation', 'ai-governance', 'website'];

describe('5-service catalog', () => {
  it('offers the 5 core services in order with proving cases', () => {
    expect(SERVICES).toContain('ai-governance');
    expect(SALES_SERVICES.map(s => s.service)).toEqual(CORE);
    expect(SALES_SERVICES_EN.map(s => s.service)).toEqual(CORE);
    expect(SALES_SERVICES.slice(1).map(s => s.caseSlug)).toEqual([
      'bragstack',
      'financial-normalization',
      'amnesia-claude-code',
      'encantos-brincantes',
    ]);
    expect(detailSlugs('pt-BR')).toEqual(['auditoria-apps-ia']);
    expect(detailSlugs('en')).toEqual(['ai-app-audit']);
  });

  it('gives every service 3 or 4 items of what the client receives', () => {
    for (const service of SALES_SERVICES) {
      expect(service.receives.length, service.slug).toBeGreaterThanOrEqual(3);
      expect(service.receives.length, service.slug).toBeLessThanOrEqual(4);
    }
  });

  it('derives the anchor from the slug', () => {
    expect(serviceAnchor('blog')).toBe('servico-blog');
  });
});
