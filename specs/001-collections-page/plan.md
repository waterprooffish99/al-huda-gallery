# Implementation Plan: Collections Page

**Branch**: `001-collections-page` | **Date**: 2026-01-08 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-collections-page/spec.md`

## Summary

The Collections Page showcases women-only Balochi dresses in a responsive grid layout with filtering capabilities by category and color. The page prioritizes trending designs, maintains cultural sensitivity, and supports four languages (English, Urdu, Arabic, Persian) with full RTL support. Implementation uses Next.js App Router with client-side state management for filters, static dress data, and consistent brand styling from existing components.

## Technical Context

**Language/Version**: TypeScript 5.x with Next.js 14 (App Router)
**Primary Dependencies**: React 18, Next.js 14, Tailwind CSS 3.x, next/image
**Storage**: Static data (TypeScript array/JSON file, no database)
**Testing**: Next.js build validation, TypeScript type checking, manual visual testing
**Target Platform**: Web (mobile-first responsive: 320px - 2560px)
**Project Type**: Web application (Next.js App Router with client components)
**Performance Goals**: LCP < 2.5s, filter updates < 500ms, FID < 100ms, CLS < 0.1
**Constraints**: No backend/database, client-side only, 4-language i18n, RTL support, women-only imagery
**Scale/Scope**: 12-20 dress items initially, 5 categories, 7 colors, 4 languages, 3 breakpoints

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Compliance | Evidence |
|-----------|------------|----------|
| **Women-Only Focus** | ✅ PASS | Spec FR-018 explicitly requires women-only imagery and cultural modesty standards |
| **Image-First Experience** | ✅ PASS | Grid layout prioritizes dress images with 3:4 aspect ratio, consistent with Home Page collection section |
| **Simplicity Over Complexity** | ✅ PASS | No backend, no database, static data, simple client-side filtering, no over-engineering |
| **Multilingual (4 languages)** | ✅ PASS | Spec FR-009 requires all text from i18n files for English, Urdu, Arabic, Persian |
| **Mobile-First Design** | ✅ PASS | Spec FR-001 requires responsive grid: 1 column (mobile), 2 columns (tablet), 3-4 columns (desktop) |
| **No RAG** | ✅ PASS | Not applicable for this feature (static catalog display) |
| **No Automated Checkout** | ✅ PASS | Spec FR-016 explicitly excludes checkout, cart, and purchase functionality |
| **Cloud-Native & Fault-Tolerant** | ✅ PASS | Static page with graceful degradation (empty/loading states), no external dependencies |
| **Spec-Driven Development** | ✅ PASS | Complete specification with 18 functional requirements, 10 success criteria, 3 user stories |

**Constitution Compliance**: ✅ ALL GATES PASSED

## Project Structure

### Documentation (this feature)

```text
specs/001-collections-page/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (architectural plan)
├── research.md          # Phase 0 output (technical research)
├── data-model.md        # Phase 1 output (dress entity structure)
├── quickstart.md        # Phase 1 output (developer guide)
├── contracts/           # Phase 1 output (TypeScript interfaces)
│   └── dress.types.ts   # Dress entity and filter types
└── checklists/
    └── requirements.md  # Specification quality checklist (completed)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── collections/
│   │   ├── page.tsx                    # Collections page (NEW)
│   │   └── [id]/
│   │       └── page.tsx                # Dress detail page (placeholder for T2.4)
│   ├── layout.tsx                      # Root layout (existing)
│   └── page.tsx                        # Home page (existing)
├── components/
│   ├── collections/
│   │   ├── CollectionsGrid.tsx         # Main grid component (NEW)
│   │   ├── DressCard.tsx               # Individual dress card (NEW)
│   │   ├── FilterControls.tsx          # Category/color filters (NEW)
│   │   └── EmptyState.tsx              # No results state (NEW)
│   ├── Header.tsx                      # Existing header
│   ├── Footer.tsx                      # Existing footer
│   ├── WhatsAppButton.tsx              # Existing WhatsApp CTA
│   └── LatestCollection.tsx            # Existing (reference for styling)
├── lib/
│   ├── i18n.ts                         # i18n config (EXTEND)
│   ├── brand.ts                        # Brand constants (existing)
│   └── dresses.ts                      # Dress data and utilities (NEW)
├── types/
│   └── dress.ts                        # Dress entity types (NEW)
└── contexts/
    └── LocaleContext.tsx               # Locale state (existing)

public/
└── images/
    └── dresses/                        # Dress images (existing directory)
```

**Structure Decision**: Using Next.js App Router structure with feature-based organization. Collections-specific components grouped under `components/collections/` for maintainability. Dress data and types separated into dedicated files for reusability across T2.3 (Collections) and T2.4 (Detail Page).

## Complexity Tracking

No constitution violations. All complexity is justified by requirements:
- Client-side filtering: Required by FR-003 (immediate updates without page reload)
- Multiple components: Required for separation of concerns (grid, card, filters, empty state)
- Static data structure: Simplest approach per constitution (no backend/database)

## Phase 0: Research & Technical Decisions

### Research Areas

1. **Filter State Management**
   - Decision: React useState for filter state (category, colors)
   - Rationale: Simple, no external state library needed for this scope
   - Alternatives: URL query params (deferred to future), Context API (overkill)

2. **Dress Data Structure**
   - Decision: TypeScript interface with static array in `lib/dresses.ts`
   - Rationale: Type-safe, easy to extend, no backend needed
   - Alternatives: JSON file (less type-safe), API (out of scope)

3. **Filter Logic**
   - Decision: Array.filter() with multiple predicates (category AND color)
   - Rationale: Simple, performant for 12-20 items, easy to test
   - Alternatives: Complex filter library (overkill), backend filtering (out of scope)

4. **Trending Prioritization**
   - Decision: Array.sort() with trending flag before filtering
   - Rationale: Simple boolean flag, sorts once on mount
   - Alternatives: Complex scoring algorithm (premature optimization)

5. **Image Optimization**
   - Decision: Next.js Image component with lazy loading
   - Rationale: Built-in optimization, automatic responsive images
   - Alternatives: Manual lazy loading (more complex), third-party library (unnecessary)

6. **RTL Layout**
   - Decision: Leverage existing LocaleContext, CSS logical properties
   - Rationale: Already implemented in T2.1, consistent approach
   - Alternatives: Manual RTL styles (duplicate effort)

### Best Practices Applied

- **Component Composition**: Small, focused components (DressCard, FilterControls, EmptyState)
- **Type Safety**: TypeScript interfaces for all data structures
- **Performance**: Lazy loading images below fold, memoization for filter logic
- **Accessibility**: Keyboard navigation, ARIA labels, semantic HTML
- **Maintainability**: Separate data from presentation, reusable utilities

## Phase 1: Design & Contracts

### Component Architecture

```text
CollectionsPage (src/app/collections/page.tsx)
├── FilterControls (category, color selection)
├── CollectionsGrid (dress display)
│   ├── DressCard (individual dress)
│   │   ├── Image (Next.js Image)
│   │   ├── Title (localized)
│   │   ├── Category (localized)
│   │   └── Link (to detail page)
│   └── EmptyState (no results)
└── (WhatsAppButton from layout)
```

### Data Flow

```text
1. Page loads → Load dress data from lib/dresses.ts
2. Sort by trending flag → Trending dresses first
3. User selects filter → Update filter state
4. Filter logic runs → Array.filter() with predicates
5. Grid re-renders → Display filtered dresses
6. User clicks card → Navigate to /collections/[id]
```

### State Management

```typescript
// Filter state (client component)
const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
const [selectedColors, setSelectedColors] = useState<Color[]>([]);

// Derived state (computed)
const filteredDresses = useMemo(() => {
  return dresses
    .filter(dress => !selectedCategory || dress.category === selectedCategory)
    .filter(dress => selectedColors.length === 0 ||
      dress.colors.some(c => selectedColors.includes(c)));
}, [dresses, selectedCategory, selectedColors]);
```

### Integration Points

1. **i18n System** (src/lib/i18n.ts)
   - Extend translations with Collections page content
   - Add category labels (casual, festive, bridal, traditional, modern)
   - Add color labels (burgundy, emerald, amber, white, black, navy, gold)
   - Add UI text (filters, empty state, loading state)

2. **Brand System** (src/lib/brand.ts)
   - Use existing color palette (Burgundy, Emerald, Amber)
   - Maintain consistent styling with LatestCollection component

3. **Routing** (Next.js App Router)
   - Collections page: `/collections`
   - Detail page: `/collections/[id]` (placeholder for T2.4)

4. **Layout** (src/app/layout.tsx)
   - Use existing Header, Footer, WhatsAppButton
   - Maintain LocaleProvider for language switching

## Phase 2: Implementation Strategy

### Implementation Order (by Priority)

**P1: Browse All Dresses (MVP)**
1. Create dress data structure and static data
2. Create DressCard component (reuse LatestCollection styling)
3. Create CollectionsGrid component
4. Create Collections page with grid
5. Add i18n translations for basic content
6. Test responsive layout (1-2-3-4 columns)

**P2: Filter by Category and Color**
7. Create FilterControls component
8. Implement filter state management
9. Implement filter logic (category AND color)
10. Add i18n translations for filters
11. Test filter combinations and empty state

**P3: View Trending and Featured Designs**
12. Add trending flag to dress data
13. Implement trending sort logic
14. Add visual badge for trending dresses
15. Test trending prioritization with filters

### File Creation Order

1. `src/types/dress.ts` - Type definitions
2. `src/lib/dresses.ts` - Static dress data
3. `src/lib/i18n.ts` - Extend translations
4. `src/components/collections/DressCard.tsx` - Card component
5. `src/components/collections/EmptyState.tsx` - Empty state
6. `src/components/collections/CollectionsGrid.tsx` - Grid component
7. `src/components/collections/FilterControls.tsx` - Filter controls
8. `src/app/collections/page.tsx` - Collections page

### Testing Strategy

1. **Build Validation**: `npm run build` must pass without errors
2. **Type Checking**: TypeScript compilation must pass
3. **Visual Testing**: Manual verification on mobile/tablet/desktop
4. **Filter Testing**: Verify all filter combinations work correctly
5. **i18n Testing**: Verify all 4 languages display correctly
6. **RTL Testing**: Verify Arabic/Urdu/Persian layout is correct
7. **Performance Testing**: Verify LCP < 2.5s, filter updates < 500ms

### Risk Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Filter performance degrades with more dresses | Medium | Use useMemo for filter logic, consider virtualization if > 100 items |
| Image loading slows page | High | Use Next.js Image with priority/lazy loading, optimize image sizes |
| RTL layout breaks with filters | Medium | Test thoroughly with Arabic/Urdu, use CSS logical properties |
| Empty state not clear | Low | Provide actionable message with "Clear filters" button |
| Trending logic unclear | Low | Document sorting algorithm, add visual badge |

## Architectural Decisions

### AD-001: Client-Side Filtering vs. Server-Side

**Decision**: Client-side filtering with React state

**Context**: Collections page needs to filter dresses by category and color with immediate updates (< 500ms per SC-002).

**Options Considered**:
1. Client-side filtering with React state
2. Server-side filtering with API calls
3. URL query params with server components

**Decision Rationale**:
- Spec explicitly excludes backend/database (FR-017)
- 12-20 items is small enough for client-side filtering
- Immediate updates without network latency
- Simpler implementation, no API needed

**Consequences**:
- ✅ Fast filter updates (< 500ms guaranteed)
- ✅ No backend complexity
- ✅ Works offline
- ⚠️ May need refactoring if catalog grows > 100 items
- ⚠️ Filter state not shareable via URL (acceptable for MVP)

**Alternatives Rejected**:
- Server-side: Violates FR-017 (no backend), adds unnecessary complexity
- URL params: Adds complexity, not required by spec (nice-to-have for future)

### AD-002: Static Data Structure vs. CMS

**Decision**: Static TypeScript array in `lib/dresses.ts`

**Context**: Need to store dress data (title, category, colors, image, trending status) for display.

**Options Considered**:
1. Static TypeScript array
2. JSON file
3. Headless CMS (Contentful, Sanity)
4. Database (PostgreSQL, MongoDB)

**Decision Rationale**:
- Spec explicitly excludes backend/database (FR-017)
- Constitution principle: Simplicity over complexity
- 12-20 items is manageable as static data
- Type-safe with TypeScript interfaces
- Easy to update for development/testing

**Consequences**:
- ✅ Simple, no external dependencies
- ✅ Type-safe with TypeScript
- ✅ Fast (no network requests)
- ⚠️ Requires code change to update catalog (acceptable for Phase 1)
- ⚠️ Will need migration to CMS/database in future (T3.1-T3.4)

**Alternatives Rejected**:
- JSON file: Less type-safe, no significant benefit
- CMS: Premature, violates simplicity principle, not required for Phase 1
- Database: Violates FR-017, adds unnecessary complexity

### AD-003: Component Styling Approach

**Decision**: Reuse LatestCollection styling patterns with Tailwind CSS

**Context**: Collections page must maintain visual consistency with Home Page (FR-012).

**Options Considered**:
1. Reuse LatestCollection component styling
2. Create new design system
3. Use CSS modules
4. Use styled-components

**Decision Rationale**:
- Spec requires consistency with Home Page collection section (FR-012)
- Tailwind CSS already in use across project
- DressCard should match existing card design
- Maintains brand colors and spacing

**Consequences**:
- ✅ Visual consistency across pages
- ✅ Faster development (reuse patterns)
- ✅ Consistent brand identity
- ⚠️ Tightly coupled to LatestCollection design (acceptable trade-off)

**Alternatives Rejected**:
- New design: Violates FR-012 (consistency requirement)
- CSS modules: Adds complexity, Tailwind already in use
- styled-components: Not in project, adds dependency

## Next Steps

1. **Phase 0 Complete**: Research decisions documented above
2. **Phase 1 Next**: Create data-model.md, contracts/, quickstart.md
3. **Phase 2 Next**: Run `/sp.tasks` to generate implementation tasks
4. **Implementation**: Follow task order (P1 → P2 → P3)
5. **Verification**: Build test, visual testing, i18n testing, PHR creation

## Dependencies

- ✅ T2.1 (Base Layout & Navigation): Header, Footer, WhatsApp button, LocaleContext
- ✅ T2.2 (Home Page): LatestCollection styling reference, brand colors
- ✅ i18n System: Translation infrastructure (extend with Collections content)
- ✅ Brand Assets: Color palette, typography, logo
- ✅ Next.js Image: Optimized image loading
- ✅ Routing: App Router for page and navigation

All dependencies are satisfied. Ready to proceed with Phase 1 (data model and contracts).
