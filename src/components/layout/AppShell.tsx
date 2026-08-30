'use client';

import React, { useState, ReactNode } from 'react';
import { Palette } from 'lucide-react';
import { Header } from './Header';
import { TopBar } from './TopBar';
import { Footer } from './Footer';
import { ThemeCustomizer } from './ThemeCustomizer';

export function AppShell({ children }: { children: ReactNode }) {
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-200">
      <TopBar />
      <Header onOpenCustomizer={() => setIsCustomizerOpen(true)} />

      <main className="flex-1 w-full">{children}</main>

      <Footer />

      {/* Floating Theme Customizer Button */}
      <button
        onClick={() => setIsCustomizerOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[var(--primary)] text-white shadow-glow hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center cursor-pointer group"
        title="Customize Theme & Branding"
        aria-label="Customize Theme"
      >
        <Palette className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </button>

      {/* Theme Customizer Drawer */}
      <ThemeCustomizer
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
      />
    </div>
  );
}
