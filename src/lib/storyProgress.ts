/**
 * Scroll progress of the hero story (0 → 1), written by the ScrollTrigger in
 * HeroStory and read every frame by the 3D scene. A plain mutable object —
 * no React state, so scrolling never triggers re-renders.
 */
export const storyProgress = { value: 0 };

/** Story beats as progress ranges — shared by the DOM timeline and 3D scene. */
export const BEATS = {
  split: [0.14, 0.4],
  husk: [0.42, 0.62],
  fracture: [0.62, 0.7],
  flow: [0.66, 0.95],
} as const;
