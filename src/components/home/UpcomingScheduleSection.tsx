import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ScheduleList } from '@/components/schedule/ScheduleList';

export function UpcomingScheduleSection() {
  return (
    <section className="bg-[var(--surface)]/40 border-y border-[var(--border-color)] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Game Center"
          title="Upcoming Schedule"
          subtitle="Follow your favorite division squads, check ice venues, and sync calendar feeds."
          actionText="View Full Schedule"
          actionHref="/schedule"
        />

        <ScheduleList initialLimit={4} showCalendarToggle={false} />
      </div>
    </section>
  );
}
