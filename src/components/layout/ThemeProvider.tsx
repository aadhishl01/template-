'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeConfig, OrganizationConfig, TemplateStyle } from '@/types';
import { THEME_PRESETS, DEFAULT_THEME, getThemeVariables } from '@/config/themes';
import { siteConfig } from '@/config/siteConfig';

interface ThemeContextType {
  theme: ThemeConfig;
  org: OrganizationConfig;
  setTheme: (theme: ThemeConfig) => void;
  setThemeById: (presetId: string) => void;
  setTemplateStyle: (style: TemplateStyle) => void;
  setPrimaryColor: (color: string) => void;
  setHeadingFont: (font: string) => void;
  setBodyFont: (font: string) => void;
  updateOrg: (partial: Partial<OrganizationConfig>) => void;
  resetDefaults: () => void;
  isPreviewMode: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeConfig>(DEFAULT_THEME);
  const [org, setOrgState] = useState<OrganizationConfig>(siteConfig.organization);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Apply CSS variables on DOM whenever theme changes
  useEffect(() => {
    const root = document.documentElement;
    const vars = getThemeVariables(theme);
    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    if (theme.templateStyle === 'minimal') {
      root.classList.add('theme-minimal');
      root.classList.remove('theme-bold', 'theme-classic');
    } else if (theme.templateStyle === 'classic') {
      root.classList.add('theme-classic');
      root.classList.remove('theme-bold', 'theme-minimal');
    } else {
      root.classList.add('theme-bold');
      root.classList.remove('theme-classic', 'theme-minimal');
    }
  }, [theme]);

  // Read URL query parameters on initial load (e.g. ?template=bold&color=%23C2272D&name=Hockey-canada&sports=ice+hockey)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const params = new URLSearchParams(window.location.search);
      const queryTemplate = params.get('template');
      const queryColor = params.get('color');
      const queryName = params.get('name');
      const querySport = params.get('sports') || params.get('sport');
      const queryFont = params.get('font');

      const isPreview = window.location.pathname.startsWith('/preview') || params.has('template') || params.has('color');
      setIsPreviewMode(isPreview);

      if (queryTemplate || queryColor || queryName || querySport || queryFont) {
        setThemeState((prev) => {
          const style: TemplateStyle =
            queryTemplate === 'minimal' ? 'minimal' : queryTemplate === 'classic' ? 'classic' : 'bold';
          const primary = queryColor ? decodeURIComponent(queryColor) : prev.primaryColor;
          
          return {
            ...prev,
            primaryColor: primary,
            primaryHover: primary,
            templateStyle: style,
            headingFont: queryFont === 'montserrat' ? 'var(--font-montserrat)' :
                         queryFont === 'bebas' ? 'var(--font-bebas)' :
                         queryFont === 'inter' ? 'var(--font-inter)' : prev.headingFont,
          };
        });

        if (queryName || querySport) {
          setOrgState((prev) => ({
            ...prev,
            name: queryName ? decodeURIComponent(queryName) : prev.name,
            shortName: queryName ? decodeURIComponent(queryName).substring(0, 4).toUpperCase() : prev.shortName,
            logoText: queryName ? decodeURIComponent(queryName).charAt(0).toUpperCase() : prev.logoText,
            sport: querySport ? decodeURIComponent(querySport) : prev.sport,
          }));
        }
      }
    } catch (e) {
      console.error('Error parsing URL params for theme config:', e);
    }
  }, []);

  const setTheme = (newTheme: ThemeConfig) => {
    setThemeState(newTheme);
  };

  const setThemeById = (presetId: string) => {
    const found = THEME_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setThemeState(found);
    }
  };

  const setTemplateStyle = (style: TemplateStyle) => {
    setThemeState((prev) => {
      const isMin = style === 'minimal';
      return {
        ...prev,
        templateStyle: style,
        bgMain: isMin ? '#F8FAFC' : '#081220',
        surface: isMin ? '#FFFFFF' : '#0E223D',
        surfaceCard: isMin ? '#FFFFFF' : '#132C4F',
        surfaceHover: isMin ? '#F1F5F9' : '#1B3A64',
        textMain: isMin ? '#0F172A' : '#F8FAFC',
        textMuted: isMin ? '#64748B' : '#94A3B8',
        borderColor: isMin ? '#E2E8F0' : 'rgba(255, 255, 255, 0.1)',
      };
    });
  };

  const setPrimaryColor = (color: string) => {
    setThemeState((prev) => ({
      ...prev,
      primaryColor: color,
      primaryHover: color,
      primaryLight: `${color}22`,
    }));
  };

  const setHeadingFont = (fontVariable: string) => {
    setThemeState((prev) => ({
      ...prev,
      headingFont: fontVariable,
    }));
  };

  const setBodyFont = (fontVariable: string) => {
    setThemeState((prev) => ({
      ...prev,
      bodyFont: fontVariable,
    }));
  };

  const updateOrg = (partial: Partial<OrganizationConfig>) => {
    setOrgState((prev) => ({
      ...prev,
      ...partial,
      logoText: partial.name ? partial.name.charAt(0).toUpperCase() : prev.logoText,
    }));
  };

  const resetDefaults = () => {
    setThemeState(DEFAULT_THEME);
    setOrgState(siteConfig.organization);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        org,
        setTheme,
        setThemeById,
        setTemplateStyle,
        setPrimaryColor,
        setHeadingFont,
        setBodyFont,
        updateOrg,
        resetDefaults,
        isPreviewMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
