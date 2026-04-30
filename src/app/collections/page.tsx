'use client';

/**
 * Collections Page (Database-Powered)
 *
 * Displays all available Balochi dresses in a responsive grid.
 * Now "Powered by Database" with server-side fetching.
 * User Story 1 (P1): Browse All Dresses - MVP
 * User Story 2 (P1): Filter by Category and Color
 */

import { useMemo, useState, useEffect } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';
import { fetchDressesFromDatabase, sortDressesByDemandScore } from '@/lib/dresses-db';
import { Dress, Category, Color } from '@/types/dress';
import CollectionsGrid from '@/components/collections/CollectionsGrid';
import EmptyState from '@/components/collections/EmptyState';
import FilterControls from '@/components/collections/FilterControls';

export default function CollectionsPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  // State for dresses and loading
  const [dresses, setDresses] = useState<Dress[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter state management
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedColors, setSelectedColors] = useState<Color[]>([]);

  // Fetch dresses from database on component mount
  useEffect(() => {
    async function loadDresses() {
      try {
        setIsLoading(true);
        const fetchedDresses = await fetchDressesFromDatabase();
        setDresses(fetchedDresses);
        setError(null);
      } catch (err) {
        console.error('Error fetching dresses:', err);
        setError('Failed to load dresses. Please try again later.');
        // Set empty array as fallback
        setDresses([]);
      } finally {
        setIsLoading(false);
      }
    }

    loadDresses();
  }, []);

  // Filter handlers
  const handleCategoryChange = (category: Category | null) => {
    setSelectedCategory(category);
  };

  const handleColorChange = (colors: Color[]) => {
    setSelectedColors(colors);
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedColors([]);
  };

  // Apply filters and sort dresses
  // Filtering logic checks both category and colors fields (Hybrid Data Model)
  const filteredAndSortedDresses = useMemo(() => {
    if (isLoading || error) {
      return []; // Don't filter if loading or there's an error
    }

    let filtered = dresses;

    // Filter by category if selected
    if (selectedCategory !== null) {
      filtered = filtered.filter(dress => dress.category === selectedCategory);
    }

    // Filter by colors if any selected
    // A dress matches if it has at least one of the selected colors
    if (selectedColors.length > 0) {
      filtered = filtered.filter(dress =>
        dress.colors.some(color => selectedColors.includes(color))
      );
    }

    // Sort by demand score (highest first, then by ID if scores are equal)
    return sortDressesByDemandScore(filtered);
  }, [dresses, selectedCategory, selectedColors, isLoading, error]);

  const hasFilters = selectedCategory !== null || selectedColors.length > 0;

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-primary-600 mb-4"></div>
          <p className="text-lg text-neutral-600">Loading dresses...</p>
          <p className="text-sm text-neutral-500">Powered by Database</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-red-800 mb-2">Error Loading Dresses</h2>
          <p className="text-neutral-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-brand-primary-600 text-white rounded-md hover:bg-brand-primary-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <h1 className="text-4xl md:text-5xl font-bold text-brand-primary-700">
              {t.collectionsHeading}
            </h1>
            <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Powered by Database
            </span>
          </div>
          <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto">
            {t.collectionsSubtitle}
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <FilterControls
        selectedCategory={selectedCategory}
        selectedColors={selectedColors}
        onCategoryChange={handleCategoryChange}
        onColorChange={handleColorChange}
      />

      {/* Collections Grid */}
      <div className="container mx-auto px-4 py-12">
        {filteredAndSortedDresses.length > 0 ? (
          <CollectionsGrid dresses={filteredAndSortedDresses} locale={locale} isLoading={isLoading} />
        ) : (
          <EmptyState hasFilters={hasFilters} onClearFilters={clearFilters} />
        )}
      </div>
    </div>
  );
}
