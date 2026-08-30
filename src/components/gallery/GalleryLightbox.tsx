'use client';

import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Camera } from 'lucide-react';
import { GalleryItem } from '@/types';
import { Badge } from '@/components/ui/Badge';

export interface GalleryLightboxProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentIndex === null) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    if (currentIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  if (currentIndex === null || !items[currentIndex]) return null;

  const currentItem = items[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 animate-fadeIn">
      {/* Top Controls */}
      <div className="absolute top-4 left-4 right-4 sm:top-6 sm:left-8 sm:right-8 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <Badge variant="primary" size="sm">
            {currentItem.category}
          </Badge>
          <span className="text-xs font-mono text-slate-300">
            {currentIndex + 1} / {items.length}
          </span>
        </div>

        <button
          onClick={onClose}
          className="p-2.5 rounded-full bg-white/10 hover:bg-[var(--primary)] text-white transition-colors cursor-pointer"
          aria-label="Close Lightbox (ESC)"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Prev Button */}
      <button
        onClick={onPrev}
        className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-[var(--primary)] text-white transition-colors z-20 cursor-pointer"
        aria-label="Previous Image"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-[var(--primary)] text-white transition-colors z-20 cursor-pointer"
        aria-label="Next Image"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image & Caption Container */}
      <div className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center space-y-4 z-10">
        <div className="relative max-h-[70vh] w-full flex items-center justify-center overflow-hidden rounded-2xl">
          <img
            src={currentItem.imageUrl}
            alt={currentItem.title}
            className="max-h-[70vh] max-w-full object-contain rounded-2xl shadow-2xl animate-scaleUp"
          />
        </div>

        {/* Caption bar */}
        <div className="bg-slate-900/90 border border-white/15 px-6 py-4 rounded-2xl text-center max-w-2xl w-full backdrop-blur-md">
          <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-white">
            {currentItem.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">{currentItem.caption}</p>

          <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 mt-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[var(--primary)]" />
              {currentItem.date}
            </span>
            {currentItem.photographer && (
              <>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Camera className="w-3 h-3" />
                  Photo: {currentItem.photographer}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
