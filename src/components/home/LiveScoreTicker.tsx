'use client';

import React from 'react';
import Link from 'next/link';
import { Radio, ArrowRight, Shield } from 'lucide-react';
import { SCHEDULE_EVENTS } from '@/data/schedule';

export function LiveScoreTicker() {
  const liveGame = SCHEDULE_EVENTS.find((e) => e.status === 'LIVE');
  const finalGames = SCHEDULE_EVENTS.filter((e) => e.status === 'FINAL').slice(0, 3);

  return (
    <div className="bg-[var(--surface)] border-y border-[var(--border-color)] py-3 px-4 overflow-x-auto">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 min-w-max">
        {/* Left: Live Game Card */}
        {liveGame && liveGame.score && (
          <div className="flex items-center gap-4 bg-[var(--surface-card)] border border-red-500/40 rounded-xl px-4 py-2 shadow-sm">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase text-red-500">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping inline-block" />
              <span>LIVE</span>
            </div>

            <div className="h-6 w-px bg-[var(--border-color)]" />

            <div className="flex items-center gap-3 text-xs">
              <span className="font-extrabold text-[var(--text-main)]">
                {liveGame.teamName.replace('U15 Bantam ', '')}
              </span>
              <span className="font-black text-base text-[var(--primary)]">
                {liveGame.score.home}
              </span>
              <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase">
                vs
              </span>
              <span className="font-black text-base text-[var(--text-main)]">
                {liveGame.score.away}
              </span>
              <span className="font-extrabold text-[var(--text-muted)]">
                {liveGame.opponent?.replace('Calgary ', '')}
              </span>
            </div>

            <div className="h-6 w-px bg-[var(--border-color)]" />

            <div className="text-[11px] text-[var(--text-muted)] font-semibold">
              <span className="text-white font-bold">{liveGame.score.period}</span> • {liveGame.score.timeRemaining}
            </div>

            <div className="text-[10px] bg-black/20 px-2 py-0.5 rounded text-[var(--text-muted)] font-mono">
              SOG: {liveGame.score.shotsHome} - {liveGame.score.shotsAway}
            </div>
          </div>
        )}

        {/* Middle: Recent Completed Matches */}
        <div className="flex items-center gap-3">
          {finalGames.map((game) => (
            <div
              key={game.id}
              className="flex items-center gap-2.5 text-xs px-3 py-1.5 rounded-lg bg-[var(--surface-card)]/60 border border-[var(--border-color)]"
            >
              <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                {game.date.split('-').slice(1).join('/')}
              </span>
              <span className="font-bold text-[var(--text-main)]">
                {game.teamName.replace('U15 Bantam ', '')} {game.score?.home} - {game.score?.away} {game.opponent?.replace('Calgary ', '')}
              </span>
              <span className="text-[9px] font-extrabold px-1.5 py-0.2 rounded bg-white/10 text-[var(--text-muted)]">
                {game.score?.period || 'FINAL'}
              </span>
            </div>
          ))}
        </div>

        {/* Right: Link to full scoreboard */}
        <Link
          href="/scores"
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors shrink-0"
        >
          <span>Scoreboard</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
