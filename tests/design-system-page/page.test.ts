import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import DesignSystemPage from '../../src/components/pages/DesignSystemPage.astro';
import PtRoute from '../../src/pages/design-system.astro';
import EnRoute from '../../src/pages/en/design-system.astro';
import { ICON_SETS } from '../../src/lib/design-system/icons';
import { designTokens } from '../../src/lib/design-system/tokens';
import { TYPE_SPECIMENS } from '../../src/lib/design-system/typography';
import { ptLeftovers } from '../helpers/pt-leftovers';
import type { Locale } from '../../src/lib/i18n/locale';

const PATHS: Record<Locale, string> = { 'pt-BR': '/design-system', en: '/en/design-system' };

const renderPage = async (locale: Locale) => {
  const container = await AstroContainer.create();
  return container.renderToString(DesignSystemPage, {
    props: { locale },
    request: new Request(`https://nandomoreira.dev${PATHS[locale]}`),
  });
};

const mainOf = (html: string) => html.slice(html.indexOf('<main'));

describe.each(['pt-BR', 'en'] as const)('/design-system (%s)', locale => {
  it('has one h1 and the four requested sections, in order', async () => {
    const main = mainOf(await renderPage(locale));
    expect(main.match(/<h1/g)).toHaveLength(1);
    const ids = ['design-tokens', 'components', 'icons', 'typography'];
    const positions = ids.map(id => main.indexOf(`id="${id}"`));
    for (const p of positions) expect(p).toBeGreaterThan(-1);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it('shows a swatch and a role for every colour token in both themes', async () => {
    const main = mainOf(await renderPage(locale));
    for (const color of designTokens(locale).colors) {
      expect(main, color.name).toContain(`data-color-token="${color.name}"`);
      expect(main).toContain(color.noir);
      expect(main).toContain(color.paper);
      expect(main).toContain(color.role);
    }
  });

  it('shows every spacing, radius, shadow and motion token', async () => {
    const main = mainOf(await renderPage(locale));
    const tokens = designTokens(locale);
    for (const s of tokens.spacing) expect(main).toContain(`--spacing-${s.name}`);
    for (const r of tokens.radius) expect(main).toContain(`--radius-${r.name}`);
    for (const s of tokens.shadows) expect(main).toContain(`--shadow-${s.name}`);
    for (const d of tokens.durations) expect(main).toContain(`--duration-${d.name}`);
  });

  it('renders a live specimen of each shared component', async () => {
    const main = mainOf(await renderPage(locale));
    for (const name of [
      'Button',
      'Card',
      'TerminalWindow',
      'CodeBlock',
      'TechBadge',
      'StatusDot',
      'StatItem',
      'Alert',
      'EmptyState',
      'ListRow',
      'SectionHeader',
      'SectionRule',
      'CopyButton',
      'UpdatedAt',
      'Prose',
    ]) {
      expect(main, name).toContain(`data-specimen="${name}"`);
    }
  });

  it('lists every icon the site uses', async () => {
    const main = mainOf(await renderPage(locale));
    for (const icon of ICON_SETS.flatMap(set => set.icons)) expect(main, icon).toContain(`>${icon}<`);
  });

  it('sets a specimen for every text size token', async () => {
    const main = mainOf(await renderPage(locale));
    const specimens = new Set(TYPE_SPECIMENS.map(s => s.token));
    for (const t of designTokens(locale).text) {
      expect(specimens, t.name).toContain(t.name);
      expect(main).toContain(`data-type-token="${t.name}"`);
    }
  });

  it('declares its language and links the other one', async () => {
    const html = await renderPage(locale);
    expect(html).toContain(`<html lang="${locale}"`);
    expect(html).toContain('hreflang="en"');
    expect(html).toContain('/en/design-system');
  });
});

describe('/en/design-system', () => {
  it('carries no Portuguese interface text', async () => {
    expect(ptLeftovers(await renderPage('en'))).toEqual([]);
  });

  it('links the English pages from the specimens', async () => {
    const main = mainOf(await renderPage('en'));
    expect(main).toContain('href="/en/portfolio"');
    expect(main).toContain('href="/en/about"');
  });

  it('writes contrast ratios the English way', async () => {
    expect(mainOf(await renderPage('en'))).toMatch(/17\.90:1 \/ 16\.63:1 on background/);
  });
});

describe('route shells', () => {
  it.each([
    ['/design-system', PtRoute, 'pt-BR'],
    ['/en/design-system', EnRoute, 'en'],
  ] as const)('%s renders the page in its language', async (path, route, locale) => {
    const html = await (
      await AstroContainer.create()
    ).renderToString(route, {
      request: new Request(`https://nandomoreira.dev${path}`),
    });
    expect(html).toContain(`<html lang="${locale}"`);
    expect(html).toContain('data-specimen="Button"');
  });
});
