/**
 * Card grids with no hole in the last row: the first items span two columns,
 * as many as it takes to close it (the home services grid does the same by
 * hand). CSS grid places items in order and wraps a wide item that does not
 * fit, so a candidate is simulated row by row before it is accepted.
 */

export type Breakpoint = 'sm' | 'md' | 'lg';

const BREAKPOINTS: readonly Breakpoint[] = ['sm', 'md', 'lg'];

/** Literal class names, so Tailwind sees every one of them. */
const SPAN: Record<Breakpoint, { wide: string; reset: string }> = {
  sm: { wide: 'sm:col-span-2', reset: 'sm:col-span-1' },
  md: { wide: 'md:col-span-2', reset: 'md:col-span-1' },
  lg: { wide: 'lg:col-span-2', reset: 'lg:col-span-1' },
};

/** Whether `count` items, the first `wide` of them two columns wide, fill whole rows. */
const fills = (count: number, columns: number, wide: number): boolean => {
  let used = 0;
  for (let index = 0; index < count; index += 1) {
    const span = index < wide ? 2 : 1;
    if (used + span > columns) {
      if (used < columns) return false;
      used = 0;
    }
    used += span;
    if (used === columns) used = 0;
  }
  return used === 0;
};

/** How many leading items must span two columns so the last row closes; 0 when none works. */
export const leadingSpans = (count: number, columns: number): number => {
  if (columns < 2) return 0;
  for (let wide = 0; wide <= count; wide += 1) {
    if (fills(count, columns, wide)) return wide;
  }
  return 0;
};

/** The span classes of each item for a grid whose columns change per breakpoint. */
export const fillGrid = (count: number, grid: Partial<Record<Breakpoint, number>>): string[] => {
  const steps = BREAKPOINTS.filter((breakpoint) => grid[breakpoint] !== undefined).map((breakpoint) => ({
    breakpoint,
    wide: leadingSpans(count, grid[breakpoint]!),
  }));
  return Array.from({ length: count }, (_, index) => {
    let current = false;
    const classes: string[] = [];
    for (const { breakpoint, wide } of steps) {
      const isWide = index < wide;
      if (isWide !== current) classes.push(isWide ? SPAN[breakpoint].wide : SPAN[breakpoint].reset);
      current = isWide;
    }
    return classes.join(' ');
  });
};
