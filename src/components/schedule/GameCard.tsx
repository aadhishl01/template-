'use client';

import React from 'react';
import { Calendar, Clock, MapPin, Trophy, Shield, Info, ArrowRight } from 'lucide-react';
import { ScheduleEvent } from '@/types';
import { Badge } from '@/components/ui/Badge';

export function GameCard({
  event,
  onSelect,
}: {
  event: ScheduleEvent;
  onSelect?: (event: ScheduleEvent) => void;
}) {
  const isGame = event.type === 'Game';
  const isPractice = event.type === 'Practice';
  const isTournament = event.type === 'Tournament';

  // Format date display (e.g. "MAY 12")
  const dateObj = new Date(event.date + 'T00:00:00');
  const monthStr = dateObj.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const dayStr = dateObj.toLocaleDateString('en-US', { day: '2-digit' });

  return (
    <div
      onClick={() => onSelect && onSelect(event)}
      className="group bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl p-4 sm:p-5 shadow-card hover:shadow-glow transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      {/* Left: Date Badge & Event Details */}
      <div className="flex items-start sm:items-center gap-4 flex-1">
        {/* Date Box */}
        <div className="w-14 h-14 rounded-xl bg-[var(--surface-hover)] border border-[var(--border-color)] flex flex-col items-center justify-center shrink-0 group-hover:border-[var(--primary)] transition-colors shadow-sm">
          <span className="text-[10px] font-black uppercase text-[var(--primary)] tracking-widest leading-none">
            {monthStr}
          </span>
          <span className="text-xl font-black text-[var(--text-main)] leading-none mt-1">
            {dayStr}
          </span>
        </div>

        {/* Team Matchup Crests / Image */}
        {isGame && event.opponentLogo ? (
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 border border-[var(--border-color)] shadow-sm">
              <img
                src={event.homeTeamLogo || 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=200&auto=format&fit=crop'}
                alt={event.teamName}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[10px] font-black text-[var(--text-muted)]">VS</span>
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-slate-900 border border-[var(--border-color)] shadow-sm">
              <img
                src={event.opponentLogo}
                alt={event.opponent || 'Opponent'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ) : event.venueImage ? (
          <div className="hidden sm:block w-14 h-10 rounded-xl overflow-hidden bg-slate-900 border border-[var(--border-color)] shrink-0 shadow-sm">
            <img
              src={event.venueImage}
              alt={event.venue}
              className="w-full h-full object-cover"
            />
          </div>
        ) : null}

        {/* Matchup / Title Info */}
        <div className="space-y-1 overflow-hidden flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={
                event.status === 'LIVE'
                  ? 'live'
                  : isGame
                  ? 'primary'
                  : isPractice
                  ? 'secondary'
                  : 'accent'
              }
              size="sm"
            >
              {event.status === 'LIVE' ? 'LIVE NOW' : event.type}
            </Badge>
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
              {event.division}
            </span>
          </div>

          <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors truncate">
            {isGame && event.opponent ? (
              <span>
                {event.homeOrAway === 'Home' ? `${event.teamName} vs ` : `${event.teamName} @ `}
                <span className="text-[var(--accent)]">{event.opponent}</span>
              </span>
            ) : (
              <span>{event.title}</span>
            )}
          </h4>

          {/* Time & Venue */}
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)] font-medium">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[var(--primary)]" />
              {event.time}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
              <span className="truncate">{event.venue} {event.rink && `(${event.rink})`}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Right: Score / Status Badge / Action */}
      <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-[var(--border-color)] shrink-0">
        {event.status === 'LIVE' && event.score ? (
          <div className="text-right">
            <div className="text-base font-black text-red-500 animate-pulse">
              {event.score.home} - {event.score.away}
            </div>
            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
              {event.score.period}
            </span>
          </div>
        ) : event.status === 'FINAL' && event.score ? (
          <div className="text-right">
            <div className="text-sm font-black text-[var(--text-main)]">
              {event.score.home} - {event.score.away}
            </div>
            <span className="text-[10px] uppercase font-bold text-emerald-400">
              FINAL
            </span>
          </div>
        ) : event.status === 'POSTPONED' ? (
          <span className="text-xs font-bold uppercase px-2.5 py-1 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
            POSTPONED
          </span>
        ) : (
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] group-hover:underline">
              <span>Details</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
