'use client';

import React, { useState, useMemo } from 'react';
import { Calendar as CalendarIcon, List, Filter, Download, Plus, Search } from 'lucide-react';
import { ScheduleEvent, EventType } from '@/types';
import { SCHEDULE_EVENTS } from '@/data/schedule';
import { TEAMS } from '@/data/teams';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { GameCard } from './GameCard';
import { ScheduleCalendar } from './ScheduleCalendar';
import { GameDetailModal } from './GameDetailModal';
import { CalendarSyncModal } from './CalendarSyncModal';

export function ScheduleList({
  initialLimit,
  hideFilters = false,
  showCalendarToggle = true,
}: {
  initialLimit?: number;
  hideFilters?: boolean;
  showCalendarToggle?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [selectedTeam, setSelectedTeam] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  const TABS = [
    { id: 'ALL', label: 'All Events', count: SCHEDULE_EVENTS.length },
    { id: 'GAMES', label: 'Games', count: SCHEDULE_EVENTS.filter((e) => e.type === 'Game').length },
    { id: 'PRACTICES', label: 'Practices', count: SCHEDULE_EVENTS.filter((e) => e.type === 'Practice').length },
    { id: 'EVENTS', label: 'Tournaments & Events', count: SCHEDULE_EVENTS.filter((e) => e.type === 'Tournament' || e.type === 'Event').length },
  ];

  const filteredEvents = useMemo(() => {
    return SCHEDULE_EVENTS.filter((event) => {
      // Tab filter
      if (activeTab === 'GAMES' && event.type !== 'Game') return false;
      if (activeTab === 'PRACTICES' && event.type !== 'Practice') return false;
      if (activeTab === 'EVENTS' && event.type !== 'Tournament' && event.type !== 'Event') return false;

      // Team filter
      if (selectedTeam !== 'all' && event.teamId !== selectedTeam && event.teamId !== 'all') return false;

      // Search query
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = event.title.toLowerCase().includes(q);
        const matchesOpponent = event.opponent?.toLowerCase().includes(q);
        const matchesVenue = event.venue.toLowerCase().includes(q);
        const matchesDivision = event.division.toLowerCase().includes(q);
        if (!matchesTitle && !matchesOpponent && !matchesVenue && !matchesDivision) return false;
      }

      return true;
    });
  }, [activeTab, selectedTeam, searchQuery]);

  const displayedEvents = initialLimit ? filteredEvents.slice(0, initialLimit) : filteredEvents;

  const handleOpenDetail = (event: ScheduleEvent) => {
    setSelectedEvent(event);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Top Filter and Controls Bar */}
      {!hideFilters && (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-card">
          {/* Tabs */}
          <Tabs
            tabs={TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            variant="pills"
          />

          {/* Secondary Filters & Actions */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Team Dropdown Filter */}
            <select
              value={selectedTeam}
              onChange={(e) => setSelectedTeam(e.target.value)}
              className="bg-[var(--surface)] border border-[var(--border-color)] text-[var(--text-main)] text-xs font-bold uppercase rounded-xl px-3 py-2 focus:outline-none focus:border-[var(--primary)] cursor-pointer"
            >
              <option value="all">All Teams</option>
              {TEAMS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

            {/* List / Calendar View Toggle */}
            {showCalendarToggle && (
              <div className="flex items-center bg-[var(--surface)] border border-[var(--border-color)] rounded-xl p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[var(--primary)] text-white shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('calendar')}
                  className={`p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'calendar'
                      ? 'bg-[var(--primary)] text-white shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-white'
                  }`}
                  title="Calendar View"
                >
                  <CalendarIcon className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Sync to Calendar Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsSyncModalOpen(true)}
              icon={<Download className="w-3.5 h-3.5" />}
            >
              Sync Cal
            </Button>
          </div>
        </div>
      )}

      {/* Main Content Area: List or Calendar View */}
      {viewMode === 'calendar' && showCalendarToggle ? (
        <ScheduleCalendar
          filteredEvents={filteredEvents}
          onSelectEvent={handleOpenDetail}
        />
      ) : (
        <div className="space-y-3">
          {displayedEvents.length > 0 ? (
            displayedEvents.map((event) => (
              <GameCard
                key={event.id}
                event={event}
                onSelect={handleOpenDetail}
              />
            ))
          ) : (
            <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center text-[var(--text-muted)]">
              <CalendarIcon className="w-8 h-8 text-[var(--primary)] mx-auto mb-2 opacity-80" />
              <p className="text-base font-bold text-[var(--text-main)]">No scheduled events found</p>
              <p className="text-xs mt-1">Try switching tabs or resetting the team filter.</p>
            </div>
          )}
        </div>
      )}

      {/* Game Detail Modal */}
      <GameDetailModal
        event={selectedEvent}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onOpenSync={() => setIsSyncModalOpen(true)}
      />

      {/* Calendar Sync Modal */}
      <CalendarSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
      />
    </div>
  );
}
