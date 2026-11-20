import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { serviceSchema } from '../../src/lib/sales/catalog-schema';
import { auditOfferFor } from '../../src/lib/audit/offer';
import { SERVICES } from '../../src/lib/hire/schema';
import { SALES_SERVICES, detailFor, detailSlugs, serviceAnchor } from '../../src/lib/sales/catalog';
import { SALES_SERVICES_EN } from '../../src/lib/sales/catalog-en';

const CORE = ['ai-app-audit', 'web-product', 'automation', 'ai-governance', 'website'];

describe('5-service catalog', () => {
  it('offers the 5 core services in order with proving cases', () => {
    expect(SERVICES).toContain('ai-governance');
    expect(SALES_SERVICES.map(s => s.service)).toEqual(CORE);
    expect(SALES_SERVICES_EN.map(s => s.service)).toEqual(CORE);
    expect(SALES_SERVICES.slice(1).map(s => s.caseSlug)).toEqual([
      'operations-console',
      'financial-normalization',
      'ai-dev-framework',
      'encantos-brincantes',
    ]);
    expect(detailSlugs('pt-BR')).toEqual(['auditoria-apps-ia', 'sistemas-web', 'ia-dados-automacao', 'governanca-ia', 'sites-lojas-virtuais']);
    expect(detailSlugs('en')).toEqual(['ai-app-audit', 'web-systems', 'ai-data-automation', 'ai-governance', 'websites-stores']);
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

const base = {
  slug: 'auditoria-apps-ia',
  service: 'ai-app-audit' as const,
  icon: 'lucide:shield-check',
  title: 'Auditoria e correção de apps feitas com IA',
  summary: 'Diagnóstico do app.',
  audience: 'Quem lançou um app com IA.',
  receives: ['Relatório', 'Prioridades', 'Proposta de correção'],
};

const item = { title: 'Título', text: 'Texto', note: 'Nota' };

describe('ServiceDetail offer fields', () => {
  it('accepts offer fields without a comparison and requires a hero title', () => {
    const parsed = serviceSchema.parse({
      ...base,
      href: '/servicos/auditoria-apps-ia',
      detail: {
        hero: { title: 'H1 de problema', lead: 'Lead', cta: 'Pedir o diagnóstico do meu app' },
        anatomy: [item, item, item, item],
        fit: [
          { title: 'A', text: 'a' },
          { title: 'B', text: 'b' },
          { title: 'C', text: 'c' },
          { title: 'D', text: 'd' },
        ],
        included: [{ title: 'Relatório', text: 'Com evidências.' }],
        addons: [{ title: 'Correção', text: 'Contrato à parte.' }],
        underTheHood: ['Método visível.'],
        faq: [{ question: 'A correção entra?', answer: 'Não. É contratada à parte.' }],
        workflow: [{ title: 'Conversa', text: '30 minutos, sem custo.' }],
        offerFacts: [{ label: 'A partir de', value: 'R$ 5.900' }],
        excluded: [{ icon: 'lucide:shield-off', title: 'Teste de invasão', text: 'Fora do diagnóstico.' }],
        stages: [
          { title: 'Diagnóstico', text: 'Relatório e apresentação.' },
          { title: 'Correção', text: 'Só do que for aprovado.' },
          { title: 'Acompanhamento', text: 'Mensal, opcional.' },
        ],
      },
    });
    expect(parsed.detail?.hero.title).toBe('H1 de problema');
    expect(parsed.detail?.comparison).toBeUndefined();
    expect(parsed.detail?.workflow).toHaveLength(1);
    expect(parsed.detail?.stages).toHaveLength(3);
    expect(() =>
      serviceSchema.parse({
        ...base,
        detail: {
          hero: { lead: 'Lead', cta: 'CTA' },
          anatomy: [item, item, item, item],
          fit: [
            { title: 'A', text: 'a' },
            { title: 'B', text: 'b' },
            { title: 'C', text: 'c' },
            { title: 'D', text: 'd' },
          ],
          included: [{ title: 'A', text: 'a' }],
          addons: [{ title: 'A', text: 'a' }],
          underTheHood: ['x'],
          faq: [{ question: 'Q', answer: 'A' }],
        },
      }),
    ).toThrow(z.ZodError);
  });
});

describe('audit catalog source', () => {
  it('stores the audit offer as ServiceDetail in the catalog', () => {
    const pt = detailFor('auditoria-apps-ia');
    const en = detailFor('ai-app-audit', 'en');
    expect(pt?.detail).toBeDefined();
    expect(en?.detail).toBeDefined();
    expect(pt?.title).toBe('Auditoria e correção de apps feitas com IA');
    expect(pt?.detail.hero.title).not.toBe(pt?.title);
    expect(en?.detail.hero.title).not.toBe(en?.title);
    expect(pt?.detail.workflow?.length).toBeGreaterThan(0);
    expect(pt?.detail.stages).toHaveLength(3);
    expect(pt?.detail.excluded?.length).toBeGreaterThan(0);
    expect(pt?.detail.offerFacts?.length).toBeGreaterThan(0);
    expect(auditOfferFor('pt-BR').detail).toEqual(pt?.detail);
    expect(auditOfferFor('en').detail).toEqual(en?.detail);
    expect(SALES_SERVICES[0].detail).toBe(pt?.detail);
    expect(SALES_SERVICES_EN[0].detail).toBe(en?.detail);
  });
});

describe('ServiceDetail flow fields', () => {
  it('accepts icons, points, summaries, deliverables and three potential pillars', () => {
    const flowItem = { title: 'Título', text: 'Texto' };
    const baseDetail = {
      hero: { title: 'H1', lead: 'Lead', cta: 'CTA' },
      anatomy: Array.from({ length: 4 }, () => ({ ...flowItem, note: 'Nota' })),
      fit: Array.from({ length: 4 }, () => flowItem),
      included: [flowItem],
      addons: [flowItem],
      underTheHood: ['Método'],
      faq: [{ question: 'Pergunta', answer: 'Resposta' }],
    };
    const service = (extra: Record<string, unknown>) => ({
      slug: 'auditoria-apps-ia',
      service: 'ai-app-audit',
      icon: 'lucide:shield-check',
      title: 'Título',
      summary: 'Resumo',
      audience: 'Público',
      receives: ['a', 'b', 'c'],
      detail: { ...baseDetail, ...extra },
    });
    const parsed = serviceSchema.parse(
      service({
        workflow: [{ ...flowItem, icon: 'lucide:message-circle', points: ['a', 'b'], summary: 'Resumo' }],
        stages: [{ ...flowItem, icon: 'lucide:scan-search', deliverables: ['a', 'b', 'c', 'd'] }],
        deliverables: ['a', 'b', 'c', 'd'],
        potential: [1, 2, 3].map(n => ({ icon: 'lucide:badge-check', title: `T${n}`, text: `x${n}` })),
      }),
    );
    expect(parsed.detail?.workflow?.[0].points).toEqual(['a', 'b']);
    expect(parsed.detail?.stages?.[0].deliverables).toHaveLength(4);
    expect(parsed.detail?.deliverables).toHaveLength(4);
    expect(parsed.detail?.potential).toHaveLength(3);
  });

  it('rejects two potential pillars and an empty points list', () => {
    const flowItem = { title: 'Título', text: 'Texto' };
    const baseDetail = {
      hero: { title: 'H1', lead: 'Lead', cta: 'CTA' },
      anatomy: Array.from({ length: 4 }, () => ({ ...flowItem, note: 'Nota' })),
      fit: Array.from({ length: 4 }, () => flowItem),
      included: [flowItem],
      addons: [flowItem],
      underTheHood: ['Método'],
      faq: [{ question: 'Pergunta', answer: 'Resposta' }],
    };
    const service = (extra: Record<string, unknown>) => ({
      slug: 'auditoria-apps-ia',
      service: 'ai-app-audit',
      icon: 'lucide:shield-check',
      title: 'Título',
      summary: 'Resumo',
      audience: 'Público',
      receives: ['a', 'b', 'c'],
      detail: { ...baseDetail, ...extra },
    });
    const pillar = { icon: 'lucide:badge-check', title: 'T', text: 'x' };
    expect(() => serviceSchema.parse(service({ potential: [pillar, pillar] }))).toThrow();
    expect(() => serviceSchema.parse(service({ workflow: [{ ...flowItem, points: [] }] }))).toThrow();
  });
});
