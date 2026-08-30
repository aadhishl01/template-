'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FileText, Download, ShieldCheck, BookOpen, Users, HeartPulse, HelpCircle, FileCheck, Search } from 'lucide-react';
import { RESOURCES_DOCS } from '@/data/resources';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const CATEGORIES = [
    { id: 'ALL', label: 'All Documents', count: RESOURCES_DOCS.length },
    { id: 'Registration Forms', label: 'Forms' },
    { id: 'Policies', label: 'Policies' },
    { id: 'Player Handbook', label: 'Handbooks' },
    { id: 'Coaching Resources', label: 'Coaching' },
    { id: 'Safety Information', label: 'Safety & Medical' },
  ];

  const filteredDocs = RESOURCES_DOCS.filter((doc) => {
    if (activeCategory !== 'ALL' && doc.category !== activeCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.description.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Resources & Documents' }]} />

      <SectionHeader
        badge="Association Downloads"
        title="Resources & Document Center"
        subtitle="Download player handbooks, Hockey Canada medical disclosures, tournament permits, and coaching drill playbooks."
      />

      {/* Filter and Search Bar */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-card flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="w-full md:w-auto overflow-x-auto">
          <Tabs
            tabs={CATEGORIES}
            activeTab={activeCategory}
            onChange={setActiveCategory}
            variant="pills"
          />
        </div>

        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2 text-xs text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* Resources Cards Grid with Document Visual Thumbnails */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              {/* Document Visual Header */}
              {doc.thumbnailImage && (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={doc.thumbnailImage}
                    alt={doc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-card)] via-transparent to-transparent" />
                  <div className="absolute top-2.5 left-2.5">
                    <Badge variant="primary" size="sm">
                      {doc.category}
                    </Badge>
                  </div>
                  <div className="absolute top-2.5 right-2.5">
                    <span className="text-[10px] font-mono font-bold text-white bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm border border-white/10">
                      {doc.format} • {doc.size}
                    </span>
                  </div>
                </div>
              )}

              <div className="p-5 space-y-2.5">
                <h4 className="text-base font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                  {doc.title}
                </h4>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-3">
                  {doc.description}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 border-t border-[var(--border-color)] mt-2 flex items-center justify-between text-xs">
              <span className="text-[10px] text-[var(--text-muted)]">
                {doc.updatedDate}
              </span>
              <a
                href={doc.downloadUrl}
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Demo Download: "${doc.title}" downloaded successfully.`);
                }}
                className="inline-flex items-center gap-1 font-extrabold uppercase text-[var(--primary)] hover:underline cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
