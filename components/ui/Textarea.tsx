"use client";

import type { TextareaHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = (({
  label,
  error,
  helperText,
  className = "",
  id,
  ...props
}: TextareaProps) => {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="mb-1.5 block text-sm font-medium text-fg-muted">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`
          w-full rounded-lg bg-bg-hover px-3 py-2 text-fg placeholder-fg-subtle
          border transition-colors resize-y min-h-[100px]
          ${error ? "border-danger focus:border-danger" : "border-border focus:border-accent"}
          focus:outline-none focus:ring-2 focus:ring-accent/20
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className}
        `}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
        {...props}
      />
      {error && (
        <p id={`${textareaId}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={`${textareaId}-helper`} className="mt-1.5 text-sm text-fg-subtle">
          {helperText}
        </p>
      )}
    </div>
  );
}) as ForwardRefExoticComponent<TextareaProps & RefAttributes<HTMLTextAreaElement>>;