'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'pills' | 'underline' | 'buttons';
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = 'pills',
  className,
}: TabsProps) {
  return (
    <div
      className={twMerge(
        clsx(
          'flex items-center overflow-x-auto pb-1 gap-1.5 scrollbar-none',
          variant === 'underline' && 'border-b border-[var(--border-color)] pb-0',
          className
        )
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        if (variant === 'underline') {
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={clsx(
                'flex items-center gap-2 py-3 px-4 text-sm font-bold tracking-wide uppercase transition-all duration-200 border-b-2 whitespace-nowrap cursor-pointer',
                isActive
                  ? 'border-[var(--primary)] text-[var(--primary)]'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)] hover:border-[var(--border-color)]'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={clsx(
                    'text-xs px-2 py-0.5 rounded-full font-bold',
                    isActive
                      ? 'bg-[var(--primary)] text-white'
                      : 'bg-[var(--surface-hover)] text-[var(--text-muted)]'
                  )}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        }

        if (variant === 'buttons') {
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={clsx(
                'flex items-center gap-2 py-2 px-4 rounded-md text-xs font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap cursor-pointer border',
                isActive
                  ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-md'
                  : 'bg-[var(--surface-card)] text-[var(--text-muted)] border-[var(--border-color)] hover:border-[var(--primary)]/50 hover:text-[var(--text-main)]'
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-black/20 text-white font-bold">
                  {tab.count}
                </span>
              )}
            </button>
          );
        }

        // Default 'pills'
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={clsx(
              'flex items-center gap-2 py-2 px-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 whitespace-nowrap cursor-pointer',
              isActive
                ? 'bg-[var(--primary)] text-white shadow-glow-sm'
                : 'bg-[var(--surface-card)] text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-main)] border border-[var(--border-color)]'
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-black/20 text-white font-bold">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
