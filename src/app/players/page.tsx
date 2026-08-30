'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, User, Trophy, Flame, Shield, ArrowRight } from 'lucide-react';
import { PLAYERS } from '@/data/players';
import { TEAMS } from '@/data/teams';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';

export default function PlayersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('all');
  const [selectedPosition, setSelectedPosition] = useState('all');

  const filteredPlayers = useMemo(() => {
    return PLAYERS.filter((player) => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = player.name.toLowerCase().includes(q);
        const matchesNum = `#${player.number}`.includes(q) || player.number.toString() === q;
        const matchesHometown = player.hometown.toLowerCase().includes(q);
        if (!matchesName && !matchesNum && !matchesHometown) return false;
      }

      // Team
      if (selectedTeam !== 'all' && player.teamId !== selectedTeam) return false;

      // Position
      if (selectedPosition !== 'all' && player.position !== selectedPosition) return false;

      return true;
    });
  }, [searchQuery, selectedTeam, selectedPosition]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Player Directory' }]} />

      <SectionHeader
        badge="Association Athletes"
        title="Players & Rosters"
        subtitle="Search athletes across all division teams, check individual scoring logs, and view detailed player profiles."
      />

      {/* Filter and Search Bar */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-card flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Team Selector */}
          <select
            value={selectedTeam}
            onChange={(e) => setSelectedTeam(e.target.value)}
            className="bg-[var(--surface)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-bold uppercase rounded-xl px-3 py-2 focus:outline-none focus:border-[var(--primary)] cursor-pointer"
          >
            <option value="all">All Teams</option>
            {TEAMS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          {/* Position Selector */}
          <select
            value={selectedPosition}
            onChange={(e) => setSelectedPosition(e.target.value)}
            className="bg-[var(--surface)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-bold uppercase rounded-xl px-3 py-2 focus:outline-none focus:border-[var(--primary)] cursor-pointer"
          >
            <option value="all">All Positions</option>
            <option value="C">Center (C)</option>
            <option value="LW">Left Wing (LW)</option>
            <option value="RW">Right Wing (RW)</option>
            <option value="D">Defense (D)</option>
            <option value="G">Goaltender (G)</option>
          </select>
        </div>

        {/* Search Query Input */}
        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or jersey #..."
            className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2 text-xs text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* Players Grid */}
      {filteredPlayers.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              className="group bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo Header */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <img
                    src={player.photo}
                    alt={player.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-card)] via-transparent to-transparent opacity-90" />

                  {/* Jersey Number Box */}
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-[var(--primary)] text-white font-black text-base flex items-center justify-center shadow-md border border-white/20">
                    #{player.number}
                  </div>

                  {/* Leadership badge if any */}
                  {player.leadershipRole && (
                    <div className="absolute top-3 right-3">
                      <Badge variant="accent" size="sm">
                        Captain ({player.leadershipRole})
                      </Badge>
                    </div>
                  )}

                  {/* Position overlay */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-[var(--accent)]">
                      {player.positionFull}
                    </span>
                    <span className="text-[11px] font-bold text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
                      {player.teamName.replace('U15 Bantam ', '')}
                    </span>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-5 space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors">
                    <Link href={`/players/${player.slug}`}>{player.name}</Link>
                  </h3>

                  <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                    {player.bio}
                  </p>

                  {/* Stat Highlights Bar */}
                  <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[var(--border-color)] text-center">
                    <div className="p-1.5 rounded-lg bg-[var(--surface)]">
                      <span className="text-[9px] font-bold uppercase text-[var(--text-muted)] block">
                        GP
                      </span>
                      <span className="text-xs font-black text-[var(--text-main)]">
                        {player.stats.gp}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-[var(--surface)]">
                      <span className="text-[9px] font-bold uppercase text-[var(--text-muted)] block">
                        G
                      </span>
                      <span className="text-xs font-black text-emerald-400">
                        {player.stats.goals}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-[var(--surface)]">
                      <span className="text-[9px] font-bold uppercase text-[var(--text-muted)] block">
                        A
                      </span>
                      <span className="text-xs font-black text-[var(--text-muted)]">
                        {player.stats.assists}
                      </span>
                    </div>
                    <div className="p-1.5 rounded-lg bg-[var(--primary)]/10">
                      <span className="text-[9px] font-bold uppercase text-[var(--primary)] block">
                        PTS
                      </span>
                      <span className="text-xs font-black text-[var(--primary)]">
                        {player.stats.points}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Link */}
              <div className="p-5 pt-0">
                <Link
                  href={`/players/${player.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--surface-hover)] hover:bg-[var(--primary)] text-xs font-extrabold uppercase tracking-wider text-[var(--text-main)] hover:text-white transition-all duration-200 border border-[var(--border-color)] hover:border-transparent"
                >
                  <span>Player Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center text-[var(--text-muted)]">
          <User className="w-8 h-8 text-[var(--primary)] mx-auto mb-2 opacity-80" />
          <p className="text-base font-bold text-[var(--text-main)]">No players found</p>
          <p className="text-xs mt-1">Try clearing your filters or searching another keyword.</p>
        </div>
      )}
    </div>
  );
}
