'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Sparkles } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function TopBar() {
  const { org } = useTheme();

  return (
    <div className="bg-[var(--secondary)] border-b border-[var(--border-color)] text-[var(--text-muted)] text-xs py-2 px-4 hidden lg:block">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
        {/* Left: Registration announcement */}
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 font-bold text-[var(--primary)] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            {org.season} Season:
          </span>
          <span className="text-[var(--text-main)]">
            Registration is currently {org.registrationStatus}. Early-bird discounts apply.
          </span>
          <Link
            href="/registration"
            className="text-[var(--primary)] hover:underline font-bold ml-1"
          >
            Register Now →
          </Link>
        </div>

        {/* Right: Contact metadata */}
        <div className="flex items-center gap-5">
          <a
            href={`tel:${org.phone}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[var(--primary)]" />
            <span>{org.phone}</span>
          </a>
          <a
            href={`mailto:${org.email}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[var(--primary)]" />
            <span>{org.email}</span>
          </a>
          <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
            <MapPin className="w-3.5 h-3.5 text-[var(--primary)]" />
            <span>{org.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
