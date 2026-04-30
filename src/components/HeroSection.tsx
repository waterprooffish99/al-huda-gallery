'use client';

/**
 * Hero Section Component
 *
 * Features:
 * - Responsive hero with separate desktop/mobile images
 * - LCP optimization with priority loading
 * - Localized content from i18n
 * - Brand color gradient placeholder
 * - CTA button with brand styling
 */

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';

export default function HeroSection() {
  const { locale } = useLocale();
  const t = translations[locale];

  return (
    <section className="relative w-full h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Hero Image - Desktop */}
      <div className="hidden md:block absolute inset-0">
        {/* Placeholder gradient until actual image is provided */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-100 via-brand-accent-50 to-brand-secondary-100" />
        {/*
        Uncomment when actual hero image is available:
        <Image
          src="/images/hero/hero-desktop.jpg"
          alt={t.heroHeadline}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        */}
      </div>

      {/* Hero Image - Mobile */}
      <div className="block md:hidden absolute inset-0">
        {/* Placeholder gradient until actual image is provided */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary-100 via-brand-accent-50 to-brand-secondary-100" />
        {/*
        Uncomment when actual hero image is available:
        <Image
          src="/images/hero/hero-mobile.jpg"
          alt={t.heroHeadline}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
        */}
      </div>

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-neutral-900/30 to-transparent" />

      {/* Hero Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
              {t.heroHeadline}
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-white/90 mb-8 md:mb-10 leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* CTA Button */}
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-brand-primary-600 hover:bg-brand-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              {t.heroCTA}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-neutral-50 to-transparent" />
    </section>
  );
}
