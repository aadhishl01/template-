'use client';

import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { LiveScoreTicker } from '@/components/home/LiveScoreTicker';
import { QuickActions } from '@/components/home/QuickActions';
import { FeaturedTeamsSection } from '@/components/home/FeaturedTeamsSection';
import { StandingsPreview } from '@/components/home/StandingsPreview';
import { UpcomingScheduleSection } from '@/components/home/UpcomingScheduleSection';
import { LeagueLeadersSection } from '@/components/home/LeagueLeadersSection';
import { LatestNewsSection } from '@/components/home/LatestNewsSection';
import { SponsorsBanner } from '@/components/home/SponsorsBanner';

export default function DynamicSitePage() {
  return (
    <main>
      <HeroSection />
      <LiveScoreTicker />
      <QuickActions />
      <FeaturedTeamsSection />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <UpcomingScheduleSection />
        </div>
        <div>
          <StandingsPreview />
        </div>
      </div>
      <LeagueLeadersSection />
      <LatestNewsSection />
      <SponsorsBanner />
    </main>
  );
}
