'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { User, Calendar, MapPin, Trophy, Flame, Shield, ArrowLeft, Ruler, Scale, Eye, Activity } from 'lucide-react';
import { PLAYERS } from '@/data/players';
import { GALLERY_ITEMS } from '@/data/gallery';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { StatCard } from '@/components/ui/StatCard';

export default function PlayerProfilePage() {
  const params = useParams();
  const playerId = params?.playerId as string;

  const player = PLAYERS.find((p) => p.slug === playerId || p.id === playerId) || PLAYERS[0]; // Jack Thompson default

  const [activeTab, setActiveTab] = useState<string>('OVERVIEW');

  const TABS = [
    { id: 'OVERVIEW', label: 'Overview' },
    { id: 'STATS', label: 'Season Stats' },
    { id: 'GAME_LOG', label: 'Game Log', count: player.gameLog.length },
    { id: 'MEDIA', label: 'Media' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Players', href: '/players' },
          { label: player.name },
        ]}
      />

      {/* Player Profile Hero Banner (Inspired by screenshot reference) */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-[var(--border-color)] shadow-2xl">
        <div className="p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          {/* Left: Player Avatar + Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Player Photo with Jersey Number Chip */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-white/20 bg-slate-900 shadow-glow">
                <img
                  src={player.photo}
                  alt={player.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-[var(--primary)] text-white font-black text-lg flex items-center justify-center shadow-lg border border-white/20">
                #{player.number}
              </div>
            </div>

            {/* Name, Division & Meta */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="sm">
                  {player.division}
                </Badge>
                <Link
                  href={`/teams/${player.teamId}`}
                  className="text-xs font-bold text-[var(--accent)] hover:underline"
                >
                  {player.teamName}
                </Link>
                {player.leadershipRole && (
                  <Badge variant="accent" size="sm">
                    Team Captain ({player.leadershipRole})
                  </Badge>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
                {player.name}
              </h1>

              {/* Athletic Attributes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2 text-xs text-slate-300 pt-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Position</span>
                  <span className="font-bold text-white">{player.positionFull} ({player.position})</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Shoots</span>
                  <span className="font-bold text-white">{player.shoots}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Height / Weight</span>
                  <span className="font-bold text-white">{player.height} / {player.weight}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Birthdate</span>
                  <span className="font-bold text-white">{player.birthdate}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Hometown</span>
                  <span className="font-bold text-white">{player.hometown}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Key Stats Summary Box */}
          <div className="w-full lg:w-auto bg-black/50 border border-white/15 rounded-2xl p-5 backdrop-blur-md grid grid-cols-5 gap-3 text-center shrink-0">
            <div className="p-2">
              <span className="text-[10px] font-black uppercase text-slate-400 block">GP</span>
              <span className="text-2xl sm:text-3xl font-black text-white">{player.stats.gp}</span>
            </div>
            <div className="p-2">
              <span className="text-[10px] font-black uppercase text-slate-400 block">G</span>
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">{player.stats.goals}</span>
            </div>
            <div className="p-2">
              <span className="text-[10px] font-black uppercase text-slate-400 block">A</span>
              <span className="text-2xl sm:text-3xl font-black text-slate-200">{player.stats.assists}</span>
            </div>
            <div className="p-2 bg-[var(--primary)]/20 rounded-xl border border-[var(--primary)]/30">
              <span className="text-[10px] font-black uppercase text-[var(--primary)] block">PTS</span>
              <span className="text-2xl sm:text-3xl font-black text-[var(--primary)]">{player.stats.points}</span>
            </div>
            <div className="p-2">
              <span className="text-[10px] font-black uppercase text-slate-400 block">PIM</span>
              <span className="text-2xl sm:text-3xl font-black text-slate-400">{player.stats.pim}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[var(--border-color)]">
        <Tabs
          tabs={TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          variant="underline"
        />
      </div>

      {/* Tab 1: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Bio */}
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-3">
              <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
                Player Biography & Scouting Report
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {player.bio}
              </p>
            </div>

            {/* Quick Game Log Preview */}
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)]">
                  Recent Game Logs
                </h3>
                <button
                  onClick={() => setActiveTab('GAME_LOG')}
                  className="text-xs font-bold uppercase text-[var(--primary)] hover:underline"
                >
                  View All ({player.gameLog.length}) →
                </button>
              </div>

              {player.gameLog.length > 0 ? (
                <div className="space-y-2">
                  {player.gameLog.slice(0, 3).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-md font-black text-[10px] flex items-center justify-center ${
                            log.result === 'W'
                              ? 'bg-emerald-500/20 text-emerald-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {log.result}
                        </span>
                        <div>
                          <span className="font-bold text-[var(--text-main)]">vs {log.opponent}</span>
                          <span className="text-[10px] text-[var(--text-muted)] block">{log.date} • Score: {log.score}</span>
                        </div>
                      </div>
                      <div className="text-right font-black text-[var(--primary)]">
                        {log.goals}G, {log.assists}A ({log.points} PTS)
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--text-muted)]">No logs recorded yet.</p>
              )}
            </div>
          </div>

          {/* Sidebar Stats Breakdown */}
          <div className="space-y-4">
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-4">
              <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)] border-b border-[var(--border-color)] pb-3">
                Efficiency Breakdown
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Plus / Minus (+/-)</span>
                  <span className="font-black text-emerald-400">+{player.stats.plusMinus}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Power Play Goals</span>
                  <span className="font-bold text-[var(--text-main)]">{player.stats.ppg}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Shorthanded Goals</span>
                  <span className="font-bold text-[var(--text-main)]">{player.stats.shg}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Game Winning Goals</span>
                  <span className="font-bold text-[var(--text-main)]">{player.stats.gwg}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Shots on Goal</span>
                  <span className="font-bold text-[var(--text-main)]">{player.stats.shots}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Shooting Percentage</span>
                  <span className="font-mono font-bold text-[var(--accent)]">{player.stats.shotPct}%</span>
                </div>
                {player.stats.faceoffPct && (
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">Faceoff Win %</span>
                    <span className="font-mono font-bold text-emerald-400">{player.stats.faceoffPct}%</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: STATS */}
      {activeTab === 'STATS' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
          <div className="p-5 border-b border-[var(--border-color)] bg-[var(--surface)]">
            <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)]">
              2026–2027 Season Full Statistical Line
            </h3>
          </div>

          <div className="overflow-x-auto sports-table-container">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--surface)]/50 text-[11px] font-black uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="py-3.5 px-4 text-center">Season</th>
                  <th className="py-3.5 px-4">Team</th>
                  <th className="py-3.5 px-3 text-center">GP</th>
                  <th className="py-3.5 px-3 text-center">G</th>
                  <th className="py-3.5 px-3 text-center">A</th>
                  <th className="py-3.5 px-3 text-center font-black text-[var(--primary)]">PTS</th>
                  <th className="py-3.5 px-3 text-center">+/-</th>
                  <th className="py-3.5 px-3 text-center">PIM</th>
                  <th className="py-3.5 px-3 text-center">PPG</th>
                  <th className="py-3.5 px-3 text-center">SHG</th>
                  <th className="py-3.5 px-3 text-center">GWG</th>
                  <th className="py-3.5 px-3 text-center">SOG</th>
                  <th className="py-3.5 px-3 text-center">SH%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-[var(--surface-hover)] transition-colors">
                  <td className="py-3.5 px-4 text-center font-bold text-[var(--text-muted)]">2026–27</td>
                  <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">{player.teamName}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.gp}</td>
                  <td className="py-3.5 px-3 text-center font-bold text-emerald-400">{player.stats.goals}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.assists}</td>
                  <td className="py-3.5 px-3 text-center font-black text-[var(--primary)] bg-[var(--primary)]/10">{player.stats.points}</td>
                  <td className="py-3.5 px-3 text-center font-bold text-emerald-400">+{player.stats.plusMinus}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.pim}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.ppg}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.shg}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.gwg}</td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{player.stats.shots}</td>
                  <td className="py-3.5 px-3 text-center font-mono font-bold text-[var(--accent)]">{player.stats.shotPct}%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: GAME LOG */}
      {activeTab === 'GAME_LOG' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
          <div className="p-5 border-b border-[var(--border-color)] bg-[var(--surface)]">
            <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)]">
              Match-by-Match Game Log ({player.gameLog.length} Games)
            </h3>
          </div>

          <div className="overflow-x-auto sports-table-container">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-color)] bg-[var(--surface)]/50 text-[11px] font-black uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Opponent</th>
                  <th className="py-3.5 px-3 text-center">Result</th>
                  <th className="py-3.5 px-3 text-center">Score</th>
                  <th className="py-3.5 px-3 text-center">G</th>
                  <th className="py-3.5 px-3 text-center">A</th>
                  <th className="py-3.5 px-3 text-center font-black text-[var(--primary)]">PTS</th>
                  <th className="py-3.5 px-3 text-center">PIM</th>
                  <th className="py-3.5 px-3 text-center">SOG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {player.gameLog.map((log) => (
                  <tr key={log.id} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="py-3.5 px-4 text-[var(--text-muted)]">{log.date}</td>
                    <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">{log.opponent}</td>
                    <td className="py-3.5 px-3 text-center font-black">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${log.result === 'W' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                        {log.result}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{log.score}</td>
                    <td className="py-3.5 px-3 text-center font-bold text-emerald-400">{log.goals}</td>
                    <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{log.assists}</td>
                    <td className="py-3.5 px-3 text-center font-black text-[var(--primary)]">{log.points}</td>
                    <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{log.pim}</td>
                    <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">{log.shots}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: MEDIA */}
      {activeTab === 'MEDIA' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card group"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 space-y-1">
                <h4 className="text-sm font-black uppercase text-[var(--text-main)]">
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--text-muted)]">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
