import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import ServiceDetail from '../../src/components/sales/ServiceDetail.astro';
import { detailFor, detailSlugs } from '../../src/lib/sales/catalog';
import { AGENT_TOOLS, toolFor } from '../../src/lib/sales/tools';
import { fillGrid } from '../../src/lib/layout/fill-grid';
import { renderDetail, section } from '../helpers/services-pages-render';
import { inventedNumbersIn, visibleText } from '../helpers/invented-numbers';
import { ptLeftovers } from '../helpers/pt-leftovers';

/** The block only one service draws, keyed by its section id. */
const EXCLUSIVE = {
  'ai-app-audit': 'audit-receives',
  'web-product': 'architecture',
  automation: 'pipeline',
  'ai-governance': 'autonomy',
  website: 'page-anatomy',
} as const;
const EXCLUSIVE_IDS = ['architecture', 'pipeline', 'autonomy', 'page-anatomy'];

const pages = (['pt-BR', 'en'] as const).flatMap(locale => detailSlugs(locale).map(slug => [slug, locale] as const));

describe('agent tools', () => {
  it('names every tool and draws its real logo', () => {
    expect(toolFor('claude-code')).toEqual({ name: 'Claude Code', icon: 'simple-icons:claude' });
    expect(toolFor('codex').icon).toBe('simple-icons:openai');
    expect(toolFor('grok')).toEqual({ name: 'Grok', icon: 'tools/grok' });
    expect(toolFor('agy')).toEqual({ name: 'Agy', icon: 'tools/antigravity' });
    expect(toolFor('lovable')).toEqual({ name: 'Lovable', icon: 'tools/lovable' });
    expect(toolFor('bolt')).toEqual({ name: 'Bolt', icon: 'tools/bolt' });
    expect(toolFor('nextjs')).toEqual({ name: 'Next.js', icon: 'simple-icons:nextdotjs' });
  });

  it('lists the tools of my own workflow', () => {
    expect(AGENT_TOOLS).toEqual(['claude-code', 'codex', 'grok', 'agy', 'cursor']);
  });
});

describe('structured service pages', () => {
  it('stores the shared blocks for every service, with the same shape in both locales', () => {
    for (const [index, slug] of detailSlugs('pt-BR').entries()) {
      const pt = detailFor(slug, 'pt-BR')!;
      const en = detailFor(detailSlugs('en')[index], 'en')!.detail;
      const { detail } = pt;
      for (const block of [detail, en]) {
        expect(block.readiness?.prototype.items.length, slug).toBeGreaterThanOrEqual(4);
        expect(block.readiness!.production.items).toHaveLength(block.readiness!.prototype.items.length);
        expect(block.risks!.items.length, slug).toBeGreaterThanOrEqual(6);
        expect(block.triggers!.items.length, slug).toBeGreaterThanOrEqual(4);
        expect(block.journey?.title, slug).toBeTruthy();
        expect(block.process?.title, slug).toBeTruthy();
      }
      expect(en.risks!.items.map(risk => risk.severity)).toEqual(detail.risks!.items.map(risk => risk.severity));
      expect(en.builtWith?.tools).toEqual(detail.builtWith?.tools);
    }
  });

  it('places the shared blocks in order on every page', async () => {
    for (const [slug, locale] of pages) {
      const { html } = await renderDetail(slug, locale);
      const order = ['detail-title', 'readiness', 'risks', 'journey', 'process', 'audit-receives', 'audit-about', 'triggers', 'audit-faq-title', 'other-services'];
      const positions = order.map(id => html.indexOf(`aria-labelledby="${id}"`));
      for (const [index, position] of positions.entries()) expect(position, `${slug} ${order[index]}`).toBeGreaterThan(-1);
      expect(positions, slug).toEqual([...positions].sort((a, b) => a - b));
      expect(html, slug).not.toContain('aria-labelledby="symptoms"');
      expect(html, slug).not.toContain('data-stage-stepper');
    }
  }, 30000);

  it('gives each service one exclusive block and keeps the others off its page', async () => {
    for (const [slug, locale] of pages) {
      const { html } = await renderDetail(slug, locale);
      const { service } = detailFor(slug, locale)!;
      const own = EXCLUSIVE[service as keyof typeof EXCLUSIVE];
      expect(section(html, own), `${slug} ${own}`).not.toBe('');
      for (const id of EXCLUSIVE_IDS.filter(id => id !== own)) {
        expect(html, `${slug} ${id}`).not.toContain(`aria-labelledby="${id}"`);
      }
      expect(html.includes('data-report-mock'), slug).toBe(service === 'ai-app-audit');
    }
  }, 30000);

  it('labels every risk with a visible severity', async () => {
    for (const [slug, locale] of pages) {
      const risks = section((await renderDetail(slug, locale)).html, 'risks');
      const items = detailFor(slug, locale)!.detail.risks!.items;
      expect(risks.match(/data-risk-card/g)).toHaveLength(items.length);
      expect(risks.match(/data-severity="(critical|high|medium)"/g)).toHaveLength(items.length);
      for (const risk of items) expect(risks).toContain(risk.title);
    }
  }, 30000);

  it('switches journey phases with native radios, the first one selected, and no script', async () => {
    for (const [slug, locale] of pages) {
      const journey = section((await renderDetail(slug, locale)).html, 'journey');
      const { stages } = detailFor(slug, locale)!.detail;
      const radios = [...journey.matchAll(/<input[^>]*type="radio"[^>]*>/g)].map(match => match[0]);
      expect(radios).toHaveLength(stages!.length);
      expect(radios[0]).toContain('checked');
      expect(radios.slice(1).some(radio => radio.includes('checked'))).toBe(false);
      expect(journey.match(/data-journey-panel/g)).toHaveLength(stages!.length);
      expect(journey).not.toContain('<script');
    }
  }, 30000);

  it('numbers the four steps of how it starts', async () => {
    for (const [slug, locale] of pages) {
      const process = section((await renderDetail(slug, locale)).html, 'process');
      expect(process.match(/data-process-step/g), slug).toHaveLength(4);
    }
  }, 30000);

  it('quotes the trigger phrases', async () => {
    for (const [slug, locale] of pages) {
      const triggers = section((await renderDetail(slug, locale)).html, 'triggers');
      for (const phrase of detailFor(slug, locale)!.detail.triggers!.items) expect(triggers).toContain(phrase);
    }
  }, 30000);

  it('shows the tool strip by name and logo where the service has one', async () => {
    for (const [slug, locale] of pages) {
      const { html } = await renderDetail(slug, locale);
      const strip = detailFor(slug, locale)!.detail.builtWith;
      const block = section(html, 'built-with');
      if (!strip) {
        expect(block, slug).toBe('');
        continue;
      }
      expect(visibleText(block)).toContain(strip.label);
      for (const id of strip.tools) expect(visibleText(block)).toContain(toolFor(id).name);
      expect(block.match(/data-tool-logo/g)).toHaveLength(strip.tools.length);
    }
  }, 30000);

  it('lists my agents with their logos in the about section', async () => {
    for (const [slug, locale] of pages) {
      const about = section((await renderDetail(slug, locale)).html, 'audit-about');
      for (const id of AGENT_TOOLS) expect(visibleText(about)).toContain(toolFor(id).name);
      expect(about.match(/data-tool-logo/g)).toHaveLength(AGENT_TOOLS.length);
    }
  }, 30000);

  it('invents no figures and keeps the English pages free of Portuguese', async () => {
    for (const [slug, locale] of pages) {
      const { html } = await renderDetail(slug, locale);
      expect(inventedNumbersIn(visibleText(html)), slug).toEqual([]);
      if (locale === 'en') expect(ptLeftovers(html), slug).toEqual([]);
    }
  }, 30000);

  it('falls back to the previous layout for a detail without risks', async () => {
    const web = detailFor('sistemas-web')!;
    const { risks: _risks, ...detail } = web.detail;
    const html = await (await AstroContainer.create()).renderToString(ServiceDetail, {
      props: { locale: 'pt-BR', service: { ...web, detail } },
    });
    expect(html).toContain('aria-labelledby="symptoms"');
    expect(html).toContain('data-stage-stepper');
    expect(html).not.toContain('aria-labelledby="risks"');
  });
});

describe('card grids without holes', () => {
  /** The class attribute of each card matched by `marker` inside `block`. */
  const cardClasses = (block: string, marker: string) =>
    [...block.matchAll(new RegExp(`<(?:li|a)[^>]*${marker}[^>]*class="([^"]*)"|<(?:li|a)[^>]*class="([^"]*)"[^>]*${marker}`, 'g'))].map(
      match => match[1] ?? match[2],
    );

  it('widens the first cards so every row of every grid closes', async () => {
    for (const [slug, locale] of pages) {
      const { html } = await renderDetail(slug, locale);
      const { detail } = detailFor(slug, locale)!;
      const grids = [
        [section(html, 'risks'), 'data-risk-card', detail.risks!.items.length, { sm: 2, lg: 4 }],
        [section(html, 'triggers'), 'data-trigger', detail.triggers!.items.length, { sm: 2, lg: 3 }],
        [section(html, 'audit-excluded'), 'data-excluded-item', detail.excluded?.length ?? 0, { md: 3 }],
        [section(html, 'other-services'), 'data-other-service', 4, { sm: 2, lg: 4 }],
      ] as const;
      for (const [block, marker, count, grid] of grids) {
        if (count === 0) continue;
        const classes = cardClasses(block, marker);
        expect(classes, `${slug} ${marker}`).toHaveLength(count);
        fillGrid(count, grid).forEach((span, index) => {
          for (const name of span.split(' ').filter(Boolean)) expect(classes[index], `${slug} ${marker} ${index}`).toContain(name);
        });
      }
    }
  }, 30000);
});

describe('exclusive blocks', () => {
  it('draws the web system architecture as layers with their tools', async () => {
    for (const [slug, locale] of [['sistemas-web', 'pt-BR'], ['web-systems', 'en']] as const) {
      const block = section((await renderDetail(slug, locale)).html, 'architecture');
      const { architecture } = detailFor(slug, locale)!.detail;
      expect(block.match(/data-layer/g)).toHaveLength(architecture!.layers.length);
      for (const layer of architecture!.layers) {
        expect(block).toContain(layer.title);
        for (const id of layer.tools) expect(visibleText(block)).toContain(toolFor(id).name);
      }
    }
  });

  it('draws the manual routine against the automated pipeline', async () => {
    for (const [slug, locale] of [['ia-dados-automacao', 'pt-BR'], ['ai-data-automation', 'en']] as const) {
      const block = section((await renderDetail(slug, locale)).html, 'pipeline');
      const { pipeline } = detailFor(slug, locale)!.detail;
      expect(block.match(/data-pipeline-step="before"/g)).toHaveLength(pipeline!.before.steps.length);
      expect(block.match(/data-pipeline-step="after"/g)).toHaveLength(pipeline!.after.steps.length);
    }
  });

  it('splits agent autonomy into what runs alone, what needs review and what is blocked', async () => {
    for (const [slug, locale] of [['governanca-ia', 'pt-BR'], ['ai-governance', 'en']] as const) {
      const block = section((await renderDetail(slug, locale)).html, 'autonomy');
      const { autonomy } = detailFor(slug, locale)!.detail;
      expect(autonomy!.columns.map(column => column.tone)).toEqual(['auto', 'review', 'blocked']);
      for (const column of autonomy!.columns) {
        expect(block).toContain(`data-autonomy="${column.tone}"`);
        for (const item of column.items) expect(block).toContain(item);
      }
    }
  });

  it('annotates a page mock with numbered callouts', async () => {
    for (const [slug, locale] of [['sites-lojas-virtuais', 'pt-BR'], ['websites-stores', 'en']] as const) {
      const block = section((await renderDetail(slug, locale)).html, 'page-anatomy');
      const { pageAnatomy } = detailFor(slug, locale)!.detail;
      expect(block.match(/data-callout=/g)).toHaveLength(pageAnatomy!.callouts.length);
      expect(block.match(/data-pin=/g)).toHaveLength(pageAnatomy!.callouts.length);
      for (const callout of pageAnatomy!.callouts) expect(block).toContain(callout.title);
    }
  });
});
