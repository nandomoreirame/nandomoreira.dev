import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import LiveBar from '../../src/components/layout/LiveBar.astro';

const render = async () =>
  (await AstroContainer.create()).renderToString(LiveBar, {
    request: new Request('https://nandomoreira.dev/'),
  });

describe('LiveBar', () => {
  it('keeps the sales CTAs in markup but hides the strip for now', async () => {
    const html = await render();
    expect(html).toMatch(/data-live-bar[^>]*\bhidden\b/);
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('DISPONÍVEL: estou disponível para novos projetos');
    expect(html).toContain('SITES E LOJAS: Seu site ou sua loja no ar em 5 úteis');
    expect(html).toContain('AUDITORIA: Auditoria e correção de apps feitas com IA');
    expect(html).toContain('<span aria-hidden="true" class="font-mono text-caption text-primary">//</span>');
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
