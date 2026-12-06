/**
 * Motion tokens for JS animation (GSAP / Framer Motion).
 * Keep in sync with the --ease-* and --duration-* tokens in globals.css.
 */

export const ease = {
  /** GSAP equivalents of the CSS cubic-beziers */
  outExpo: "expo.out",
  outQuart: "quart.out",
  inOutCine: "power4.inOut",
  /** Framer Motion bezier arrays */
  bezier: {
    outExpo: [0.16, 1, 0.3, 1] as const,
    outQuart: [0.25, 1, 0.5, 1] as const,
    inOutCine: [0.76, 0, 0.24, 1] as const,
  },
} as const;

/** Seconds */
export const duration = {
  fast: 0.2,
  base: 0.45,
  slow: 0.9,
  cinematic: 1.4,
} as const;

export const stagger = {
  words: 0.04,
  lines: 0.1,
  items: 0.12,
} as const;
