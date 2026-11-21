import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import SectionHeader from '../../src/components/ui/SectionHeader.astro';

describe('SectionHeader accent variant', () => {
  it('matches the home "// POSTS RECENTES" title: dot, slashes, primary, no rule', async () => {
    const html = await (await AstroContainer.create()).renderToString(SectionHeader, { props: { title: 'Trajetória', accent: true } });
    const heading = html.match(/<h2[^>]*>[\s\S]*?<\/h2>/)?.[0] ?? '';
    expect(heading).toContain('text-primary');
    expect(heading).toContain('rounded-full bg-current');
    expect(heading).toMatch(/aria-hidden="true"[^>]*>\/\/ </);
    expect(html).not.toContain('border-b border-border');
  });

  it('is used by every home section title', () => {
    for (const file of ['src/components/home/Trajectory.astro', 'src/components/home/Services.astro']) {
      expect(readFileSync(file, 'utf8'), file).toMatch(/<SectionHeader[\s\S]*?accent/);
    }
  });
});
