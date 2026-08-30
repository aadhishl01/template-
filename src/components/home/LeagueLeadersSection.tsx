'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trophy, Award, Flame, Shield, ArrowRight } from 'lucide-react';
import { LEAGUE_LEADERS } from '@/data/players';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tabs } from '@/components/ui/Tabs';

export function LeagueLeadersSection() {
  const [activeCategory, setActiveCategory] = useState<'points' | 'goals' | 'assists' | 'savePct'>('points');

  const categories = [
    { id: 'points', label: 'Points Leaders', icon: <Flame className="w-3.5 h-3.5" /> },
    { id: 'goals', label: 'Goals', icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'assists', label: 'Assists', icon: <Award className="w-3.5 h-3.5" /> },
    { id: 'savePct', label: 'Goaltenders (SV%)', icon: <Shield className="w-3.5 h-3.5" /> },
  ];

  const currentLeaders = LEAGUE_LEADERS[activeCategory] || [];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <SectionHeader
        badge="Individual Honors"
        title="League Leaders"
        subtitle="Top point producers, snipers, playmakers, and netminders across all divisions."
        actionText="View All Players"
        actionHref="/players"
      />

      {/* Category Tabs */}
      <div className="mb-8">
        <Tabs
          tabs={categories}
          activeTab={activeCategory}
          onChange={(cat) => setActiveCategory(cat as any)}
          variant="pills"
        />
      </div>

      {/* Leaders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {currentLeaders.map((item) => {
          const isGold = item.rank === 1;

          return (
            <div
              key={item.player}
              className={`relative bg-[var(--surface-card)] border rounded-2xl p-5 shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between group ${
                isGold
                  ? 'border-[var(--primary)] bg-gradient-to-b from-[var(--primary)]/15 via-[var(--surface-card)] to-[var(--surface-card)]'
                  : 'border-[var(--border-color)] hover:border-[var(--primary)]/50'
              }`}
            >
              {/* Top Rank Badge */}
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center ${
                    isGold
                      ? 'bg-[var(--primary)] text-white shadow-glow-sm'
                      : 'bg-[var(--surface-hover)] text-[var(--text-muted)]'
                  }`}
                >
                  #{item.rank}
                </span>

                {isGold && (
                  <span className="text-[10px] font-black uppercase tracking-wider text-[var(--accent)] flex items-center gap-1">
                    <Trophy className="w-3 h-3" />
                    Leader
                  </span>
                )}
              </div>

              {/* Player Avatar Photo + Info */}
              <div className="flex items-center gap-3 my-2">
                {item.photo && (
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-[var(--border-color)] shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-200">
                    <img
                      src={item.photo}
                      alt={item.player}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="space-y-0.5 overflow-hidden">
                  <h4 className="text-sm sm:text-base font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors truncate">
                    <Link href={`/players/${item.slug || 'jack-thompson-87'}`}>
                      {item.player}
                    </Link>
                  </h4>
                  <p className="text-[11px] font-bold text-[var(--text-muted)] uppercase truncate">
                    {item.team}
                  </p>
                </div>
              </div>

              {/* Stat Highlight */}
              <div className="mt-3 pt-3 border-t border-[var(--border-color)]">
                <span className="block text-xl sm:text-2xl font-black text-[var(--primary)] tracking-tight">
                  {item.stat}
                </span>
                <span className="text-[11px] font-medium text-[var(--text-muted)] block mt-0.5">
                  {item.subStat}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
