import { describe, expect, it } from 'vitest';
import { designSystemCopy } from '../../src/lib/design-system/copy';

/** Every leaf path of a copy object, so the two languages can be compared key by key. */
const shape = (value: unknown, path = ''): string[] => {
  if (Array.isArray(value))
    return [`${path}[${value.length}]`, ...value.flatMap((item, i) => shape(item, `${path}[${i}]`))];
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([key, child]) => shape(child, path ? `${path}.${key}` : key));
  return [path];
};

describe('designSystemCopy', () => {
  it('has the same keys and list lengths in both languages', () => {
    expect(shape(designSystemCopy('en'))).toEqual(shape(designSystemCopy('pt-BR')));
  });

  it('never leaves an English string empty', () => {
    const leaves = (value: unknown): unknown[] =>
      value && typeof value === 'object' ? Object.values(value).flatMap(leaves) : [value];
    for (const leaf of leaves(designSystemCopy('en'))) if (typeof leaf === 'string') expect(leaf.trim()).not.toBe('');
  });
});
