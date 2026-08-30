'use client';

import React, { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { Users, User, Trophy, MapPin, Calendar, Clock, ArrowLeft, Shield, Video, Image as ImageIcon, Award, LayoutGrid, List } from 'lucide-react';
import { TEAMS } from '@/data/teams';
import { PLAYERS } from '@/data/players';
import { SCHEDULE_EVENTS } from '@/data/schedule';
import { GALLERY_ITEMS } from '@/data/gallery';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { GameCard } from '@/components/schedule/GameCard';

export default function TeamDetailPage() {
  const params = useParams();
  const teamId = params?.teamId as string;

  const team = TEAMS.find((t) => t.slug === teamId || t.id === teamId) || TEAMS[4]; // Default to Tigers if not matched
  const teamPlayers = PLAYERS.filter((p) => p.teamId === team.id);
  const teamEvents = SCHEDULE_EVENTS.filter((e) => e.teamId === team.id);
  const pastResults = SCHEDULE_EVENTS.filter((e) => e.teamId === team.id && e.status === 'FINAL');

  const [activeTab, setActiveTab] = useState<string>('OVERVIEW');
  const [rosterViewMode, setRosterViewMode] = useState<'table' | 'grid'>('grid');

  const TABS = [
    { id: 'OVERVIEW', label: 'Overview' },
    { id: 'ROSTER', label: 'Roster', count: teamPlayers.length || team.rosterCount },
    { id: 'SCHEDULE', label: 'Schedule', count: teamEvents.length },
    { id: 'RESULTS', label: 'Results', count: pastResults.length },
    { id: 'STATS', label: 'Team Stats' },
    { id: 'MEDIA', label: 'Media' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Teams', href: '/teams' },
          { label: team.name },
        ]}
      />

      {/* Team Header Hero Banner with Rich Imagery */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-[var(--border-color)] shadow-2xl">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{ backgroundImage: `url('${team.teamPhoto}')` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--secondary)] via-[var(--secondary)]/90 to-transparent" />
        </div>

        <div className="relative z-10 p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            {/* Team Logo / Photo Box */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[var(--primary)] text-white font-black text-3xl sm:text-4xl flex items-center justify-center shadow-glow border-2 border-white/20 shrink-0">
              {team.teamPhoto ? (
                <img
                  src={team.teamPhoto}
                  alt={team.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{team.shortName.charAt(0)}</span>
              )}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="sm">
                  {team.division}
                </Badge>
                <Badge variant="secondary" size="sm">
                  {team.level}
                </Badge>
                <span className="text-xs font-bold text-slate-300">
                  {team.season} Season
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
                {team.name}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-1">
                <span>
                  <strong className="text-white">Head Coach:</strong> {team.headCoach}
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">Manager:</strong> {team.manager}
                </span>
                <span>•</span>
                <span>
                  <strong className="text-white">Home Arena:</strong> {team.homeArena.split('-')[0]}
                </span>
              </div>
            </div>
          </div>

          {/* Record Badge */}
          <div className="bg-black/50 border border-white/15 rounded-2xl p-4 text-center shrink-0 backdrop-blur-md">
            <span className="text-[10px] font-black uppercase tracking-widest text-[var(--accent)] block">
              Season Record
            </span>
            <div className="text-xl sm:text-2xl font-black text-white mt-1">
              {team.record.wins}W - {team.record.losses}L - {team.record.otl}OTL
            </div>
            <span className="text-xs font-bold text-[var(--primary)] mt-0.5 block">
              {team.record.pts} PTS • Streak: {team.record.streak}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <Tabs
        tabs={TABS}
        activeTab={activeTab}
        onChange={setActiveTab}
        variant="underline"
      />

      {/* Tab 1: OVERVIEW */}
      {activeTab === 'OVERVIEW' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Team Bio */}
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-card space-y-4">
              <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)] border-b border-[var(--border-color)] pb-3">
                Team Profile & Objectives
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {team.description}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Practice schedule runs on <strong className="text-[var(--text-main)]">{team.practiceDays}</strong> at {team.homeArena}.
              </p>
            </div>

            {/* Next Upcoming Matchup */}
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-4">
              <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[var(--primary)]" />
                Next Matchup / Event
              </h3>
              {teamEvents[0] ? (
                <GameCard event={teamEvents[0]} />
              ) : (
                <p className="text-xs text-[var(--text-muted)]">No upcoming events scheduled.</p>
              )}
            </div>

            {/* Home Arena Facility Photo Card */}
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
              <div className="relative aspect-[21/9] w-full overflow-hidden bg-slate-900">
                <img
                  src="https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=1000&auto=format&fit=crop"
                  alt={team.homeArena}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[var(--accent)] block">
                    Designated Home Ice
                  </span>
                  <h4 className="text-base sm:text-lg font-black uppercase">{team.homeArena}</h4>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Coaching Staff & Captain */}
          <div className="space-y-6">
            {/* Team Staff Card */}
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-4">
              <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)] border-b border-[var(--border-color)] pb-3">
                Team Leadership & Staff
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[10px] font-black uppercase text-[var(--primary)] block">
                    Head Coach
                  </span>
                  <p className="font-bold text-[var(--text-main)] text-sm">{team.headCoach}</p>
                </div>

                {team.assistantCoaches.length > 0 && (
                  <div>
                    <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                      Assistant Coaches
                    </span>
                    <p className="font-semibold text-[var(--text-main)]">
                      {team.assistantCoaches.join(', ')}
                    </p>
                  </div>
                )}

                <div>
                  <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                    Team Manager
                  </span>
                  <p className="font-semibold text-[var(--text-main)]">{team.manager}</p>
                </div>
              </div>
            </div>

            {/* Featured Team Player Card */}
            {teamPlayers[0] && (
              <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
                <div className="relative aspect-square w-full overflow-hidden bg-slate-900">
                  <img
                    src={teamPlayers[0].photo}
                    alt={teamPlayers[0].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="primary" size="sm">
                      #{teamPlayers[0].number} • {teamPlayers[0].position}
                    </Badge>
                  </div>
                </div>
                <div className="p-4 space-y-1">
                  <span className="text-[10px] font-black uppercase text-[var(--accent)]">
                    Featured Athlete
                  </span>
                  <h4 className="text-base font-black uppercase text-[var(--text-main)]">
                    {teamPlayers[0].name}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2">
                    {teamPlayers[0].bio}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/players/${teamPlayers[0].slug}`}
                      className="text-xs font-bold text-[var(--primary)] hover:underline"
                    >
                      View Player Profile →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: ROSTER */}
      {activeTab === 'ROSTER' && (
        <div className="space-y-6">
          <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-card flex items-center justify-between">
            <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)]">
              Active Roster ({teamPlayers.length > 0 ? teamPlayers.length : team.rosterCount} Players)
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-[var(--surface)] p-1 rounded-xl border border-[var(--border-color)]">
                <button
                  onClick={() => setRosterViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    rosterViewMode === 'grid' ? 'bg-[var(--primary)] text-white' : 'text-[var(--text-muted)]'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setRosterViewMode('table')}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                    rosterViewMode === 'table' ? 'bg-[var(--primary)] text-white' : 'text-[var(--text-muted)]'
                  }`}
                  title="Table View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              <Link
                href="/players"
                className="text-xs font-bold uppercase text-[var(--primary)] hover:underline hidden sm:inline"
              >
                All Association Players →
              </Link>
            </div>
          </div>

          {rosterViewMode === 'grid' ? (
            /* Player Photo Cards Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {teamPlayers.map((player) => (
                <Link
                  key={player.id}
                  href={`/players/${player.slug}`}
                  className="group bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-square w-full overflow-hidden bg-slate-900">
                      <img
                        src={player.photo}
                        alt={player.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="w-9 h-9 rounded-xl bg-black/70 backdrop-blur-sm text-white font-black text-sm flex items-center justify-center border border-white/20">
                          #{player.number}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge variant="primary" size="sm">
                          {player.position}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <h4 className="text-base font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors">
                        {player.name}
                      </h4>
                      <p className="text-xs text-[var(--text-muted)]">
                        {player.height} • {player.weight} • Shoots {player.shoots}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 pt-0 border-t border-[var(--border-color)] mt-2 flex items-center justify-between text-xs">
                    <span className="text-[10px] uppercase font-bold text-[var(--text-muted)]">
                      {player.stats.points} PTS ({player.stats.goals}G, {player.stats.assists}A)
                    </span>
                    <span className="font-extrabold uppercase text-[var(--primary)]">
                      Profile →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            /* Table View */
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
              <div className="overflow-x-auto sports-table-container">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border-color)] bg-[var(--surface)]/50 text-[11px] font-black uppercase tracking-wider text-[var(--text-muted)]">
                      <th className="py-3.5 px-4 w-14 text-center">#</th>
                      <th className="py-3.5 px-4">Player</th>
                      <th className="py-3.5 px-3 text-center">Pos</th>
                      <th className="py-3.5 px-3 text-center">Shoots</th>
                      <th className="py-3.5 px-3 text-center">Height</th>
                      <th className="py-3.5 px-3 text-center">Weight</th>
                      <th className="py-3.5 px-3 text-center">Hometown</th>
                      <th className="py-3.5 px-4 text-center">Profile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-color)]">
                    {teamPlayers.map((player) => (
                      <tr key={player.id} className="hover:bg-[var(--surface-hover)] transition-colors">
                        <td className="py-3.5 px-4 text-center font-black text-sm text-[var(--primary)]">
                          #{player.number}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-[var(--text-main)]">
                          <div className="flex items-center gap-3">
                            <img
                              src={player.photo}
                              alt={player.name}
                              className="w-8 h-8 rounded-full object-cover border border-[var(--border-color)]"
                            />
                            <span>{player.name}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-center font-bold text-[var(--text-muted)]">
                          {player.position}
                        </td>
                        <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                          {player.shoots}
                        </td>
                        <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                          {player.height}
                        </td>
                        <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                          {player.weight}
                        </td>
                        <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                          {player.hometown}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <Link
                            href={`/players/${player.slug}`}
                            className="text-xs font-extrabold uppercase text-[var(--primary)] hover:underline"
                          >
                            View →
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: SCHEDULE */}
      {activeTab === 'SCHEDULE' && (
        <div className="space-y-4">
          {teamEvents.map((evt) => (
            <GameCard key={evt.id} event={evt} />
          ))}
        </div>
      )}

      {/* Tab 4: RESULTS */}
      {activeTab === 'RESULTS' && (
        <div className="space-y-4">
          {pastResults.length > 0 ? (
            pastResults.map((evt) => <GameCard key={evt.id} event={evt} />)
          ) : (
            <div className="p-8 text-center text-xs text-[var(--text-muted)] bg-[var(--surface-card)] rounded-2xl border border-[var(--border-color)]">
              No completed match results recorded yet.
            </div>
          )}
        </div>
      )}

      {/* Tab 5: STATS */}
      {activeTab === 'STATS' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-6">
          <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
            Team Performance & Scoring Leaders
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-center">
              <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                Total Games
              </span>
              <span className="text-3xl font-black text-[var(--text-main)] mt-1 block">
                {team.record.gp}
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-center">
              <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                Points Percentage
              </span>
              <span className="text-3xl font-black text-emerald-400 mt-1 block">
                {((team.record.pts / (team.record.gp * 2)) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-center">
              <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                Power Play %
              </span>
              <span className="text-3xl font-black text-[var(--accent)] mt-1 block">
                22.5%
              </span>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-center">
              <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                Penalty Kill %
              </span>
              <span className="text-3xl font-black text-emerald-400 mt-1 block">
                88.7%
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: MEDIA */}
      {activeTab === 'MEDIA' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.slice(0, 6).map((item) => (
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
