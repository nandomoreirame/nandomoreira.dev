import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import AboutPage from '../../src/components/pages/AboutPage.astro';
import HomePage from '../../src/components/pages/HomePage.astro';

const main = async (page: unknown, locale: string, url: string) => {
  const html = await (await AstroContainer.create()).renderToString(page as never, {
    props: { locale },
    request: new Request(url),
  });
  return html.slice(html.indexOf('<main'), html.indexOf('</main>'));
};

describe('about command placement', () => {
  it.each([
    ['pt-BR', 'https://nandomoreira.dev/sobre', 'Veja os links no seu terminal', '/sobre/agora"'],
    ['en', 'https://nandomoreira.dev/en/about', 'See my links in your terminal', '/en/about/now"'],
  ])('the %s about page puts the command card after the Setup and Now cards', async (locale, url, heading, nowLink) => {
    const html = await main(AboutPage, locale, url);
    expect(html).toContain(heading);
    expect(html).toContain('data-copy="about-command"');
    const card = html.indexOf('data-copy="about-command"');
    expect(card).toBeGreaterThan(html.indexOf('/setup"'));
    expect(card).toBeGreaterThan(html.indexOf(nowLink));
    expect(card).toBeLessThan(html.indexOf('id="resultados"'));
  });

  it.each([
    ['pt-BR', 'https://nandomoreira.dev/'],
    ['en', 'https://nandomoreira.dev/en'],
  ])('the %s home closes with the command card, right after the AGENTS.md section', async (locale, url) => {
    const html = await main(HomePage, locale, url);
    const at = html.indexOf('data-copy="about-command-home"');
    expect(at).toBeGreaterThan(html.indexOf('id="agents-heading"'));
    expect(at).toBeGreaterThan(html.indexOf('data-copy="agent-brief"'));
    expect(html.indexOf('id="servicos"')).toBeLessThan(html.indexOf('id="agents-heading"'));
  });
});
