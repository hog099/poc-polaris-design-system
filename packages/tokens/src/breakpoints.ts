/**
 * Polaris-DS Breakpoint Tokens
 */

export const breakpoints = {
  sm:  "640px",
  md:  "768px",
  lg:  "1024px",
  xl:  "1280px",
  "2xl": "1536px",
} as const;

/** Media query helpers */
export const media = {
  sm:  `@media (min-width: 640px)`,
  md:  `@media (min-width: 768px)`,
  lg:  `@media (min-width: 1024px)`,
  xl:  `@media (min-width: 1280px)`,
  "2xl": `@media (min-width: 1536px)`,
} as const;

export type BreakpointToken = keyof typeof breakpoints;
