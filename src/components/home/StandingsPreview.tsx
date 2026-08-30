'use client';

import React, { useState } from 'react';
import { STANDINGS_DATA } from '@/data/standings';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tabs } from '@/components/ui/Tabs';
import { StandingsTable } from '@/components/standings/StandingsTable';
import { TeamStatBreakdown } from '@/components/standings/TeamStatBreakdown';

export function StandingsPreview() {
  const divisionKeys = Object.keys(STANDINGS_DATA);
  const [activeDivision, setActiveDivision] = useState(divisionKeys[0]);

  const tabs = divisionKeys.map((div) => ({
    id: div,
    label: div,
  }));

  const currentEntries = STANDINGS_DATA[activeDivision] || [];

  return (
    <section className="bg-[var(--surface)]/30 border-y border-[var(--border-color)] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          badge="League Tables"
          title="Division Standings"
          subtitle="Real-time divisional point races, regulation records, and goal differentials."
          actionText="Full Standings & Stats"
          actionHref="/standings"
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

        {/* Standings Table */}
        <StandingsTable entries={currentEntries} compact={false} />

        {/* Team Metric Cards */}
        <div className="pt-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-[var(--text-muted)] mb-4">
            Association Performance Metrics
          </h4>
          <TeamStatBreakdown />
        </div>
      </div>
    </section>
  );
}
