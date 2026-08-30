import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ScheduleList } from '@/components/schedule/ScheduleList';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function SchedulePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Schedule & Calendar' }]} />

      <SectionHeader
        badge="Association Calendar"
        title="Schedule & Fixtures"
        subtitle="Filter by division team, browse monthly calendar views, or sync live game feeds directly to your phone."
      />

      <ScheduleList />
    </div>
  );
}
