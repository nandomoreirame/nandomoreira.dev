import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

export const blocks = (source: string, query: RegExp): string[] => {
  const found: string[] = [];
  for (const match of source.matchAll(query)) {
    const open = source.indexOf('{', match.index ?? 0);
    let depth = 0;
    for (let i = open; i < source.length; i += 1) {
      if (source[i] === '{') depth += 1;
      if (source[i] === '}' && --depth === 0) {
        found.push(source.slice(open, i + 1));
        break;
      }
    }
  }
  return found;
};
const stepper = readFileSync('src/components/sales/StageStepper.astro', 'utf8');

describe('stepper styles', () => {
  it('keeps stepper panels open without scripting and removes motion when reduced', () => {
    expect(stepper).toMatch(/@media\s*\(scripting:\s*none\)/);
    const reduce = blocks(stepper, /@media\s*\(prefers-reduced-motion:\s*reduce\)/g).join('\n');
    expect(reduce).toContain('transition: none');
    expect(reduce).not.toContain('display: none');
  });
});
