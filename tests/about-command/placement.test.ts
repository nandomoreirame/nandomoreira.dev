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
    ['pt-BR', 'https://nandomoreira.dev/sobre', 'Veja os links no seu terminal'],
    ['en', 'https://nandomoreira.dev/en/about', 'See my links in your terminal'],
  ])('the %s about page carries the full card after the bio block', async (locale, url, heading) => {
    const html = await main(AboutPage, locale, url);
    expect(html).toContain(heading);
    expect(html).toContain('data-copy="about-command"');
    expect(html.indexOf('data-copy="about-command"')).toBeGreaterThan(html.indexOf('<h1'));
    expect(html.indexOf('data-copy="about-command"')).toBeLessThan(html.indexOf('id="resultados"'));
  });

  it.each([
    ['pt-BR', 'https://nandomoreira.dev/'],
    ['en', 'https://nandomoreira.dev/en'],
  ])('the %s home carries the one-row command right after the hero', async (locale, url) => {
    const html = await main(HomePage, locale, url);
    const at = html.indexOf('data-copy="about-command-home"');
    expect(at).toBeGreaterThan(html.indexOf('id="inicio"'));
    expect(at).toBeLessThan(html.indexOf('id="blog"'));
    expect(html).not.toContain('See my links in your terminal</h2>');
  });
});
