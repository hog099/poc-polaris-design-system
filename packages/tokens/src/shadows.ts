/**
 * Polaris-DS Shadow Tokens
 */

export const shadows = {
  none: "none",
  sm:   "0 1px 2px rgba(0,0,0,0.08)",
  md:   "0 4px 6px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)",
  lg:   "0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.05)",
  xl:   "0 20px 25px rgba(0,0,0,0.08), 0 8px 10px rgba(0,0,0,0.04)",
  focus:"0 0 0 3px rgba(255,235,59,0.5)",
} as const;

export type ShadowToken = keyof typeof shadows;
