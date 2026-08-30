'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { User, Lock, Mail, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { Button } from '@/components/ui/Button';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

export default function LoginPage() {
  const { org } = useTheme();
  const [email, setEmail] = useState('parent@example.com');
  const [password, setPassword] = useState('••••••••');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleFillDemo = (type: 'parent' | 'coach') => {
    if (type === 'parent') {
      setEmail('parent.demo@hockeyassociation.ca');
      setPassword('password123');
    } else {
      setEmail('coach.vance@hockeyassociation.ca');
      setPassword('coach1234');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        {/* Header Logo & Title */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[var(--primary)] text-white font-black text-2xl flex items-center justify-center mx-auto shadow-md">
            {org.logoText || org.name.charAt(0)}
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Member Portal Login
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            Access player schedules, team rosters, and registration receipts for {org.name}
          </p>
        </div>

        {!isLoggedIn ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Quick Demo Credentials helper */}
            <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-color)] text-xs space-y-2">
              <span className="text-[10px] font-black uppercase text-[var(--text-muted)] block">
                ⚡ Demo Autofill:
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleFillDemo('parent')}
                  className="flex-1 py-1 rounded bg-[var(--surface-hover)] text-[11px] font-bold text-[var(--text-main)] hover:bg-[var(--primary)] hover:text-white transition-colors cursor-pointer"
                >
                  Parent Account
                </button>
                <button
                  type="button"
                  onClick={() => handleFillDemo('coach')}
                  className="flex-1 py-1 rounded bg-[var(--surface-hover)] text-[11px] font-bold text-[var(--text-main)] hover:bg-[var(--primary)] hover:text-white transition-colors cursor-pointer"
                >
                  Coach Account
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold uppercase text-[var(--text-muted)]">
                  Password
                </label>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Demo password reset link triggered.');
                  }}
                  className="text-[11px] font-bold text-[var(--primary)] hover:underline"
                >
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" size="md" fullWidth>
                Login to Account
              </Button>
            </div>

            {/* Social Logins */}
            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--border-color)]" />
              </div>
              <span className="relative bg-[var(--surface-card)] px-3 text-[10px] font-black uppercase text-[var(--text-muted)]">
                Or Continue With
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setIsLoggedIn(true)}
                className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-bold text-[var(--text-main)] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => setIsLoggedIn(true)}
                className="p-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-xs font-bold text-[var(--text-main)] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Apple</span>
              </button>
            </div>

            <div className="pt-4 text-center text-xs text-[var(--text-muted)]">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="font-bold text-[var(--primary)] hover:underline">
                Create Account
              </Link>
            </div>
          </form>
        ) : (
          /* Logged In Mock State */
          <div className="py-6 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
                Welcome Back!
              </h4>
              <p className="text-xs text-[var(--text-muted)]">
                Logged in as <strong>{email}</strong>
              </p>
            </div>
            <div className="pt-2 space-y-2">
              <Button href="/teams" variant="primary" size="sm" fullWidth>
                View My Team Schedule
              </Button>
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => setIsLoggedIn(false)}
              >
                Log Out
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
