'use client';

import React from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/i18n';
import { Dress } from '@/types/dress';
import CollectionsGrid from '@/components/collections/CollectionsGrid';
import Link from 'next/link';

interface SmartSuggestionsProps {
  suggestedItems: Dress[];
  title?: string;
  className?: string;
}

const SmartSuggestions: React.FC<SmartSuggestionsProps> = ({
  suggestedItems,
  title,
  className = ''
}) => {
  const { locale, dir } = useLocale();

  if (!suggestedItems || suggestedItems.length === 0) {
    return null;
  }

  const displayTitle = title || t('youMightAlsoLike', locale);

  return (
    <section className={`mt-12 ${className}`}>
      <div className="mb-6">
        <h2
          className={`text-2xl font-bold text-neutral-800 ${
            dir === 'rtl' ? 'text-right' : 'text-left'
          }`}
        >
          {displayTitle}
        </h2>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
        <CollectionsGrid dresses={suggestedItems} locale={locale} />
      </div>
    </section>
  );
};

export default SmartSuggestions;