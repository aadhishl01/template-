'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { ScheduleEvent } from '@/types';
import { SCHEDULE_EVENTS } from '@/data/schedule';

export interface ScheduleCalendarProps {
  onSelectEvent: (event: ScheduleEvent) => void;
  filteredEvents?: ScheduleEvent[];
}

export function ScheduleCalendar({
  onSelectEvent,
  filteredEvents = SCHEDULE_EVENTS,
}: ScheduleCalendarProps) {
  // Fixed to May 2026 for mock data showcase
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(4); // 0-indexed, 4 = May

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  // Calendar math for days grid
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const paddingArray = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  // Group events by date string
  const eventsByDay = (day: number) => {
    const formattedMonth = String(currentMonth + 1).padStart(2, '0');
    const formattedDay = String(day).padStart(2, '0');
    const dateKey = `${currentYear}-${formattedMonth}-${formattedDay}`;

    return filteredEvents.filter((e) => e.date === dateKey);
  };

  return (
    <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
      {/* Calendar Header & Month Navigation */}
      <div className="p-5 border-b border-[var(--border-color)] bg-[var(--surface)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CalendarIcon className="w-5 h-5 text-[var(--primary)]" />
          <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
            {monthNames[currentMonth]} {currentYear}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevMonth}
            className="p-2 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextMonth}
            className="p-2 rounded-lg bg-[var(--surface-card)] hover:bg-[var(--surface-hover)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 border-b border-[var(--border-color)] bg-[var(--surface)]/50 text-center py-2.5 text-[11px] font-extrabold uppercase tracking-widest text-[var(--text-muted)]">
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 auto-rows-fr gap-px bg-[var(--border-color)] p-px">
        {/* Leading Empty Cells */}
        {paddingArray.map((_, i) => (
          <div
            key={`pad-${i}`}
            className="bg-[var(--surface-card)]/40 min-h-[90px] sm:min-h-[110px] p-2"
          />
        ))}

        {/* Days of Month */}
        {daysArray.map((day) => {
          const dayEvents = eventsByDay(day);
          const isToday = currentMonth === 4 && day === 12; // May 12 today simulator

          return (
            <div
              key={day}
              className={`bg-[var(--surface-card)] min-h-[90px] sm:min-h-[110px] p-1.5 sm:p-2.5 flex flex-col justify-between transition-colors ${
                isToday ? 'bg-[var(--surface-hover)] ring-1 ring-[var(--primary)] ring-inset' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold ${
                    isToday
                      ? 'w-6 h-6 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-black'
                      : 'text-[var(--text-muted)]'
                  }`}
                >
                  {day}
                </span>
                {dayEvents.length > 0 && (
                  <span className="text-[10px] font-black text-[var(--primary)] sm:hidden">
                    •{dayEvents.length}
                  </span>
                )}
              </div>

              {/* Event Chips */}
              <div className="space-y-1 mt-1 overflow-hidden">
                {dayEvents.map((evt) => {
                  const isGame = evt.type === 'Game';
                  const isLive = evt.status === 'LIVE';

                  return (
                    <button
                      key={evt.id}
                      onClick={() => onSelectEvent(evt)}
                      className={`w-full text-left px-1.5 py-1 rounded text-[10px] font-extrabold uppercase tracking-tight truncate transition-all cursor-pointer block border ${
                        isLive
                          ? 'bg-red-600/20 text-red-400 border-red-500/40 animate-pulse'
                          : isGame
                          ? 'bg-[var(--primary)]/15 text-[var(--primary)] border-[var(--primary)]/30 hover:bg-[var(--primary)] hover:text-white'
                          : evt.type === 'Practice'
                          ? 'bg-blue-500/15 text-blue-400 border-blue-500/30 hover:bg-blue-500 hover:text-white'
                          : 'bg-amber-500/15 text-amber-400 border-amber-500/30 hover:bg-amber-500 hover:text-white'
                      }`}
                    >
                      <span className="hidden sm:inline">
                        {isGame ? (evt.opponent ? `vs ${evt.opponent.split(' ')[0]}` : evt.title) : evt.title}
                      </span>
                      <span className="sm:hidden">{evt.type}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend Footer */}
      <div className="p-4 border-t border-[var(--border-color)] bg-[var(--surface)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--primary)]" />
            <span className="text-[11px] font-bold">Game</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-[11px] font-bold">Practice</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="text-[11px] font-bold">Tournament / Event</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <span className="text-[11px] font-bold text-red-400">Live Match</span>
          </div>
        </div>
        <span className="text-[11px]">Click any event for full details</span>
      </div>
    </div>
  );
}
