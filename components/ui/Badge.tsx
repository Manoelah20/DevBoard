"use client";

import type { HTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "info" | "warning" | "danger";
}

const variantStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-fg-subtle/20 text-fg-muted",
  success: "bg-success-muted text-success",
  info: "bg-info-muted text-info",
  warning: "bg-warning-muted text-warning",
  danger: "bg-danger-muted text-danger",
};

export const Badge = (({
  variant = "default",
  className = "",
  children,
  ...props
}: BadgeProps) => (
  <span
    className={`
      inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
      ${variantStyles[variant]} ${className}
    `}
    {...props}
  >
    {children}
  </span>
)) as ForwardRefExoticComponent<BadgeProps & RefAttributes<HTMLSpanElement>>;