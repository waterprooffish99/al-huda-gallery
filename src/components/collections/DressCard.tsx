'use client';

/**
 * DressCard Component
 *
 * Displays a single dress card with image, title, category, colors, and trending badge.
 * Now uses optimized Cloudinary images for improved performance.
 * Matches styling from LatestCollection component for consistency.
 */

import Image from 'next/image';
import Link from 'next/link';
import { Dress, Locale } from '@/types/dress';
import { getOptimizedImage } from '@/lib/cloudinary';
import FavoriteButton from '@/components/FavoriteButton';

interface DressCardProps {
  dress: Dress;
  locale: Locale;
}

export default function DressCard({ dress, locale }: DressCardProps) {
  return (
    <Link href={`/collections/${dress.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-brand-primary-300">
        {/* Image Container - Photography Standard: 3:4 Portrait (1080x1350) */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-brand-primary-50 via-neutral-50 to-brand-secondary-50">
          {/* Trending Badge - Show only if demand_score >= 8 */}
          {dress.demand_score >= 8 && (
            <div className="absolute top-2 left-2 z-10 bg-brand-accent-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Trending
            </div>
          )}

          {/* Favorite Button - Positioned elegantly in top-right corner */}
          <div className="absolute top-2 right-2 z-10">
            <FavoriteButton dressId={dress.id} />
          </div>

          {/* Optimized Cloudinary Image - Portrait (3:4) */}
          {dress.images && dress.images.length > 0 && (
            <Image
              src={getOptimizedImage(dress.images[0], 'portrait')} // Use first image from the array with portrait optimization
              alt={dress.title[locale]}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              priority={false}
            />
          )}

          {/* Fallback gradient when image is loading or unavailable */}
          {!dress.images || dress.images.length === 0 ? (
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
          ) : null}
        </div>

        {/* Card Content */}
        <div className="p-4 md:p-6">
          <h3 className="text-lg md:text-xl font-semibold text-neutral-800 mb-2 group-hover:text-brand-primary-600 transition-colors">
            {dress.title[locale]}
          </h3>

          {/* Color Indicators */}
          <div className="flex gap-2 mb-3">
            {dress.colors.map(color => (
              <div
                key={color}
                className={`w-6 h-6 rounded-full border-2 border-neutral-200 ${getColorClass(color)}`}
                title={color}
              />
            ))}
          </div>

          <div className="flex items-center text-brand-secondary-600 font-medium">
            <span className="text-sm">View Details</span>
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

function getColorClass(color: string): string {
  const colorMap: Record<string, string> = {
    burgundy: 'bg-brand-primary-600',
    emerald: 'bg-brand-secondary-600',
    amber: 'bg-brand-accent-500',
    white: 'bg-white',
    black: 'bg-black',
    navy: 'bg-blue-900',
    gold: 'bg-yellow-500'
  };
  return colorMap[color] || 'bg-neutral-300';
}
