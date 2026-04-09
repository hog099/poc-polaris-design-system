/**
 * Polaris-DS Color Tokens
 * Palette: Yellow & Black
 */

export const palette = {
  yellow: {
    50:  "#fffde7",
    100: "#fff9c4",
    200: "#fff59d",
    300: "#fff176",
    400: "#ffee58",
    500: "#ffeb3b",
    600: "#fdd835",
    700: "#f9a825",
    800: "#f57f17",
    900: "#e65100",
  },
  black: {
    50:  "#f5f5f5",
    100: "#e0e0e0",
    200: "#bdbdbd",
    300: "#9e9e9e",
    400: "#757575",
    500: "#616161",
    600: "#424242",
    700: "#303030",
    800: "#1c1c1c",
    900: "#0a0a0a",
  },
  white: "#ffffff",
  transparent: "transparent",
} as const;

export const colors = {
  // Brand
  primary:          palette.yellow[500],
  primaryHover:     palette.yellow[600],
  primaryActive:    palette.yellow[700],
  primaryForeground: palette.black[900],

  secondary:        palette.black[900],
  secondaryHover:   palette.black[700],
  secondaryActive:  palette.black[600],
  secondaryForeground: palette.white,

  // Neutral
  background:       palette.white,
  backgroundMuted:  palette.black[50],
  surface:          palette.white,
  surfaceRaised:    palette.black[50],

  // Text
  textPrimary:      palette.black[900],
  textSecondary:    palette.black[500],
  textDisabled:     palette.black[300],
  textInverse:      palette.white,
  textOnPrimary:    palette.black[900],

  // Border
  border:           palette.black[100],
  borderStrong:     palette.black[300],
  borderFocus:      palette.yellow[500],

  // Feedback
  success:          "#22c55e",
  successForeground: palette.white,
  warning:          palette.yellow[600],
  warningForeground: palette.black[900],
  error:            "#ef4444",
  errorForeground:  palette.white,
  info:             "#3b82f6",
  infoForeground:   palette.white,

  // Interactive
  focus:            palette.yellow[500],
  overlay:          "rgba(0,0,0,0.5)",
} as const;

export type ColorToken = keyof typeof colors;
