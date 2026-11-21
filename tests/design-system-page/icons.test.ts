import { readFileSync } from 'node:fs';
import { glob } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { ICON_SETS } from '../../src/lib/design-system/icons';

const INVENTORY = 'src/lib/design-system/icons.ts';
const ICON_NAME = /\b(?:lucide|simple-icons):[a-z0-9-]+/g;

const usedIcons = async (): Promise<Set<string>> => {
  const used = new Set<string>();
  for await (const file of glob('src/**/*.{astro,ts,tsx}')) {
    if (file.endsWith(INVENTORY)) continue;
    for (const name of readFileSync(file, 'utf8').match(ICON_NAME) ?? []) used.add(name);
  }
  return used;
};

describe('icon inventory on /design-system', () => {
  it('lists exactly the icons the site uses', async () => {
    const listed = ICON_SETS.flatMap(set => set.icons);
    expect(new Set(listed).size).toBe(listed.length);
    expect([...listed].sort()).toEqual([...(await usedIcons())].sort());
  });

  it('keeps each set to its own prefix', () => {
    for (const set of ICON_SETS) {
      for (const icon of set.icons) expect(icon.startsWith(`${set.prefix}:`), icon).toBe(true);
    }
  });
});
