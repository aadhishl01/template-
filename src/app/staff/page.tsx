'use client';

import React, { useState } from 'react';
import { Mail, Phone, User, Users, Shield, Award } from 'lucide-react';
import { STAFF_MEMBERS } from '@/data/staff';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Tabs } from '@/components/ui/Tabs';
import { Badge } from '@/components/ui/Badge';

export default function StaffPage() {
  const [activeDept, setActiveDept] = useState<string>('ALL');

  const DEPARTMENTS = [
    { id: 'ALL', label: 'All Staff', count: STAFF_MEMBERS.length },
    { id: 'Board of Directors', label: 'Board of Directors', count: STAFF_MEMBERS.filter((s) => s.department === 'Board of Directors').length },
    { id: 'Coaching Staff', label: 'Coaches', count: STAFF_MEMBERS.filter((s) => s.department === 'Coaching Staff').length },
    { id: 'Operations', label: 'Operations & Development', count: STAFF_MEMBERS.filter((s) => s.department === 'Operations').length },
    { id: 'Volunteers', label: 'Volunteers & Managers', count: STAFF_MEMBERS.filter((s) => s.department === 'Volunteers').length },
  ];

  const filteredStaff =
    activeDept === 'ALL'
      ? STAFF_MEMBERS
      : STAFF_MEMBERS.filter((s) => s.department === activeDept);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Breadcrumbs items={[{ label: 'Executive & Staff' }]} />

      <SectionHeader
        badge="Association Leadership"
        title="Board of Directors & Staff"
        subtitle="Meet the dedicated leaders, certified coaches, and volunteer coordinators guiding our association."
      />

      {/* Tabs */}
      <div className="flex justify-start">
        <Tabs
          tabs={DEPARTMENTS}
          activeTab={activeDept}
          onChange={setActiveDept}
          variant="pills"
        />
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredStaff.map((member) => (
          <div
            key={member.id}
            className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Photo */}
              <div className="relative aspect-square w-full overflow-hidden bg-slate-900">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="primary" size="sm">
                    {member.department.split(' ')[0]}
                  </Badge>
                </div>
              </div>

              {/* Bio & Details */}
              <div className="p-5 space-y-2.5">
                <div>
                  <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[var(--primary)]">{member.role}</p>
                  {member.team && (
                    <p className="text-[11px] font-bold text-[var(--accent)] uppercase mt-0.5">
                      {member.team}
                    </p>
                  )}
                </div>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            </div>

            {/* Contact Footer */}
            <div className="p-5 pt-0 border-t border-[var(--border-color)] mt-3 space-y-1.5 text-xs text-[var(--text-muted)]">
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-2 hover:text-[var(--primary)] transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                <span className="truncate">{member.email}</span>
              </a>
              {member.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
                  <span>{member.phone}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
