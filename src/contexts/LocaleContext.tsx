'use client';

/**
 * Locale Context Provider
 *
 * Manages the current locale state and provides locale switching functionality
 * Supports RTL (Right-to-Left) for Urdu, Arabic, and Persian
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Locale, defaultLocale, isRTL } from '@/lib/i18n';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: 'ltr' | 'rtl';
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [dir, setDir] = useState<'ltr' | 'rtl'>('ltr');

  // Load locale from localStorage on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem('locale') as Locale;
    if (savedLocale && ['en', 'ur', 'ar', 'fa'].includes(savedLocale)) {
      setLocaleState(savedLocale);
      setDir(isRTL(savedLocale) ? 'rtl' : 'ltr');
    }
  }, []);

  // Update dir and save to localStorage when locale changes
  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale);
    setDir(isRTL(newLocale) ? 'rtl' : 'ltr');
    localStorage.setItem('locale', newLocale);

    // Update document direction
    document.documentElement.dir = isRTL(newLocale) ? 'rtl' : 'ltr';
    document.documentElement.lang = newLocale;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, dir }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
