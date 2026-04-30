# Developer Quickstart: Collections Page

**Feature**: 001-collections-page
**Date**: 2026-01-08
**Estimated Time**: 4-6 hours for full implementation

## Overview

This guide walks you through implementing the Collections Page feature, which displays a filterable grid of Balochi dresses with multilingual support and responsive design.

## Prerequisites

- Node.js 18+ installed
- Project dependencies installed (`npm install`)
- Familiarity with Next.js App Router, React, TypeScript, Tailwind CSS
- Completed features: T2.1 (Layout), T2.2 (Home Page)

## Quick Start (5 minutes)

```bash
# 1. Ensure you're on the feature branch
git checkout 001-collections-page

# 2. Install dependencies (if not already done)
npm install

# 3. Start development server
npm run dev

# 4. Open browser to http://localhost:3000/collections
```

## Implementation Steps

### Step 1: Create Type Definitions (10 minutes)

**File**: `src/types/dress.ts`

Copy the TypeScript interfaces from `specs/001-collections-page/contracts/dress.types.ts`:

```bash
# Create types directory if it doesn't exist
mkdir -p src/types

# Copy contracts to types directory
cp specs/001-collections-page/contracts/dress.types.ts src/types/dress.ts
```

**Verify**: TypeScript compilation should pass without errors.

### Step 2: Create Static Dress Data (20 minutes)

**File**: `src/lib/dresses.ts`

Create a file with sample dress data:

```typescript
import { Dress, Category, Color } from '@/types/dress';

export const dresses: Dress[] = [
  {
    id: 'dress-001',
    title: {
      en: 'Traditional Embroidered Dress',
      ur: 'روایتی کڑھائی والا لباس',
      ar: 'فستان مطرز تقليدي',
      fa: 'لباس سنتی گلدوزی شده'
    },
    category: 'traditional',
    colors: ['burgundy', 'gold'],
    image: '/images/dresses/dress-001.jpg',
    trending: true
  },
  // Add 11-19 more dresses with variety in categories and colors
];

// Utility functions
export function sortDressesByTrending(dresses: Dress[]): Dress[] {
  return [...dresses].sort((a, b) => {
    if (a.trending && !b.trending) return -1;
    if (!a.trending && b.trending) return 1;
    return 0;
  });
}

export function filterDressesByCategory(
  dresses: Dress[],
  category: Category | null
): Dress[] {
  if (!category) return dresses;
  return dresses.filter(dress => dress.category === category);
}

export function filterDressesByColors(
  dresses: Dress[],
  colors: Color[]
): Dress[] {
  if (colors.length === 0) return dresses;
  return dresses.filter(dress =>
    dress.colors.some(color => colors.includes(color))
  );
}
```

**Tip**: Create at least 12 dresses with:
- 2-3 dresses per category
- 2-3 dresses per color
- 2-3 trending dresses
- Mix of single and multi-color dresses

### Step 3: Extend i18n Translations (15 minutes)

**File**: `src/lib/i18n.ts`

Add Collections page translations to the existing `translations` object:

```typescript
export const translations = {
  en: {
    // ... existing translations

    // Collections page
    collectionsHeading: 'Our Collections',
    collectionsSubtitle: 'Explore our exquisite Balochi dress collection',
    filterByCategory: 'Filter by Category',
    filterByColor: 'Filter by Color',
    allCategories: 'All Categories',
    clearFilters: 'Clear Filters',

    // Categories
    categoryCasual: 'Casual',
    categoryFestive: 'Festive',
    categoryBridal: 'Bridal',
    categoryTraditional: 'Traditional',
    categoryModern: 'Modern',

    // Colors
    colorBurgundy: 'Burgundy',
    colorEmerald: 'Emerald',
    colorAmber: 'Amber',
    colorWhite: 'White',
    colorBlack: 'Black',
    colorNavy: 'Navy',
    colorGold: 'Gold',

    // Empty state
    noDressesFound: 'No dresses found',
    noDressesAvailable: 'No dresses available at the moment',
    tryDifferentFilters: 'Try adjusting your filters',

    // Other
    loadingDresses: 'Loading dresses...',
    trendingBadge: 'Trending',
    viewDressDetails: 'View details'
  },
  ur: {
    // ... add Urdu translations
  },
  ar: {
    // ... add Arabic translations
  },
  fa: {
    // ... add Persian translations
  }
};
```

**Verify**: All 4 languages have complete translations.

### Step 4: Create DressCard Component (30 minutes)

**File**: `src/components/collections/DressCard.tsx`

```bash
mkdir -p src/components/collections
```

Create a card component that matches the styling from `LatestCollection.tsx`:

```typescript
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Dress, Locale } from '@/types/dress';

interface DressCardProps {
  dress: Dress;
  locale: Locale;
}

export default function DressCard({ dress, locale }: DressCardProps) {
  return (
    <Link href={`/collections/${dress.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-neutral-200 hover:border-brand-primary-300">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-brand-primary-50 via-neutral-50 to-brand-secondary-50">
          {/* Trending Badge */}
          {dress.trending && (
            <div className="absolute top-2 left-2 z-10 bg-brand-accent-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
              Trending
            </div>
          )}

          {/* Placeholder or Image */}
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
```

**Verify**: Component renders without errors, styling matches LatestCollection cards.

### Step 5: Create EmptyState Component (15 minutes)

**File**: `src/components/collections/EmptyState.tsx`

```typescript
'use client';

import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';

interface EmptyStateProps {
  hasFilters: boolean;
  onClearFilters: () => void;
}

export default function EmptyState({ hasFilters, onClearFilters }: EmptyStateProps) {
  const { locale } = useLocale();
  const t = translations[locale];

  return (
    <div className="text-center py-16 px-4">
      <div className="max-w-md mx-auto">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-neutral-100 flex items-center justify-center">
          <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>

        <h3 className="text-2xl font-bold text-neutral-800 mb-2">
          {hasFilters ? t.noDressesFound : t.noDressesAvailable}
        </h3>

        {hasFilters && (
          <>
            <p className="text-neutral-600 mb-6">{t.tryDifferentFilters}</p>
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-2 bg-brand-primary-600 hover:bg-brand-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              {t.clearFilters}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
```

### Step 6: Create FilterControls Component (45 minutes)

**File**: `src/components/collections/FilterControls.tsx`

```typescript
'use client';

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
```

### Step 7: Create CollectionsGrid Component (20 minutes)

**File**: `src/components/collections/CollectionsGrid.tsx`

```typescript
'use client';

import { Dress, Locale } from '@/types/dress';
import DressCard from './DressCard';

interface CollectionsGridProps {
  dresses: Dress[];
  locale: Locale;
}

export default function CollectionsGrid({ dresses, locale }: CollectionsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
      {dresses.map(dress => (
        <DressCard key={dress.id} dress={dress} locale={locale} />
      ))}
    </div>
  );
}
```

### Step 8: Create Collections Page (30 minutes)

**File**: `src/app/collections/page.tsx`

```typescript
'use client';

import { useState, useMemo } from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { translations } from '@/lib/i18n';
import { dresses } from '@/lib/dresses';
import { Category, Color } from '@/types/dress';
import FilterControls from '@/components/collections/FilterControls';
import CollectionsGrid from '@/components/collections/CollectionsGrid';
import EmptyState from '@/components/collections/EmptyState';

export default function CollectionsPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedColors, setSelectedColors] = useState<Color[]>([]);

  // Sort and filter dresses
  const filteredDresses = useMemo(() => {
    // Sort by trending first
    const sorted = [...dresses].sort((a, b) => {
      if (a.trending && !b.trending) return -1;
      if (!a.trending && b.trending) return 1;
      return 0;
    });

    // Apply filters
    return sorted
      .filter(dress => !selectedCategory || dress.category === selectedCategory)
      .filter(dress => selectedColors.length === 0 ||
        dress.colors.some(color => selectedColors.includes(color)));
  }, [selectedCategory, selectedColors]);

  const hasFilters = selectedCategory !== null || selectedColors.length > 0;

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedColors([]);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Page Header */}
      <div className="bg-white border-b border-neutral-200 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-brand-primary-700 mb-4">
            {t.collectionsHeading}
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto">
            {t.collectionsSubtitle}
          </p>
        </div>
      </div>

      {/* Filter Controls */}
      <FilterControls
        selectedCategory={selectedCategory}
        selectedColors={selectedColors}
        onCategoryChange={setSelectedCategory}
        onColorChange={setSelectedColors}
      />

      {/* Collections Grid */}
      <div className="container mx-auto px-4 py-12">
        {filteredDresses.length > 0 ? (
          <CollectionsGrid dresses={filteredDresses} locale={locale} />
        ) : (
          <EmptyState hasFilters={hasFilters} onClearFilters={clearFilters} />
        )}
      </div>
    </div>
  );
}
```

### Step 9: Create Placeholder Detail Page (5 minutes)

**File**: `src/app/collections/[id]/page.tsx`

```typescript
export default function DressDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold">Dress Detail: {params.id}</h1>
      <p className="text-neutral-600 mt-4">This page will be implemented in T2.4</p>
    </div>
  );
}
```

### Step 10: Test and Verify (30 minutes)

```bash
# 1. Run build to check for errors
npm run build

# 2. Start dev server
npm run dev

# 3. Manual testing checklist:
# - Navigate to /collections
# - Verify grid displays dresses
# - Test responsive layout (mobile, tablet, desktop)
# - Test category filters
# - Test color filters
# - Test combined filters
# - Test empty state
# - Test clear filters button
# - Switch languages (English, Urdu, Arabic, Persian)
# - Verify RTL layout for Arabic/Urdu/Persian
# - Click dress card to navigate to detail page
# - Verify WhatsApp button remains visible
```

## Common Issues and Solutions

### Issue: TypeScript errors for missing types

**Solution**: Ensure `src/types/dress.ts` is created and `tsconfig.json` has correct path aliases.

### Issue: i18n translations not showing

**Solution**: Verify all 4 languages have complete translations in `src/lib/i18n.ts`.

### Issue: Filters not working

**Solution**: Check that `useMemo` dependencies include `selectedCategory` and `selectedColors`.

### Issue: RTL layout broken

**Solution**: Ensure `LocaleContext` is providing correct `dir` value and CSS uses logical properties.

### Issue: Images not loading

**Solution**: Verify image paths are correct and images exist in `/public/images/dresses/`.

## Performance Optimization

- Use `useMemo` for filtered dresses to avoid unnecessary recalculations
- Lazy load images below the fold with Next.js Image
- Consider virtualization if catalog grows beyond 100 items

## Next Steps

1. Run `/sp.tasks` to generate detailed implementation tasks
2. Follow task order (P1 → P2 → P3)
3. Create PHR after completion
4. Await user confirmation before proceeding to T2.4

## Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- Spec: `specs/001-collections-page/spec.md`
- Plan: `specs/001-collections-page/plan.md`
- Data Model: `specs/001-collections-page/data-model.md`
