import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Card, Button } from "@polarisds/components";

const withDarkBg = (Story: React.FC) => (
  <div style={{ padding: 24, backgroundColor: "#141414", maxWidth: 480 }}>
    <Story />
  </div>
);

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  decorators: [withDarkBg],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    title: "Card Title",
    description: "This is a description for the card component.",
    style: { backgroundColor: "#1c1c1c", border: "1px solid #2a2a2a", color: "#f5f5f5" },
  },
};

export const WithFooter: Story = {
  args: {
    title: "Card with Footer",
    description: "This card has a footer with an action button.",
    footer: <Button size="sm">Action</Button>,
    style: { backgroundColor: "#1c1c1c", border: "1px solid #2a2a2a", color: "#f5f5f5" },
  },
};

export const WithChildren: Story = {
  args: {
    title: "Card with Content",
    children: <p style={{ margin: 0, color: "#9e9e9e" }}>Custom content goes here.</p>,
    style: { backgroundColor: "#1c1c1c", border: "1px solid #2a2a2a", color: "#f5f5f5" },
  },
};

export const PrimaryAccent: Story = {
  render: () => (
    <Card
      title="Featured Card"
      description="This card uses the primary yellow accent."
      footer={<Button variant="primary">Get Started</Button>}
      style={{
        backgroundColor: "#1c1c1c",
        border: "2px solid #ffeb3b",
        color: "#f5f5f5",
      }}
    />
  ),
};
