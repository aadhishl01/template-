'use client';

import React, { useState, useMemo } from 'react';
import { TEAMS } from '@/data/teams';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TeamFilters } from '@/components/teams/TeamFilters';
import { TeamCard } from '@/components/teams/TeamCard';

export function FeaturedTeamsSection() {
  const [activeFilter, setActiveFilter] = useState('ALL TEAMS');

  const filteredTeams = useMemo(() => {
    if (activeFilter === 'ALL TEAMS') return TEAMS;
    if (activeFilter === 'FEMALE') return TEAMS.filter((t) => t.gender === 'Female');
    return TEAMS.filter((t) => t.division.startsWith(activeFilter));
  }, [activeFilter]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <SectionHeader
        badge="Association Roster"
        title="Our Teams & Divisions"
        subtitle="Explore our age-group squads from foundational grassroots initiation to elite showcase squads."
        actionText="View All Teams"
        actionHref="/teams"
      />

      <div className="mb-8">
        <TeamFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredTeams.slice(0, 4).map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>
    </section>
  );
}
