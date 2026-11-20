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

  it('ties the active stage look to aria-expanded instead of the first index', () => {
    expect(stepper).toMatch(/\[data-stage-button\]\[aria-expanded=['"]true['"]\]/);
    expect(stepper).toMatch(/background-color:\s*var\(--color-foreground\)/);
    expect(stepper).not.toMatch(/index\s*===\s*0\s*\?\s*'border-primary bg-foreground/);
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
    const timeline = blocks(proof, /@supports\s*\(animation-timeline:\s*view\(\)\)/g).join('\n');
    expect(timeline).toContain('scale');
    expect(timeline).toMatch(/animation-timeline:\s*view\(/);
    expect(timeline).toMatch(/@keyframes/);
    expect(timeline).not.toMatch(/scale:\s*calc\(1\s*-\s*\(var\(--i\)/);
    const reduce = blocks(proof, /@media\s*\(prefers-reduced-motion:\s*reduce\)/g).join('\n');
    expect(reduce).toContain('position: static');
    expect(reduce).not.toContain('display: none');
  });

  it('keeps proof cards on theme surface tokens without 11px micro labels', () => {
    expect(proof).toMatch(/bg-surface-elevated/);
    expect(proof).not.toMatch(/data-proof-card[^>]*bg-foreground/);
    expect(proof).not.toMatch(/data-proof-pill[\s\S]*?text-micro/);
    expect(proof).toMatch(/data-proof-pill[\s\S]*?text-caption/);
  });
});
