'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Newspaper, Calendar, Clock, ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/news';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tabs } from '@/components/ui/Tabs';
import { NewsCard } from '@/components/news/NewsCard';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const CATEGORIES = [
    { id: 'ALL', label: 'All News' },
    { id: 'Association', label: 'Association' },
    { id: 'Teams', label: 'Teams' },
    { id: 'Tournaments', label: 'Tournaments' },
    { id: 'Announcements', label: 'Announcements' },
    { id: 'Community', label: 'Community' },
  ];

  const featuredArticle = NEWS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    return NEWS_ARTICLES.filter((article) => {
      // Category
      if (activeCategory !== 'ALL' && article.category !== activeCategory) return false;

      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = article.title.toLowerCase().includes(q);
        const matchesSummary = article.summary.toLowerCase().includes(q);
        const matchesTags = article.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesSummary && !matchesTags) return false;
      }

      return true;
    });
  }, [activeCategory, searchQuery]);

  const displayedArticles = filteredArticles.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      <Breadcrumbs items={[{ label: 'News & Announcements' }]} />

      <SectionHeader
        badge="Association Media"
        title="News & Announcements"
        subtitle="Latest game recaps, tournament updates, coaching developments, and community announcements."
      />

      {/* Featured Big Banner Article (when on All or search is empty) */}
      {!searchQuery && activeCategory === 'ALL' && featuredArticle && (
        <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-[var(--border-color)] shadow-2xl group">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:hidden" />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="accent" size="sm">
                    Featured Story
                  </Badge>
                  <Badge variant="primary" size="sm">
                    {featuredArticle.category}
                  </Badge>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white group-hover:text-[var(--primary)] transition-colors leading-tight">
                  <Link href={`/news/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {featuredArticle.summary}
                </p>

                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span>{featuredArticle.publishDate}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={featuredArticle.author.avatar}
                    alt={featuredArticle.author.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="text-xs">
                    <p className="font-bold text-white">{featuredArticle.author.name}</p>
                    <p className="text-slate-400">{featuredArticle.author.role}</p>
                  </div>
                </div>

                <Link
                  href={`/news/${featuredArticle.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-black uppercase text-[var(--primary)] hover:underline"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-4 sm:p-5 shadow-card flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="w-full md:w-auto overflow-x-auto">
          <Tabs
            tabs={CATEGORIES}
            activeTab={activeCategory}
            onChange={setActiveCategory}
            variant="pills"
          />
        </div>

        {/* Search */}
        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news & stories..."
            className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2 text-xs text-[var(--text-main)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)]"
          />
        </div>
      </div>

      {/* News Grid */}
      {displayedArticles.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>

          {/* Load More Button */}
          {visibleCount < filteredArticles.length && (
            <div className="text-center pt-4">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setVisibleCount((prev) => prev + 3)}
              >
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center text-[var(--text-muted)]">
          <Newspaper className="w-8 h-8 text-[var(--primary)] mx-auto mb-2 opacity-80" />
          <p className="text-base font-bold text-[var(--text-main)]">No articles found</p>
          <p className="text-xs mt-1">Try switching categories or clearing search keywords.</p>
        </div>
      )}
    </div>
  );
}
