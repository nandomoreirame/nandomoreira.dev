import { describe, expect, it, vi } from 'vitest';
import { readNowConfig } from '../../src/lib/now/config';
import { createNowLoader } from '../../src/lib/now/load';
import { nowUpdatedAt } from '../../src/lib/now/updated';

const today = new Date('2026-10-20T15:00:00Z');

describe('nowUpdatedAt', () => {
  it('changes at midnight in São Paulo', () => {
    expect(nowUpdatedAt(Date.parse('2026-10-21T02:59:59Z'))).toBe('2026-10-20');
    expect(nowUpdatedAt(Date.parse('2026-10-21T03:00:00Z'))).toBe('2026-10-21');
  });
});

describe('loadNow updatedAt', () => {
  it('uses the current São Paulo day even when external sources are unavailable', async () => {
    const load = createNowLoader({
      config: readNowConfig({}),
      fetch: vi.fn().mockRejectedValue(new Error('offline')),
      now: () => today.getTime(),
      logger: { warn: vi.fn() },
      fallbackGames: [],
    });
    expect((await load()).updatedAt).toBe('2026-10-20');
  });
});
