'use client';

import React from 'react';
import { Calendar, Clock, MapPin, Shield, Info, Trophy, CheckCircle } from 'lucide-react';
import { ScheduleEvent } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export interface GameDetailModalProps {
  event: ScheduleEvent | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenSync?: () => void;
}

export function GameDetailModal({
  event,
  isOpen,
  onClose,
  onOpenSync,
}: GameDetailModalProps) {
  if (!event) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={event.type === 'Game' ? 'Matchday Details' : `${event.type} Overview`}
      subtitle={`${event.division} • ${event.date}`}
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Matchup Header Card */}
        <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] text-center relative overflow-hidden">
          <div className="flex items-center justify-center gap-6">
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[var(--primary)] text-white font-black text-lg flex items-center justify-center mx-auto mb-2 shadow-md">
                {event.teamName.charAt(0)}
              </div>
              <p className="text-sm font-black uppercase text-[var(--text-main)]">
                {event.teamName}
              </p>
              <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">
                {event.homeOrAway === 'Home' ? 'Home Team' : 'Away Team'}
              </span>
            </div>

            {/* Score / VS Display */}
            <div className="text-center px-4">
              {event.score ? (
                <div className="text-3xl sm:text-4xl font-black text-[var(--text-main)] tracking-tight">
                  <span className={event.status === 'LIVE' ? 'text-[var(--primary)]' : ''}>
                    {event.score.home}
                  </span>
                  <span className="text-[var(--text-muted)] mx-2">-</span>
                  <span>{event.score.away}</span>
                </div>
              ) : (
                <span className="text-xl font-black text-[var(--text-muted)] uppercase">
                  VS
                </span>
              )}

              <div className="mt-1">
                <Badge
                  variant={
                    event.status === 'LIVE'
                      ? 'live'
                      : event.status === 'FINAL'
                      ? 'success'
                      : 'primary'
                  }
                  size="sm"
                >
                  {event.status}
                </Badge>
              </div>
            </div>

            {/* Opponent */}
            <div className="text-center">
              <div className="w-12 h-12 rounded-xl bg-[var(--surface-card)] text-[var(--text-main)] font-black text-lg flex items-center justify-center mx-auto mb-2 border border-[var(--border-color)]">
                {event.opponent ? event.opponent.charAt(0) : 'T'}
              </div>
              <p className="text-sm font-black uppercase text-[var(--text-main)]">
                {event.opponent || event.title}
              </p>
              <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">
                {event.homeOrAway === 'Home' ? 'Away Team' : 'Home Team'}
              </span>
            </div>
          </div>

          {/* Period and Shots on Goal info if live or final */}
          {event.score && (
            <div className="mt-5 pt-4 border-t border-[var(--border-color)] flex items-center justify-around text-xs text-[var(--text-muted)]">
              <div>
                <span className="text-[10px] font-bold uppercase block">Period</span>
                <span className="font-bold text-[var(--text-main)]">
                  {event.score.period || 'Regulation'}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase block">Shots on Goal</span>
                <span className="font-bold text-[var(--text-main)]">
                  {event.score.shotsHome || 0} - {event.score.shotsAway || 0}
                </span>
              </div>
              {event.score.timeRemaining && (
                <div>
                  <span className="text-[10px] font-bold uppercase block">Time Remaining</span>
                  <span className="font-bold text-[var(--text-main)]">
                    {event.score.timeRemaining}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Venue, Time & Location info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] flex items-start gap-3">
            <Calendar className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                Date & Time
              </p>
              <p className="text-xs font-bold text-[var(--text-main)] mt-0.5">
                {event.date} at {event.time}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
            <div>
              <p className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                Venue & Rink
              </p>
              <p className="text-xs font-bold text-[var(--text-main)] mt-0.5">
                {event.venue} {event.rink && `• ${event.rink}`}
              </p>
            </div>
          </div>
        </div>

        {/* Live Scoring Highlights */}
        {event.score?.highlights && event.score.highlights.length > 0 && (
          <div>
            <h5 className="text-xs font-black uppercase tracking-wider text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5 text-[var(--primary)]" />
              Scoring Summary & Highlights
            </h5>
            <div className="space-y-1.5 bg-[var(--surface)] p-3 rounded-xl border border-[var(--border-color)]">
              {event.score.highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 text-xs text-[var(--text-main)] py-1 border-b last:border-0 border-[var(--border-color)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {event.notes && (
          <div className="p-3.5 rounded-xl bg-[var(--primary)]/10 border border-[var(--primary)]/20 text-xs text-[var(--text-main)] flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[var(--primary)] shrink-0 mt-0.5" />
            <p>{event.notes}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-[var(--border-color)]">
          {onOpenSync && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                onClose();
                onOpenSync();
              }}
            >
              Sync to Calendar
            </Button>
          )}
          <Button variant="primary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
}
