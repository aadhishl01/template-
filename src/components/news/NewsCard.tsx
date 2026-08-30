import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { NewsArticle } from '@/types';
import { Badge } from '@/components/ui/Badge';

export function NewsCard({
  article,
  compact = false,
}: {
  article: NewsArticle;
  compact?: boolean;
}) {
  return (
    <article className="group bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* News Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <Badge variant="primary" size="sm">
              {article.category}
            </Badge>
          </div>
          {article.featured && (
            <div className="absolute top-3 right-3">
              <Badge variant="accent" size="sm">
                Featured
              </Badge>
            </div>
          )}
        </div>

        {/* Content Details */}
        <div className="p-5 sm:p-6 space-y-3">
          {/* Date and Read Time */}
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[var(--primary)]" />
              {article.publishDate}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-[var(--text-main)] group-hover:text-[var(--primary)] transition-colors line-clamp-2">
            <Link href={`/news/${article.slug}`}>
              {article.title}
            </Link>
          </h3>

          {/* Summary */}
          <p className="text-xs sm:text-sm text-[var(--text-muted)] line-clamp-2 leading-relaxed">
            {article.summary}
          </p>
        </div>
      </div>

      {/* Card Footer: Author & Read More */}
      <div className="p-5 sm:p-6 pt-0 border-t border-transparent flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img
            src={article.author.avatar}
            alt={article.author.name}
            className="w-7 h-7 rounded-full object-cover border border-[var(--border-color)]"
          />
          <span className="text-xs font-bold text-[var(--text-muted)] truncate max-w-[120px]">
            {article.author.name}
          </span>
        </div>

        <Link
          href={`/news/${article.slug}`}
          className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors group-hover:translate-x-1 duration-200"
        >
          <span>Read More</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
