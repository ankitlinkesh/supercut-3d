/** Mutable scroll state. Written by useScrollStory, read inside the render loop (no React re-renders). */
export const story = {
  hero: 0, // 0..1 through the pinned hero
  service: 0, // 0..4, fractional while moving between services
  process: 0, // 0..1
  offer: 0, // 0..1
  velocity: 0, // smoothed scroll speed, roughly -1..1
  active: { hero: true, services: false, process: false, offer: false },
};

export type Chapter = keyof typeof story.active;

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Smoothstep of v between a and b. */
export function range(v: number, a: number, b: number) {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}
