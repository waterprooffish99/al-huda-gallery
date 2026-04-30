'use client';

/**
 * FilterControls Component
 *
 * Provides category and color filtering controls for the Collections page.
 * Supports RTL layout for Arabic, Urdu, and Persian languages.
 */

import { Category, Color } from '@/types/dress';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';

interface FilterControlsProps {
  selectedCategory: Category | null;
  selectedColors: Color[];
  onCategoryChange: (category: Category | null) => void;
  onColorChange: (colors: Color[]) => void;
}

export default function FilterControls({
  selectedCategory,
  selectedColors,
  onCategoryChange,
  onColorChange
}: FilterControlsProps) {
  const { locale } = useLocale();
  const t = translations[locale];

  const categories: Category[] = ['casual', 'festive', 'bridal', 'traditional', 'modern'];
  const colors: Color[] = ['burgundy', 'emerald', 'amber', 'white', 'black', 'navy', 'gold'];

  const toggleColor = (color: Color) => {
    if (selectedColors.includes(color)) {
      onColorChange(selectedColors.filter(c => c !== color));
    } else {
      onColorChange([...selectedColors, color]);
    }
  };

  const hasFilters = selectedCategory !== null || selectedColors.length > 0;

  return (
    <div className="bg-white border-b border-neutral-200 py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Category Filter */}
          <div className="flex-1">
            <label className="block text-sm font-semibold text-neutral-700 mb-3">
              {t.filterByCategory}
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onCategoryChange(null)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === null
                    ? 'bg-brand-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {t.allCategories}
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-brand-primary-600 text-white'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {t[`category${category.charAt(0).toUpperCase() + category.slice(1)}` as keyof typeof t]}
                </button>
              ))}
            </div>
          </div>

          {/* Color Filter */}
          <div className="flex-1">
            <label className="block text-sm font-semibold text-neutral-700 mb-3">
              {t.filterByColor}
            </label>
            <div className="flex flex-wrap gap-3">
              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => toggleColor(color)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedColors.includes(color)
                      ? 'bg-brand-secondary-600 text-white ring-2 ring-brand-secondary-600 ring-offset-2'
                      : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                  title={t[`color${color.charAt(0).toUpperCase() + color.slice(1)}` as keyof typeof t] as string}
                >
                  <div className={`w-5 h-5 rounded-full border-2 ${selectedColors.includes(color) ? 'border-white' : 'border-neutral-300'} ${getColorClass(color)}`} />
                  <span className="text-sm">{t[`color${color.charAt(0).toUpperCase() + color.slice(1)}` as keyof typeof t]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {hasFilters && (
            <div className="flex items-end">
              <button
                onClick={() => {
                  onCategoryChange(null);
                  onColorChange([]);
                }}
                className="px-6 py-2 text-brand-primary-600 hover:text-brand-primary-700 font-semibold transition-colors"
              >
                {t.clearFilters}
              </button>
            </div>
          )}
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
    white: 'bg-white',
    black: 'bg-black',
    navy: 'bg-blue-900',
    gold: 'bg-yellow-500'
  };
  return colorMap[color] || 'bg-neutral-300';
}
