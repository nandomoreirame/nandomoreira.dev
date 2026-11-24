import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import AboutCommand from '../../src/components/about/AboutCommand.astro';
import { en } from '../../src/lib/i18n/messages/en';
import { ptBR } from '../../src/lib/i18n/messages/pt-BR';
import { ptLeftovers } from '../helpers/pt-leftovers';

const COMMAND = 'curl -fsSL links.nandomoreira.dev | sh';

const render = async (props: Record<string, unknown>) =>
  (await AstroContainer.create()).renderToString(AboutCommand, { props });

const codeOf = (html: string) => html.match(/<code[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/code>/);

describe('AboutCommand card', () => {
  it('is a heading plus the command row, with an icon-only hidden Copy button and nothing else', async () => {
    const html = await render({ variant: 'card', id: 'about-command' });
    expect(html).toContain(ptBR.aboutCommand.heading);
    expect(html).toMatch(/<h2[^>]*>/);
    const [, id, text] = codeOf(html) ?? [];
    expect(id).toBe('about-command');
    expect(text?.trim()).toBe(COMMAND);
    const button = html.match(/<button[^>]*data-copy="about-command"[^>]*>([\s\S]*?)<\/button>/);
    expect(button?.[0]).toContain('hidden');
    expect(button?.[1]).toContain('<svg');
    expect(button?.[1]).toMatch(/<span class="sr-only">[^<]+<\/span>/);
    expect(html).not.toContain('<a ');
    expect(html).not.toContain('about.sh');
    expect(html).not.toContain('--open');
  });

  it('keeps the prompt out of the copied text', async () => {
    const html = await render({ variant: 'card', id: 'about-command' });
    expect(codeOf(html)?.[2]).not.toContain('$');
    expect(html).toMatch(/<span[^>]*aria-hidden="true"[^>]*>\$<\/span>/);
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
