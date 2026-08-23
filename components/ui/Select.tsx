"use client";

import type { SelectHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = (({
  label,
  error,
  helperText,
  options,
  placeholder,
  className = "",
  id,
  ...props
}: SelectProps) => {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="mb-1.5 block text-sm font-medium text-fg-muted">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`
          w-full rounded-lg bg-bg-hover px-3 py-2 text-fg
          border transition-colors appearance-none
          ${error ? "border-danger focus:border-danger" : "border-border focus:border-accent"}
          focus:outline-none focus:ring-2 focus:ring-accent/20
          disabled:opacity-50 disabled:cursor-not-allowed
          ${className}
        `}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${selectId}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      {helperText && !error && (
        <p id={`${selectId}-helper`} className="mt-1.5 text-sm text-fg-subtle">
          {helperText}
        </p>
      )}
    </div>
  );
}) as ForwardRefExoticComponent<SelectProps & RefAttributes<HTMLSelectElement>>;