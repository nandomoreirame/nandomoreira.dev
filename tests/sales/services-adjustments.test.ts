import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ProcessColumns from '../../src/components/sales/ProcessColumns.astro';
import ProofStack from '../../src/components/sales/ProofStack.astro';
import { generateArt } from '../../src/lib/art';
import { detailFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';
import { count, renderAudit, renderHub, section } from '../helpers/services-pages-render';
import ServiceDetail from '../../src/components/sales/ServiceDetail.astro';

/** A detail without risks renders the previous layout, which these components still serve. */
const renderFallback = async () => {
  const web = detailFor('sistemas-web')!;
  const { risks: _risks, ...detail } = web.detail;
  return (await AstroContainer.create()).renderToString(ServiceDetail, {
    props: { locale: 'pt-BR', service: { ...web, detail } },
  });
};

const renderColumns = async () => {
  const { method } = salesCopy('pt-BR').hub;
  const html = await (
    await AstroContainer.create()
  ).renderToString(ProcessColumns, {
    props: { steps: method.steps, stageLabel: method.stageLabel },
  });
  return { html, method };
};

describe('services adjustments', () => {
  it('keeps the hero art and the standard closing CTA card', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await renderHub(locale);
      const hero = section(html, 'hero-title');
      expect(hero).toContain('data-parallax-root');
      expect(hero).toContain('data-hero-art');
      expect(html).toMatch(
        /<div class="mx-auto w-full max-w-page px-lg md:px-20 lg:px-40"><section class="[^"]*\bmy-3xl\b[^"]*" aria-labelledby="orcamento-heading">/,
      );
      expect(html).toMatch(/<button[^>]*command="show-modal"[^>]*commandfor="quote-dialog"/);
    }
  });
});

describe('process columns', () => {
  it('renders process columns with labels, points, summaries and arrows', async () => {
    const { html, method } = await renderColumns();
    expect(html).toMatch(/<ol[^>]*data-process-columns/);
    expect(count(html, /data-process-step/g)).toBe(method.steps.length);
    method.steps.forEach((step, index) => {
      expect(html).toContain(`${method.stageLabel} ${String(index + 1).padStart(2, '0')}`);
      expect(html).toContain(step.title);
      for (const point of step.points) expect(html).toContain(point);
      expect(html).toContain(step.summary);
    });
    expect(html).toContain('<svg');
  });

  it('stacks process columns below lg with decorative connectors', async () => {
    const { html, method } = await renderColumns();
    expect(html).toContain('lg:flex-row');
    expect(html).not.toContain('lg:grid-cols-4');
    const arrows = html.match(/<[^>]*data-step-arrow[^>]*>/g) ?? [];
    expect(arrows).toHaveLength(method.steps.length - 1);
    for (const arrow of arrows) expect(arrow).toContain('aria-hidden="true"');
    expect(html).toContain('hidden lg:block');
    expect(html).toContain('lg:hidden');
  });
});

describe('process columns on a detail page', () => {
  it('renders the workflow as process columns', async () => {
    const html = await renderFallback();
    const workflow = section(html, 'audit-process');
    const steps = detailFor('sistemas-web')!.detail.workflow!;
    expect(workflow).toContain('data-process-columns');
    expect(count(workflow, /data-process-step/g)).toBe(steps.length);
    for (const step of steps) {
      expect(workflow).toContain(step.title);
      expect(workflow).toContain(step.summary!);
      for (const point of step.points!) expect(workflow).toContain(point);
    }
    expect(workflow).not.toContain('border-l border-primary pl-md');
  });
});

describe('stage stepper markup', () => {
  it('renders the stage stepper with an open first stage and linked panels', async () => {
    const html = await renderFallback();
    const root = section(html, 'audit-stages');
    const stages = detailFor('sistemas-web')!.detail.stages!;
    expect(root).toContain('data-stage-stepper');
    const buttons = root.match(/<button[^>]*data-stage-button[^>]*>/g) ?? [];
    const panels = root.match(/<div[^>]*data-stage-panel[^>]*>/g) ?? [];
    expect(buttons).toHaveLength(stages.length);
    expect(panels).toHaveLength(stages.length);
    buttons.forEach((button, index) => {
      expect(button).toContain(`aria-expanded="${index === 0}"`);
      const controls = button.match(/aria-controls="([^"]+)"/)?.[1];
      expect(controls).toBeTruthy();
      expect(panels[index]).toContain(`id="${controls}"`);
      expect(panels[index]).toContain('role="region"');
      expect(panels[index]).toContain('aria-labelledby=');
      expect(/\shidden(?=[\s>=])/.test(panels[index])).toBe(index > 0);
    });
    stages.forEach((stage, index) => {
      expect(root).toContain(`Etapa ${String(index + 1).padStart(2, '0')}`);
      expect(root).toContain(stage.title);
      for (const item of stage.deliverables!) expect(root).toContain(item);
    });
    expect(count(root, /<ul[^>]*data-stage-deliverables/g)).toBe(stages.length);
    expect(count(root, /data-step-arrow/g)).toBe(stages.length - 1);
  });
});

describe('deliverables section on a detail page', () => {
  it('renders the deliverables as a two-column list', async () => {
    const html = await renderFallback();
    const block = section(html, 'audit-receives');
    const { detail } = detailFor('sistemas-web')!;
    expect(block).toContain(salesCopy('pt-BR').detail.receives);
    const list = block.match(/<ul[^>]*data-deliverables[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '';
    expect(list).toContain('md:grid-cols-2');
    expect(count(list, /<li\b/g)).toBe(detail.deliverables!.length);
    for (const item of detail.deliverables!) expect(list).toContain(item);
    expect(count(list, /<svg/g)).toBe(detail.deliverables!.length);
  });
});

describe('audit potential section', () => {
  it('renders three potential pillars', async () => {
    const html = await renderAudit();
    const block = section(html, 'audit-potential');
    const { detail } = detailFor('auditoria-apps-ia')!;
    const labels = salesCopy('pt-BR').detail;
    expect(block).toContain(labels.potential.title);
    expect(block).toContain(detail.labels!.potentialLead);
    expect(count(block, /data-pillar/g)).toBe(3);
    for (const pillar of detail.potential!) {
      expect(block).toContain(pillar.title);
      expect(block).toContain(pillar.text);
    }
    expect(count(block, /<svg/g)).toBe(3);
  });
});

describe('audit section order', () => {
  it('places the new audit sections in order and alternates surfaces', async () => {
    const html = await renderAudit();
    const ids = ['journey', 'process', 'audit-receives', 'audit-potential', 'audit-excluded'];
    const positions = ids.map(id => html.indexOf(`aria-labelledby="${id}"`));
    expect(positions.every(position => position >= 0)).toBe(true);
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
    const surface = ids.map(id => /\bbg-surface\b/.test(section(html, id).match(/^<section[^>]*>/)?.[0] ?? ''));
    surface.slice(1).forEach((value, index) => expect(value).not.toBe(surface[index]));
  });
});

const proofs = [
  {
    slug: 'bragstack',
    title: 'BragStack',
    tag: 'Produto web',
    text: 'Texto um.',
    href: '/portfolio/bragstack',
    confidential: false,
  },
  {
    slug: 'financial-normalization',
    title: 'Normalização de dados financeiros',
    tag: 'IA, dados e automação',
    text: 'Texto dois.',
    href: '/portfolio/financial-normalization',
    confidential: true,
  },
].map(proof => ({ ...proof, art: generateArt({ slug: proof.slug, block: 'professional', aspect: 'card' }) }));

const renderStack = async () =>
  (await AstroContainer.create()).renderToString(ProofStack, {
    props: { proofs, linkLabel: 'Ver case', confidentialLabel: 'Confidencial' },
  });

describe('proof stack', () => {
  it('renders proof cards with text, art and the case link', async () => {
    const html = await renderStack();
    expect(html).toMatch(/<ul[^>]*data-proof-stack/);
    expect(count(html, /data-proof-card/g)).toBe(proofs.length);
    for (const proof of proofs) {
      expect(html).toContain(proof.title);
      expect(html).toContain(proof.text);
      expect(html).toContain(proof.tag);
      expect(html).toContain(`href="${proof.href}"`);
    }
    expect(count(html, /<a\b/g)).toBe(proofs.length * 3);
    expect(html).toContain('Ver case');
    expect(count(html, /data-icon="lucide:arrow-right"/g)).toBe(proofs.length);
    expect(html).not.toMatch(/>\s*0[1-4]\s*</);
    expect(html).not.toContain('border-l');
  });

  it('redacts the confidential proof card and keeps its art decorative', async () => {
    const html = await renderStack();
    const cards = html.match(/<li[^>]*data-proof-card[\s\S]*?<\/li>/g) ?? [];
    expect(cards).toHaveLength(2);
    expect(cards[0]).not.toContain('data-proof-confidential');
    expect(cards[1]).toContain('data-proof-confidential');
    expect(cards[1]).toContain('Confidencial');
    for (const card of cards) {
      const art = card.match(/<div[^>]*data-proof-art[^>]*>/)?.[0] ?? '';
      expect(art).toContain('aria-hidden="true"');
      expect(card).toContain('<svg');
    }
  });
});

describe('hub wiring', () => {
  it('keeps the hub section order and shows the new method and proof sections', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      const html = await renderHub(locale);
      const ids = [
        'hero-title',
          'servicos-title',
        'metodo-title',
        'provas-title',
        'depoimentos-title',
        'duvidas-title',
        'orcamento-heading',
      ];
      const order = ids.map(id => html.indexOf(`id="${id}"`));
      expect(order.every(index => index >= 0)).toBe(true);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
      const method = section(html, 'metodo-title');
      const { hub } = salesCopy(locale);
      expect(count(method, /data-process-step/g)).toBe(hub.method.steps.length);
      expect(method).not.toContain('data-process-columns');
      expect(method).toMatch(/<ol[^>]*class="[^"]*md:grid-cols-2/);
      for (const step of hub.method.steps) expect(method).toContain(step.title);
      expect(method).toContain(hub.method.link);
      expect(method).not.toContain('border-l border-primary pl-md');
      const proofs = section(html, 'provas-title');
      expect(count(proofs, /data-proof-card/g)).toBe(4);
      expect(proofs).not.toMatch(/inline-flex min-h-11 items-center rounded-md border border-border-strong/);
      expect(proofs).not.toContain('Liquid');
      expect(section(html, 'hero-title')).toContain('data-hero-art');
    }
  });
});

describe('new sections in both locales', () => {
  it('keeps the new sections free of invented numbers and Portuguese leakage', async () => {
    const pages = [
      await renderHub('pt-BR'),
      await renderHub('en'),
      await renderAudit('pt-BR'),
      await renderAudit('en'),
    ];
    for (const html of pages) expect(inventedNumbersIn(visibleText(html))).toEqual([]);
    const [, enHub, , enAudit] = pages;
    expect(ptLeftovers(enHub)).toEqual([]);
    expect(ptLeftovers(enAudit)).toEqual([]);
    expect(`${enHub}${enAudit}`).not.toMatch(/Etapa 0\d|O que você recebe|Veja o potencial|Ver case/);
    const en = detailFor('ai-app-audit', 'en')!.detail;
    for (const text of [...en.deliverables!, ...en.potential!.map(pillar => pillar.title)]) {
      expect(enAudit).toContain(text);
    }
    const hub = salesCopy('en').hub;
    for (const entry of hub.proofs.cases) expect(enHub).toContain(entry.text);
    expect(enHub).toContain(hub.method.steps[0].summary);
  });
});
