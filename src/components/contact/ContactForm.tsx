'use client';

import React, { useState } from 'react';
import { Send, CheckCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'General Inquiries',
    subject: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      department: 'General Inquiries',
      subject: '',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <div className="bg-[var(--surface-card)] border border-[var(--border-color)] rounded-3xl p-6 sm:p-8 shadow-card">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border-b border-[var(--border-color)] pb-4 mb-4">
            <h3 className="text-xl font-black uppercase tracking-tight text-[var(--text-main)]">
              Send Us a Message
            </h3>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Fill out the form below and our staff will respond within 1–2 business days.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Mike Henderson"
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. mike@example.com"
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Department / Inquiry Topic *
              </label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] cursor-pointer"
              >
                <option value="General Inquiries">General Inquiries</option>
                <option value="Registration & Fees">Registration & Fees</option>
                <option value="Coaching & Tryouts">Coaching & Tryouts</option>
                <option value="Sponsorship & Partnerships">Sponsorship & Partnerships</option>
                <option value="Referees & Timekeepers">Referees & Timekeepers</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
                Subject Line *
              </label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Brief summary of your inquiry"
                className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-[var(--text-muted)] block mb-1">
              Message *
            </label>
            <textarea
              rows={4}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="How can we assist you today?"
              className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)] resize-none"
            />
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              icon={<Send className="w-4 h-4" />}
            >
              Send Message
            </Button>
          </div>
        </form>
      ) : (
        /* Frontend Success State */
        <div className="py-10 text-center space-y-4 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h4 className="text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">
              Message Successfully Sent!
            </h4>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md mx-auto leading-relaxed">
              Thank you, <strong>{formData.name || 'Friend'}</strong>. Your inquiry has been routed to our <strong>{formData.department}</strong> coordinator. We will reply to <strong>{formData.email}</strong> shortly.
            </p>
          </div>

          <div className="pt-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleReset}
              icon={<RotateCcw className="w-3.5 h-3.5" />}
            >
              Send Another Message
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
