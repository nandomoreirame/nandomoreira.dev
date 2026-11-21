import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { designSystemCopy } from '../../src/lib/design-system/copy';
import { designTokens, formatRatio, parseDesignTokens } from '../../src/lib/design-system/tokens';

const SAMPLE = `
@theme {
  /* a comment with --color-ghost: #ffffff; inside */
  --color-background: #000000;
  --color-foreground: #ffffff;
  --color-primary: #f5a623;
  --color-primary-foreground: #000000;
  --font-sans: "Inter", system-ui, sans-serif;
  --text-body: 1rem;
  --text-body--line-height: 1.625;
  --text-code-inline: 0.875em;
  --tracking-eyebrow: 0.2em;
  --spacing-xs: 0.25rem;
  --radius-sm: 0.25rem;
  --duration-fast: 150ms;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --container-page: 80rem;
  --shadow-glow: 0 0 24px rgb(245 166 35 / 0.25);
}

:root[data-theme="paper"] {
  color-scheme: light;
  --color-background: #ffffff;
  --color-foreground: #000000;
  --color-primary: #865700;
  --color-primary-foreground: #ffffff;
}
`;

const ROLES = { background: 'a', foreground: 'b', primary: 'c', 'primary-foreground': 'd' };

describe('parseDesignTokens', () => {
  const tokens = parseDesignTokens(SAMPLE, ROLES);

  it('reads each colour with its Noir and Paper values, ignoring comments', () => {
    expect(tokens.colors.map(c => c.name)).toEqual(['background', 'foreground', 'primary', 'primary-foreground']);
    expect(tokens.colors[1]).toMatchObject({ name: 'foreground', noir: '#ffffff', paper: '#000000', role: 'b' });
  });

  it('measures text on background, and a foreground token on its own fill', () => {
    const fg = tokens.colors.find(c => c.name === 'foreground');
    expect(fg?.against).toBe('background');
    expect(fg?.contrast?.noir).toBeCloseTo(21, 0);
    const onPrimary = tokens.colors.find(c => c.name === 'primary-foreground');
    expect(onPrimary?.against).toBe('primary');
    expect(tokens.colors.find(c => c.name === 'background')?.contrast).toBeUndefined();
  });

  it('pairs a text size with its line height and keeps em sizes', () => {
    expect(tokens.text).toEqual([
      { name: 'body', size: '1rem', lineHeight: '1.625' },
      { name: 'code-inline', size: '0.875em', lineHeight: undefined },
    ]);
  });

  it('groups the other scales by prefix', () => {
    expect(tokens.spacing).toEqual([{ name: 'xs', value: '0.25rem' }]);
    expect(tokens.radius).toEqual([{ name: 'sm', value: '0.25rem' }]);
    expect(tokens.durations).toEqual([{ name: 'fast', value: '150ms' }]);
    expect(tokens.easing).toEqual([{ name: 'out', value: 'cubic-bezier(0, 0, 0.2, 1)' }]);
    expect(tokens.containers).toEqual([{ name: 'page', value: '80rem' }]);
    expect(tokens.shadows).toEqual([{ name: 'glow', value: '0 0 24px rgb(245 166 35 / 0.25)' }]);
    expect(tokens.tracking).toEqual([{ name: 'eyebrow', value: '0.2em' }]);
    expect(tokens.fonts).toEqual([{ name: 'sans', value: '"Inter", system-ui, sans-serif' }]);
  });

  it('fails when a colour has no documented role', () => {
    expect(() => parseDesignTokens(SAMPLE, { background: 'a' })).toThrow(/foreground/);
  });

  it('fails when a colour is missing from the Paper block', () => {
    const noPaper = SAMPLE.replace('--color-primary: #865700;', '');
    expect(() => parseDesignTokens(noPaper, ROLES)).toThrow(/primary/);
  });
});

describe('contrast pairs on the real palette', () => {
  const byName = new Map(designTokens().colors.map(c => [c.name, c]));

  it('measures no ratio for the surfaces, which carry text instead of being text', () => {
    expect(byName.get('surface')?.contrast).toBeUndefined();
    expect(byName.get('surface-elevated')?.contrast).toBeUndefined();
  });

  it('measures the selection against the text painted on it', () => {
    expect(byName.get('selection')?.against).toBe('foreground');
    expect(byName.get('selection')!.contrast!.noir).toBeGreaterThan(4.5);
  });
});

describe('formatRatio', () => {
  it('writes the ratio the pt-BR way', () => {
    expect(formatRatio(17.8962)).toBe('17,90:1');
  });

  it('writes the ratio the English way', () => {
    expect(formatRatio(17.8962, 'en')).toBe('17.90:1');
  });
});

describe('designTokens from global.css', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');

  it.each(['pt-BR', 'en'] as const)('documents every colour token in %s, and no stale one', locale => {
    expect(Object.keys(designSystemCopy(locale).tokens.colors.roles).sort()).toEqual(
      designTokens(locale)
        .colors.map(c => c.name)
        .sort(),
    );
  });

  it('serves the real tokens to the page', () => {
    const tokens = designTokens();
    expect(tokens.colors.find(c => c.name === 'primary')?.noir).toBe(
      css.match(/--color-primary:\s*(#[0-9a-f]{6})/)![1],
    );
    expect(tokens.spacing.map(s => s.name)).toContain('3xl');
    expect(tokens.text.map(t => t.name)).toContain('hero');
  });
});
