'use client';

import React, { useState, useMemo } from 'react';
import { Camera, Calendar, Eye } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/gallery';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tabs } from '@/components/ui/Tabs';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { GalleryLightbox } from '@/components/gallery/GalleryLightbox';
import { GalleryItem } from '@/types';

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const CATEGORIES = [
    { id: 'ALL', label: 'All Media', count: GALLERY_ITEMS.length },
    { id: 'Games', label: 'Games', count: GALLERY_ITEMS.filter((g) => g.category === 'Games').length },
    { id: 'Practices', label: 'Practices', count: GALLERY_ITEMS.filter((g) => g.category === 'Practices').length },
    { id: 'Tournaments', label: 'Tournaments', count: GALLERY_ITEMS.filter((g) => g.category === 'Tournaments').length },
    { id: 'Events', label: 'Events', count: GALLERY_ITEMS.filter((g) => g.category === 'Events').length },
    { id: 'Teams', label: 'Teams', count: GALLERY_ITEMS.filter((g) => g.category === 'Teams').length },
  ];

  const filteredItems = useMemo(() => {
    if (activeCategory === 'ALL') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! > 0 ? prev! - 1 : filteredItems.length - 1));
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! < filteredItems.length - 1 ? prev! + 1 : 0));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Photo & Video Gallery' }]} />

      <SectionHeader
        badge="Association Media"
        title="Photo & Action Gallery"
        subtitle="Memories, championship celebrations, on-ice drills, and community gatherings."
      />

      {/* Categories Filter Tabs */}
      <div className="flex justify-start">
        <Tabs
          tabs={CATEGORIES}
          activeTab={activeCategory}
          onChange={setActiveCategory}
          variant="pills"
        />
      </div>

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => handleOpenLightbox(idx)}
            className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-[var(--border-color)] hover:border-[var(--primary)] shadow-card hover:shadow-glow cursor-pointer transition-all duration-300"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4" />

            {/* Top Category Badge */}
            <div className="absolute top-3 left-3">
              <Badge variant="primary" size="sm">
                {item.category}
              </Badge>
            </div>

            {/* Hover details overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <h4 className="text-sm font-black uppercase text-white truncate">
                {item.title}
              </h4>
              <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{item.caption}</p>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-2 border-t border-white/15">
                <span>{item.date}</span>
                <span className="text-[var(--primary)] font-bold flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  View
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <GalleryLightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
