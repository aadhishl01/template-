import React, { ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline' | 'live';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'primary',
  size = 'md',
  className,
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-bold uppercase tracking-wider rounded-md border';

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  const variantStyles = {
    primary: 'bg-[var(--primary)]/15 text-[var(--primary)] border-[var(--primary)]/30',
    secondary: 'bg-[var(--surface-hover)] text-[var(--text-main)] border-[var(--border-color)]',
    accent: 'bg-[var(--accent)]/20 text-[var(--accent)] border-[var(--accent)]/40',
    success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    danger: 'bg-red-500/15 text-red-400 border-red-500/30',
    outline: 'bg-transparent text-[var(--text-muted)] border-[var(--border-color)]',
    live: 'bg-red-600 text-white border-red-500 shadow-glow animate-pulse',
  };

  return (
    <span
      className={twMerge(
        clsx(baseStyles, sizeStyles[size], variantStyles[variant], className)
      )}
    >
      {variant === 'live' && (
        <span className="w-2 h-2 rounded-full bg-white inline-block animate-ping" />
      )}
      {children}
    </span>
  );
}
