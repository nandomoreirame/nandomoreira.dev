import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { contrastRatio } from '../contrast';
import type { Locale } from '../i18n/locale';
import { designSystemCopy } from './copy';

/**
 * The /design-system page reads its tokens from global.css, never from a copy:
 * the values shown are the ones the browser paints, and the hex literals stay
 * in the token file (tests/design-system/no-ad-hoc-values.test.ts).
 * The page is prerendered, so the file is read once, at build time, from the
 * project root; Vitest turns a `?raw` CSS import into an empty string.
 */
const TOKEN_FILE = join(process.cwd(), 'src/styles/global.css');

export interface ScaleToken {
  name: string;
  value: string;
}

export interface TextToken {
  name: string;
  size: string;
  lineHeight: string | undefined;
}

export interface ColorToken {
  name: string;
  noir: string;
  paper: string;
  role: string;
  /** The token the contrast is measured against; absent for the page ground itself. */
  against?: string;
  contrast?: { noir: number; paper: number };
}

export interface DesignTokens {
  colors: ColorToken[];
  text: TextToken[];
  fonts: ScaleToken[];
  tracking: ScaleToken[];
  spacing: ScaleToken[];
  radius: ScaleToken[];
  durations: ScaleToken[];
  easing: ScaleToken[];
  containers: ScaleToken[];
  shadows: ScaleToken[];
}

/**
 * A foreground token is measured on its own fill, the selection under the text
 * painted on it, every other colour on the page ground. The ground and the two
 * surfaces carry text rather than being text, so they get no ratio.
 */
const AGAINST: Record<string, string> = {
  'primary-foreground': 'primary',
  'whatsapp-foreground': 'whatsapp',
  selection: 'foreground',
};

const GROUNDS = new Set(['background', 'surface', 'surface-elevated']);

const blockOf = (source: string, opener: string): string => {
  const at = source.indexOf(`${opener} {`);
  if (at < 0) throw new Error(`${opener} not found in global.css`);
  return source.slice(at, source.indexOf('\n}', at));
};

const declarations = (block: string): [string, string][] =>
  [...block.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)].map(([, name, value]) => [
    name!,
    value!.trim(),
  ]);

const withPrefix = (decls: [string, string][], prefix: string): ScaleToken[] =>
  decls
    .filter(([name]) => name.startsWith(prefix) && !name.includes('--'))
    .map(([name, value]) => ({ name: name.slice(prefix.length), value }));

export const parseDesignTokens = (source: string, roles: Record<string, string>): DesignTokens => {
  const decls = declarations(blockOf(source, '@theme'));
  const paper = new Map(
    withPrefix(declarations(blockOf(source, ':root[data-theme="paper"]')), 'color-').map(t => [t.name, t.value]),
  );
  const noirColors = withPrefix(decls, 'color-');
  const noir = new Map(noirColors.map(t => [t.name, t.value]));

  const colors = noirColors.map(({ name, value }): ColorToken => {
    const role = roles[name];
    if (!role) throw new Error(`--color-${name} has no role in the design system copy`);
    const paperValue = paper.get(name);
    if (!paperValue) throw new Error(`--color-${name} is missing from the Paper block`);
    const token: ColorToken = { name, noir: value, paper: paperValue, role };
    if (GROUNDS.has(name)) return token;
    const against = AGAINST[name] ?? 'background';
    return {
      ...token,
      against,
      contrast: {
        noir: contrastRatio(value, noir.get(against)!),
        paper: contrastRatio(paperValue, paper.get(against)!),
      },
    };
  });

  const lineHeights = new Map(
    decls
      .filter(([name]) => name.endsWith('--line-height'))
      .map(([name, value]) => [name.slice(5, -'--line-height'.length), value]),
  );
  const text = withPrefix(decls, 'text-').map(({ name, value }) => ({
    name,
    size: value,
    lineHeight: lineHeights.get(name),
  }));

  return {
    colors,
    text,
    fonts: withPrefix(decls, 'font-'),
    tracking: withPrefix(decls, 'tracking-'),
    spacing: withPrefix(decls, 'spacing-'),
    radius: withPrefix(decls, 'radius-'),
    durations: withPrefix(decls, 'duration-'),
    easing: withPrefix(decls, 'ease-'),
    containers: withPrefix(decls, 'container-'),
    shadows: withPrefix(decls, 'shadow-'),
  };
};

export const designTokens = (locale: Locale = 'pt-BR'): DesignTokens =>
  parseDesignTokens(readFileSync(TOKEN_FILE, 'utf8'), designSystemCopy(locale).tokens.colors.roles);

/** 17.8962 → "17,90:1" in pt-BR, "17.90:1" in English. */
export const formatRatio = (ratio: number, locale: Locale = 'pt-BR'): string => {
  const fixed = ratio.toFixed(2);
  return `${locale === 'en' ? fixed : fixed.replace('.', ',')}:1`;
};

/** rem → px at the 16px root, for the label beside a token. */
export const pxOf = (value: string): string | undefined => {
  const rem = value.match(/^([\d.]+)rem$/);
  return rem ? `${Math.round(Number(rem[1]) * 16 * 10) / 10}px` : undefined;
};
