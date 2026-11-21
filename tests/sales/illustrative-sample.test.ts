import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it, vi } from 'vitest';
import { showIllustrativeSample } from '../../src/lib/sales/illustrative-sample';
import EnglishDetail from '../../src/pages/en/services/[slug].astro';
import Detail from '../../src/pages/servicos/[slug].astro';
import Services from '../../src/pages/servicos/index.astro';

describe('illustrative audit sample', () => {
  it('shows the illustrative audit sample only in development', async () => {
    expect(showIllustrativeSample({ DEV: true, MODE: 'development' })).toBe(true);
    expect(showIllustrativeSample({ DEV: false, MODE: 'production' })).toBe(false);
    expect(showIllustrativeSample({ DEV: true, MODE: 'test' })).toBe(false);
    expect(showIllustrativeSample({ DEV: false, MODE: 'staging' })).toBe(true);
    expect(showIllustrativeSample({ DEV: false, MODE: 'development' })).toBe(false);

    const container = await AstroContainer.create();
    const audit = await (
      await container.renderToResponse(Detail, {
        params: { slug: 'auditoria-apps-ia' },
        request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
      })
    ).text();
    const hub = await (
      await container.renderToResponse(Services, {
        request: new Request('https://nandomoreira.dev/servicos'),
      })
    ).text();
    expect(audit).toMatch(/data-sample-report/);
    expect(audit).not.toMatch(/ilustrativo|illustrative/i);
    expect(hub).not.toMatch(/ilustrativo|illustrative/i);
  });
});

it('renders the labeled fictional report in development and staging', async () => {
  try {
    const container = await AstroContainer.create();
    vi.stubEnv('DEV', true);
    vi.stubEnv('MODE', 'development');
    const pt = await container.renderToString(Detail, {
      params: { slug: 'auditoria-apps-ia' },
      request: new Request('https://nandomoreira.dev/servicos/auditoria-apps-ia'),
    });
    expect(pt).toContain('Relatório ilustrativo');
    vi.stubEnv('DEV', false);
    vi.stubEnv('MODE', 'staging');
    const en = await container.renderToString(EnglishDetail, {
      params: { slug: 'ai-app-audit' },
      request: new Request('https://nandomoreira.dev/en/services/ai-app-audit'),
    });
    expect(en).toContain('Illustrative report');
  } finally {
    vi.unstubAllEnvs();
  }
});
