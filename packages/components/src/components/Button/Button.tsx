import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    backgroundColor: "#0066FF",
    color: "#fff",
    border: "none",
  },
  secondary: {
    backgroundColor: "transparent",
    color: "#0066FF",
    border: "2px solid #0066FF",
  },
  ghost: {
    backgroundColor: "transparent",
    color: "#0066FF",
    border: "none",
  },
};

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { padding: "6px 12px", fontSize: "0.75rem" },
  md: { padding: "10px 20px", fontSize: "0.875rem" },
  lg: { padding: "14px 28px", fontSize: "1rem" },
};

export const Button = ({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  style,
  children,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={disabled || isLoading}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        borderRadius: "6px",
        fontWeight: 500,
        cursor: disabled || isLoading ? "not-allowed" : "pointer",
        opacity: disabled || isLoading ? 0.6 : 1,
        transition: "opacity 0.2s",
        ...style,
      }}
      {...props}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

Button.displayName = "Button";
