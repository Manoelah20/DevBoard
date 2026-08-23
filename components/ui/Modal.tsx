"use client";

import { useEffect, useRef } from "react";
import type { ReactNode, HTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeStyles: Record<NonNullable<ModalProps["size"]>, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export const Modal = (({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  className = "",
  ...props
}: ModalProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}
      aria-describedby={description ? "modal-description" : undefined}
    >
      <div
        ref={contentRef}
        className={`
          w-full rounded-xl bg-bg-elevated shadow-xl border border-border
          ${sizeStyles[size]} ${className}
        `}
        {...props}
      >
        {(title || description) && (
          <div className="px-6 py-4 border-b border-border">
            {title && (
              <h2 id="modal-title" className="text-lg font-semibold">
                {title}
              </h2>
            )}
            {description && (
              <p id="modal-description" className="mt-1 text-sm text-fg-muted">
                {description}
              </p>
            )}
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}) as ForwardRefExoticComponent<ModalProps & RefAttributes<HTMLDivElement>>;

type ModalFooterProps = HTMLAttributes<HTMLDivElement>;

export const ModalFooter = (({
  className = "",
  children,
  ...props
}: ModalFooterProps) => (
  <div className={`px-6 py-4 border-t border-border flex justify-end gap-3 ${className}`} {...props}>
    {children}
  </div>
)) as ForwardRefExoticComponent<ModalFooterProps & RefAttributes<HTMLDivElement>>;