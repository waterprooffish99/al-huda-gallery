'use client';

/**
 * Header Component with Navigation
 *
 * Features:
 * - Responsive sticky header
 * - Logo with Next.js Image optimization
 * - Navigation menu (desktop)
 * - Mobile hamburger menu
 * - Language switcher
 * - RTL support
 */

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';
import LanguageSwitcher from './LanguageSwitcher';
import SearchBar from './SearchBar';

export default function Header() {
  const { locale, dir } = useLocale();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[locale];

  const navLinks = [
    { href: '/', label: t.home },
    { href: '/collections', label: t.collections },
    { href: '/about', label: t.about },
    { href: '/contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-neutral-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo - Left for LTR, Right for RTL */}
          <Link
            href="/"
            className={`flex items-center gap-3 ${dir === 'rtl' ? 'order-3' : 'order-1'}`}
            aria-label={t.logoAlt}
          >
            <div className="relative w-12 h-12 md:w-14 md:h-14">
              <Image
                src="/images/logo.png"
                alt={t.logoAlt}
                fill
                sizes="(max-width: 768px) 48px, 56px"
                className="object-contain"
                priority
                quality={90}
              />
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="text-lg md:text-xl font-bold text-brand-primary-700 leading-tight">
                {t.brandName}
              </span>
              <span className="text-xs text-brand-secondary-600 font-medium">
                {t.brandTagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Center */}
          <nav className="hidden md:flex items-center gap-8 order-2 flex-1 max-w-md">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-neutral-700 hover:text-brand-primary-600 font-medium transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Search Bar - Center on desktop, below nav on mobile */}
          <div className="hidden md:block order-3 flex-1 max-w-md mx-8">
            <SearchBar />
          </div>

          {/* Right Side - Language Switcher & Mobile Menu */}
          <div className={`flex items-center gap-3 ${dir === 'rtl' ? 'order-1' : 'order-4'}`}>
            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-neutral-100 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-neutral-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Search Bar - Appears on mobile when menu is closed */}
          <div className="md:hidden w-full mt-4 pb-4 order-5">
            <SearchBar />
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-neutral-200">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-neutral-700 hover:bg-brand-primary-50 hover:text-brand-primary-700 font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
