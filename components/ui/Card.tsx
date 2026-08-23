"use client";

import type { HTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = (({
  className = "",
  children,
  ...props
}: CardProps) => (
  <div
    className={`
      rounded-xl border border-border bg-bg-elevated transition hover:border-border-hover
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
)) as ForwardRefExoticComponent<CardProps & RefAttributes<HTMLDivElement>>;

export const CardHeader = (({
  className = "",
  children,
  ...props
}: CardProps) => (
  <div className={`px-5 py-4 ${className}`} {...props}>
    {children}
  </div>
)) as ForwardRefExoticComponent<CardProps & RefAttributes<HTMLDivElement>>;

export const CardContent = (({
  className = "",
  children,
  ...props
}: CardProps) => (
  <div className={`px-5 pb-4 ${className}`} {...props}>
    {children}
  </div>
)) as ForwardRefExoticComponent<CardProps & RefAttributes<HTMLDivElement>>;

export const CardFooter = (({
  className = "",
  children,
  ...props
}: CardProps) => (
  <div className={`px-5 py-4 border-t border-border ${className}`} {...props}>
    {children}
  </div>
)) as ForwardRefExoticComponent<CardProps & RefAttributes<HTMLDivElement>>;