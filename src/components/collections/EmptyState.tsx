'use client';

/**
 * EmptyState Component
 *
 * Displays a message when no dresses are found.
 * Shows different messages based on whether filters are applied.
 */

import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';

interface EmptyStateProps {
  hasFilters: boolean;
  onClearFilters: () => void;
  isSearch?: boolean;
}

export default function EmptyState({ hasFilters, onClearFilters, isSearch = false }: EmptyStateProps) {
  const { locale } = useLocale();
  const t = translations[locale];

  // Determine which messages to show based on context (search vs filters)
  const heading = isSearch ? t.noResultsFound : (hasFilters ? t.noDressesFound : t.noDressesAvailable);
  const suggestion = isSearch ? t.noResultsSuggestion : t.tryDifferentFilters;
  const clearButtonText = isSearch ? t.browseTrending : t.clearFilters; // Assuming browseTrending exists or we'll add it

  return (
    <div className="text-center py-16 px-4">
      <div className="max-w-md mx-auto">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-neutral-100 flex items-center justify-center">
          <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>

        <h3 className="text-2xl font-bold text-neutral-800 mb-2">
          {heading}
        </h3>

        <p className="text-neutral-600 mb-6">{suggestion}</p>

        <button
          onClick={onClearFilters}
          className="inline-flex items-center gap-2 bg-brand-primary-600 hover:bg-brand-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
        >
          {clearButtonText}
        </button>
      </div>
    </div>
  );
}
