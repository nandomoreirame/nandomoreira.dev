import { describe, expect, it } from 'vitest';
import { markdownForPathIn } from '../../src/lib/ai-view/registry';
import { detailFor, detailSlugs, servicesFor } from '../../src/lib/sales/catalog';
import { salesCopy } from '../../src/lib/sales/copy';
import { ptLeftovers } from '../helpers/pt-leftovers';

const site = new URL('https://nandomoreira.dev');

describe('AI view of the services pages', () => {
  it.each([
    ['servicos', 'pt-BR', '/servicos', '/servicos.md'],
    ['en/services', 'en', '/en/services', '/en/services.md'],
  ] as const)('serves the hub at %s', async (path, locale, humanPath, mdPath) => {
    const page = await markdownForPathIn(site, path, true);
    expect(page, path).toBeDefined();
    expect(page!.humanPath).toBe(humanPath);
    expect(page!.mdPath).toBe(mdPath);
    expect(page!.title).toBe(salesCopy(locale).hub.title);
    for (const service of servicesFor(locale)) {
      expect(page!.markdown).toContain(service.title);
      expect(page!.markdown).toContain(`https://nandomoreira.dev${service.href}`);
    }
  });

  it('serves every detail page in both locales with its own blocks', async () => {
    for (const locale of ['pt-BR', 'en'] as const) {
      for (const slug of detailSlugs(locale)) {
        const service = detailFor(slug, locale)!;
        const path = service.href!.slice(1);
        const page = await markdownForPathIn(site, path, true);
        expect(page, path).toBeDefined();
        expect(page!.humanPath).toBe(service.href);
        expect(page!.mdPath).toBe(`${service.href}.md`);
        expect(page!.title).toBe(service.title);
        const { detail } = service;
        const md = page!.markdown;
        expect(md).toContain(`url: https://nandomoreira.dev${service.href}`);
        expect(md).toContain(detail.hero.title);
        expect(md).toContain(detail.readiness!.title);
        for (const risk of detail.risks!.items) expect(md, path).toContain(risk.title);
        for (const stage of detail.stages!) expect(md).toContain(stage.title);
        for (const step of detail.workflow!) expect(md).toContain(step.title);
        for (const faq of detail.faq) expect(md).toContain(faq.question);
        for (const phrase of detail.triggers!.items) expect(md).toContain(phrase);
        if (locale === 'en') expect(ptLeftovers(md), path).toEqual([]);
      }
    }
  });

  it('includes the exclusive block of each service', async () => {
    const md = async (path: string) => (await markdownForPathIn(site, path, true))!.markdown;
    const web = detailFor('sistemas-web')!.detail;
    for (const layer of web.architecture!.layers) expect(await md('servicos/sistemas-web')).toContain(layer.title);
    const auto = detailFor('ia-dados-automacao')!.detail;
    for (const step of auto.pipeline!.after.steps) expect(await md('servicos/ia-dados-automacao')).toContain(step);
    const gov = detailFor('governanca-ia')!.detail;
    for (const column of gov.autonomy!.columns) expect(await md('servicos/governanca-ia')).toContain(column.title);
    const site_ = detailFor('sites-lojas-virtuais')!.detail;
    for (const callout of site_.pageAnatomy!.callouts) expect(await md('servicos/sites-lojas-virtuais')).toContain(callout.title);
  });

  it('returns nothing for an unknown service', async () => {
    expect(await markdownForPathIn(site, 'servicos/nao-existe', true)).toBeUndefined();
    expect(await markdownForPathIn(site, 'en/services/missing', true)).toBeUndefined();
  });
});
