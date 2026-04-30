'use client';

/**
 * Language Switcher Component
 *
 * Dropdown menu for switching between English, Urdu, Arabic, and Persian
 * Supports RTL layout for right-to-left languages
 */

import { useState, useRef, useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { locales, translations } from '@/lib/i18n';

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLocale = locales.find(l => l.code === locale) || locales[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-neutral-200 hover:border-brand-primary-300 transition-colors"
        aria-label={translations[locale].selectLanguage}
      >
        <span className="text-lg">{currentLocale.flag}</span>
        <span className="text-sm font-medium text-neutral-700 hidden sm:inline">
          {currentLocale.nativeName}
        </span>
        <svg
          className={`w-4 h-4 text-neutral-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-lg border border-neutral-200 py-2 min-w-[180px] z-50">
          {locales.map((loc) => (
            <button
              key={loc.code}
              onClick={() => {
                setLocale(loc.code);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-brand-primary-50 transition-colors ${
                locale === loc.code ? 'bg-brand-primary-50 text-brand-primary-700' : 'text-neutral-700'
              }`}
            >
              <span className="text-lg">{loc.flag}</span>
              <div className="flex flex-col items-start">
                <span className="text-sm font-medium">{loc.nativeName}</span>
                <span className="text-xs text-neutral-500">{loc.name}</span>
              </div>
              {locale === loc.code && (
                <svg className="w-4 h-4 ml-auto text-brand-primary-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
