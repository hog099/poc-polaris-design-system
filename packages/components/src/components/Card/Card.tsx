import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

export const Card = ({ title, description, footer, children, style, ...props }: CardProps) => {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "1px solid #e2e8f0",
        borderRadius: "8px",
        padding: "24px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        ...style,
      }}
      {...props}
    >
      {title && (
        <div style={{ marginBottom: description || children ? "8px" : 0 }}>
          <span style={{ fontSize: "1.125rem", fontWeight: 600, color: "inherit" }}>{title}</span>
        </div>
      )}
      {description && (
        <div style={{ marginBottom: children ? "16px" : 0 }}>
          <span style={{ fontSize: "0.875rem", color: "inherit", opacity: 0.7 }}>{description}</span>
        </div>
      )}
      {children}
      {footer && (
        <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          {footer}
        </div>
      )}
    </div>
  );
};

Card.displayName = "Card";
