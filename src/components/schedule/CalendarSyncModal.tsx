'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle, Smartphone, Globe, Copy, Check } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export interface CalendarSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CalendarSyncModal({ isOpen, onClose }: CalendarSyncModalProps) {
  const [selectedFormat, setSelectedFormat] = useState<'apple' | 'google' | 'ics'>('google');
  const [isCopied, setIsCopied] = useState(false);
  const [isSynced, setIsSynced] = useState(false);

  const mockUrl = 'webcal://hockeyassociation.ca/feeds/schedule-2026-u15.ics';

  const handleCopy = () => {
    navigator.clipboard?.writeText(mockUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleSyncNow = () => {
    setIsSynced(true);
  };

  const handleReset = () => {
    setIsSynced(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title="Sync to Calendar"
      subtitle="Subscribe to live schedule updates on Apple, Google, or Outlook"
      maxWidth="md"
    >
      <div className="space-y-6">
        {!isSynced ? (
          <>
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] space-y-3">
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                Stay updated automatically when games are rescheduled, practice rinks change, or playoff matchups are finalized.
              </p>

              {/* Format selection */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { id: 'google', label: 'Google Cal', icon: Globe },
                  { id: 'apple', label: 'Apple iCal', icon: Smartphone },
                  { id: 'ics', label: 'Outlook / ICS', icon: Calendar },
                ].map((fmt) => {
                  const Icon = fmt.icon;
                  return (
                    <button
                      key={fmt.id}
                      onClick={() => setSelectedFormat(fmt.id as any)}
                      className={`p-3 rounded-xl border text-xs font-bold uppercase transition-all flex flex-col items-center gap-1.5 cursor-pointer ${
                        selectedFormat === fmt.id
                          ? 'border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)]'
                          : 'border-[var(--border-color)] bg-[var(--surface-card)] text-[var(--text-muted)] hover:text-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{fmt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mock Webcal Feed Link */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                Direct Subscription URL
              </label>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-color)]">
                <input
                  type="text"
                  readOnly
                  value={mockUrl}
                  className="w-full bg-transparent text-xs text-[var(--text-main)] font-mono focus:outline-none"
                />
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg bg-[var(--surface-hover)] hover:bg-[var(--primary)] text-white transition-colors cursor-pointer shrink-0"
                  title="Copy URL"
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Sync Now Button */}
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={handleSyncNow}
              icon={<Calendar className="w-4 h-4" />}
            >
              Sync Now
            </Button>
          </>
        ) : (
          /* Confirmation Mock State */
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
                Calendar Sync Demo
              </h4>
              <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto">
                This feature is ready for future integration. In production, this directly subscribes your personal calendar app to live iCal schedule feeds.
              </p>
            </div>

            <Button variant="secondary" size="sm" onClick={handleReset}>
              Got It
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
