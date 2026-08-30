'use client';

import React, { useState } from 'react';
import { Radio, Calendar, Clock, MapPin, Trophy, Shield, RefreshCw } from 'lucide-react';
import { SCHEDULE_EVENTS } from '@/data/schedule';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ScheduleEvent } from '@/types';

export default function ScoresPage() {
  const [activeTab, setActiveTab] = useState<'ALL' | 'LIVE' | 'FINAL' | 'UPCOMING'>('ALL');

  const liveGames = SCHEDULE_EVENTS.filter((e) => e.status === 'LIVE');
  const finalGames = SCHEDULE_EVENTS.filter((e) => e.status === 'FINAL');
  const upcomingGames = SCHEDULE_EVENTS.filter((e) => e.status === 'UPCOMING' && e.type === 'Game');

  const TABS = [
    { id: 'ALL', label: 'All Games', count: liveGames.length + finalGames.length + upcomingGames.length },
    { id: 'LIVE', label: 'Live Now', count: liveGames.length },
    { id: 'FINAL', label: 'Completed (Final)', count: finalGames.length },
    { id: 'UPCOMING', label: 'Upcoming', count: upcomingGames.length },
  ];

  const displayedGames =
    activeTab === 'LIVE'
      ? liveGames
      : activeTab === 'FINAL'
      ? finalGames
      : activeTab === 'UPCOMING'
      ? upcomingGames
      : [...liveGames, ...finalGames, ...upcomingGames];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Live Scoreboard' }]} />

      <SectionHeader
        badge="Real-Time Match Center"
        title="Live Games & Scoreboard"
        subtitle="Track live in-game periods, shots on goal, goal scorers, and recent final match outcomes."
      />

      {/* Tabs */}
      <div className="flex items-center justify-between">
        <Tabs
          tabs={TABS}
          activeTab={activeTab}
          onChange={(tab) => setActiveTab(tab as any)}
          variant="pills"
        />

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <RefreshCw className="w-3.5 h-3.5 animate-spin text-[var(--primary)]" />
          <span>Simulated Live Ticker Active</span>
        </div>
      </div>

      {/* Featured Live Board */}
      {liveGames.length > 0 && (activeTab === 'ALL' || activeTab === 'LIVE') && (
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-red-500 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            Live In Progress ({liveGames.length})
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {liveGames.map((game) => (
              <div
                key={game.id}
                className="bg-[var(--surface-card)] border-2 border-red-500/50 rounded-2xl p-6 shadow-glow relative overflow-hidden"
              >
                {/* Header info */}
                <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <Badge variant="live" size="sm">
                      LIVE
                    </Badge>
                    <span className="text-xs font-black uppercase text-[var(--text-muted)]">
                      {game.division}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-[var(--text-main)] uppercase">
                      {game.score?.period}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] ml-2">
                      {game.score?.timeRemaining}
                    </span>
                  </div>
                </div>

                {/* Teams and Score Box */}
                <div className="grid grid-cols-3 items-center text-center py-2">
                  {/* Home Team */}
                  <div>
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-[var(--border-color)] flex items-center justify-center mx-auto mb-2 shadow-md">
                      <img
                        src={game.homeTeamLogo || 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=200&auto=format&fit=crop'}
                        alt={game.teamName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-base font-black uppercase text-[var(--text-main)]">
                      {game.teamName.replace('U15 Bantam ', '')}
                    </h4>
                    <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                      Home
                    </span>
                  </div>

                  {/* Score */}
                  <div>
                    <div className="text-4xl sm:text-5xl font-black text-[var(--primary)] tracking-tight">
                      {game.score?.home} - {game.score?.away}
                    </div>
                    <span className="text-[11px] font-black uppercase text-[var(--accent)] mt-1 block">
                      {game.score?.period || '2nd Period'}
                    </span>
                  </div>

                  {/* Away Team */}
                  <div>
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-900 border border-[var(--border-color)] flex items-center justify-center mx-auto mb-2 shadow-md">
                      <img
                        src={game.opponentLogo || 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=200&auto=format&fit=crop'}
                        alt={game.opponent || 'Opponent'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h4 className="text-base font-black uppercase text-[var(--text-main)]">
                      {game.opponent?.replace('Calgary ', '')}
                    </h4>
                    <span className="text-[10px] font-bold uppercase text-[var(--text-muted)]">
                      Away
                    </span>
                  </div>
                </div>

                {/* Shots on goal stats */}
                <div className="mt-6 pt-4 border-t border-[var(--border-color)] bg-[var(--surface)]/50 rounded-xl p-3 flex items-center justify-around text-xs">
                  <div className="text-center">
                    <span className="text-[10px] font-bold uppercase text-[var(--text-muted)] block">
                      Home SOG
                    </span>
                    <span className="text-base font-black text-[var(--text-main)]">
                      {game.score?.shotsHome}
                    </span>
                  </div>
                  <div className="h-6 w-px bg-[var(--border-color)]" />
                  <div className="text-center">
                    <span className="text-[10px] font-bold uppercase text-[var(--text-muted)] block">
                      Venue
                    </span>
                    <span className="font-semibold text-[var(--text-main)]">
                      {game.venue}
                    </span>
                  </div>
                  <div className="h-6 w-px bg-[var(--border-color)]" />
                  <div className="text-center">
                    <span className="text-[10px] font-bold uppercase text-[var(--text-muted)] block">
                      Away SOG
                    </span>
                    <span className="text-base font-black text-[var(--text-main)]">
                      {game.score?.shotsAway}
                    </span>
                  </div>
                </div>

                {/* Live goal log */}
                {game.score?.highlights && (
                  <div className="mt-4 space-y-1 text-xs">
                    <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                      Latest Goal Scorers:
                    </span>
                    {game.score.highlights.slice(0, 2).map((h, i) => (
                      <p key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)] shrink-0" />
                        {h}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed & Upcoming Game Cards */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)]">
          {activeTab === 'ALL' ? 'Recent Results & Upcoming Matchups' : `${activeTab} Games`}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedGames.map((game) => {
            const isFinal = game.status === 'FINAL';
            const isLive = game.status === 'LIVE';

            return (
              <div
                key={game.id}
                className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl p-5 shadow-card transition-all"
              >
                <div className="flex items-center justify-between mb-3 text-xs text-[var(--text-muted)]">
                  <span>{game.date}</span>
                  <Badge
                    variant={isLive ? 'live' : isFinal ? 'success' : 'primary'}
                    size="sm"
                  >
                    {game.status}
                  </Badge>
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="space-y-1">
                    <p className="font-black text-sm text-[var(--text-main)]">
                      {game.teamName}
                    </p>
                    <p className="font-bold text-sm text-[var(--text-muted)]">
                      {game.opponent || game.title}
                    </p>
                  </div>

                  {game.score ? (
                    <div className="text-right font-black text-xl text-[var(--text-main)]">
                      <p className="text-[var(--primary)]">{game.score.home}</p>
                      <p>{game.score.away}</p>
                    </div>
                  ) : (
                    <div className="text-right text-xs font-bold text-[var(--text-muted)]">
                      <p>{game.time}</p>
                      <p className="text-[10px]">{game.venue.split(' ')[0]}</p>
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-3 border-t border-[var(--border-color)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                  <span>{game.venue}</span>
                  <span className="font-bold uppercase text-[var(--primary)]">
                    {game.division}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
