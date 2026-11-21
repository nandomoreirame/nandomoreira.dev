import { describe, expect, it } from 'vitest';
import { detailFor } from '../../src/lib/sales/catalog';
import { inventedNumbersIn } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';

const flow = (locale: 'pt-BR' | 'en') => {
  const detail = detailFor(locale === 'en' ? 'ai-app-audit' : 'auditoria-apps-ia', locale)!.detail;
  return {
    detail,
    fields: {
      workflow: detail.workflow,
      stages: detail.stages,
      deliverables: detail.deliverables,
      potential: detail.potential,
    },
  };
};

describe('audit flow data', () => {
  it('stores the audit flow fields in Portuguese', () => {
    const { detail, fields } = flow('pt-BR');
    expect(detail.workflow).toHaveLength(4);
    for (const step of detail.workflow!) {
      expect(step.icon).toMatch(/^lucide:/);
      expect(step.points!.length).toBeGreaterThanOrEqual(2);
      expect(step.points!.length).toBeLessThanOrEqual(3);
      expect(step.summary).toBeTruthy();
    }
    expect(detail.stages).toHaveLength(3);
    for (const stage of detail.stages!) {
      expect(stage.icon).toMatch(/^lucide:/);
      expect(stage.deliverables!.length).toBeGreaterThanOrEqual(4);
    }
    expect(detail.deliverables).toHaveLength(7);
    expect(detail.potential).toHaveLength(3);
    for (const pillar of detail.potential!) expect(pillar.icon).toMatch(/^lucide:/);
    expect(inventedNumbersIn(JSON.stringify(fields))).toEqual([]);
  });

  it('keeps the English audit flow in step with Portuguese and free of Portuguese', () => {
    const pt = flow('pt-BR');
    const en = flow('en');
    expect(en.detail.workflow).toHaveLength(pt.detail.workflow!.length);
    expect(en.detail.stages).toHaveLength(pt.detail.stages!.length);
    expect(en.detail.deliverables).toHaveLength(pt.detail.deliverables!.length);
    expect(en.detail.potential).toHaveLength(pt.detail.potential!.length);
    en.detail.stages!.forEach((stage, index) => {
      expect(stage.deliverables).toHaveLength(pt.detail.stages![index].deliverables!.length);
      expect(stage.icon).toBe(pt.detail.stages![index].icon);
    });
    expect(ptLeftovers(JSON.stringify(en.fields))).toEqual([]);
    expect(inventedNumbersIn(JSON.stringify(en.fields))).toEqual([]);
  });
});
