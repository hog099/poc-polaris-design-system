import React from "react";

type TextVariant = "heading1" | "heading2" | "body" | "caption" | "label";
type TextAs = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "label";

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  as?: TextAs;
  children: React.ReactNode;
}

const variantStyles: Record<TextVariant, React.CSSProperties> = {
  heading1: { fontSize: "2rem", fontWeight: 700, lineHeight: 1.2 },
  heading2: { fontSize: "1.5rem", fontWeight: 600, lineHeight: 1.3 },
  body: { fontSize: "1rem", fontWeight: 400, lineHeight: 1.6 },
  caption: { fontSize: "0.75rem", fontWeight: 400, lineHeight: 1.4 },
  label: { fontSize: "0.875rem", fontWeight: 500, lineHeight: 1.4 },
};

const variantDefaultTag: Record<TextVariant, TextAs> = {
  heading1: "h1",
  heading2: "h2",
  body: "p",
  caption: "span",
  label: "label",
};

export const Text = ({ variant = "body", as, style, children, ...props }: TextProps) => {
  const Tag = as ?? variantDefaultTag[variant];
  return (
    <Tag style={{ ...variantStyles[variant], margin: 0, ...style }} {...props}>
      {children}
    </Tag>
  );
};

Text.displayName = "Text";
