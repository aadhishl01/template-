import React from 'react';
import { ASSOCIATION_STATS } from '@/data/standings';
import { StatCard } from '@/components/ui/StatCard';
import { Flame, Shield, Target, Award } from 'lucide-react';

export function TeamStatBreakdown() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      <StatCard
        label="Goals For"
        value={ASSOCIATION_STATS.goalsFor}
        subValue="GF (3.9 / GP)"
        icon={<Flame className="w-5 h-5 text-[var(--primary)]" />}
        trend="up"
        trendText="+14 vs league avg"
      />

      <StatCard
        label="Goals Against"
        value={ASSOCIATION_STATS.goalsAgainst}
        subValue="GA (2.1 / GP)"
        icon={<Shield className="w-5 h-5 text-[var(--primary)]" />}
        trend="up"
        trendText="1st in defensive efficiency"
      />

      <StatCard
        label="Power Play"
        value={`${ASSOCIATION_STATS.powerPlayPct}%`}
        subValue="32 / 142 PPG"
        icon={<Target className="w-5 h-5 text-[var(--primary)]" />}
        trend="up"
        trendText="Rank #1 in Division"
      />

      <StatCard
        label="Penalty Kill"
        value={`${ASSOCIATION_STATS.penaltyKillPct}%`}
        subValue="126 / 142 PK"
        icon={<Award className="w-5 h-5 text-[var(--primary)]" />}
        trend="up"
        trendText="Top Tier Efficiency"
      />
    </div>
  );
}
