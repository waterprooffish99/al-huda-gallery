# Data Model: Collections Page

**Feature**: Collections Page (001-collections-page)
**Date**: 2026-01-08
**Purpose**: Define data structures for dress catalog, filtering, and display

## Overview

The Collections Page data model supports a static catalog of Balochi dresses with filtering capabilities. All data is client-side with no backend persistence required for Phase 1.

## Core Entities

### Dress Entity

Represents a single Balochi dress product in the catalog.

**Attributes**:

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `id` | string | Yes | Unique identifier for the dress | Non-empty, unique across catalog |
| `title` | Record<Locale, string> | Yes | Localized dress title | Non-empty for all 4 languages (en, ur, ar, fa) |
| `category` | Category | Yes | Dress category | Must be one of: casual, festive, bridal, traditional, modern |
| `colors` | Color[] | Yes | Available colors for this dress | At least 1 color, max 7 colors |
| `image` | string | Yes | Path to dress image | Valid path to image in /public/images/dresses/ |
| `trending` | boolean | Yes | Whether dress is trending/featured | Default: false |
| `description` | Record<Locale, string> | No | Localized description (for detail page) | Optional, for future use in T2.4 |

**Example**:
```typescript
{
  id: "dress-001",
  title: {
    en: "Traditional Embroidered Dress",
    ur: "روایتی کڑھائی والا لباس",
    ar: "فستان مطرز تقليدي",
    fa: "لباس سنتی گلدوزی شده"
  },
  category: "traditional",
  colors: ["burgundy", "gold"],
  image: "/images/dresses/dress-001.jpg",
  trending: true,
  description: {
    en: "Handcrafted traditional Balochi dress with intricate embroidery",
    ur: "پیچیدہ کڑھائی کے ساتھ ہاتھ سے تیار کردہ روایتی بلوچی لباس",
    ar: "فستان بلوشي تقليدي مصنوع يدويًا مع تطريز معقد",
    fa: "لباس سنتی بلوچی دست‌ساز با گلدوزی پیچیده"
  }
}
```

**Relationships**:
- Has many Colors (1 to 7)
- Belongs to one Category
- Has localized content for 4 Locales

**State Transitions**:
- None (static data, no lifecycle)
- Future: May add status field (active/archived) in T3.1

### Category Type

Represents dress categories for filtering and classification.

**Values**:
- `casual` - Everyday wear dresses
- `festive` - Special occasion dresses
- `bridal` - Wedding dresses
- `traditional` - Classic Balochi designs
- `modern` - Contemporary styled dresses

**Localized Labels**:
```typescript
{
  en: { casual: "Casual", festive: "Festive", bridal: "Bridal", traditional: "Traditional", modern: "Modern" },
  ur: { casual: "روزمرہ", festive: "تہوار", bridal: "دلہن", traditional: "روایتی", modern: "جدید" },
  ar: { casual: "غير رسمي", festive: "احتفالي", bridal: "عروس", traditional: "تقليدي", modern: "حديث" },
  fa: { casual: "روزمره", festive: "جشن", bridal: "عروس", traditional: "سنتی", modern: "مدرن" }
}
```

### Color Type

Represents available dress colors for filtering.

**Values**:
- `burgundy` - Brand primary color
- `emerald` - Brand secondary color
- `amber` - Brand accent color
- `white` - Classic white
- `black` - Classic black
- `navy` - Navy blue
- `gold` - Gold/golden

**Localized Labels**:
```typescript
{
  en: { burgundy: "Burgundy", emerald: "Emerald", amber: "Amber", white: "White", black: "Black", navy: "Navy", gold: "Gold" },
  ur: { burgundy: "برگنڈی", emerald: "زمرد", amber: "عنبر", white: "سفید", black: "سیاہ", navy: "نیوی", gold: "سونا" },
  ar: { burgundy: "عنابي", emerald: "زمردي", amber: "عنبري", white: "أبيض", black: "أسود", navy: "كحلي", gold: "ذهبي" },
  fa: { burgundy: "شرابی", emerald: "زمردی", amber: "کهربایی", white: "سفید", black: "سیاه", navy: "سرمه‌ای", gold: "طلایی" }
}
```

**Color Swatches** (Tailwind classes):
```typescript
{
  burgundy: "bg-brand-primary-600",
  emerald: "bg-brand-secondary-600",
  amber: "bg-brand-accent-500",
  white: "bg-white border border-neutral-300",
  black: "bg-black",
  navy: "bg-blue-900",
  gold: "bg-yellow-500"
}
```

### Locale Type

Represents supported languages.

**Values**:
- `en` - English (LTR)
- `ur` - Urdu (RTL)
- `ar` - Arabic (RTL)
- `fa` - Persian/Farsi (RTL)

**Direction Mapping**:
```typescript
{
  en: "ltr",
  ur: "rtl",
  ar: "rtl",
  fa: "rtl"
}
```

## Filter State

Represents the current filter selections in the UI.

**Attributes**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `selectedCategory` | Category \| null | Yes | Currently selected category filter |
| `selectedColors` | Color[] | Yes | Currently selected color filters |

**Example**:
```typescript
{
  selectedCategory: "bridal",
  selectedColors: ["burgundy", "gold"]
}
```

**Validation Rules**:
- `selectedCategory`: Can be null (no filter) or one of the Category values
- `selectedColors`: Can be empty array (no filter) or array of Color values
- Multiple colors can be selected simultaneously (OR logic)
- Category and colors work together (AND logic)

## Derived Data

### Filtered Dresses

Computed from dress catalog and filter state.

**Logic**:
```typescript
filteredDresses = dresses
  .filter(dress => !selectedCategory || dress.category === selectedCategory)
  .filter(dress => selectedColors.length === 0 ||
    dress.colors.some(color => selectedColors.includes(color)))
```

**Sorting**:
```typescript
sortedDresses = [...dresses].sort((a, b) => {
  if (a.trending && !b.trending) return -1;
  if (!a.trending && b.trending) return 1;
  return 0;
});
```

### Empty State

Determined by filtered results count.

**Conditions**:
- `filteredDresses.length === 0` → Show empty state
- `selectedCategory !== null || selectedColors.length > 0` → Show "Clear filters" action
- Otherwise → Show "No dresses available" message

## Data Storage

### Phase 1 (Current)

**Location**: `src/lib/dresses.ts`
**Format**: TypeScript array of Dress objects
**Size**: 12-20 dress items
**Update Method**: Code change + redeploy

**Example Structure**:
```typescript
export const dresses: Dress[] = [
  {
    id: "dress-001",
    title: { en: "...", ur: "...", ar: "...", fa: "..." },
    category: "traditional",
    colors: ["burgundy", "gold"],
    image: "/images/dresses/dress-001.jpg",
    trending: true
  },
  // ... more dresses
];
```

### Future Phases (T3.1-T3.4)

**Location**: Database (PostgreSQL/MongoDB)
**Format**: Normalized tables/collections
**Size**: Unlimited
**Update Method**: Admin UI or API

**Migration Path**:
1. Create database schema matching Dress entity
2. Migrate static data to database
3. Create API endpoints for CRUD operations
4. Update frontend to fetch from API
5. Add admin UI for catalog management

## Validation Rules

### Dress Validation

- `id`: Must be unique, non-empty string, kebab-case format
- `title`: Must have non-empty values for all 4 locales
- `category`: Must be one of the 5 defined categories
- `colors`: Must have at least 1 color, all colors must be valid Color values
- `image`: Must be valid path, image file must exist
- `trending`: Must be boolean

### Filter Validation

- `selectedCategory`: Must be null or valid Category value
- `selectedColors`: Must be array, all elements must be valid Color values

## Performance Considerations

### Current Scale (12-20 items)

- **Filter Performance**: O(n) where n = 12-20, < 1ms execution time
- **Memory Usage**: ~50KB for dress data + images
- **Rendering**: All items rendered, no virtualization needed

### Future Scale (100+ items)

- **Filter Performance**: May need optimization (memoization, debouncing)
- **Memory Usage**: Consider lazy loading images
- **Rendering**: Consider virtualization (react-window, react-virtualized)

## Accessibility Considerations

- All localized text must be provided for screen readers
- Color filters must include text labels (not just color swatches)
- Empty state must have clear, actionable message
- Filter controls must have proper ARIA labels

## Security Considerations

- No user input validation needed (static data)
- Image paths must be validated to prevent path traversal
- No sensitive data in dress catalog

## Testing Data

Minimum test dataset should include:
- At least 2 dresses per category (10 total)
- At least 2 dresses per color (14 total)
- At least 2 trending dresses
- At least 1 dress with multiple colors
- All 4 locales populated for all dresses

## Migration Notes

When migrating to database (T3.1):
- Preserve `id` field as primary key
- Add `createdAt`, `updatedAt` timestamps
- Add `status` field (active/archived)
- Add `demandScore` field for prioritization
- Maintain backward compatibility with frontend types
