# Tasks: Collections Page

**Input**: Design documents from `/specs/001-collections-page/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), data-model.md, contracts/

**Tests**: No test tasks included (not requested in feature specification)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Project Type**: Next.js App Router (single project structure)
- **Source**: `src/` at repository root
- **Components**: `src/components/` and `src/components/collections/`
- **Pages**: `src/app/collections/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create types directory at src/types/
- [ ] T002 [P] Create collections components directory at src/components/collections/
- [ ] T003 [P] Create collections page directory at src/app/collections/
- [ ] T004 Copy TypeScript contracts from specs/001-collections-page/contracts/dress.types.ts to src/types/dress.ts

**Checkpoint**: Directory structure ready for implementation

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Extend i18n translations in src/lib/i18n.ts with Collections page content (collectionsHeading, collectionsSubtitle, filterByCategory, filterByColor, allCategories, clearFilters)
- [ ] T006 Add category labels to i18n translations in src/lib/i18n.ts (categoryCasual, categoryFestive, categoryBridal, categoryTraditional, categoryModern) for all 4 languages
- [ ] T007 Add color labels to i18n translations in src/lib/i18n.ts (colorBurgundy, colorEmerald, colorAmber, colorWhite, colorBlack, colorNavy, colorGold) for all 4 languages
- [ ] T008 Add empty state and UI text to i18n translations in src/lib/i18n.ts (noDressesFound, noDressesAvailable, tryDifferentFilters, loadingDresses, trendingBadge, viewDressDetails) for all 4 languages
- [ ] T009 Create static dress data file at src/lib/dresses.ts with 12-20 dress items covering all categories and colors
- [ ] T010 Add utility functions to src/lib/dresses.ts (sortDressesByTrending, filterDressesByCategory, filterDressesByColors)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Browse All Dresses (Priority: P1) 🎯 MVP

**Goal**: Display all available Balochi dresses in a responsive grid layout that adapts to mobile (1 column), tablet (2 columns), and desktop (3-4 columns)

**Independent Test**: Navigate to /collections and verify that dress cards are displayed in a responsive grid layout. Test on mobile (< 640px), tablet (640-1024px), and desktop (> 1024px) to confirm column counts.

### Implementation for User Story 1

- [ ] T011 [P] [US1] Create DressCard component at src/components/collections/DressCard.tsx with dress image, title, category, color indicators, and link to detail page
- [ ] T012 [P] [US1] Add trending badge display logic to DressCard component in src/components/collections/DressCard.tsx
- [ ] T013 [P] [US1] Add hover effects and brand color styling to DressCard component in src/components/collections/DressCard.tsx matching LatestCollection styling
- [ ] T014 [P] [US1] Create EmptyState component at src/components/collections/EmptyState.tsx with localized messages and clear filters action
- [ ] T015 [P] [US1] Create CollectionsGrid component at src/components/collections/CollectionsGrid.tsx with responsive grid layout (1-2-3-4 columns)
- [ ] T016 [US1] Create Collections page at src/app/collections/page.tsx with page header, grid integration, and locale context
- [ ] T017 [US1] Add dress data loading and sorting logic to Collections page in src/app/collections/page.tsx (sort by trending first)
- [ ] T018 [US1] Integrate CollectionsGrid and EmptyState components into Collections page in src/app/collections/page.tsx
- [ ] T019 [P] [US1] Create placeholder dress detail page at src/app/collections/[id]/page.tsx with "Coming in T2.4" message
- [ ] T020 [US1] Run build validation with npm run build and verify Collections page compiles without errors
- [ ] T021 [US1] Manually test responsive layout on mobile (< 640px shows 1 column), tablet (640-1024px shows 2 columns), desktop (> 1024px shows 3-4 columns)
- [ ] T022 [US1] Verify dress card navigation to detail page works correctly
- [ ] T023 [US1] Test empty state display when no dresses are available

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently. Customers can browse all dresses in a responsive grid.

---

## Phase 4: User Story 2 - Filter by Category and Color (Priority: P2)

**Goal**: Allow customers to filter dresses by category (casual, festive, bridal, traditional, modern) and color (burgundy, emerald, amber, white, black, navy, gold) with immediate grid updates

**Independent Test**: Select different category and color filters and verify that the grid updates to show only matching dresses. Test filter combinations (category AND color), clear filters functionality, and empty state when no matches found.

### Implementation for User Story 2

- [ ] T024 [US2] Create FilterControls component at src/components/collections/FilterControls.tsx with category filter buttons
- [ ] T025 [US2] Add color filter buttons with color swatches to FilterControls component in src/components/collections/FilterControls.tsx
- [ ] T026 [US2] Add clear filters button to FilterControls component in src/components/collections/FilterControls.tsx
- [ ] T027 [US2] Add RTL layout support to FilterControls component in src/components/collections/FilterControls.tsx using LocaleContext
- [ ] T028 [US2] Add filter state management to Collections page in src/app/collections/page.tsx (selectedCategory, selectedColors with useState)
- [ ] T029 [US2] Implement filter logic in Collections page in src/app/collections/page.tsx using useMemo for performance (category AND color filtering)
- [ ] T030 [US2] Integrate FilterControls component into Collections page in src/app/collections/page.tsx between header and grid
- [ ] T031 [US2] Update EmptyState component in src/components/collections/EmptyState.tsx to show different messages based on hasFilters prop
- [ ] T032 [US2] Test category filter functionality (select "Bridal" shows only bridal dresses)
- [ ] T033 [US2] Test color filter functionality (select "Burgundy" shows only burgundy dresses)
- [ ] T034 [US2] Test combined filters (category AND color shows only dresses matching both)
- [ ] T035 [US2] Test clear filters button resets all filters and shows all dresses
- [ ] T036 [US2] Test empty state displays when filters match no dresses
- [ ] T037 [US2] Test RTL layout for filter controls in Arabic, Urdu, and Persian languages

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. Customers can browse all dresses and filter by category/color.

---

## Phase 5: User Story 3 - View Trending and Featured Designs (Priority: P3)

**Goal**: Display trending or featured dresses at the top of the grid with visual distinction (badge) to help customers discover popular or new arrivals

**Independent Test**: Verify that dresses marked as trending appear at the top of the grid with a "Trending" badge. Test that trending prioritization works with filters applied (trending dresses matching filters still appear first).

### Implementation for User Story 3

- [ ] T038 [US3] Verify trending flag is set on 2-3 dresses in static data at src/lib/dresses.ts
- [ ] T039 [US3] Verify sortDressesByTrending utility function in src/lib/dresses.ts sorts trending dresses first
- [ ] T040 [US3] Verify Collections page in src/app/collections/page.tsx applies trending sort before filtering
- [ ] T041 [US3] Verify DressCard component in src/components/collections/DressCard.tsx displays trending badge with brand accent color
- [ ] T042 [US3] Test trending dresses appear at top of grid on page load
- [ ] T043 [US3] Test trending badge is visually distinct (Amber accent color, positioned top-left)
- [ ] T044 [US3] Test trending prioritization works with category filter applied
- [ ] T045 [US3] Test trending prioritization works with color filter applied
- [ ] T046 [US3] Test page displays correctly when no dresses are marked as trending

**Checkpoint**: All user stories should now be independently functional. Customers can browse, filter, and see trending dresses.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final validation

- [ ] T047 [P] Test all 4 languages (English, Urdu, Arabic, Persian) display correctly on Collections page
- [ ] T048 [P] Test RTL layout for Arabic, Urdu, and Persian (text direction, filter alignment, card layout)
- [ ] T049 [P] Test responsive layout on multiple screen sizes (320px, 640px, 768px, 1024px, 1440px, 2560px)
- [ ] T050 [P] Verify WhatsApp CTA button remains visible and doesn't obstruct content
- [ ] T051 [P] Test image placeholder displays correctly when dress images are not available
- [ ] T052 [P] Verify hover effects work on dress cards (scale, shadow, border color)
- [ ] T053 [P] Test keyboard navigation and accessibility (tab through filters and cards)
- [ ] T054 [P] Verify brand colors (Burgundy, Emerald, Amber) are used consistently
- [ ] T055 [P] Test filter performance with useMemo (updates should be < 500ms)
- [ ] T056 Run final build validation with npm run build and verify no errors or warnings
- [ ] T057 Verify page achieves performance goals (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- [ ] T058 Create Prompt History Record for Collections Page implementation

**Checkpoint**: Collections Page is production-ready and meets all acceptance criteria

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Extends US1 but independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Enhances US1 but independently testable

### Within Each User Story

- Components marked [P] can be created in parallel (different files)
- Page integration tasks depend on component completion
- Testing tasks depend on implementation completion
- Each story should be fully tested before moving to next priority

### Parallel Opportunities

- **Phase 1**: All tasks marked [P] can run in parallel (T002, T003)
- **Phase 2**: All i18n translation tasks (T005-T008) can run in parallel, then data tasks (T009-T010)
- **Phase 3 (US1)**: Component creation tasks (T011-T015) can run in parallel
- **Phase 6**: All testing tasks marked [P] (T047-T055) can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch all components for User Story 1 together:
Task: "Create DressCard component at src/components/collections/DressCard.tsx"
Task: "Create EmptyState component at src/components/collections/EmptyState.tsx"
Task: "Create CollectionsGrid component at src/components/collections/CollectionsGrid.tsx"

# After components complete, integrate into page:
Task: "Create Collections page at src/app/collections/page.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (4 tasks, ~10 minutes)
2. Complete Phase 2: Foundational (6 tasks, ~30 minutes) - CRITICAL - blocks all stories
3. Complete Phase 3: User Story 1 (13 tasks, ~2 hours)
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready - customers can now browse all dresses

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready (~40 minutes)
2. Add User Story 1 → Test independently → Deploy/Demo (MVP! ~2 hours)
3. Add User Story 2 → Test independently → Deploy/Demo (~1.5 hours)
4. Add User Story 3 → Test independently → Deploy/Demo (~1 hour)
5. Polish & validate → Production ready (~1 hour)
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together (~40 minutes)
2. Once Foundational is done:
   - Developer A: User Story 1 components (T011-T015 in parallel)
   - Developer B: User Story 2 FilterControls (T024-T027)
   - Developer C: User Story 3 verification (T038-T041)
3. Stories integrate and test independently

### Total Estimated Time

- **Setup**: 10 minutes (4 tasks)
- **Foundational**: 30 minutes (6 tasks)
- **User Story 1 (MVP)**: 2 hours (13 tasks)
- **User Story 2**: 1.5 hours (14 tasks)
- **User Story 3**: 1 hour (9 tasks)
- **Polish**: 1 hour (12 tasks)
- **Total**: 6 hours for full implementation

---

## Task Summary

- **Total Tasks**: 58 tasks
- **Setup Tasks**: 4 tasks
- **Foundational Tasks**: 6 tasks (BLOCKS all user stories)
- **User Story 1 Tasks**: 13 tasks (MVP)
- **User Story 2 Tasks**: 14 tasks
- **User Story 3 Tasks**: 9 tasks
- **Polish Tasks**: 12 tasks
- **Parallelizable Tasks**: 18 tasks marked [P]

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- No backend or database tasks (per FR-017)
- No test tasks (not requested in specification)
- All text must come from i18n translations (per FR-009)
- Maintain brand colors throughout (per FR-011)
- Ensure RTL support for Arabic, Urdu, Persian (per FR-010)
