import React, { ReactNode } from 'react';
import { clsx } from 'clsx';

export interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendText?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  subValue,
  icon,
  trend,
  trendText,
  className,
}: StatCardProps) {
  return (
    <div
      className={clsx(
        'bg-[var(--surface-card)] border border-[var(--border-color)] rounded-xl p-5 relative overflow-hidden transition-all duration-200 hover:border-[var(--primary)]/50',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          {label}
        </span>
        {icon && (
          <div className="w-9 h-9 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl sm:text-4xl font-extrabold text-[var(--text-main)] tracking-tight">
          {value}
        </span>
        {subValue && (
          <span className="text-xs font-bold text-[var(--text-muted)] uppercase">
            {subValue}
          </span>
        )}
      </div>

      {trendText && (
        <div className="mt-2 text-xs font-medium flex items-center gap-1">
          <span
            className={clsx(
              trend === 'up' && 'text-emerald-400',
              trend === 'down' && 'text-red-400',
              trend === 'neutral' && 'text-[var(--text-muted)]'
            )}
          >
            {trendText}
          </span>
        </div>
      )}

      {/* Subtle bottom highlight */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--primary)]/30 to-transparent" />
    </div>
  );
}
