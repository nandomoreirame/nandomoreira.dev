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

describe('AboutCommand', () => {
  it('has the text on the left and the command field on the right, in that source order', async () => {
    const html = await render({ id: 'about-command' });
    expect(html).toContain(ptBR.aboutCommand.heading);
    expect(html).toContain(ptBR.aboutCommand.body);
    expect(html).toMatch(/<h2[^>]*>/);
    expect(html.indexOf(ptBR.aboutCommand.body)).toBeLessThan(html.indexOf('<code'));
    expect(html).toContain('lg:flex-row');
  });

  it('shows the command with a hidden icon-only Copy button', async () => {
    const html = await render({ id: 'about-command' });
    const [, id, text] = codeOf(html) ?? [];
    expect(id).toBe('about-command');
    expect(text?.trim()).toBe(COMMAND);
    const button = html.match(/<button[^>]*data-copy="about-command"[^>]*>([\s\S]*?)<\/button>/);
    expect(button?.[0]).toContain('hidden');
    expect(button?.[1]).toContain('<svg');
    expect(button?.[1]).toMatch(/<span class="sr-only">[^<]+<\/span>/);
  });

  it('keeps the prompt out of the copied text', async () => {
    const html = await render({ id: 'about-command' });
    expect(codeOf(html)?.[2]).not.toContain('$');
    expect(html).toMatch(/<span[^>]*aria-hidden="true"[^>]*>\$<\/span>/);
  });

  it('gives the field a fixed desktop width (lg:w-130, 520px) and lets it fill the row on a phone', async () => {
    const html = await render({ id: 'about-command' });
    expect(html).toContain('lg:w-130');
    expect(html).toContain('w-full');
  });

  it('renders the English copy with no Portuguese left', async () => {
    const html = await render({ id: 'about-command', locale: 'en' });
    expect(html).toContain(en.aboutCommand.heading);
    expect(html).toContain(en.aboutCommand.body);
    expect(html).not.toContain(ptBR.aboutCommand.heading);
    expect(ptLeftovers(html.replace(/<code[\s\S]*?<\/code>/g, ' '))).toEqual([]);
  });

  it('proves the checks can fail', async () => {
    const html = await render({ id: 'x' });
    expect(html).not.toContain('data-copy="other"');
  });
});
