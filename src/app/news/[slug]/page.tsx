'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Share2, Tag } from 'lucide-react';
import { NEWS_ARTICLES } from '@/data/news';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { NewsCard } from '@/components/news/NewsCard';

export default function NewsDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const article = NEWS_ARTICLES.find((a) => a.slug === slug || a.id === slug) || NEWS_ARTICLES[0];
  const relatedArticles = NEWS_ARTICLES.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Back link & Breadcrumbs */}
      <div className="flex items-center justify-between">
        <Breadcrumbs
          items={[
            { label: 'News', href: '/news' },
            { label: article.title },
          ]}
        />

        <Link
          href="/news"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--primary)] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to News</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Badge variant="primary" size="sm">
            {article.category}
          </Badge>
          {article.featured && (
            <Badge variant="accent" size="sm">
              Featured
            </Badge>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-[var(--text-main)] leading-tight">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-[var(--border-color)] pb-6 text-xs text-[var(--text-muted)]">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-10 h-10 rounded-full object-cover border border-[var(--border-color)]"
            />
            <div>
              <p className="font-bold text-[var(--text-main)] text-sm">{article.author.name}</p>
              <p className="text-[var(--text-muted)]">{article.author.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[var(--primary)]" />
              {article.publishDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-[var(--border-color)]">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Content */}
      <div className="space-y-5 text-base sm:text-lg text-[var(--text-main)]/90 leading-relaxed font-normal">
        {article.content.map((paragraph, index) => (
          <p key={index} className="leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="pt-6 border-t border-[var(--border-color)] flex flex-wrap items-center gap-2">
          <Tag className="w-4 h-4 text-[var(--primary)] mr-1" />
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-[var(--surface-card)] border border-[var(--border-color)] text-xs font-bold text-[var(--text-muted)]"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Related News */}
      <div className="pt-12 border-t border-[var(--border-color)] space-y-6">
        <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
          Related Articles & Announcements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedArticles.map((rel) => (
            <NewsCard key={rel.id} article={rel} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
