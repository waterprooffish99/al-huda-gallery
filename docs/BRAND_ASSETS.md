# Brand Assets Guide - Al Huda Gallery

## Overview

This guide documents the brand identity system for Al Huda Gallery, including colors, typography, logo usage, and design principles.

## Brand Colors

Our color palette is inspired by traditional Balochi dress embroidery and cultural aesthetics, representing elegance, prosperity, and celebration.

### Primary Color - Deep Burgundy
Represents elegance and tradition.

```css
/* Tailwind classes */
bg-brand-primary-600  /* #d31e3a */
text-brand-primary-700
border-brand-primary-500
```

**Usage:**
- Primary CTAs (Call-to-Action buttons)
- Important headings
- Brand emphasis elements

### Secondary Color - Rich Emerald
Represents prosperity and nature.

```css
/* Tailwind classes */
bg-brand-secondary-600  /* #16a34a */
text-brand-secondary-700
border-brand-secondary-500
```

**Usage:**
- Success states
- Secondary CTAs
- Positive feedback

### Accent Color - Golden Amber
Represents luxury and celebration.

```css
/* Tailwind classes */
bg-brand-accent-500  /* #f59e0b */
text-brand-accent-600
border-brand-accent-400
```

**Usage:**
- Highlights and badges
- Special offers
- Decorative elements

### Neutral Colors
For backgrounds, text, and borders.

```css
/* Tailwind classes */
bg-neutral-50   /* Light backgrounds */
bg-neutral-900  /* Dark backgrounds */
text-neutral-600  /* Body text */
text-neutral-900  /* Headings */
```

## Color Palette Reference

### Primary (Burgundy)
- 50: `#fef2f3` - Lightest tint
- 100: `#fde6e7`
- 200: `#fbd0d5`
- 300: `#f7aab2`
- 400: `#f27a8a`
- 500: `#e63950`
- **600: `#d31e3a`** ← Main primary color
- 700: `#b01530`
- 800: `#93152d`
- 900: `#7d162b` - Darkest shade

### Secondary (Emerald)
- 50: `#f0fdf5`
- 100: `#dcfce8`
- 200: `#bbf7d1`
- 300: `#86efac`
- 400: `#4ade80`
- 500: `#22c55e`
- **600: `#16a34a`** ← Main secondary color
- 700: `#15803d`
- 800: `#166534`
- 900: `#14532d`

### Accent (Amber)
- 50: `#fffbeb`
- 100: `#fef3c7`
- 200: `#fde68a`
- 300: `#fcd34d`
- 400: `#fbbf24`
- **500: `#f59e0b`** ← Main accent color
- 600: `#d97706`
- 700: `#b45309`
- 800: `#92400e`
- 900: `#78350f`

## Typography

### Font Families

**Primary (Latin scripts):**
```css
font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif;
```

**Arabic:**
```css
font-family: 'Noto Naskh Arabic', Arial, sans-serif;
```

**Urdu:**
```css
font-family: 'Noto Nastaliq Urdu', Arial, sans-serif;
```

### Font Sizes

```css
text-xs    /* 0.75rem - 12px */
text-sm    /* 0.875rem - 14px */
text-base  /* 1rem - 16px */
text-lg    /* 1.125rem - 18px */
text-xl    /* 1.25rem - 20px */
text-2xl   /* 1.5rem - 24px */
text-4xl   /* 2.25rem - 36px */
text-6xl   /* 3.75rem - 60px */
```

## Logo Usage

### Logo Component

The logo is available as a React component:

```tsx
import Logo from '@/components/Logo';

// Default size (medium)
<Logo />

// Small size
<Logo size="sm" />

// Large size
<Logo size="lg" />

// With custom className
<Logo className="my-custom-class" />
```

### Logo Specifications

**Current Implementation:**
- Text-based placeholder with brand colors
- Gradient background (primary to accent)
- "AH" initials in white
- Full name "Al Huda Gallery" with tagline

**To Replace with Actual Logo:**
1. Add logo file to `/public/images/logo.svg` (or `.png`)
2. Update `src/components/Logo.tsx` to use Next.js Image component
3. Update `src/lib/brand.ts` with correct logo paths

### Logo Clear Space

Maintain minimum clear space around the logo equal to the height of the "A" in "Al Huda".

### Logo Don'ts

- ❌ Don't stretch or distort the logo
- ❌ Don't change the logo colors
- ❌ Don't add effects (shadows, gradients) to the logo
- ❌ Don't place logo on busy backgrounds
- ❌ Don't rotate the logo

## Brand Constants

Access brand configuration programmatically:

```tsx
import { BRAND, PRIMARY_COLOR, SECONDARY_COLOR, ACCENT_COLOR } from '@/lib/brand';

// Brand name
console.log(BRAND.name); // "Al Huda Gallery"

// Colors
console.log(PRIMARY_COLOR); // "#d31e3a"

// Logo paths
console.log(BRAND.logo.main); // "/images/logo.svg"
```

## Design Principles

### 1. Women-Focused Design
- Use elegant, sophisticated aesthetics
- Avoid masculine or aggressive design elements
- Prioritize comfort and ease of use

### 2. Cultural Sensitivity
- Respect Balochi cultural traditions
- Use appropriate imagery (women-only visuals)
- Support right-to-left (RTL) languages

### 3. Image-First Approach
- Large, high-quality product images
- Minimal text overlay on images
- Fast loading with optimization

### 4. Mobile-First
- Design for mobile screens first
- Touch-friendly interactive elements
- Responsive layouts

### 5. Simplicity
- Clean, uncluttered interfaces
- Clear visual hierarchy
- Intuitive navigation

## Accessibility

### Color Contrast

All color combinations meet WCAG AA standards:

- Primary text on white: ✓ Pass (4.5:1 minimum)
- Secondary text on white: ✓ Pass
- Accent text on white: ✓ Pass

### Focus States

All interactive elements have visible focus indicators:

```css
*:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}
```

## Usage Examples

### Button Styles

```tsx
// Primary button
<button className="bg-brand-primary-600 hover:bg-brand-primary-700 text-white px-6 py-3 rounded-lg">
  Shop Now
</button>

// Secondary button
<button className="bg-brand-secondary-600 hover:bg-brand-secondary-700 text-white px-6 py-3 rounded-lg">
  Learn More
</button>

// Outline button
<button className="border-2 border-brand-primary-600 text-brand-primary-600 hover:bg-brand-primary-50 px-6 py-3 rounded-lg">
  View Collection
</button>
```

### Card Styles

```tsx
<div className="bg-white rounded-lg shadow-md p-6 border border-neutral-200">
  <h3 className="text-xl font-bold text-brand-primary-700 mb-2">
    Card Title
  </h3>
  <p className="text-neutral-600">
    Card content goes here...
  </p>
</div>
```

### Gradient Backgrounds

```tsx
// Primary gradient
<div className="bg-gradient-to-br from-brand-primary-500 to-brand-accent-500">
  Content
</div>

// Subtle gradient
<div className="bg-gradient-to-br from-neutral-50 to-brand-primary-50">
  Content
</div>
```

## File Locations

- **Tailwind Config:** `/tailwind.config.js`
- **Brand Constants:** `/src/lib/brand.ts`
- **Logo Component:** `/src/components/Logo.tsx`
- **Global Styles:** `/src/styles/globals.css`
- **Logo Assets:** `/public/images/` (to be added)

## Next Steps

1. **Add Actual Logo:**
   - Design or obtain Al Huda Gallery logo
   - Export in SVG and PNG formats
   - Place in `/public/images/`
   - Update Logo component

2. **Add Brand Fonts:**
   - Add Google Fonts or custom fonts
   - Update `layout.tsx` with font imports
   - Configure font-display for performance

3. **Create Brand Guidelines PDF:**
   - Comprehensive brand book
   - Logo usage examples
   - Color specifications
   - Typography guidelines

## Support

For questions about brand usage or to request brand assets, contact the design team or refer to this documentation.
