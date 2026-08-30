'use client';

import React, { useState, useMemo } from 'react';
import { Search, Users, Shield, Award } from 'lucide-react';
import { TEAMS } from '@/data/teams';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TeamFilters } from '@/components/teams/TeamFilters';
import { TeamCard } from '@/components/teams/TeamCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function TeamsPage() {
  const [activeFilter, setActiveFilter] = useState('ALL TEAMS');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTeams = useMemo(() => {
    return TEAMS.filter((team) => {
      // Division filter
      if (activeFilter === 'FEMALE' && team.gender !== 'Female') return false;
      if (activeFilter !== 'ALL TEAMS' && activeFilter !== 'FEMALE' && !team.division.startsWith(activeFilter)) {
        return false;
      }

      // Search query
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesName = team.name.toLowerCase().includes(q);
        const matchesCoach = team.headCoach.toLowerCase().includes(q);
        const matchesDivision = team.division.toLowerCase().includes(q);
        const matchesLevel = team.level.toLowerCase().includes(q);
        if (!matchesName && !matchesCoach && !matchesDivision && !matchesLevel) return false;
      }

      return true;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Teams & Rosters' }]} />

      <SectionHeader
        badge="Association Rosters"
        title="Teams & Divisions"
        subtitle="Explore our active age divisions, representative teams, coaching staff, and roster profiles."
      />

      {/* Filter and Search Bar */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-card flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Division Filters */}
        <div className="w-full md:w-auto overflow-x-auto">
          <TeamFilters
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        {/* Search input */}
        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams or coaches..."
            className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2 text-xs text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* Teams Grid */}
      {filteredTeams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTeams.map((team) => (
            <TeamCard key={team.id} team={team} />
          ))}
        </div>
      ) : (
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center text-[var(--text-muted)]">
          <Users className="w-8 h-8 text-[var(--primary)] mx-auto mb-2 opacity-80" />
          <p className="text-base font-bold text-[var(--text-main)]">No teams found</p>
          <p className="text-xs mt-1">Try clearing your search query or selecting ALL TEAMS.</p>
        </div>
      )}
    </div>
  );
}
