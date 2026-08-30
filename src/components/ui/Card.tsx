import React, { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'elevated' | 'glass' | 'interactive';
  className?: string;
  withStripe?: boolean;
}

export function Card({
  children,
  variant = 'default',
  className,
  withStripe = false,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-xl border border-[var(--border-color)] overflow-hidden transition-all duration-200';

  const variantStyles = {
    default: 'bg-[var(--surface-card)] text-[var(--text-main)]',
    elevated: 'bg-[var(--surface-card)] text-[var(--text-main)] shadow-card hover:shadow-card-dark',
    glass: 'glass-card text-[var(--text-main)] shadow-card',
    interactive: 'bg-[var(--surface-card)] text-[var(--text-main)] hover:border-[var(--primary)] hover:shadow-glow-sm cursor-pointer',
  };

  return (
    <div
      className={twMerge(
        clsx(
          baseStyles,
          variantStyles[variant],
          withStripe && 'athletic-stripe',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  );
}
