'use client';

import React from 'react';
import { DIVISION_FILTERS } from '@/data/teams';
import { clsx } from 'clsx';

export interface TeamFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export function TeamFilters({
  activeFilter,
  onFilterChange,
}: TeamFiltersProps) {
  return (
    <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
      {DIVISION_FILTERS.map((division) => {
        const isActive = activeFilter === division;

        return (
          <button
            key={division}
            onClick={() => onFilterChange(division)}
            className={clsx(
              'px-4 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-200 whitespace-nowrap cursor-pointer border',
              isActive
                ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-glow-sm'
                : 'bg-[var(--surface-card)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--primary)]/40 hover:text-white'
            )}
          >
            {division}
          </button>
        );
      })}
    </div>
  );
}
