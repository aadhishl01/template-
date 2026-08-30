'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { User, Lock, Mail, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { useTheme } from '@/components/layout/ThemeProvider';
import { Button } from '@/components/ui/Button';

export default function RegisterPage() {
  const { org } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isCreated, setIsCreated] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please verify.');
      return;
    }
    setErrorMessage('');
    setIsCreated(true);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[var(--primary)] text-white font-black text-2xl flex items-center justify-center mx-auto shadow-md">
            {org.logoText || org.name.charAt(0)}
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
            Create Member Account
          </h1>
          <p className="text-xs text-[var(--text-muted)]">
            Register for a family account to manage player enrollments in {org.name}
          </p>
        </div>

        {!isCreated ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-semibold">
                {errorMessage}
              </div>
            )}

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Parent / Guardian Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. sarah@example.com"
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
            </div>

            <div className="pt-2">
              <Button type="submit" variant="primary" size="md" fullWidth>
                Create Account
              </Button>
            </div>

            <div className="pt-4 text-center text-xs text-[var(--text-muted)]">
              Already have an account?{' '}
              <Link href="/login" className="font-bold text-[var(--primary)] hover:underline">
                Login Here
              </Link>
            </div>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
                Account Created!
              </h4>
              <p className="text-xs text-[var(--text-muted)]">
                Welcome to {org.name}, <strong>{name}</strong>! Your family account is ready.
              </p>
            </div>
            <div className="pt-2">
              <Button href="/registration" variant="primary" size="sm" fullWidth>
                Proceed to Season Registration
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
