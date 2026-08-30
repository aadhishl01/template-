'use client';

import React, { useState } from 'react';
import { HeartHandshake, ExternalLink, Award, CheckCircle, Mail, Phone } from 'lucide-react';
import { SPONSORS } from '@/data/sponsors';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useTheme } from '@/components/layout/ThemeProvider';

export default function SponsorsPage() {
  const { org } = useTheme();
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const titleSponsors = SPONSORS.filter((s) => s.tier === 'Title');
  const goldSponsors = SPONSORS.filter((s) => s.tier === 'Gold');
  const silverSponsors = SPONSORS.filter((s) => s.tier === 'Silver');
  const communitySponsors = SPONSORS.filter((s) => s.tier === 'Community');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleCloseModal = () => {
    setIsInquiryModalOpen(false);
    setIsSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      <Breadcrumbs items={[{ label: 'Sponsors & Partners' }]} />

      {/* Header and CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <SectionHeader
          badge="Community Investment"
          title="Our Sponsors & Partners"
          subtitle="We extend our deepest gratitude to the corporate and community leaders investing in our youth hockey programs."
        />

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsInquiryModalOpen(true)}
          icon={<HeartHandshake className="w-4 h-4" />}
          className="self-start md:self-end shrink-0"
        >
          Become a Sponsor
        </Button>
      </div>

      {/* Tier 1: Title Sponsors */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-7 bg-[var(--primary)] rounded-full" />
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Title Premier Sponsors
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {titleSponsors.map((s) => (
            <div
              key={s.id}
              className="bg-[var(--surface-card)] border-2 border-[var(--primary)]/60 rounded-3xl p-6 sm:p-8 shadow-glow flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="primary" size="md">
                    Title Partner
                  </Badge>
                  <span className="text-xs font-bold text-[var(--text-muted)]">
                    Partner Since {s.sinceYear}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-[var(--border-color)] shrink-0 shadow-md">
                    <img
                      src={s.logo}
                      alt={s.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-2xl font-black uppercase text-[var(--text-main)]">
                      {s.name}
                    </h4>
                    <p className="text-xs font-bold text-[var(--accent)]">Official Association Partner</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-color)]">
                <a
                  href={s.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-black uppercase text-[var(--primary)] hover:underline"
                >
                  <span>Visit Partner Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tier 2: Gold Sponsors */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-7 bg-[var(--accent)] rounded-full" />
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Gold Tier Sponsors
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {goldSponsors.map((s) => (
            <div
              key={s.id}
              className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--accent)] rounded-2xl p-6 shadow-card transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="accent" size="sm">
                    Gold Partner
                  </Badge>
                  <span className="text-xs text-[var(--text-muted)]">Since {s.sinceYear}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-[var(--border-color)] shrink-0">
                    <img
                      src={s.logo}
                      alt={s.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-lg font-black uppercase text-[var(--text-main)]">
                    {s.name}
                  </h4>
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tier 3: Silver & Community Sponsors */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-7 bg-slate-400 rounded-full" />
          <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Silver & Community Partners
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...silverSponsors, ...communitySponsors].map((s) => (
            <div
              key={s.id}
              className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 shadow-card space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="w-full h-24 rounded-xl overflow-hidden bg-slate-900 border border-[var(--border-color)]">
                  <img
                    src={s.logo}
                    alt={s.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <Badge variant="secondary" size="sm">
                  {s.tier}
                </Badge>
                <h4 className="text-sm font-black uppercase text-[var(--text-main)]">
                  {s.name}
                </h4>
                <p className="text-xs text-[var(--text-muted)] line-clamp-2">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sponsorship Inquiry Modal */}
      <Modal
        isOpen={isInquiryModalOpen}
        onClose={handleCloseModal}
        title="Become a Corporate Sponsor"
        subtitle={`Partner with ${org.name} for the ${org.season} season`}
        maxWidth="md"
      >
        {!isSubmitted ? (
          <form onSubmit={handleInquirySubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Company / Organization Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Apex Engineering Ltd."
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Contact Person *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Foster"
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="jane@apex.ca"
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Desired Sponsorship Tier
              </label>
              <select className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] cursor-pointer">
                <option>Title Premier Sponsor ($10,000+)</option>
                <option>Gold Tier Sponsor ($5,000)</option>
                <option>Silver Tier Sponsor ($2,500)</option>
                <option>Community Team Partner ($1,000)</option>
                <option>Tournament Division Sponsor</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Message / Custom Request
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your brand goals..."
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] resize-none"
              />
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <Button type="button" variant="secondary" size="sm" onClick={handleCloseModal}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Submit Inquiry
              </Button>
            </div>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-black uppercase text-[var(--text-main)]">
                Inquiry Received!
              </h4>
              <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
                Thank you for your interest in supporting our youth athletes. Our sponsorship director will contact you within 24 business hours.
              </p>
            </div>
            <Button variant="primary" size="sm" onClick={handleCloseModal}>
              Close
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
