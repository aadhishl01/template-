'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, Users, User, Calendar, Newspaper, ArrowRight, FileText } from 'lucide-react';
import { TEAMS } from '@/data/teams';
import { PLAYERS } from '@/data/players';
import { SCHEDULE_EVENTS } from '@/data/schedule';
import { NEWS_ARTICLES } from '@/data/news';

export interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STATIC_PAGES = [
  { label: 'Home Page', href: '/', description: 'Association overview, live score ticker, news & schedule' },
  { label: 'All Teams & Divisions', href: '/teams', description: 'U7 through U18, Female divisions and rosters' },
  { label: 'Schedule & Calendar', href: '/schedule', description: 'Upcoming games, practices, tournaments and calendar sync' },
  { label: 'Division Standings', href: '/standings', description: 'League tables, points, power play and penalty kill stats' },
  { label: 'Player Directory', href: '/players', description: 'Roster search, stats, player profiles and leaders' },
  { label: 'Live Game Scoreboard', href: '/scores', description: 'Real-time simulated match scores, shots on goal, periods' },
  { label: 'News & Announcements', href: '/news', description: 'Latest stories, team updates, and community bulletins' },
  { label: 'Photo & Video Gallery', href: '/gallery', description: 'Action shots, team photos, and tournament memories' },
  { label: 'Season Registration', href: '/registration', description: 'Age categories, fees, important dates, and register form' },
  { label: 'About the Association', href: '/about', description: 'Mission, history timeline, values, coaching philosophy, arenas' },
  { label: 'Staff & Leadership', href: '/staff', description: 'Board of directors, head coaches, and volunteer coordinators' },
  { label: 'Sponsors & Partners', href: '/sponsors', description: 'Corporate sponsors, community partners, and sponsorship packages' },
  { label: 'Resources & Documents', href: '/resources', description: 'Downloadable handbooks, medical forms, drill playbooks' },
  { label: 'Contact & Office Hours', href: '/contact', description: 'Inquiries, executive contacts, office directions' },
];

export function GlobalSearchModal({ isOpen, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const matchedTeams = TEAMS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.division.toLowerCase().includes(q) ||
        t.headCoach.toLowerCase().includes(q)
    ).slice(0, 4);

    const matchedPlayers = PLAYERS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.teamName.toLowerCase().includes(q) ||
        p.positionFull.toLowerCase().includes(q) ||
        `#${p.number}`.includes(q)
    ).slice(0, 4);

    const matchedGames = SCHEDULE_EVENTS.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.opponent?.toLowerCase().includes(q) ||
        g.venue.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedNews = NEWS_ARTICLES.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedPages = STATIC_PAGES.filter(
      (p) =>
        p.label.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 4);

    const totalCount =
      matchedTeams.length +
      matchedPlayers.length +
      matchedGames.length +
      matchedNews.length +
      matchedPages.length;

    return {
      teams: matchedTeams,
      players: matchedPlayers,
      games: matchedGames,
      news: matchedNews,
      pages: matchedPages,
      totalCount,
    };
  }, [query]);

  const navigateTo = (href: string) => {
    onClose();
    router.push(href);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Search Dialog */}
      <div className="relative w-full max-w-2xl bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl shadow-2xl overflow-hidden z-10 animate-scaleUp">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[var(--border-color)] bg-[var(--surface)]">
          <Search className="w-5 h-5 text-[var(--primary)] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search teams, players, schedule, news, pages..."
            autoFocus
            className="w-full bg-transparent px-3 text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none text-base"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[var(--text-muted)] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block text-[10px] font-mono uppercase bg-black/30 border border-white/10 px-2 py-0.5 rounded text-[var(--text-muted)]">
              ESC
            </kbd>
          )}
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {!query ? (
            <div className="py-8 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Type a player name, jersey #, team division, or topic to search.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['Tigers', 'Jack Thompson', 'Schedule', 'Registration', 'Sirens', 'Standings'].map(
                  (suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setQuery(suggestion)}
                      className="text-xs px-3 py-1.5 rounded-full bg-[var(--surface-hover)] text-[var(--text-muted)] hover:text-white hover:bg-[var(--primary)] transition-colors cursor-pointer"
                    >
                      {suggestion}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : results && results.totalCount === 0 ? (
            <div className="py-12 text-center text-[var(--text-muted)]">
              <p className="text-base font-semibold">No results found for &ldquo;{query}&rdquo;</p>
              <p className="text-xs mt-1">Try checking for typos or searching broader keywords.</p>
            </div>
          ) : (
            <>
              {/* Teams Results */}
              {results && results.teams.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[var(--primary)]" />
                    Teams ({results.teams.length})
                  </h4>
                  <div className="space-y-1">
                    {results.teams.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => navigateTo(`/teams/${t.slug}`)}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-hover)] text-left transition-colors group cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-bold text-[var(--text-main)] group-hover:text-[var(--primary)]">
                            {t.name}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {t.level} • Coach {t.headCoach}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Players Results */}
              {results && results.players.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[var(--primary)]" />
                    Players ({results.players.length})
                  </h4>
                  <div className="space-y-1">
                    {results.players.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => navigateTo(`/players/${p.slug}`)}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-hover)] text-left transition-colors group cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-md bg-[var(--primary)]/15 text-[var(--primary)] font-black text-xs flex items-center justify-center">
                            #{p.number}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[var(--text-main)] group-hover:text-[var(--primary)]">
                              {p.name}
                            </p>
                            <p className="text-xs text-[var(--text-muted)]">
                              {p.positionFull} • {p.teamName}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Schedule Results */}
              {results && results.games.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[var(--primary)]" />
                    Schedule & Events ({results.games.length})
                  </h4>
                  <div className="space-y-1">
                    {results.games.map((g) => (
                      <button
                        key={g.id}
                        onClick={() => navigateTo('/schedule')}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-hover)] text-left transition-colors group cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-bold text-[var(--text-main)] group-hover:text-[var(--primary)]">
                            {g.title}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {g.date} • {g.time} • {g.venue}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[var(--surface-card)] text-[var(--text-muted)] border border-white/10">
                          {g.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* News Results */}
              {results && results.news.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
                    <Newspaper className="w-3.5 h-3.5 text-[var(--primary)]" />
                    News Articles ({results.news.length})
                  </h4>
                  <div className="space-y-1">
                    {results.news.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => navigateTo(`/news/${n.slug}`)}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-hover)] text-left transition-colors group cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-bold text-[var(--text-main)] group-hover:text-[var(--primary)] line-clamp-1">
                            {n.title}
                          </p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {n.publishDate} • {n.category}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Pages Results */}
              {results && results.pages.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[var(--text-muted)] mb-2 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[var(--primary)]" />
                    Pages ({results.pages.length})
                  </h4>
                  <div className="space-y-1">
                    {results.pages.map((p) => (
                      <button
                        key={p.href}
                        onClick={() => navigateTo(p.href)}
                        className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-[var(--surface-hover)] text-left transition-colors group cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-bold text-[var(--text-main)] group-hover:text-[var(--primary)]">
                            {p.label}
                          </p>
                          <p className="text-xs text-[var(--text-muted)] line-clamp-1">
                            {p.description}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-[var(--border-color)] bg-[var(--surface)] flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span>Search the entire hockey association database</span>
          <span className="hidden sm:inline">Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
