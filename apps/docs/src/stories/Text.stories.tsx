import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "@polarisds/components";

const withDarkBg = (Story: React.FC) => (
  <div style={{ padding: 24, backgroundColor: "#141414" }}>
    <Story />
  </div>
);

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  tags: ["autodocs"],
  decorators: [withDarkBg],
  argTypes: {
    variant: {
      control: "select",
      options: ["heading1", "heading2", "body", "caption", "label"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

export const Heading1: Story = {
  args: { variant: "heading1", children: "Heading 1", style: { color: "#f5f5f5" } },
};

export const Heading2: Story = {
  args: { variant: "heading2", children: "Heading 2", style: { color: "#f5f5f5" } },
};

export const Body: Story = {
  args: { variant: "body", children: "Body text — the quick brown fox jumps over the lazy dog.", style: { color: "#f5f5f5" } },
};

export const Caption: Story = {
  args: { variant: "caption", children: "Caption text", style: { color: "#9e9e9e" } },
};

export const Label: Story = {
  args: { variant: "label", children: "Label text", style: { color: "#f5f5f5" } },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Text variant="heading1" style={{ color: "#f5f5f5", fontFamily: "'Boldonse', cursive" }}>Heading 1 — Boldonse</Text>
      <Text variant="heading2" style={{ color: "#f5f5f5", fontFamily: "'Boldonse', cursive" }}>Heading 2 — Boldonse</Text>
      <Text variant="body" style={{ color: "#f5f5f5" }}>Body — the quick brown fox jumps over the lazy dog.</Text>
      <Text variant="label" style={{ color: "#ffeb3b" }}>Label — primary accent</Text>
      <Text variant="caption" style={{ color: "#9e9e9e" }}>Caption — muted text</Text>
    </div>
  ),
};
