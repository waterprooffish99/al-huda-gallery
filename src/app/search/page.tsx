'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale } from '@/contexts/LocaleContext';
import { t } from '@/lib/i18n';
import { Dress } from '@/types/dress';
import CollectionsGrid from '@/components/collections/CollectionsGrid';
import EmptyState from '@/components/collections/EmptyState';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const { locale } = useLocale();
  const [dresses, setDresses] = useState<Dress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (query) {
      const fetchSearchResults = async () => {
        try {
          setLoading(true);
          const response = await fetch(`/api/search?query=${encodeURIComponent(query)}&limit=20`);

          if (!response.ok) {
            throw new Error(`Search API error: ${response.status}`);
          }

          const data = await response.json();

          if (data.success && data.results) {
            // Convert the API results to the Dress type
            const convertedDresses: Dress[] = data.results.map((result: any) => ({
              id: result.id,
              title: result.title || {},
              category: result.category,
              colors: result.colors || [],
              images: result.images || [],
              demand_score: result.demand_score || 1,
              trending: result.demand_score >= 8,
              description: result.description
            }));

            setDresses(convertedDresses);
          } else {
            setDresses([]);
          }
        } catch (err) {
          console.error('Search error:', err);
          setError('Failed to load search results');
        } finally {
          setLoading(false);
        }
      };

      fetchSearchResults();
    } else {
      setDresses([]);
      setLoading(false);
    }
  }, [query]);

  const pageTitle = query ? `${t('searchResultsFor', locale)} "${query}"` : t('searchLabel', locale);

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-2">
            {pageTitle}
          </h1>
          {query && (
            <p className="text-neutral-600">
              {dresses.length} {dresses.length === 1 ? t('result', locale) : t('results', locale)}
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-600">{error}</p>
          </div>
        ) : dresses.length > 0 ? (
          <CollectionsGrid dresses={dresses} locale={locale} />
        ) : (
          <EmptyState
            hasFilters={!!query}
            onClearFilters={() => window.location.href = '/collections'}
            isSearch={true}
          />
        )}
      </div>
    </div>
  );
}