'use client';

/**
 * CollectionsGrid Component
 *
 * Displays a responsive grid of dress cards.
 * Grid adapts to screen size: 1 column (mobile), 2 columns (tablet), 3-4 columns (desktop).
 */

import { Dress, Locale } from '@/types/dress';
import DressCard from './DressCard';

interface CollectionsGridProps {
  dresses: Dress[];
  locale: Locale;
  isLoading?: boolean;
}

export default function CollectionsGrid({ dresses, locale, isLoading = false }: CollectionsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 transition-opacity duration-300 ease-in-out">
      {dresses.map(dress => (
        <div
          key={dress.id}
          className="transition-all duration-300 ease-in-out transform hover:scale-[1.02]"
        >
          <DressCard dress={dress} locale={locale} />
        </div>
      ))}
    </div>
  );
}
