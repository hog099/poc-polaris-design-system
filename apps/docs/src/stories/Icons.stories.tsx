import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import * as Icons from "@polarisds/icons";
import { ICON_NAMES } from "@polarisds/icons";

const IconGallery = () => (
  <div style={{ padding: 24, fontFamily: "Inter, sans-serif" }}>
    <h2 style={{ margin: "0 0 24px", color: "#f5f5f5" }}>Icon Gallery ({ICON_NAMES.length} icons)</h2>
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {ICON_NAMES.map((name) => {
        const key = `${name.charAt(0).toUpperCase() + name.slice(1)}Icon` as keyof typeof Icons;
        const Icon = Icons[key] as React.FC<React.SVGProps<SVGSVGElement>>;
        if (!Icon) return null;
        return (
          <div
            key={name}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              padding: "16px 12px",
              border: "1px solid #2a2a2a",
              borderRadius: 8,
              minWidth: 80,
              backgroundColor: "#1c1c1c",
            }}
          >
            <Icon style={{ width: 28, height: 28, color: "#ffeb3b" }} />
            <span style={{ fontSize: 11, color: "#757575", textAlign: "center", lineHeight: 1.3 }}>{name}</span>
          </div>
        );
      })}
    </div>
  </div>
);

const meta: Meta = {
  title: "Icons/Gallery",
  component: IconGallery,
};

export default meta;

export const AllIcons: StoryObj = {};
