import React from 'react';
import { NEWS_ARTICLES } from '@/data/news';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { NewsCard } from '@/components/news/NewsCard';

export function LatestNewsSection() {
  const latestArticles = NEWS_ARTICLES.slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <SectionHeader
        badge="Association News"
        title="Latest News & Stories"
        subtitle="Stay up to date with match recaps, tournament results, and community announcements."
        actionText="View All News"
        actionHref="/news"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {latestArticles.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
