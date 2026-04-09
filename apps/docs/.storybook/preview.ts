import type { Preview } from "@storybook/react";
import { polarisTheme } from "./theme";
import "./global.css";

const preview: Preview = {
  parameters: {
    docs: {
      theme: polarisTheme,
    },
    backgrounds: {
      default: "dark",
      values: [
        { name: "dark", value: "#141414" },
        { name: "light", value: "#ffffff" },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date:  /Date$/i,
      },
    },
  },
};

export default preview;
