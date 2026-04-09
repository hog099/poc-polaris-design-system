/**
 * Polaris-DS Typography Tokens
 */

export const fontFamilies = {
  display: "'Boldonse', cursive",
  sans:    "Inter, system-ui, -apple-system, sans-serif",
  mono:    "JetBrains Mono, Fira Code, monospace",
} as const;

export const fontSizes = {
  xs:   "0.75rem",   // 12px
  sm:   "0.875rem",  // 14px
  md:   "1rem",      // 16px
  lg:   "1.125rem",  // 18px
  xl:   "1.25rem",   // 20px
  "2xl":"1.5rem",    // 24px
  "3xl":"1.875rem",  // 30px
  "4xl":"2.25rem",   // 36px
  "5xl":"3rem",      // 48px
} as const;

export const fontWeights = {
  regular:  400,
  medium:   500,
  semibold: 600,
  bold:     700,
} as const;

export const lineHeights = {
  tight:  1.2,
  snug:   1.375,
  normal: 1.5,
  relaxed:1.625,
  loose:  2,
} as const;

export const letterSpacings = {
  tight:  "-0.025em",
  normal: "0em",
  wide:   "0.025em",
  wider:  "0.05em",
} as const;

export type FontSizeToken      = keyof typeof fontSizes;
export type FontWeightToken    = keyof typeof fontWeights;
