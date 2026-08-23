"use client";

import type { HTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  color?: "default" | "success" | "info" | "warning" | "danger";
  showLabel?: boolean;
}

const colorStyles: Record<NonNullable<ProgressBarProps["color"]>, string> = {
  default: "bg-accent",
  success: "bg-success",
  info: "bg-info",
  warning: "bg-warning",
  danger: "bg-danger",
};

export const ProgressBar = (({
  value,
  max = 100,
  color = "default",
  showLabel = false,
  className = "",
  ...props
}: ProgressBarProps) => {
  const percentage = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={className} {...props}>
      {showLabel && (
        <div className="mb-1 flex justify-between text-xs text-fg-subtle">
          <span>Progresso</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-bg-hover">
        <div
          className={`h-full transition-all duration-300 ${colorStyles[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}) as ForwardRefExoticComponent<ProgressBarProps & RefAttributes<HTMLDivElement>>;