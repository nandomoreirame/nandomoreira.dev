import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { afterEach, describe, expect, it, vi } from 'vitest';
import LiveBar from '../../src/components/layout/LiveBar.astro';
import HomePage from '../../src/components/pages/HomePage.astro';

const render = async () =>
  (await AstroContainer.create()).renderToString(LiveBar, {
    request: new Request('https://nandomoreira.dev/'),
  });

describe('live bar visibility in the site layout', () => {
  afterEach(() => vi.unstubAllEnvs());

  it.each([
    [undefined, false],
    ['false', false],
    ['true', true],
  ] as const)('renders with LIVE_BAR_ENABLED=%s only when enabled', async (value, visible) => {
    vi.stubEnv('LIVE_BAR_ENABLED', value);
    const html = await (await AstroContainer.create()).renderToString(HomePage, {
      request: new Request('https://nandomoreira.dev/'),
    });

    expect(html.includes('data-live-bar')).toBe(visible);
  });
});

describe('LiveBar', () => {
  it('shows the live bar with the audit offer first', async () => {
    const html = await render();
    expect(html).not.toMatch(/data-live-bar[^>]*\s+hidden(?=\s|=|>)/);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('DISPONÍVEL: estou disponível para novos projetos');
    expect(html).toContain('SITES E LOJAS: Sites, landings e lojas virtuais com prazo definido na proposta');
    expect(html).not.toMatch(/loja no ar em 5 úteis/i);
    expect(html.indexOf('href="/servicos/auditoria-apps-ia"')).toBeLessThan(html.indexOf('href="/contato"'));
    expect(html).toContain('AUDITORIA: Diagnóstico de segurança e qualidade de apps feitos com IA');
    expect(html).toMatch(/<span aria-hidden="true" class="font-mono text-caption text-primary"[^>]*>\/\/<\/span>/);
    for (const href of ['/contato', '/servicos', '/servicos/auditoria-apps-ia']) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it('renders the bar without executable scripts or a data endpoint', async () => {
    const html = await render();
    expect(html).not.toMatch(/<script|data-live-bar-sync|data-live-bar-api/);
    expect(html).not.toContain('/api/live-bar');
  });

  it('repeats the links without adding stops to the tab order', async () => {
    const html = await render();

    expect(html.match(/<a /g)?.length).toBe(18);
    expect(html.match(/>\/\/<\/span>/g)).toHaveLength(18);
    expect(html).not.toContain('→');
    expect(html).not.toContain('min-w-screen');
    expect(html.match(/tabindex="-1"/g)?.length).toBe(15);
    expect(html.match(/aria-label="/g)?.length).toBe(3);
  });

  it('slides right to left and stops under reduced motion', () => {
    const css = readFileSync('src/styles/global.css', 'utf8');

    expect(css).toMatch(/@keyframes live-bar-slide\s*{\s*to\s*{\s*transform:\s*translateX\(-50%\)/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*{\s*\.live-bar-track\s*{\s*animation: none/);
  });
});
