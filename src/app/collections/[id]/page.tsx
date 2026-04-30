'use client';

/**
 * Product Detail Page (T2.4)
 *
 * Dynamic route page for individual dress details.
 * Implements photography gallery component and RTL-ready layout.
 * Now uses optimized Cloudinary images for improved performance.
 */

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';
import { fetchDressesFromDatabase } from '@/lib/dresses-db';
import { Dress, Locale } from '@/types/dress';
import { getOptimizedImage } from '@/lib/cloudinary';
import PhotoGallery from '@/components/PhotoGallery';

export default function DressDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { locale } = useLocale();
  const t = translations[locale];

  const dressId = params.id as string;
  const [dress, setDress] = useState<Dress | undefined>(undefined);
  // PhotoGallery component manages its own state now
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDress() {
      try {
        setLoading(true);
        const allDresses = await fetchDressesFromDatabase();
        const foundDress = allDresses.find(d => d.id === dressId);

        if (!foundDress) {
          router.push('/collections'); // Redirect if dress not found
        } else {
          setDress(foundDress);
        }
      } catch (error) {
        console.error('Error loading dress:', error);
        router.push('/collections'); // Redirect on error
      } finally {
        setLoading(false);
      }
    }

    loadDress();
  }, [dressId, router]);


  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-primary-600 mb-4"></div>
          <p className="text-lg text-neutral-600">Loading dress details...</p>
        </div>
      </div>
    );
  }

  if (!dress) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-neutral-800 mb-4">Dress Not Found</h1>
          <button
            onClick={() => router.push('/collections')}
            className="px-4 py-2 bg-brand-primary-600 text-white rounded-md hover:bg-brand-primary-700 transition-colors"
          >
            Back to Collections
          </button>
        </div>
      </div>
    );
  }

  // Determine layout direction based on locale
  const isRTL = locale === 'ur' || locale === 'ar' || locale === 'fa';
  const imagePosition = isRTL ? 'lg:order-2' : 'lg:order-1';
  const detailsPosition = isRTL ? 'lg:order-1' : 'lg:order-2';

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold text-brand-primary-700">
            {t.collectionsHeading}
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images Gallery - Position varies by locale (RTL/LTR) */}
          <div className={`${imagePosition} space-y-6`}>
            {/* Use the new PhotoGallery component with zoom functionality */}
            <PhotoGallery
              images={dress.images || []}
              dressName={dress.title[locale]}
              locale={locale}
              className="w-full"
            />
          </div>

          {/* Product Details - Position varies by locale (RTL/LTR) */}
          <div className={`${detailsPosition} space-y-8`}>
            <div>
              <h2 className="text-3xl font-bold text-neutral-800 mb-4">
                {dress.title[locale]}
              </h2>

              <div className="flex items-center gap-4 mb-6">
                <span className="inline-block px-3 py-1 bg-brand-primary-100 text-brand-primary-800 rounded-full text-sm font-medium">
                  {dress.category.charAt(0).toUpperCase() + dress.category.slice(1)}
                </span>

                {/* Demand Score Badge */}
                {dress.demand_score >= 8 && (
                  <span className="inline-block px-3 py-1 bg-brand-accent-500 text-white rounded-full text-sm font-semibold">
                    Trending
                  </span>
                )}

                <span className="inline-block px-3 py-1 bg-neutral-100 text-neutral-700 rounded-full text-sm">
                  Score: {dress.demand_score}/10
                </span>
              </div>

              {/* Description */}
              {dress.description && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-neutral-800 mb-2">Description</h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {dress.description[locale]}
                  </p>
                </div>
              )}

              {/* Colors */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-neutral-800 mb-3">Available Colors</h3>
                <div className="flex gap-3">
                  {dress.colors.map(color => (
                    <div
                      key={color}
                      className={`w-10 h-10 rounded-full border-2 border-neutral-200 ${getColorClass(color)} flex items-center justify-center`}
                      title={color}
                    >
                      <span className="sr-only">{color}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button className="w-full py-3 px-6 bg-brand-primary-600 hover:bg-brand-primary-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg">
                  Contact Designer
                </button>

                <button className="w-full py-3 px-6 bg-white border border-brand-primary-600 text-brand-primary-600 hover:bg-brand-primary-50 font-semibold rounded-lg transition-colors duration-200">
                  Share Dress
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getColorClass(color: string): string {
  const colorMap: Record<string, string> = {
    burgundy: 'bg-brand-primary-600',
    emerald: 'bg-brand-secondary-600',
    amber: 'bg-brand-accent-500',
    white: 'bg-white border border-neutral-300',
    black: 'bg-black',
    navy: 'bg-blue-900',
    gold: 'bg-yellow-500'
  };
  return colorMap[color] || 'bg-neutral-300';
}
