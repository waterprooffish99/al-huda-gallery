'use client';

/**
 * Latest Collection Section Component
 *
 * Features:
 * - Responsive grid layout (1-2-3-4 columns)
 * - Product cards with hover effects
 * - Localized content from i18n
 * - Brand color accents
 * - Placeholder images with gradient
 */

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';

interface DressCard {
  id: number;
  title: string;
  image: string;
}

export default function LatestCollection() {
  const { locale } = useLocale();
  const t = translations[locale];

  // Featured dresses - will be replaced with actual data from API
  const dresses: DressCard[] = [
    { id: 1, title: t.featuredDress1, image: '/images/dresses/dress-1.jpg' },
    { id: 2, title: t.featuredDress2, image: '/images/dresses/dress-2.jpg' },
    { id: 3, title: t.featuredDress3, image: '/images/dresses/dress-3.jpg' },
    { id: 4, title: t.featuredDress4, image: '/images/dresses/dress-4.jpg' },
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-brand-primary-700 mb-4">
            {t.latestCollectionHeading}
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto">
            {t.latestCollectionSubtitle}
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {dresses.map((dress) => (
            <Link
              key={dress.id}
              href={`/collections/${dress.id}`}
              className="group"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-brand-primary-300">
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-brand-primary-50 via-neutral-50 to-brand-secondary-50">
                  {/* Placeholder gradient - replace with actual images */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-brand-primary-100 flex items-center justify-center">
                        <svg className="w-8 h-8 text-brand-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-sm text-neutral-500">Image Coming Soon</p>
                    </div>
                  </div>
                  {/*
                  Uncomment when actual dress images are available:
                  <Image
                    src={dress.image}
                    alt={dress.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  */}
                </div>

                {/* Card Content */}
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-semibold text-neutral-800 mb-2 group-hover:text-brand-primary-600 transition-colors">
                    {dress.title}
                  </h3>
                  <div className="flex items-center text-brand-secondary-600 font-medium">
                    <span className="text-sm">{t.viewCollection}</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 md:mt-16">
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 bg-brand-secondary-600 hover:bg-brand-secondary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            {t.viewCollection}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
