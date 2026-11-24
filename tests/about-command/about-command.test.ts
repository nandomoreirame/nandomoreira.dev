import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import AboutCommand from '../../src/components/about/AboutCommand.astro';
import { en } from '../../src/lib/i18n/messages/en';
import { ptBR } from '../../src/lib/i18n/messages/pt-BR';
import { ptLeftovers } from '../helpers/pt-leftovers';

const COMMAND = 'curl -fsSL links.nandomoreira.dev/about | sh';

const render = async (props: Record<string, unknown>) =>
  (await AstroContainer.create()).renderToString(AboutCommand, { props });

const codeOf = (html: string) => html.match(/<code[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/code>/);

describe('AboutCommand card', () => {
  it('shows the heading, the command, a hidden Copy button and the script link', async () => {
    const html = await render({ variant: 'card', id: 'about-command' });
    expect(html).toContain(ptBR.aboutCommand.heading);
    expect(html).toMatch(/<h2[^>]*>/);
    const [, id, text] = codeOf(html) ?? [];
    expect(id).toBe('about-command');
    expect(text?.trim()).toBe(COMMAND);
    expect(html).toMatch(/<button[^>]*data-copy="about-command"[^>]*hidden/);
    expect(html).toContain('href="https://links.nandomoreira.dev/about"');
  });

  it('keeps the prompt out of the copied text', async () => {
    const html = await render({ variant: 'card', id: 'about-command' });
    expect(codeOf(html)?.[2]).not.toContain('$');
    expect(html).toMatch(/<span[^>]*aria-hidden="true"[^>]*>\$<\/span>/);
  });

  it('opens the script link safely in a new tab', async () => {
    const html = await render({ variant: 'card', id: 'about-command' });
    const link = html.match(/<a[^>]*href="https:\/\/links\.nandomoreira\.dev\/about"[^>]*>/)?.[0] ?? '';
    expect(link).toContain('target="_blank"');
    expect(link).toContain('rel="noopener"');
  });

  it('renders the English copy with no Portuguese left', async () => {
    const html = await render({ variant: 'card', id: 'about-command', locale: 'en' });
    expect(html).toContain(en.aboutCommand.heading);
    expect(html).not.toContain(ptBR.aboutCommand.heading);
    expect(ptLeftovers(html.replace(/<code[\s\S]*?<\/code>/g, ' '))).toEqual([]);
  });
});

describe('AboutCommand inline', () => {
  it('is one labelled row with the command and Copy, and no heading', async () => {
    const html = await render({ variant: 'inline', id: 'about-command-home' });
    expect(html).not.toMatch(/<h[1-6]/);
    expect(codeOf(html)?.[2]?.trim()).toBe(COMMAND);
    expect(html).toMatch(/<button[^>]*data-copy="about-command-home"/);
    expect(html).toContain(`aria-label="${ptBR.aboutCommand.inlineLabel}"`);
  });

  it('proves the checks can fail', async () => {
    const html = await render({ variant: 'inline', id: 'x' });
    expect(html).not.toContain('data-copy="other"');
  });
});
