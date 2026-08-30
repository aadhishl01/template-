import React from 'react';
import Link from 'next/link';
import { UserPlus, Calendar, Users, HeartHandshake, ArrowRight } from 'lucide-react';

const ACTIONS = [
  {
    title: 'REGISTRATION',
    description: 'Register for the upcoming season, view fees, age groups, and required documents.',
    href: '/registration',
    icon: UserPlus,
    ctaText: 'Register Now',
    image: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'SCHEDULE',
    description: 'Check upcoming games, practices, tournaments, and sync events to your personal calendar.',
    href: '/schedule',
    icon: Calendar,
    ctaText: 'View Calendar',
    image: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'TEAMS',
    description: 'Explore all division squads from U7 Timbits through U18 AAA, coaches, and rosters.',
    href: '/teams',
    icon: Users,
    ctaText: 'Browse Rosters',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop',
  },
  {
    title: 'SPONSORS',
    description: 'Meet our generous corporate and community partners powering our athletes on the ice.',
    href: '/sponsors',
    icon: HeartHandshake,
    ctaText: 'Meet Sponsors',
    image: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?q=80&w=600&auto=format&fit=crop',
  },
];

export function QuickActions() {
  return (
    <section className="relative py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="group relative rounded-2xl overflow-hidden border border-[var(--border-color)] hover:border-[var(--primary)] shadow-card hover:shadow-glow transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-between p-6 min-h-[220px]"
            >
              {/* Background Image with Dark Gradient Overlay */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${action.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--secondary)] via-[var(--secondary)]/90 to-[var(--secondary)]/80" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

              {/* Card top icon */}
              <div className="relative z-10 flex items-center justify-between mb-3">
                <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/20 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white flex items-center justify-center transition-colors duration-200 backdrop-blur-md border border-white/10">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity shadow-glow" />
              </div>

              {/* Title & Description */}
              <div className="relative z-10 space-y-1.5 my-2">
                <h3 className="text-lg font-black uppercase tracking-tight text-white group-hover:text-[var(--primary)] transition-colors">
                  {action.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                  {action.description}
                </p>
              </div>

              {/* CTA Link */}
              <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between text-xs font-black uppercase tracking-wider text-[var(--primary)] group-hover:text-white transition-colors">
                <span>{action.ctaText}</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-200" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
