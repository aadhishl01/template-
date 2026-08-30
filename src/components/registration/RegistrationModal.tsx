'use client';

import React, { useState } from 'react';
import { CheckCircle, Award, User, Mail, Phone, Calendar, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/components/layout/ThemeProvider';

export interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const { org } = useTheme();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form mock state
  const [playerName, setPlayerName] = useState('Lucas Miller');
  const [birthYear, setBirthYear] = useState('2013');
  const [division, setDivision] = useState('U13 Peewee AAA ($1,250)');
  const [position, setPosition] = useState('Forward');
  const [parentName, setParentName] = useState('David Miller');
  const [parentEmail, setParentEmail] = useState('david.miller@example.com');
  const [parentPhone, setParentPhone] = useState('(403) 555-0182');
  const [hasAgreed, setHasAgreed] = useState(true);

  const handleReset = () => {
    setStep(1);
    onClose();
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) setStep((s) => (s + 1) as any);
    else if (step === 3) setStep(4); // Success screen
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={`${org.season} Online Registration`}
      subtitle={`Player Enrollment Portal • ${org.name}`}
      maxWidth="lg"
    >
      <div className="space-y-6">
        {/* Progress Tracker */}
        {step < 4 && (
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] border-b border-[var(--border-color)] pb-3">
            <span className={step >= 1 ? 'text-[var(--primary)] font-black' : ''}>
              1. Player Details
            </span>
            <span className="opacity-40">→</span>
            <span className={step >= 2 ? 'text-[var(--primary)] font-black' : ''}>
              2. Guardian Info
            </span>
            <span className="opacity-40">→</span>
            <span className={step >= 3 ? 'text-[var(--primary)] font-black' : ''}>
              3. Review & Submit
            </span>
          </div>
        )}

        {/* Step 1: Player Information */}
        {step === 1 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Player Full Name *
              </label>
              <input
                type="text"
                required
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="e.g. Lucas Miller"
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Birth Year *
                </label>
                <select
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] cursor-pointer"
                >
                  <option value="2020">2020 (U7 Timbits)</option>
                  <option value="2018">2018 (U9 Novice)</option>
                  <option value="2016">2016 (U11 Atom)</option>
                  <option value="2013">2013 (U13 Peewee)</option>
                  <option value="2011">2011 (U15 Bantam)</option>
                  <option value="2008">2008 (U18 Midget)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Primary Position *
                </label>
                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] cursor-pointer"
                >
                  <option value="Forward">Forward (C / W)</option>
                  <option value="Defense">Defenseman (D)</option>
                  <option value="Goalie">Goaltender (G)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Target Division Tier *
              </label>
              <select
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] cursor-pointer"
              >
                <option value="U7 Timbits ($550)">U7 Timbits Initiation ($550)</option>
                <option value="U9 Novice Tier 1 ($750)">U9 Novice Tier 1 ($750)</option>
                <option value="U11 Atom AA ($950)">U11 Atom AA ($950)</option>
                <option value="U13 Peewee AAA ($1,250)">U13 Peewee AAA ($1,250)</option>
                <option value="U15 Bantam AA ($1,450)">U15 Bantam AA ($1,450)</option>
                <option value="U18 Midget AAA ($1,650)">U18 Midget AAA ($1,650)</option>
                <option value="U18 Female AAA ($1,600)">U18 Female AAA ($1,600)</option>
              </select>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4">
              <Button type="button" variant="secondary" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                Next: Guardian Info
              </Button>
            </div>
          </form>
        )}

        {/* Step 2: Guardian Information */}
        {step === 2 && (
          <form onSubmit={handleNext} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Parent / Guardian Name *
              </label>
              <input
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={parentPhone}
                  onChange={(e) => setParentPhone(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] flex items-start gap-2.5">
              <input
                type="checkbox"
                id="consent"
                checked={hasAgreed}
                onChange={(e) => setHasAgreed(e.target.checked)}
                className="mt-1 rounded border-white/20 text-[var(--primary)] focus:ring-0 cursor-pointer"
              />
              <label htmlFor="consent" className="text-xs text-[var(--text-muted)] leading-relaxed cursor-pointer">
                I agree to the Association Code of Conduct, Respect in Sport guidelines, and baseline medical disclosures.
              </label>
            </div>

            <div className="flex items-center justify-between gap-3 pt-4">
              <Button type="button" variant="secondary" size="sm" onClick={() => setStep(1)} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button type="submit" variant="primary" size="sm" disabled={!hasAgreed} icon={<ArrowRight className="w-4 h-4" />} iconPosition="right">
                Next: Review & Submit
              </Button>
            </div>
          </form>
        )}

        {/* Step 3: Review and Mock Submit */}
        {step === 3 && (
          <form onSubmit={handleNext} className="space-y-5">
            <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] space-y-3 text-xs">
              <h4 className="font-extrabold uppercase text-[var(--text-main)] border-b border-[var(--border-color)] pb-2">
                Registration Summary
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Athlete</span>
                  <span className="font-bold text-[var(--text-main)]">{playerName} (b. {birthYear})</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Position</span>
                  <span className="font-bold text-[var(--text-main)]">{position}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Selected Program</span>
                  <span className="font-bold text-[var(--primary)]">{division}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] block">Contact Guardian</span>
                  <span className="font-bold text-[var(--text-main)]">{parentName} ({parentPhone})</span>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300">
              ⚡ <strong>Frontend Demo Mode:</strong> Submitting will demonstrate an instant confirmation state without charging real payment or contacting a backend.
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <Button type="button" variant="secondary" size="sm" onClick={() => setStep(2)} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button type="submit" variant="primary" size="md" icon={<ShieldCheck className="w-4 h-4" />}>
                Complete Mock Registration
              </Button>
            </div>
          </form>
        )}

        {/* Step 4: Success State */}
        {step === 4 && (
          <div className="py-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <h4 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
                Registration Received!
              </h4>
              <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto leading-relaxed">
                Confirmation #<strong>IHA-2026-8942</strong> has been generated for <strong>{playerName}</strong> ({division}). Evaluation skate schedules will be sent to <strong>{parentEmail}</strong>.
              </p>
            </div>

            <div className="pt-4 flex justify-center">
              <Button variant="primary" size="sm" onClick={handleReset}>
                Done & Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
