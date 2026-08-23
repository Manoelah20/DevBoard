"use client";

import type { InputHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = (({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: InputProps) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-fg-muted">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          w-full rounded-lg bg-bg-hover px-3 py-2 text-fg placeholder-fg-subtle
          border transition-colors
          ${error ? "border-danger focus:border-danger" : "border-border focus:border-accent"}
          focus:outline-none focus:ring-2 focus:ring-accent/20
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className}
        `}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-fg-subtle">
          {helperText}
        </p>
      )}
    </div>
  );
}) as ForwardRefExoticComponent<InputProps & RefAttributes<HTMLInputElement>>;