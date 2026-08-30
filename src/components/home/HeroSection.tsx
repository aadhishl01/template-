'use client';

import React from 'react';
import Link from 'next/link';
import { Calendar, Award, ChevronRight, Sparkles, MapPin } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function HeroSection() {
  const { org } = useTheme();

  return (
    <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center justify-center overflow-hidden bg-slate-950 border-b border-[var(--border-color)]">
      {/* Background Image with Dark & Athletic Vignette Overlays */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 hover:scale-105"
        style={{
          backgroundImage: `url('${org.heroImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-main)] via-[var(--secondary)]/85 to-[var(--secondary)]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 text-center">
        {/* Top Tag & Location */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-6 animate-fadeIn">
          <Sparkles className="w-3.5 h-3.5 text-[var(--primary)]" />
          <span>Official Home of {org.sport}</span>
          <span className="text-white/40">•</span>
          <span className="flex items-center gap-1 text-white">
            <MapPin className="w-3 h-3 text-[var(--primary)]" />
            {org.location}
          </span>
        </div>

        {/* Association Logo Box & Main Title */}
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[var(--primary)] text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-glow border-2 border-white/20">
              {org.logoText || org.name.charAt(0)}
            </div>
            <div className="text-left">
              <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-[var(--text-muted)] block">
                WELCOME TO
              </span>
              <span className="text-lg sm:text-2xl font-black uppercase tracking-tight text-white block">
                {org.name}
              </span>
            </div>
          </div>

          {/* Big Bold Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase tracking-tight text-white leading-none drop-shadow-md">
            {org.tagline}
          </h1>

          {/* Subtitle description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed pt-2">
            {org.description}
          </p>
        </div>

        {/* Hero CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/registration"
            size="lg"
            variant="primary"
            icon={<Award className="w-5 h-5" />}
          >
            Registration ({org.season})
          </Button>

          <Button
            href="/schedule"
            size="lg"
            variant="secondary"
            icon={<Calendar className="w-5 h-5 text-[var(--primary)]" />}
          >
            View Schedule
          </Button>
        </div>

        {/* Key Quick Badges */}
        <div className="mt-12 pt-8 border-t border-white/10 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <span className="block text-xl sm:text-2xl font-black text-white">8+</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Competitive Divisions
            </span>
          </div>
          <div>
            <span className="block text-xl sm:text-2xl font-black text-[var(--primary)]">160+</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Rostered Athletes
            </span>
          </div>
          <div>
            <span className="block text-xl sm:text-2xl font-black text-white">35+</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Years of Excellence
            </span>
          </div>
          <div>
            <span className="block text-xl sm:text-2xl font-black text-[var(--accent)]">100%</span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Community Powered
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
