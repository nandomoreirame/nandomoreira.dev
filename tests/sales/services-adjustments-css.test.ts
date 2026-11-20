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

const proof = readFileSync('src/components/sales/ProofStack.astro', 'utf8');

describe('proof stack styles', () => {
  it('stacks proof cards with sticky only without reduced motion', () => {
    const wide = blocks(
      proof,
      /@media\s*\(min-width:\s*48rem\)\s*and\s*\(prefers-reduced-motion:\s*no-preference\)/g,
    ).join('\n');
    expect(wide).toContain('position: sticky');
    expect(wide).toContain('--i');
    expect(blocks(proof, /@supports\s*\(animation-timeline:\s*view\(\)\)/g).join('\n')).toContain('scale');
    const reduce = blocks(proof, /@media\s*\(prefers-reduced-motion:\s*reduce\)/g).join('\n');
    expect(reduce).toContain('position: static');
    expect(reduce).not.toContain('display: none');
  });
});
