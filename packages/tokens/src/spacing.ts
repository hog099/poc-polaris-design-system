/**
 * Polaris-DS Spacing Tokens
 * Base unit: 4px
 */

export const spacing = {
  0:   "0px",
  1:   "4px",
  2:   "8px",
  3:   "12px",
  4:   "16px",
  5:   "20px",
  6:   "24px",
  8:   "32px",
  10:  "40px",
  12:  "48px",
  16:  "64px",
  20:  "80px",
  24:  "96px",
  32:  "128px",
} as const;

export const radii = {
  none:  "0px",
  sm:    "4px",
  md:    "6px",
  lg:    "8px",
  xl:    "12px",
  "2xl": "16px",
  full:  "9999px",
} as const;

export const sizes = {
  xs:   "320px",
  sm:   "384px",
  md:   "448px",
  lg:   "512px",
  xl:   "576px",
  "2xl":"672px",
  "3xl":"768px",
  full: "100%",
} as const;

export type SpacingToken = keyof typeof spacing;
export type RadiusToken  = keyof typeof radii;
export type SizeToken    = keyof typeof sizes;
