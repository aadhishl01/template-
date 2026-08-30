'use client';

import React, { useState } from 'react';
import { Palette, X, RotateCcw, Check, Sparkles, Building, Type, Layers } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { THEME_PRESETS } from '@/config/themes';
import { TemplateStyle } from '@/types';

export interface ThemeCustomizerProps {
  isOpen: boolean;
  onClose: () => void;
}

const FONTS_OPTIONS = [
  { label: 'Oswald (Bold Athletic)', value: 'var(--font-oswald)' },
  { label: 'Montserrat (Modern Clean)', value: 'var(--font-montserrat)' },
  { label: 'Bebas Neue (Heavy Display)', value: 'var(--font-bebas)' },
  { label: 'Inter (Versatile Sans)', value: 'var(--font-inter)' },
  { label: 'Poppins (Geometric Clean)', value: 'var(--font-poppins)' },
];

export function ThemeCustomizer({ isOpen, onClose }: ThemeCustomizerProps) {
  const {
    theme,
    org,
    setThemeById,
    setTemplateStyle,
    setPrimaryColor,
    setHeadingFont,
    updateOrg,
    resetDefaults,
  } = useTheme();

  const [orgNameInput, setOrgNameInput] = useState(org.name);
  const [sportInput, setSportInput] = useState(org.sport);
  const [locationInput, setLocationInput] = useState(org.location);

  if (!isOpen) return null;

  const handleSaveOrg = (e: React.FormEvent) => {
    e.preventDefault();
    updateOrg({
      name: orgNameInput,
      sport: sportInput,
      location: locationInput,
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-[var(--surface-card)] border-l border-[var(--border-color)] shadow-2xl flex flex-col z-10 animate-slideLeft">
        {/* Header */}
        <div className="p-5 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--surface)]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[var(--primary)]/15 text-[var(--primary)]">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base uppercase tracking-tight text-[var(--text-main)]">
                Template & Brand Customizer
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                Live configuration preview without code changes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-white hover:bg-[var(--surface-hover)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Section 1: Template Style */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[var(--text-main)] mb-2 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[var(--primary)]" />
              1. Layout & Template Style
            </label>
            <div className="grid grid-cols-3 gap-2 mt-2">
              {(['bold', 'classic', 'minimal'] as TemplateStyle[]).map((style) => (
                <button
                  key={style}
                  onClick={() => setTemplateStyle(style)}
                  className={`p-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all flex flex-col items-center gap-1 cursor-pointer ${
                    theme.templateStyle === style
                      ? 'border-[var(--primary)] bg-[var(--primary)]/15 text-[var(--primary)] shadow-sm'
                      : 'border-[var(--border-color)] bg-[var(--surface-hover)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span className="capitalize">{style}</span>
                  {theme.templateStyle === style && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Preset Themes */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[var(--text-main)] mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[var(--primary)]" />
              2. Association Brand Presets
            </label>
            <div className="space-y-2 mt-2">
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setThemeById(preset.id)}
                  className={`w-full p-3 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                    theme.name === preset.name
                      ? 'border-[var(--primary)] bg-[var(--primary)]/10 shadow-sm'
                      : 'border-[var(--border-color)] bg-[var(--surface)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-1">
                      <div
                        className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: preset.primaryColor }}
                      />
                      <div
                        className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: preset.secondaryColor }}
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-[var(--text-main)]">
                        {preset.name.split('(')[0]}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)]">
                        {preset.primaryColor} • {preset.headingFont.replace('var(--font-', '').replace(')', '')}
                      </p>
                    </div>
                  </div>
                  {theme.name === preset.name && (
                    <Check className="w-4 h-4 text-[var(--primary)] shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Custom Color Picker */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[var(--text-main)] mb-2 block">
              3. Custom Primary Color
            </label>
            <div className="flex items-center gap-3 p-3 bg-[var(--surface)] border border-[var(--border-color)] rounded-xl mt-2">
              <input
                type="color"
                value={theme.primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
              />
              <div className="flex-1">
                <p className="text-xs font-mono font-bold text-[var(--text-main)]">
                  {theme.primaryColor.toUpperCase()}
                </p>
                <p className="text-[10px] text-[var(--text-muted)]">
                  Applies instantly across buttons, active states, and borders
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Heading Typography */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[var(--text-main)] mb-2 flex items-center gap-1.5">
              <Type className="w-4 h-4 text-[var(--primary)]" />
              4. Heading Typography
            </label>
            <div className="space-y-1.5 mt-2">
              {FONTS_OPTIONS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setHeadingFont(f.value)}
                  className={`w-full p-2.5 rounded-lg border text-left text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                    theme.headingFont === f.value
                      ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--primary)]'
                      : 'border-[var(--border-color)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span>{f.label}</span>
                  {theme.headingFont === f.value && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Section 5: Live Organization Info Testing */}
          <div>
            <label className="text-xs font-black uppercase tracking-widest text-[var(--text-main)] mb-2 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-[var(--primary)]" />
              5. Test Organization Info
            </label>
            <form onSubmit={handleSaveOrg} className="space-y-3 mt-2">
              <div>
                <label className="text-[10px] font-bold uppercase text-[var(--text-muted)] block mb-1">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={orgNameInput}
                  onChange={(e) => setOrgNameInput(e.target.value)}
                  className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-[var(--text-muted)] block mb-1">
                    Sport
                  </label>
                  <input
                    type="text"
                    value={sportInput}
                    onChange={(e) => setSportInput(e.target.value)}
                    className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-[var(--text-muted)] block mb-1">
                    City, Province/State
                  </label>
                  <input
                    type="text"
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-lg px-3 py-2 text-xs text-[var(--text-main)] focus:outline-none focus:border-[var(--primary)]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold uppercase rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                Apply Organization Updates
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border-color)] bg-[var(--surface)] flex items-center justify-between">
          <button
            onClick={resetDefaults}
            className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[var(--surface-hover)] hover:bg-white/10 text-xs font-bold uppercase text-[var(--text-main)] cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
