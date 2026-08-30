'use client';

import React from 'react';
import Link from 'next/link';
import { StandingEntry } from '@/types';
import { Badge } from '@/components/ui/Badge';

export function StandingsTable({
  entries,
  compact = false,
}: {
  entries: StandingEntry[];
  compact?: boolean;
}) {
  return (
    <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card">
      <div className="overflow-x-auto sports-table-container">
        <table className="w-full text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-[var(--border-color)] bg-[var(--surface)] text-[11px] font-black uppercase tracking-wider text-[var(--text-muted)]">
              <th className="py-3.5 px-4 w-12 text-center">#</th>
              <th className="py-3.5 px-4">Team</th>
              <th className="py-3.5 px-3 text-center">GP</th>
              <th className="py-3.5 px-3 text-center">W</th>
              <th className="py-3.5 px-3 text-center">L</th>
              <th className="py-3.5 px-3 text-center">OTL</th>
              <th className="py-3.5 px-4 text-center font-black text-[var(--primary)] bg-[var(--primary)]/10">
                PTS
              </th>
              {!compact && (
                <>
                  <th className="py-3.5 px-3 text-center">GF</th>
                  <th className="py-3.5 px-3 text-center">GA</th>
                  <th className="py-3.5 px-3 text-center">DIFF</th>
                  <th className="py-3.5 px-3 text-center">STRK</th>
                  <th className="py-3.5 px-3 text-center">L10</th>
                  <th className="py-3.5 px-3 text-center">PP%</th>
                  <th className="py-3.5 px-3 text-center">PK%</th>
                </>
              )}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-[var(--border-color)]">
            {entries.map((entry) => {
              const isFirst = entry.rank === 1;

              return (
                <tr
                  key={entry.teamId}
                  className={`hover:bg-[var(--surface-hover)] transition-colors ${
                    isFirst ? 'bg-[var(--primary)]/5 font-semibold' : ''
                  }`}
                >
                  {/* Rank */}
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black ${
                        isFirst
                          ? 'bg-[var(--primary)] text-white'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {entry.rank}
                    </span>
                  </td>

                  {/* Team Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-900 border border-[var(--border-color)] text-xs font-black flex items-center justify-center shrink-0 shadow-sm">
                        {entry.teamLogo ? (
                          <img
                            src={entry.teamLogo}
                            alt={entry.teamName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>{entry.teamName.charAt(0)}</span>
                        )}
                      </div>
                      <span className="font-bold text-[var(--text-main)] truncate max-w-[150px] sm:max-w-xs">
                        {entry.teamName}
                      </span>
                    </div>
                  </td>

                  {/* Standard Stats */}
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                    {entry.gp}
                  </td>
                  <td className="py-3.5 px-3 text-center font-bold text-emerald-400">
                    {entry.w}
                  </td>
                  <td className="py-3.5 px-3 text-center text-red-400">
                    {entry.l}
                  </td>
                  <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                    {entry.otl}
                  </td>

                  {/* PTS */}
                  <td className="py-3.5 px-4 text-center font-black text-sm text-[var(--primary)] bg-[var(--primary)]/10">
                    {entry.pts}
                  </td>

                  {/* Expanded Columns */}
                  {!compact && (
                    <>
                      <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                        {entry.gf}
                      </td>
                      <td className="py-3.5 px-3 text-center text-[var(--text-muted)]">
                        {entry.ga}
                      </td>
                      <td
                        className={`py-3.5 px-3 text-center font-bold ${
                          entry.diff > 0
                            ? 'text-emerald-400'
                            : entry.diff < 0
                            ? 'text-red-400'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {entry.diff > 0 ? `+${entry.diff}` : entry.diff}
                      </td>
                      <td className="py-3.5 px-3 text-center font-bold text-[var(--text-main)]">
                        {entry.strk}
                      </td>
                      <td className="py-3.5 px-3 text-center text-xs text-[var(--text-muted)]">
                        {entry.l10}
                      </td>
                      <td className="py-3.5 px-3 text-center text-xs font-mono font-bold text-[var(--accent)]">
                        {entry.ppPct}%
                      </td>
                      <td className="py-3.5 px-3 text-center text-xs font-mono font-bold text-emerald-400">
                        {entry.pkPct}%
                      </td>
                    </>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
