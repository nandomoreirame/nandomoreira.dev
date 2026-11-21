/*
 * Shared geometry and timing for the sales hero sceneries (HeroScenery on the
 * hub, ServiceScenery on the detail pages), on a 620 x 540 viewBox.
 */

/** Deterministic value in [min, max) for element `index` of a group `salt`. */
const vary = (index: number, salt: number, min: number, max: number): number => {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return min + (x - Math.floor(x)) * (max - min);
};

export const timing = (index: number, salt: number, min: number, max: number): string =>
  `--duration: ${vary(index, salt, min, max).toFixed(1)}s; --delay: -${vary(index, salt + 1, 0, max).toFixed(1)}s`;

/** The route round the frame, from the chat bubble (top left) to the globe (top right). */
export const ROUTE = 'M70 74 C 20 140, 18 300, 30 420 S 120 515, 310 512 S 600 500, 596 360 S 600 150, 572 92';
export const PACKETS = [0, 1, 2];
export const DOTS = [
  [140, 20, 3], [470, 18, 4], [606, 300, 3], [8, 360, 4], [420, 528, 3], [200, 532, 4],
] as const;
export const SPARKS = [
  [250, 16], [612, 250], [100, 520],
] as const;
