'use client';

import React, { useState } from 'react';
import { Palette, Layers, Eye, RefreshCw, X, ChevronDown } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { THEME_PRESETS } from '@/config/themes';
import { TemplateStyle } from '@/types';

export function PreviewBanner() {
  const { theme, org, setTemplateStyle, setPrimaryColor, setThemeById, resetDefaults, isPreviewMode } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const [colorDropdown, setColorDropdown] = useState(false);

  // Show banner if preview mode is active or user hasn't closed it
  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-slate-900 via-[var(--secondary)] to-slate-900 border-b-2 border-[var(--primary)] text-white text-xs py-2 px-3 sm:px-4 z-40 sticky top-0 shadow-lg">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* Left: Indicator */}
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--primary)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--primary)]"></span>
          </span>
          <span className="font-extrabold uppercase tracking-wider text-[var(--accent)]">
            PREVIEW MODE
          </span>
          <span className="hidden md:inline-block text-slate-400">|</span>
          <span className="hidden md:inline-block font-semibold text-slate-200">
            {org.name} ({org.sport})
          </span>
        </div>

        {/* Middle: Quick style switchers */}
        <div className="flex items-center gap-2">
          {/* Template Style Toggle */}
          <div className="flex items-center bg-black/40 rounded-lg p-0.5 border border-white/10">
            {(['bold', 'classic', 'minimal'] as TemplateStyle[]).map((style) => (
              <button
                key={style}
                onClick={() => setTemplateStyle(style)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase transition-all cursor-pointer ${
                  theme.templateStyle === style
                    ? 'bg-[var(--primary)] text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          {/* Quick Color Presets */}
          <div className="relative">
            <button
              onClick={() => setColorDropdown(!colorDropdown)}
              className="flex items-center gap-1.5 bg-black/40 hover:bg-black/60 px-2.5 py-1 rounded-lg border border-white/10 text-[11px] font-bold uppercase text-slate-200 cursor-pointer"
            >
              <div
                className="w-3 h-3 rounded-full border border-white/40"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <span className="hidden sm:inline">Color</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {colorDropdown && (
              <div className="absolute right-0 mt-1 w-52 bg-slate-900 border border-white/15 rounded-xl shadow-2xl p-2 z-50 animate-fadeIn">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
                  Preset Brands
                </p>
                <div className="space-y-1">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => {
                        setThemeById(preset.id);
                        setColorDropdown(false);
                      }}
                      className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-xs hover:bg-white/10 text-slate-200 cursor-pointer"
                    >
                      <div
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/20"
                        style={{ backgroundColor: preset.primaryColor }}
                      />
                      <span className="truncate">{preset.name.split('(')[0]}</span>
                    </button>
                  ))}
                </div>
                <div className="pt-2 border-t border-white/10 mt-1">
                  <label className="text-[10px] font-bold uppercase text-slate-400 px-2 block mb-1">
                    Custom Hex Color
                  </label>
                  <div className="flex items-center gap-2 px-2">
                    <input
                      type="color"
                      value={theme.primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="w-6 h-6 rounded border-0 cursor-pointer bg-transparent"
                    />
                    <span className="font-mono text-xs text-slate-300">{theme.primaryColor}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Reset button */}
          <button
            onClick={resetDefaults}
            title="Reset to default template"
            className="p-1 rounded bg-black/40 hover:bg-black/60 text-slate-400 hover:text-white border border-white/10 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Close banner */}
        <button
          onClick={() => setIsVisible(false)}
          className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/10 cursor-pointer"
          title="Dismiss preview banner"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
