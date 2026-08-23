"use client";

import type { ButtonHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-accent text-bg hover:bg-accent-hover",
  secondary: "bg-bg-hover text-fg hover:bg-border",
  outline: "border border-border text-fg hover:bg-bg-hover",
  ghost: "text-fg hover:bg-bg-hover",
  danger: "bg-danger-muted text-danger hover:bg-danger/20",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
};

export const Button = (({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) => (
  <button
    disabled={disabled || isLoading}
    className={`
      inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors
      disabled:opacity-50 disabled:cursor-not-allowed
      ${variantStyles[variant]} ${sizeStyles[size]} ${className}
    `}
    {...props}
  >
    {isLoading && (
      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
    )}
    {children}
  </button>
)) as ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>>;