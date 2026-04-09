import { create } from "@storybook/theming/create";

export const polarisTheme = create({
  base: "dark",

  // Brand
  brandTitle: "Polaris-DS",
  brandUrl:   "/",
  brandTarget: "_self",

  // UI colors — yellow & black palette
  colorPrimary:   "#ffeb3b",
  colorSecondary: "#ffeb3b",

  // App chrome — dark
  appBg:           "#0a0a0a",
  appContentBg:    "#141414",
  appBorderColor:  "#2a2a2a",
  appBorderRadius: 6,

  // Toolbar
  barBg:           "#141414",
  barTextColor:    "#9e9e9e",
  barSelectedColor:"#ffeb3b",
  barHoverColor:   "#ffeb3b",

  // Typography
  fontBase: "Inter, system-ui, sans-serif",
  fontCode: "JetBrains Mono, monospace",
  // Note: brandTitle uses fontBase; Boldonse is applied via global.css

  // Text
  textColor:        "#f5f5f5",
  textInverseColor: "#0a0a0a",
  textMutedColor:   "#757575",

  // Form
  inputBg:          "#1c1c1c",
  inputBorder:      "#2a2a2a",
  inputTextColor:   "#f5f5f5",
  inputBorderRadius:4,
});
