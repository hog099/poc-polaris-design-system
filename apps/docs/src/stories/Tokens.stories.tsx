import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { colors, palette, spacing, radii, fontSizes, fontWeights, fontFamilies, shadows, breakpoints } from "@polarisds/tokens";

const meta: Meta = {
  title: "Polaris-DS / Tokens",
};
export default meta;

// Shared wrapper — dark card so content is always readable
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ padding: 32, backgroundColor: "#141414", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
    {children}
  </div>
);

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 style={{ margin: "0 0 24px", color: "#f5f5f5", fontFamily: "'Boldonse', cursive", fontSize: "1.5rem" }}>
    {children}
  </h2>
);

const SubHeading = ({ children }: { children: React.ReactNode }) => (
  <h3 style={{ margin: "0 0 16px", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#ffeb3b" }}>
    {children}
  </h3>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: 40 }}>
    <SubHeading>{title}</SubHeading>
    {children}
  </div>
);

const ColorSwatch = ({ name, value }: { name: string; value: string }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
    <div style={{
      width: 40, height: 40, borderRadius: 6,
      backgroundColor: value,
      border: "1px solid #2a2a2a",
      flexShrink: 0,
    }} />
    <div>
      <div style={{ fontWeight: 500, fontSize: 13, color: "#f5f5f5" }}>{name}</div>
      <div style={{ fontSize: 12, color: "#9e9e9e", fontFamily: "monospace" }}>{value}</div>
    </div>
  </div>
);

// ─── Colors ──────────────────────────────────────────────────────────────────

export const Colors: StoryObj = {
  render: () => (
    <Wrap>
      <Heading>Color Tokens</Heading>
      <div style={{ maxWidth: 560 }}>
        <Section title="Brand">
          {(["primary","primaryHover","primaryActive","primaryForeground","secondary","secondaryHover","secondaryActive","secondaryForeground"] as const).map((k) => (
            <ColorSwatch key={k} name={k} value={colors[k]} />
          ))}
        </Section>
        <Section title="Background & Surface">
          {(["background","backgroundMuted","surface","surfaceRaised"] as const).map((k) => (
            <ColorSwatch key={k} name={k} value={colors[k]} />
          ))}
        </Section>
        <Section title="Text">
          {(["textPrimary","textSecondary","textDisabled","textInverse","textOnPrimary"] as const).map((k) => (
            <ColorSwatch key={k} name={k} value={colors[k]} />
          ))}
        </Section>
        <Section title="Border">
          {(["border","borderStrong","borderFocus"] as const).map((k) => (
            <ColorSwatch key={k} name={k} value={colors[k]} />
          ))}
        </Section>
        <Section title="Feedback">
          {(["success","warning","error","info"] as const).map((k) => (
            <ColorSwatch key={k} name={k} value={colors[k]} />
          ))}
        </Section>
        <Section title="Yellow Palette">
          {Object.entries(palette.yellow).map(([k, v]) => (
            <ColorSwatch key={k} name={`yellow.${k}`} value={v} />
          ))}
        </Section>
        <Section title="Black Palette">
          {Object.entries(palette.black).map(([k, v]) => (
            <ColorSwatch key={k} name={`black.${k}`} value={v} />
          ))}
        </Section>
      </div>
    </Wrap>
  ),
};

// ─── Spacing ─────────────────────────────────────────────────────────────────

export const Spacing: StoryObj = {
  render: () => (
    <Wrap>
      <Heading>Spacing Tokens</Heading>
      {Object.entries(spacing).map(([k, v]) => (
        <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 10 }}>
          <div style={{ width: 32, fontSize: 12, fontWeight: 600, color: "#ffeb3b", fontFamily: "monospace", textAlign: "right", flexShrink: 0 }}>{k}</div>
          <div style={{ height: 20, backgroundColor: "#ffeb3b", borderRadius: 3, width: v, minWidth: 2 }} />
          <div style={{ fontSize: 12, color: "#9e9e9e", fontFamily: "monospace" }}>{v}</div>
        </div>
      ))}

      <Heading>Border Radius</Heading>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {Object.entries(radii).map(([k, v]) => (
          <div key={k} style={{ textAlign: "center" }}>
            <div style={{ width: 64, height: 64, backgroundColor: "#ffeb3b", borderRadius: v, marginBottom: 8 }} />
            <div style={{ fontSize: 12, fontWeight: 500, color: "#f5f5f5" }}>{k}</div>
            <div style={{ fontSize: 11, color: "#9e9e9e", fontFamily: "monospace" }}>{v}</div>
          </div>
        ))}
      </div>
    </Wrap>
  ),
};

// ─── Typography ──────────────────────────────────────────────────────────────

export const Typography: StoryObj = {
  render: () => (
    <Wrap>
      <Heading>Font Families</Heading>
      {Object.entries(fontFamilies).map(([k, v]) => (
        <div key={k} style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, color: "#ffeb3b", fontFamily: "monospace", marginBottom: 4 }}>{k}</div>
          <div style={{ fontSize: "1.5rem", fontFamily: v, color: "#f5f5f5" }}>Polaris Design System</div>
          <div style={{ fontSize: 11, color: "#616161", fontFamily: "monospace" }}>{v}</div>
        </div>
      ))}

      <Heading>Font Sizes</Heading>
      {Object.entries(fontSizes).map(([k, v]) => (
        <div key={k} style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 12 }}>
          <div style={{ width: 36, fontSize: 11, color: "#ffeb3b", fontFamily: "monospace", flexShrink: 0 }}>{k}</div>
          <div style={{ fontSize: v, lineHeight: 1.2, color: "#f5f5f5" }}>Polaris Design System</div>
          <div style={{ fontSize: 11, color: "#616161", fontFamily: "monospace" }}>{v}</div>
        </div>
      ))}

      <Heading>Font Weights</Heading>
      {Object.entries(fontWeights).map(([k, v]) => (
        <div key={k} style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 12 }}>
          <div style={{ width: 80, fontSize: 11, color: "#ffeb3b", fontFamily: "monospace", flexShrink: 0 }}>{k}</div>
          <div style={{ fontSize: "1.25rem", fontWeight: v, color: "#f5f5f5" }}>Polaris Design System</div>
          <div style={{ fontSize: 11, color: "#616161", fontFamily: "monospace" }}>{v}</div>
        </div>
      ))}

      <Heading>Shadows</Heading>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        {Object.entries(shadows).map(([k, v]) => (
          <div key={k} style={{ textAlign: "center" }}>
            <div style={{ width: 80, height: 80, backgroundColor: "#1c1c1c", borderRadius: 8, boxShadow: v, marginBottom: 8, border: "1px solid #2a2a2a" }} />
            <div style={{ fontSize: 12, fontWeight: 500, color: "#f5f5f5" }}>{k}</div>
          </div>
        ))}
      </div>

      <Heading>Breakpoints</Heading>
      {Object.entries(breakpoints).map(([k, v]) => (
        <div key={k} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
          <div style={{ width: 36, fontSize: 13, fontWeight: 600, color: "#ffeb3b", flexShrink: 0 }}>{k}</div>
          <div style={{ fontSize: 12, color: "#9e9e9e", fontFamily: "monospace" }}>{v}</div>
        </div>
      ))}
    </Wrap>
  ),
};
