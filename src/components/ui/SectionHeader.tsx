import React, { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  actionText?: string;
  actionHref?: string;
  actionIcon?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  badge,
  actionText,
  actionHref,
  actionIcon,
  align = 'left',
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={clsx(
        'flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8',
        align === 'center' && 'text-center md:items-center',
        className
      )}
    >
      <div className={clsx(align === 'center' && 'mx-auto')}>
        {badge && (
          <span className="inline-block text-xs font-black uppercase tracking-widest text-[var(--primary)] mb-2">
            {badge}
          </span>
        )}
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-7 bg-[var(--primary)] rounded-full shrink-0" />
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-[var(--text-main)]">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {actionText && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors group self-start md:self-end"
        >
          <span>{actionText}</span>
          {actionIcon || (
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          )}
        </Link>
      )}
    </div>
  );
}
