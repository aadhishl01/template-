'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, User, SlidersHorizontal, ChevronDown, Info, Users, HeartHandshake, FileText, Phone } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { GlobalSearchModal } from '@/components/search/GlobalSearchModal';
import { MobileNav } from './MobileNav';

const PRIMARY_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Teams', href: '/teams' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Standings', href: '/standings' },
  { label: 'Players', href: '/players' },
  { label: 'Live Scores', href: '/scores', badge: 'LIVE' },
  { label: 'News', href: '/news' },
  { label: 'Gallery', href: '/gallery' },
];

const MORE_NAV = [
  { label: 'About Us', href: '/about', icon: Info, desc: 'History, mission, values & arenas' },
  { label: 'Staff & Board', href: '/staff', icon: Users, desc: 'Executive directors & coaches' },
  { label: 'Sponsors', href: '/sponsors', icon: HeartHandshake, desc: 'Our corporate & community partners' },
  { label: 'Resources & Forms', href: '/resources', icon: FileText, desc: 'Handbooks, policies & downloads' },
  { label: 'Contact Us', href: '/contact', icon: Phone, desc: 'Office hours, inquiries & map' },
];

export function Header({ onOpenCustomizer }: { onOpenCustomizer?: () => void }) {
  const { org } = useTheme();
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const moreDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreDropdownRef.current && !moreDropdownRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isMoreActive = MORE_NAV.some((item) => pathname.startsWith(item.href));

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-[var(--border-color)] glass-header transition-colors duration-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
            
            {/* Left: Dynamic Logo & Brand (shrink-0 & whitespace-nowrap prevents text crowding) */}
            <Link href="/" className="flex items-center gap-3.5 shrink-0 group">
              {/* Dynamic Logo Box */}
              <div className="w-11 h-11 rounded-xl bg-[var(--primary)] text-white font-black text-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-200 border border-white/20 shrink-0">
                {org.logoText || org.name.charAt(0)}
              </div>
              <div className="flex flex-col justify-center whitespace-nowrap">
                <span className="font-extrabold text-base sm:text-lg tracking-tight uppercase text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors leading-tight">
                  {org.name}
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[var(--primary)] mt-0.5">
                  {org.location} • {org.sport}
                </span>
              </div>
            </Link>

            {/* Middle: Desktop Navigation Bar */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 flex-1 justify-center max-w-3xl">
              {PRIMARY_NAV.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-2.5 xl:px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-lg whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'text-[var(--primary)] bg-[var(--primary)]/10 font-extrabold'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.2 text-[9px] font-black uppercase rounded bg-red-600 text-white animate-pulse">
                        {item.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[var(--primary)] rounded-full" />
                    )}
                  </Link>
                );
              })}

              {/* "More" Dropdown Menu for Association, Staff, Sponsors, Resources, Contact */}
              <div className="relative" ref={moreDropdownRef}>
                <button
                  onClick={() => setIsMoreOpen(!isMoreOpen)}
                  className={`relative px-2.5 xl:px-3 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 rounded-lg whitespace-nowrap cursor-pointer flex items-center gap-1 ${
                    isMoreActive || isMoreOpen
                      ? 'text-[var(--primary)] bg-[var(--primary)]/10 font-extrabold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <span>More</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMoreOpen ? 'rotate-180 text-[var(--primary)]' : ''}`} />
                  {isMoreActive && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-[var(--primary)] rounded-full" />
                  )}
                </button>

                {/* Dropdown Menu Popup */}
                {isMoreOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl shadow-2xl p-2 z-50 animate-fadeIn">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)] px-3 py-1.5 border-b border-[var(--border-color)]">
                      Association & Info
                    </p>
                    <div className="space-y-1 pt-1">
                      {MORE_NAV.map((item) => {
                        const Icon = item.icon;
                        const isSubActive = pathname.startsWith(item.href);

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMoreOpen(false)}
                            className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                              isSubActive
                                ? 'bg-[var(--primary)]/15 text-[var(--primary)]'
                                : 'hover:bg-[var(--surface-hover)] text-[var(--text-main)]'
                            }`}
                          >
                            <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                              isSubActive ? 'bg-[var(--primary)] text-white' : 'bg-[var(--surface)] text-[var(--primary)]'
                            }`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider">{item.label}</p>
                              <p className="text-[10px] text-[var(--text-muted)] mt-0.5 leading-tight">{item.desc}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Right: Actions (Search, Theme Customizer, Login, Register, Mobile Menu) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Search Trigger */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer flex items-center gap-2 border border-transparent hover:border-[var(--border-color)]"
                title="Search (Ctrl + K)"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
                <span className="hidden md:inline-block text-xs font-semibold text-[var(--text-muted)]">
                  <kbd className="text-[10px] font-mono bg-black/30 px-1.5 py-0.5 rounded border border-white/10">
                    ⌘K
                  </kbd>
                </span>
              </button>

              {/* Theme Customizer Trigger */}
              {onOpenCustomizer && (
                <button
                  onClick={onOpenCustomizer}
                  className="p-2.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer hidden sm:flex items-center border border-transparent hover:border-[var(--border-color)]"
                  title="Customize Theme & Branding"
                  aria-label="Customize Theme"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              )}

              {/* Login Button */}
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--text-main)] hover:text-[var(--primary)] px-3 py-2 rounded-xl transition-colors cursor-pointer hover:bg-[var(--surface-hover)]"
              >
                <User className="w-3.5 h-3.5" />
                <span>Login</span>
              </Link>

              {/* Register CTA Button */}
              <Link
                href="/registration"
                className="hidden sm:inline-flex items-center justify-center text-xs font-extrabold uppercase tracking-wider bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white px-4 py-2.5 rounded-xl shadow-md hover:shadow-glow transition-all duration-200 cursor-pointer"
              >
                Register
              </Link>

              {/* Mobile Menu Hamburger Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer border border-[var(--border-color)]"
                aria-label="Toggle navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSearch={() => {
          setIsMobileMenuOpen(false);
          setIsSearchOpen(true);
        }}
        onOpenCustomizer={onOpenCustomizer}
      />
    </>
  );
}
