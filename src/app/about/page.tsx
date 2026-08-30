'use client';

import React from 'react';
import Link from 'next/link';
import { Target, Compass, Heart, History, Users, Shield, Building2, Sparkles, Award } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';

const TIMELINE = [
  { year: '1984', title: 'Association Founded', desc: 'Established with 4 community house league teams and a dedication to grassroots youth recreation.' },
  { year: '1996', title: 'First Competitive AA Banner', desc: 'The U15 Bantam squad captures the association’s inaugural provincial championship title.' },
  { year: '2008', title: 'Female Hockey Division Launch', desc: 'Introduced dedicated female U11–U18 teams, now among the top competitive female programs in the province.' },
  { year: '2016', title: 'Olympic Community Arena Modernization', desc: 'Completed a multi-million-dollar multi-pad renovation adding modern synthetic shooting lanes and fitness center.' },
  { year: '2026', title: 'Over 600 Active Athletes', desc: 'Celebrating over four decades of athletic excellence, character building, and community service.' },
];

const VALUES = [
  { title: 'INTEGRITY & RESPECT', desc: 'Exhibiting sportsmanship on and off the ice, treating referees, opponents, and coaches with dignity.', icon: Shield },
  { title: 'PLAYER DEVELOPMENT', desc: 'Prioritizing long-term athletic growth, skill mastery, and tactical intelligence over short-term scoreboards.', icon: Target },
  { title: 'TEAMWORK & COMMUNITY', desc: 'Fostering deep camaraderie, volunteer engagement, and an inclusive family environment for all backgrounds.', icon: Heart },
  { title: 'EXCELLENCE & PASSION', desc: 'Instilling work ethic, resilience, and an enduring love for the game that athletes carry for life.', icon: Sparkles },
];

const FACILITIES = [
  { name: 'Olympic Community Arena (Main Bowl)', rinks: '2 NHL-Size Ice Sheets', features: 'Seating for 1,200 spectators, team locker rooms, heated viewing gallery, and pro shop.', image: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=600&auto=format&fit=crop' },
  { name: 'East Sports Complex', rinks: '1 Olympic Ice Sheet + Synthetic Ice', features: 'High-tempo skill development pad, goalie crease training nets, and dryland sprint tracks.', image: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=600&auto=format&fit=crop' },
  { name: 'West Community Twin Arenas', rinks: '2 Community Sheets', features: 'Dedicated initiation cross-ice divider boards, meeting rooms, and skate sharpening clinic.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop' },
];

export default function AboutPage() {
  const { org } = useTheme();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14">
      <Breadcrumbs items={[{ label: 'About Us' }]} />

      {/* Hero Header */}
      <div className="space-y-4 max-w-3xl">
        <SectionHeader
          badge="About the Association"
          title={`Who We Are & What We Stand For`}
          subtitle={`Since ${org.establishedYear}, the ${org.name} has been dedicated to cultivating champions in sports and in life.`}
        />
      </div>

      {/* Mission, Vision, Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Our Mission
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            To provide every youth athlete with a safe, inclusive, and challenging environment to develop hockey skills, character, teamwork, and athletic confidence.
          </p>
        </div>

        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Our Vision
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            To be recognized nationally as a premier minor hockey organization known for coaching excellence, player retention, and progressive long-term athletic development.
          </p>
        </div>

        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-card space-y-3">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Our Philosophy
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            Skill mastery before systems. Equal opportunity at initiation tiers, with structured competitive pathways for elite athletes seeking junior and collegiate advancement.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-6">
        <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)] border-l-4 border-[var(--primary)] pl-3">
          Our Core Values
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-card space-y-2"
              >
                <Icon className="w-6 h-6 text-[var(--primary)] mb-2" />
                <h4 className="text-sm font-black uppercase text-[var(--text-main)]">
                  {val.title}
                </h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {val.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* History Timeline */}
      <div className="space-y-6">
        <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)] border-l-4 border-[var(--primary)] pl-3">
          Association History & Milestones
        </h3>

        <div className="relative border-l-2 border-[var(--primary)]/40 ml-4 space-y-8 py-2">
          {TIMELINE.map((item, i) => (
            <div key={i} className="relative pl-8 group">
              {/* Timeline circle dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[var(--surface)] border-2 border-[var(--primary)] group-hover:bg-[var(--primary)] transition-colors" />

              <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-5 shadow-card max-w-2xl">
                <span className="text-xs font-black uppercase tracking-widest text-[var(--primary)]">
                  {item.year}
                </span>
                <h4 className="text-base font-black uppercase text-[var(--text-main)] mt-0.5 mb-1">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Facilities Section */}
      <div className="space-y-6">
        <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)] border-l-4 border-[var(--primary)] pl-3">
          Our Arenas & Facilities
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FACILITIES.map((fac) => (
            <div
              key={fac.name}
              className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={fac.image}
                  alt={fac.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2">
                <h4 className="text-base font-black uppercase text-[var(--text-main)]">
                  {fac.name}
                </h4>
                <p className="text-xs font-bold text-[var(--primary)]">{fac.rinks}</p>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {fac.features}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff & Contact Quick Links */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-3xl p-8 text-center space-y-4">
        <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
          Meet the People Behind {org.name}
        </h3>
        <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-xl mx-auto">
          Our volunteer board of directors, head coaches, team managers, and certified athletic trainers make everything possible.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Button href="/staff" variant="primary" size="md">
            View Staff & Board
          </Button>
          <Button href="/contact" variant="secondary" size="md">
            Contact Association
          </Button>
        </div>
      </div>
    </div>
  );
}
