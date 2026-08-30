'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Search, Phone, Mail, MapPin, SlidersHorizontal, ArrowRight, User } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { siteConfig } from '@/config/siteConfig';

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  onOpenCustomizer?: () => void;
}

export function MobileNav({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenCustomizer,
}: MobileNavProps) {
  const pathname = usePathname();
  const { org } = useTheme();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-[var(--surface-card)] border-l border-[var(--border-color)] shadow-2xl flex flex-col z-10 animate-slideLeft">
        {/* Header */}
        <div className="p-5 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--surface)]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[var(--primary)] text-white font-black text-sm flex items-center justify-center">
              {org.logoText || org.name.charAt(0)}
            </div>
            <span className="font-extrabold uppercase text-sm text-[var(--text-main)] truncate max-w-[160px]">
              {org.name}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-[var(--surface-hover)]"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar Action */}
        <div className="p-4 border-b border-[var(--border-color)]">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border-color)] text-xs text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[var(--primary)]" />
              Search site...
            </span>
            <kbd className="text-[10px] font-mono bg-black/30 px-1.5 py-0.5 rounded">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'bg-[var(--primary)] text-white'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-main)]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="px-1.5 py-0.5 text-[10px] font-black uppercase rounded bg-red-600 text-white">
                    {item.badge}
                  </span>
                ) : (
                  <ArrowRight className="w-4 h-4 opacity-50" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Auth & Customizer Actions */}
        <div className="p-4 border-t border-[var(--border-color)] bg-[var(--surface)] space-y-2">
          {onOpenCustomizer && (
            <button
              onClick={() => {
                onClose();
                onOpenCustomizer();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-bold uppercase tracking-wider text-[var(--text-main)] hover:bg-[var(--surface-hover)]"
            >
              <SlidersHorizontal className="w-4 h-4 text-[var(--primary)]" />
              <span>Customize Brand / Theme</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[var(--border-color)] text-xs font-bold uppercase tracking-wider text-[var(--text-main)] hover:bg-[var(--surface-hover)]"
            >
              <User className="w-3.5 h-3.5" />
              <span>Login</span>
            </Link>
            <Link
              href="/registration"
              onClick={onClose}
              className="flex items-center justify-center py-2.5 rounded-xl bg-[var(--primary)] text-white text-xs font-extrabold uppercase tracking-wider shadow-md hover:bg-[var(--primary-hover)]"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
