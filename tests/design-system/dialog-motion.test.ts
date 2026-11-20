import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles/global.css', 'utf8');
const rule = (selector: string): string => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return css.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`))?.[1] ?? '';
};

const astroFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return astroFiles(path);
    return path.endsWith('.astro') ? [path] : [];
  });

const dialogTags = astroFiles('src').flatMap(path =>
  (readFileSync(path, 'utf8').match(/<dialog\b[^>]*>/g) ?? []).map(tag => ({ path, tag })),
);

describe('shared dialog motion', () => {
  it('defines one shadcn-like timing for every dialog', () => {
    expect(css).toMatch(/--dialog-scale:\s*0\.95;/);
    expect(css).toMatch(/--dialog-duration:\s*(150|160|180|200)ms;/);
  });

  it('fades and zooms the panel in and out, and keeps it in the top layer until it ends', () => {
    const base = rule('.dialog-motion');
    expect(base).toMatch(/opacity:\s*0;/);
    expect(base).toMatch(/transform:\s*scale\(var\(--dialog-scale\)\);/);
    for (const property of ['opacity', 'transform']) {
      expect(base).toMatch(new RegExp(`${property} var\\(--dialog-duration\\)`));
    }
    expect(base).toMatch(/overlay var\(--dialog-duration\) allow-discrete/);
    expect(base).toMatch(/display var\(--dialog-duration\) allow-discrete/);
    expect(rule('.dialog-motion[open]')).toMatch(/opacity:\s*1;[\s\S]*transform:\s*none;/);
    expect(css).toMatch(/@starting-style\s*\{\s*\.dialog-motion\[open\]\s*\{[^}]*opacity:\s*0;[^}]*scale\(var\(--dialog-scale\)\)/);
  });

  it('fades the backdrop in and out', () => {
    const backdrop = rule('.dialog-motion::backdrop');
    expect(backdrop).toMatch(/opacity:\s*0;/);
    expect(backdrop).toMatch(/opacity var\(--dialog-duration\)/);
    expect(backdrop).toMatch(/display var\(--dialog-duration\) allow-discrete/);
    expect(rule('.dialog-motion[open]::backdrop')).toMatch(/opacity:\s*1;/);
    expect(css).toMatch(/@starting-style\s*\{\s*\.dialog-motion\[open\]::backdrop\s*\{\s*opacity:\s*0;/);
  });

  it('turns the motion off for reduced motion', () => {
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.dialog-motion,\s*\.dialog-motion::backdrop\s*\{\s*transition:\s*none;/);
  });

  it('shares the timing with the command palette', () => {
    const palette = rule('.palette');
    expect(palette).toMatch(/transform:\s*scale\(var\(--dialog-scale\)\);/);
    expect(palette).toMatch(/opacity var\(--dialog-duration\)/);
    expect(rule('.palette::backdrop')).toMatch(/opacity var\(--dialog-duration\)/);
  });
});

describe('every dialog on the site', () => {
  it('finds the quote, CV and palette dialogs', () => {
    expect(dialogTags.map(({ tag }) => tag.match(/id="([^"]+)"|data-command-palette/)?.[0]).sort()).toEqual(
      ['data-command-palette', 'id="cv-dialog"', 'id="quote-dialog"'].sort(),
    );
  });

  it('uses the shared motion, and closes on a backdrop click', () => {
    for (const { path, tag } of dialogTags) {
      if (tag.includes('data-command-palette')) {
        // The palette closes on the backdrop in its own module (tests/search/palette-module.test.ts).
        expect(tag, path).toContain('class="palette"');
        continue;
      }
      expect(tag, path).toMatch(/class="[^"]*\bdialog-motion\b/);
      expect(tag, path).toContain('closedby="any"');
    }
  });

  it('centres the CV panel so the backdrop is outside it', () => {
    const tag = dialogTags.find(({ tag }) => tag.includes('cv-dialog'))?.tag ?? '';
    expect(tag).toMatch(/\bm-auto\b/);
    expect(tag).toMatch(/backdrop:bg-/);
    expect(tag).not.toMatch(/\binset-0\b|\bsize-full\b/);
  });
});
