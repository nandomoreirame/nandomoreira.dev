/**
 * One specimen per text size token in global.css, set the way the site sets
 * it. The class strings are literal on purpose: Tailwind finds classes by
 * scanning source text, so a class built at runtime never reaches the CSS.
 * tests/design-system-page/page.test.ts fails when a size token has no specimen.
 * Uses, samples and weights live in copy.ts, per language.
 */
export interface TypeSpecimen {
  token: string;
  family: 'Newsreader' | 'Inter' | 'JetBrains Mono';
  className: string;
}

export const TYPE_SPECIMENS: readonly TypeSpecimen[] = [
  {
    token: 'hero',
    family: 'Newsreader',
    className: 'font-serif text-h1 font-normal tracking-tight sm:text-hero',
  },
  {
    token: 'display',
    family: 'Newsreader',
    className: 'font-serif text-h1 font-normal tracking-tight sm:text-display',
  },
  {
    token: 'h1',
    family: 'Newsreader',
    className: 'font-serif text-h1 font-normal',
  },
  {
    token: 'h2',
    family: 'Newsreader',
    className: 'font-serif text-h2 font-medium',
  },
  {
    token: 'h3',
    family: 'Inter',
    className: 'text-h3 font-semibold',
  },
  {
    token: 'lead',
    family: 'Inter',
    className: 'text-lead text-muted-foreground',
  },
  {
    token: 'prose',
    family: 'Inter',
    className: 'text-prose',
  },
  {
    token: 'body',
    family: 'Inter',
    className: 'text-body',
  },
  {
    token: 'small',
    family: 'Inter',
    className: 'text-small text-muted-foreground',
  },
  {
    token: 'caption',
    family: 'Inter',
    className: 'text-caption text-muted-foreground',
  },
  {
    token: 'mono',
    family: 'JetBrains Mono',
    className: 'font-mono text-mono',
  },
  {
    token: 'micro',
    family: 'JetBrains Mono',
    className: 'font-mono text-micro uppercase tracking-eyebrow text-muted-foreground',
  },
  {
    token: 'code-inline',
    family: 'JetBrains Mono',
    className: 'text-body',
  },
];

export interface FontFamily {
  token: 'serif' | 'sans' | 'mono';
  name: string;
  className: string;
}

export const FONT_FAMILIES: readonly FontFamily[] = [
  {
    token: 'serif',
    name: 'Newsreader',
    className: 'font-serif',
  },
  {
    token: 'sans',
    name: 'Inter',
    className: 'font-sans',
  },
  {
    token: 'mono',
    name: 'JetBrains Mono',
    className: 'font-mono',
  },
];
