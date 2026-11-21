import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import CaseArticle from '../../src/components/catalog/CaseArticle.astro';

const project = {
  slug: 'forja',
  title: 'Forja',
  block: 'ai-tooling',
  summary: 'Cliente GUI multi-CLI',
  problem: 'O PROBLEMA',
  decisions: 'AS DECISOES',
  outcome: 'O RESULTADO',
  tech: ['Rust', 'Tauri'],
  repoUrl: 'https://github.com/x/forja',
  liveUrl: 'https://forja.example.com',
  featured: true,
  confidential: false,
  date: '2026-01-01',
};

const render = async (overrides: Record<string, unknown> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(CaseArticle, {
    props: { project: { ...project, ...overrides } },
  });
};

describe('CaseArticle metadata and links', () => {
  it('shows technologies in the header and keeps project links after the content', async () => {
    const html = await render();
    const header = html.slice(html.indexOf('<header'), html.indexOf('</header>'));
    const footer = html.slice(html.indexOf('<footer'));

    expect(header).toContain('Rust');
    expect(header).not.toContain('Ver projeto');
    expect(footer).toContain('Ver projeto');
    expect(html.indexOf('<footer')).toBeGreaterThan(html.indexOf('O RESULTADO'));
  });

  it('shows the status and technologies for a discontinued case without external links', async () => {
    const html = await render({ discontinued: true, liveUrl: null, repoUrl: null });
    const header = html.slice(html.indexOf('<header'), html.indexOf('</header>'));

    expect(header).toContain('Descontinuado');
    expect(header).toContain('Rust');
    expect(html).not.toContain('Ver projeto');
  });

  it('shows the confidentiality notice between the problem and the decisions', async () => {
    const html = await render({ confidential: true, liveUrl: null, repoUrl: null });
    const notice = html.indexOf('Trabalho sob confidencialidade');

    expect(notice).toBeGreaterThan(html.indexOf('O PROBLEMA'));
    expect(notice).toBeLessThan(html.indexOf('AS DECISOES'));
    expect(html).toContain('Tauri');
    expect(html).not.toContain('Ver projeto');
  });
});
