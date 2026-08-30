import React from 'react';
import Link from 'next/link';
import { Users, User, Trophy, ArrowRight, MapPin } from 'lucide-react';
import { Team } from '@/types';
import { Badge } from '@/components/ui/Badge';

export function TeamCard({ team }: { team: Team }) {
  return (
    <div className="group bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Team Photo Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
          <img
            src={team.teamPhoto}
            alt={team.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-card)] via-transparent to-transparent opacity-90" />

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <Badge variant="primary" size="sm">
              {team.division}
            </Badge>
            <Badge variant="secondary" size="sm">
              {team.gender}
            </Badge>
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-[var(--accent)]">
              {team.level}
            </span>
            <span className="text-[11px] font-bold text-white/90 bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
              {team.record.pts} PTS ({team.record.wins}-{team.record.losses}-{team.record.otl})
            </span>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-5 space-y-3">
          <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors">
            <Link href={`/teams/${team.slug}`}>{team.name}</Link>
          </h3>

          <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
            {team.description}
          </p>

          <div className="pt-2 border-t border-[var(--border-color)] space-y-1.5 text-xs text-[var(--text-muted)]">
            <div className="flex items-center justify-between">
              <span className="font-semibold flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[var(--primary)]" />
                Head Coach:
              </span>
              <span className="font-bold text-[var(--text-main)]">{team.headCoach}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--primary)]" />
                Home Arena:
              </span>
              <span className="font-bold text-[var(--text-main)] truncate max-w-[170px]">
                {team.homeArena.split('-')[0]}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="p-5 pt-0">
        <Link
          href={`/teams/${team.slug}`}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--surface-hover)] hover:bg-[var(--primary)] text-xs font-extrabold uppercase tracking-wider text-[var(--text-main)] hover:text-white transition-all duration-200 border border-[var(--border-color)] hover:border-transparent group-hover:shadow-md"
        >
          <span>View Team Roster</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
