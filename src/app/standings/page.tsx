'use client';

import React, { useState } from 'react';
import { STANDINGS_DATA } from '@/data/standings';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tabs } from '@/components/ui/Tabs';
import { StandingsTable } from '@/components/standings/StandingsTable';
import { TeamStatBreakdown } from '@/components/standings/TeamStatBreakdown';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function StandingsPage() {
  const divisionKeys = Object.keys(STANDINGS_DATA);
  const [activeDivision, setActiveDivision] = useState(divisionKeys[0]);

  const tabs = divisionKeys.map((div) => ({
    id: div,
    label: div,
  }));

  const currentEntries = STANDINGS_DATA[activeDivision] || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Division Standings' }]} />

      <SectionHeader
        badge="League Tables"
        title="Standings & Statistics"
        subtitle="Official division standings, regulation records, goal differential tiebreakers, and special teams metrics."
      />

      {/* Division Selector Tabs */}
      <div className="flex justify-start">
        <Tabs
          tabs={tabs}
          activeTab={activeDivision}
          onChange={setActiveDivision}
          variant="buttons"
        />
      </div>

      {/* Full Standings Table */}
      <StandingsTable entries={currentEntries} compact={false} />

      {/* Team Statistics Overview */}
      <div className="space-y-4 pt-6">
        <h3 className="text-sm font-black uppercase tracking-widest text-[var(--text-muted)] border-l-2 border-[var(--primary)] pl-2">
          Association Special Teams & Scoring Overview
        </h3>
        <TeamStatBreakdown />
      </div>
    </div>
  );
}
