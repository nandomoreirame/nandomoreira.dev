import { describe, expect, it } from 'vitest';
import { fillGrid, leadingSpans } from '../../src/lib/layout/fill-grid';

describe('leadingSpans', () => {
  it('needs no span when the items already fill every row', () => {
    expect(leadingSpans(4, 2)).toBe(0);
    expect(leadingSpans(6, 3)).toBe(0);
    expect(leadingSpans(3, 1)).toBe(0);
  });

  it('widens the first items just enough to close the last row', () => {
    expect(leadingSpans(5, 3)).toBe(1);
    expect(leadingSpans(6, 4)).toBe(2);
    expect(leadingSpans(5, 2)).toBe(1);
    expect(leadingSpans(5, 4)).toBe(3);
  });

  it('gives up rather than leave a hole when two wide items cannot share a row', () => {
    expect(leadingSpans(4, 3)).toBe(0);
  });
});

describe('fillGrid', () => {
  it('returns the span classes per item for every breakpoint', () => {
    const classes = fillGrid(6, { sm: 2, lg: 4 });
    expect(classes[0]).toBe('lg:col-span-2');
    expect(classes[1]).toBe('lg:col-span-2');
    expect(classes.slice(2)).toEqual(['', '', '', '']);
  });

  it('resets a span on a wider breakpoint that does not need it', () => {
    const classes = fillGrid(5, { sm: 2, lg: 5 });
    expect(classes[0]).toBe('sm:col-span-2 lg:col-span-1');
  });

  it('lets a wider breakpoint inherit a span it also needs', () => {
    expect(fillGrid(5, { sm: 2, lg: 3 })).toEqual(['sm:col-span-2', '', '', '', '']);
  });
});
