'use client';

import React, { useState } from 'react';
import { Award, Calendar, CheckCircle2, DollarSign, FileCheck, HelpCircle, ChevronDown, ChevronUp, UserPlus } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { FAQS_DATA } from '@/data/faqs';
import { RegistrationModal } from '@/components/registration/RegistrationModal';

const AGE_GROUPS = [
  { division: 'U7 TIMBITS', birthYears: '2020–2021', fee: '$550', iceTimes: '2x / week (Cross-Ice)', description: 'Grassroots initiation, basic skating agility, and puck fun.', image: 'https://images.unsplash.com/photo-1569517282132-25d22f4573e6?q=80&w=600&auto=format&fit=crop' },
  { division: 'U9 NOVICE', birthYears: '2018–2019', fee: '$750', iceTimes: '2-3x / week (Half-to-Full)', description: 'Skill stations, positional awareness, and transition play.', image: 'https://images.unsplash.com/photo-1580748141549-71748dbe0bdc?q=80&w=600&auto=format&fit=crop' },
  { division: 'U11 ATOM', birthYears: '2016–2017', fee: '$950', iceTimes: '3x / week', description: 'Full-ice competitive league, puck support, special teams intro.', image: 'https://images.unsplash.com/photo-1515703407324-5f753eed2411?q=80&w=600&auto=format&fit=crop' },
  { division: 'U13 PEEWEE', birthYears: '2014–2015', fee: '$1,250', iceTimes: '3-4x / week', description: 'High tempo, checking prep clinics, provincial playdown eligibility.', image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600&auto=format&fit=crop' },
  { division: 'U15 BANTAM', birthYears: '2012–2013', fee: '$1,450', iceTimes: '4x / week', description: 'Full body checking, off-ice strength conditioning, showcase tournaments.', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=600&auto=format&fit=crop' },
  { division: 'U18 MIDGET', birthYears: '2009–2011', fee: '$1,650', iceTimes: '4-5x / week', description: 'Elite junior and collegiate recruitment pathway showcase program.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop' },
  { division: 'U15 FEMALE', birthYears: '2012–2013', fee: '$1,400', iceTimes: '3-4x / week', description: 'Competitive all-female provincial league and skill academy sessions.', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop' },
  { division: 'U18 FEMALE', birthYears: '2009–2011', fee: '$1,600', iceTimes: '4x / week', description: 'Premier female AAA showcase squad competing across Western Canada.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop' },
];

const IMPORTANT_DATES = [
  { date: 'May 1, 2026', title: 'Early Bird Registration Opens', desc: 'Save $100 on all division program registrations.' },
  { date: 'July 15, 2026', title: 'General Registration Deadline', desc: 'Guaranteed spot before division waitlists take effect.' },
  { date: 'August 20, 2026', title: 'Conditioning Camp Starts', desc: 'Optional pre-evaluation prep ice sessions for all age brackets.' },
  { date: 'Sept 5–12, 2026', title: 'Division Tiering & Tryouts', desc: 'Standardized skills evaluations and team draft selections.' },
  { date: 'October 1, 2026', title: 'Regular Season Puck Drop', desc: 'Opening weekend league games and team manager meetings.' },
];

const REQUIRED_DOCS = [
  'Hockey Canada Player Registration & Consent Form',
  'Respect in Sport - Parent Certification Number',
  'Proof of Age (Birth Certificate or Passport for first-time registrants)',
  'Proof of Residency (Utility bill showing local postal code boundary)',
  'Annual Athlete Medical & Concussion Disclosure form',
];

export default function RegistrationPage() {
  const { org } = useTheme();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQS_DATA[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <Breadcrumbs items={[{ label: 'Season Registration' }]} />

      {/* Hero Registration Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-[var(--border-color)] shadow-2xl p-8 sm:p-12 text-center relative">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url('${org.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--secondary)] via-[var(--secondary)]/90 to-transparent" />

        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <Badge variant="accent" size="md">
            {org.season} REGISTRATION OPEN
          </Badge>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Register for the Upcoming {org.season} Season
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Join the {org.name} family. Comprehensive skill development, certified coaching staff, and competitive divisions for athletes of all experience levels.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              variant="primary"
              onClick={() => setIsModalOpen(true)}
              icon={<UserPlus className="w-5 h-5" />}
            >
              Register Now Online
            </Button>
            <Button
              size="lg"
              variant="secondary"
              href="#fees"
            >
              View Division Fees
            </Button>
          </div>
        </div>
      </div>

      {/* Section 1: Age Groups & Program Cards */}
      <div className="space-y-6">
        <SectionHeader
          badge="Division Structure"
          title="Age Groups & Program Tiers"
          subtitle="Determine your player’s age category based on birth year as of December 31, 2026."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {AGE_GROUPS.map((grp) => (
            <div
              key={grp.division}
              className="bg-[var(--surface-card)] border border-[var(--border-color)] hover:border-[var(--primary)] rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Action Photo Header */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img
                    src={grp.image}
                    alt={grp.division}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-card)] via-transparent to-transparent opacity-90" />
                  <div className="absolute top-2.5 left-2.5">
                    <Badge variant="primary" size="sm">
                      {grp.division}
                    </Badge>
                  </div>
                  <div className="absolute top-2.5 right-2.5">
                    <span className="text-xs font-black text-white bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/10">
                      {grp.fee}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <h3 className="text-base font-black uppercase text-[var(--text-main)]">
                    Birth Years: {grp.birthYears}
                  </h3>

                  <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                    {grp.description}
                  </p>

                  <div className="pt-1 text-xs text-[var(--accent)] font-bold">
                    ⏱ Ice: {grp.iceTimes}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-2 rounded-xl bg-[var(--surface-hover)] hover:bg-[var(--primary)] text-xs font-extrabold uppercase text-[var(--text-main)] hover:text-white transition-colors cursor-pointer"
                >
                  Select Program
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Important Dates & Timeline */}
      <div className="space-y-6">
        <SectionHeader
          badge="Season Roadmap"
          title="Important Dates & Key Deadlines"
          subtitle="Keep track of tryout windows, registration cutoffs, and parent orientations."
        />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {IMPORTANT_DATES.map((item, idx) => (
            <div
              key={idx}
              className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-5 shadow-card relative"
            >
              <span className="text-[10px] font-black uppercase tracking-wider text-[var(--primary)] block">
                {item.date}
              </span>
              <h4 className="text-sm font-black uppercase text-[var(--text-main)] mt-1 mb-2">
                {item.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 3: Required Documents & Equipment Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Required Documents */}
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-card space-y-4">
          <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
                Required Documents Checklist
              </h3>
              <p className="text-xs text-[var(--text-muted)]">Upload during online registration</p>
            </div>
          </div>

          <ul className="space-y-3 pt-2 text-xs sm:text-sm text-[var(--text-muted)]">
            {REQUIRED_DOCS.map((doc, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-[var(--text-main)] font-medium">{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* What You Need (Mandatory Gear) */}
        <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl p-6 sm:p-8 shadow-card space-y-4">
          <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
            <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/15 text-[var(--accent)] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-[var(--text-main)]">
                Mandatory Equipment (CSA & BNQ)
              </h3>
              <p className="text-xs text-[var(--text-muted)]">All items required before first on-ice session</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs font-semibold text-[var(--text-main)]">
            <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)]">• CSA Hockey Helmet with Cage</div>
            <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)]">• BNQ Certified Neck Guard</div>
            <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)]">• Shoulder & Chest Pads</div>
            <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)]">• Elbow & Shin Guards</div>
            <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)]">• Hockey Pants & Gloves</div>
            <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border-color)]">• Skates & Composite Stick</div>
          </div>
        </div>
      </div>

      {/* Section 4: FAQ Accordion */}
      <div id="faq" className="space-y-6 pt-4">
        <SectionHeader
          badge="Registration Help"
          title="Frequently Asked Questions"
          subtitle="Answers to common questions regarding fees, boundaries, equipment, and volunteering."
        />

        <div className="space-y-3">
          {FAQS_DATA.map((faq) => {
            const isOpen = openFaq === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--surface-hover)] transition-colors"
                >
                  <span className="font-bold text-sm sm:text-base text-[var(--text-main)]">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[var(--primary)] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border-color)] bg-[var(--surface)]/40">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Registration Flow Modal */}
      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
