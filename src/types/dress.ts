/**
 * TypeScript Type Definitions for Collections Page - Dress Domain
 *
 * Feature: 001-collections-page
 * Purpose: Type definitions for dress catalog, filtering, and display
 * Source: specs/001-collections-page/contracts/dress.types.ts
 *
 * These types align exactly with the approved data model specification.
 */

/**
 * Supported locales for the application
 */
export type Locale = 'en' | 'ur' | 'ar' | 'fa';

/**
 * Text direction for locale
 */
export type Direction = 'ltr' | 'rtl';

/**
 * Dress categories for classification and filtering
 */
export type Category = 'casual' | 'festive' | 'bridal' | 'traditional' | 'modern';

/**
 * Available dress colors for filtering
 */
export type Color = 'burgundy' | 'emerald' | 'amber' | 'white' | 'black' | 'navy' | 'gold';

/**
 * Localized text content
 * Maps each locale to its translated string
 */
export type LocalizedText = Record<Locale, string>;

/**
 * Dress entity representing a Balochi dress product
 *
 * Fields align with approved specification:
 * - id: Unique identifier
 * - title: Multilingual title (Record<Locale, string>)
 * - category: Dress category
 * - colors: Available colors (1-7 colors)
 * - images: Paths to dress images (array)
 * - demand_score: Popularity/demand score (1-10)
 * - trending: Whether dress is trending/featured (deprecated in favor of demand_score)
 * - description: Optional multilingual description
 */
export interface Dress {
  /** Unique identifier for the dress */
  id: string;

  /** Localized dress title for all supported languages */
  title: LocalizedText;

  /** Dress category for classification */
  category: Category;

  /** Available colors for this dress (1-7 colors) */
  colors: Color[];

  /** Paths to dress images (relative to /public) */
  images: string[];

  /** Popularity/demand score (1-10) */
  demand_score: number;

  /** Whether this dress is trending/featured (deprecated in favor of demand_score) */
  trending: boolean;

  /** Optional localized description (for detail page in T2.4) */
  description?: LocalizedText;
}

/**
 * Filter state for Collections page
 */
export interface FilterState {
  /** Currently selected category (null = no filter) */
  selectedCategory: Category | null;

  /** Currently selected colors (empty = no filter) */
  selectedColors: Color[];
}

/**
 * Category labels for all locales
 */
export type CategoryLabels = Record<Locale, Record<Category, string>>;

/**
 * Color labels for all locales
 */
export type ColorLabels = Record<Locale, Record<Color, string>>;

/**
 * Color swatch Tailwind classes for visual representation
 */
export type ColorSwatches = Record<Color, string>;

/**
 * Props for DressCard component
 */
export interface DressCardProps {
  /** Dress data to display */
  dress: Dress;

  /** Current locale for localized content */
  locale: Locale;

  /** Optional CSS classes */
  className?: string;
}

/**
 * Props for FilterControls component
 */
export interface FilterControlsProps {
  /** Current filter state */
  filterState: FilterState;

  /** Callback when category filter changes */
  onCategoryChange: (category: Category | null) => void;

  /** Callback when color filter changes */
  onColorChange: (colors: Color[]) => void;

  /** Current locale for localized labels */
  locale: Locale;

  /** Optional CSS classes */
  className?: string;
}

/**
 * Props for CollectionsGrid component
 */
export interface CollectionsGridProps {
  /** Array of dresses to display */
  dresses: Dress[];

  /** Current locale for localized content */
  locale: Locale;

  /** Whether data is loading */
  isLoading?: boolean;

  /** Optional CSS classes */
  className?: string;
}

/**
 * Props for EmptyState component
 */
export interface EmptyStateProps {
  /** Whether filters are currently applied */
  hasFilters: boolean;

  /** Callback to clear all filters */
  onClearFilters: () => void;

  /** Current locale for localized message */
  locale: Locale;

  /** Optional CSS classes */
  className?: string;
}

/**
 * Favorite entity representing a user's saved dress
 */
export interface Favorite {
  /** Unique identifier for the favorite entry */
  id: string;

  /** User identifier (phone number, email, or anonymous ID) */
  user_id: string;

  /** Reference to the favorited dress */
  dress_id: string;

  /** Timestamp when item was added to favorites */
  created_at: Date;

  /** Optional metadata about the favorite action */
  metadata?: Record<string, unknown>;
}

/**
 * Props for adding/removing favorites
 */
export interface FavoriteActionProps {
  /** The dress to favorite/unfavorite */
  dressId: string;

  /** User identifier */
  userId: string;

  /** Current favorite state */
  isFavorite: boolean;

  /** Callback when favorite state changes */
  onToggleFavorite: (dressId: string, userId: string) => Promise<void>;

  /** Current locale for localized messages */
  locale: Locale;

  /** Optional CSS classes */
  className?: string;
}

/**
 * Utility type for dress filtering function
 */
export type DressFilterFn = (dress: Dress) => boolean;

/**
 * Utility type for dress sorting function
 */
export type DressSortFn = (a: Dress, b: Dress) => number;

/**
 * Collections page translations interface
 * Extends existing i18n translations
 */
export interface CollectionsTranslations {
  // Page content
  collectionsHeading: string;
  collectionsSubtitle: string;

  // Filter labels
  filterByCategory: string;
  filterByColor: string;
  allCategories: string;
  clearFilters: string;

  // Category labels
  categoryLabels: Record<Category, string>;

  // Color labels
  colorLabels: Record<Color, string>;

  // Empty state
  noDressesFound: string;
  noDressesAvailable: string;
  tryDifferentFilters: string;

  // Loading state
  loadingDresses: string;

  // Trending badge
  trendingBadge: string;

  // Accessibility
  viewDressDetails: string;
  selectCategory: string;
  selectColor: string;
}

/**
 * Type guard to check if a value is a valid Category
 */
export function isCategory(value: unknown): value is Category {
  return typeof value === 'string' &&
    ['casual', 'festive', 'bridal', 'traditional', 'modern'].includes(value);
}

/**
 * Type guard to check if a value is a valid Color
 */
export function isColor(value: unknown): value is Color {
  return typeof value === 'string' &&
    ['burgundy', 'emerald', 'amber', 'white', 'black', 'navy', 'gold'].includes(value);
}

/**
 * Type guard to check if a value is a valid Locale
 */
export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && ['en', 'ur', 'ar', 'fa'].includes(value);
}

/**
 * Validates a Dress object
 * @throws Error if validation fails
 */
export function validateDress(dress: unknown): asserts dress is Dress {
  if (typeof dress !== 'object' || dress === null) {
    throw new Error('Dress must be an object');
  }

  const d = dress as Partial<Dress>;

  if (!d.id || typeof d.id !== 'string') {
    throw new Error('Dress must have a valid id');
  }

  if (!d.title || typeof d.title !== 'object') {
    throw new Error('Dress must have localized title');
  }

  if (!isCategory(d.category)) {
    throw new Error('Dress must have a valid category');
  }

  if (!Array.isArray(d.colors) || d.colors.length === 0 || !d.colors.every(isColor)) {
    throw new Error('Dress must have at least one valid color');
  }

  if (!Array.isArray(d.images) || d.images.length === 0 || !d.images.every(img => typeof img === 'string')) {
    throw new Error('Dress must have at least one valid image path in images array');
  }

  if (typeof d.demand_score !== 'number' || d.demand_score < 1 || d.demand_score > 10) {
    throw new Error('Dress must have a valid demand_score between 1 and 10');
  }

  if (typeof d.trending !== 'boolean') {
    throw new Error('Dress must have a trending boolean');
  }
}
