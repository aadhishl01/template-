import React from 'react';
import Link from 'next/link';
import { SPONSORS } from '@/data/sponsors';
import { HeartHandshake, ArrowRight } from 'lucide-react';

export function SponsorsBanner() {
  return (
    <section className="border-t border-[var(--border-color)] bg-[var(--surface)] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
                Our Association Partners & Sponsors
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Proudly supporting grassroots hockey development in our community
              </p>
            </div>
          </div>

          <Link
            href="/sponsors"
            className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] hover:underline flex items-center gap-1"
          >
            <span>Become a Sponsor</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Sponsors Grid / Banner with visual images */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {SPONSORS.slice(0, 6).map((sponsor) => (
            <Link
              key={sponsor.id}
              href="/sponsors"
              className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl p-3 flex flex-col items-center justify-between text-center transition-all duration-300 group hover:shadow-glow-sm"
            >
              {/* Sponsor Logo Image */}
              <div className="w-full h-16 rounded-xl overflow-hidden bg-slate-900 mb-2.5 relative border border-[var(--border-color)]">
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>

              <span className="text-xs font-black text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors line-clamp-1">
                {sponsor.name}
              </span>
              <span className="text-[9px] font-black uppercase tracking-wider text-[var(--accent)] mt-0.5">
                {sponsor.tier} Partner
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
