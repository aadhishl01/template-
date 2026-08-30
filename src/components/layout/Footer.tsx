'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, Facebook, Twitter, Instagram, Youtube, ArrowUpRight, Shield } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { siteConfig } from '@/config/siteConfig';

export function Footer() {
  const { org } = useTheme();

  return (
    <footer className="bg-[var(--secondary)] border-t border-[var(--border-color)] text-[var(--text-muted)] text-sm relative">
      {/* Top Accent Stripe */}
      <div className="h-1 w-full bg-[var(--primary)]" />

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Column 1: Association Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--primary)] text-white font-black text-lg flex items-center justify-center shadow-md">
                {org.logoText || org.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-extrabold text-lg uppercase tracking-tight text-[var(--text-main)]">
                  {org.name}
                </h3>
                <p className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
                  {org.sport} • Est. {org.establishedYear}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-sm leading-relaxed">
              {org.description}
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
                <span>{org.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <a href={`tel:${org.phone}`} className="hover:text-white transition-colors">
                  {org.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <a href={`mailto:${org.email}`} className="hover:text-white transition-colors">
                  {org.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[var(--primary)] shrink-0" />
                <span>{org.officeHours}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-[var(--text-main)] mb-4 border-l-2 border-[var(--primary)] pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link href="/" className="hover:text-[var(--primary)] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/teams" className="hover:text-[var(--primary)] transition-colors">
                  Teams & Divisions
                </Link>
              </li>
              <li>
                <Link href="/schedule" className="hover:text-[var(--primary)] transition-colors">
                  Game Schedule
                </Link>
              </li>
              <li>
                <Link href="/standings" className="hover:text-[var(--primary)] transition-colors">
                  League Standings
                </Link>
              </li>
              <li>
                <Link href="/players" className="hover:text-[var(--primary)] transition-colors">
                  Player Directory
                </Link>
              </li>
              <li>
                <Link href="/scores" className="hover:text-[var(--primary)] transition-colors flex items-center gap-1.5">
                  <span>Live Scoreboard</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-[var(--text-main)] mb-4 border-l-2 border-[var(--primary)] pl-2">
              Resources
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link href="/registration" className="hover:text-[var(--primary)] transition-colors">
                  Registration 2026–27
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[var(--primary)] transition-colors">
                  Policies & Handbooks
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[var(--primary)] transition-colors">
                  Medical & Consent Forms
                </Link>
              </li>
              <li>
                <Link href="/resources" className="hover:text-[var(--primary)] transition-colors">
                  Coaching Drill Packs
                </Link>
              </li>
              <li>
                <Link href="/registration#faq" className="hover:text-[var(--primary)] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Association & Connect */}
          <div>
            <h4 className="font-extrabold text-xs uppercase tracking-widest text-[var(--text-main)] mb-4 border-l-2 border-[var(--primary)] pl-2">
              Association
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li>
                <Link href="/about" className="hover:text-[var(--primary)] transition-colors">
                  About Us & History
                </Link>
              </li>
              <li>
                <Link href="/staff" className="hover:text-[var(--primary)] transition-colors">
                  Staff & Executive Board
                </Link>
              </li>
              <li>
                <Link href="/sponsors" className="hover:text-[var(--primary)] transition-colors">
                  Sponsors & Partners
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[var(--primary)] transition-colors">
                  Media & Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[var(--primary)] transition-colors">
                  Contact & Office Hours
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                Follow Us
              </h5>
              <div className="flex items-center gap-2">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--primary)] text-[var(--text-main)] hover:text-white flex items-center justify-center transition-colors border border-[var(--border-color)]"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--primary)] text-[var(--text-main)] hover:text-white flex items-center justify-center transition-colors border border-[var(--border-color)]"
                  aria-label="Twitter / X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--primary)] text-[var(--text-main)] hover:text-white flex items-center justify-center transition-colors border border-[var(--border-color)]"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--primary)] text-[var(--text-main)] hover:text-white flex items-center justify-center transition-colors border border-[var(--border-color)]"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Powered by Make Plays */}
        <div className="mt-12 pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>© 2026 {org.name}. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <Link href="/resources" className="hover:text-[var(--text-main)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/resources" className="hover:text-[var(--text-main)] transition-colors">
              Terms of Use
            </Link>
            <a
              href="https://makeplays.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[var(--text-main)] hover:text-[var(--primary)] transition-colors"
            >
              <span>Powered by</span>
              <span className="font-extrabold uppercase text-[var(--primary)]">Make Plays</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
