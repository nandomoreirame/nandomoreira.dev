import { readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SiteControls from '../../src/components/layout/SiteControls.astro';

const source = readFileSync('src/components/layout/SiteControls.astro', 'utf8');

describe('SiteControls', () => {
  it('renders no wrapper, so the header and footer rules still span the viewport', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SiteControls);
    expect(html).not.toMatch(/<div\b/);
  });

  it('uses no framework island', () => {
    expect(source).not.toContain('client:');
  });
});

describe('Copy in the single site script (ai-view REQ-007)', () => {
  it('reveals the copy button only when the script runs', () => {
    expect(source).toContain('[data-copy]');
    expect(source).toMatch(/\.hidden\s*=\s*false|removeAttribute\('hidden'\)/);
  });

  it('copies the element the button names, by id', () => {
    expect(source).toContain('getElementById(button.dataset.copy');
    expect(source).toContain('navigator.clipboard.writeText');
  });

  it('takes the confirmation label from the button, which reads it from the label map', () => {
    expect(source).toContain('labelCopied');
  });
});

it('keeps the pointer-field grid gone and scopes window parallax to marked roots', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  for (const file of ['BaseLayout', 'SalesLayout']) {
    expect(readFileSync(`src/layouts/${file}.astro`, 'utf8')).not.toContain('data-pointer-field');
  }
  expect(css).not.toContain('data-pointer-field');
  expect(css).not.toContain('data-tilt');
  expect(css).toContain('[data-parallax-root][data-active] [data-parallax]');
  expect(source).toContain('[data-parallax-root]');
  expect(source).toContain('pointermove');
});
