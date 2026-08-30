'use client';

import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, HelpCircle, Shield, Award } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ContactForm } from '@/components/contact/ContactForm';

const DEPARTMENTS_CONTACT = [
  { title: 'General Inquiries', email: 'info@hockeyassociation.ca', phone: '(403) 555-0199', desc: 'Questions regarding scheduling, arenas, or general information.' },
  { title: 'Player Registration', email: 'registrar@hockeyassociation.ca', phone: '(403) 555-0102', desc: 'Payment plans, division transfers, and boundary verification.' },
  { title: 'Coaching & Tryouts', email: 'coaching@hockeyassociation.ca', phone: '(403) 555-0145', desc: 'Tryout schedules, evaluation scores, and coaching certifications.' },
  { title: 'Sponsorship & Partners', email: 'sponsors@hockeyassociation.ca', phone: '(403) 555-0188', desc: 'Corporate packages, dasher board ads, and tournament branding.' },
];

export default function ContactPage() {
  const { org } = useTheme();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <SectionHeader
        badge="Get in Touch"
        title="Contact & Association Directory"
        subtitle="Have questions about the season, registration, or coaching? Reach out to our dedicated executive team."
      />

      {/* 4 Department Inquiry Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {DEPARTMENTS_CONTACT.map((dept) => (
          <div
            key={dept.title}
            className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl p-6 shadow-card hover:shadow-glow transition-all duration-300 space-y-3"
          >
            <h3 className="text-base font-black uppercase tracking-tight text-[var(--text-main)]">
              {dept.title}
            </h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {dept.desc}
            </p>
            <div className="pt-3 border-t border-[var(--border-color)] space-y-1.5 text-xs">
              <a
                href={`mailto:${dept.email}`}
                className="flex items-center gap-2 text-[var(--primary)] hover:underline font-bold truncate"
              >
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{dept.email}</span>
              </a>
              <div className="flex items-center gap-2 text-[var(--text-muted)]">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>{dept.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Form & Location Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        {/* Right: Office Hours, Address & Map Mock */}
        <div className="lg:col-span-5 space-y-6">
          {/* Office Metadata Card */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-3xl p-6 sm:p-8 shadow-card space-y-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)] border-b border-[var(--border-color)] pb-3">
              Association Office
            </h3>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                    Headquarters Address
                  </span>
                  <p className="font-bold text-[var(--text-main)] mt-0.5">{org.address}</p>
                  <p className="text-xs text-[var(--text-muted)]">Olympic Community Arena - North Wing Office</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                    Office Hours
                  </span>
                  <p className="font-bold text-[var(--text-main)] mt-0.5">{org.officeHours}</p>
                  <p className="text-xs text-[var(--text-muted)]">Weekend hours during tournament events</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                    Direct Phone Line
                  </span>
                  <p className="font-bold text-[var(--text-main)] mt-0.5">{org.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Visual Mock */}
          <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-3xl p-6 shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-black uppercase tracking-tight text-[var(--text-main)]">
                Arena & Office Location
              </h4>
              <span className="text-[10px] font-bold uppercase text-[var(--primary)]">
                {org.location}
              </span>
            </div>

            {/* Stylized arena rink map representation with photo */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-900 border border-[var(--border-color)] flex items-center justify-center text-center p-4 group">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=600&auto=format&fit=crop')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/60" />
              <div className="relative z-10 space-y-2">
                <div className="w-11 h-11 rounded-full bg-[var(--primary)] text-white flex items-center justify-center mx-auto shadow-glow border border-white/20">
                  <MapPin className="w-5 h-5" />
                </div>
                <p className="text-sm font-black uppercase text-white">{org.homeArena}</p>
                <p className="text-xs text-slate-300 max-w-xs mx-auto">{org.address}</p>
                <span className="inline-block text-[10px] font-bold uppercase text-[var(--accent)] pt-1">
                  Main Arena & Operations Office
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
