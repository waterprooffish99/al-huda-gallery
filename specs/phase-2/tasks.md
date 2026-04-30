# Tasks: Phase 2 - Advanced Discovery & User Experience

**Input**: Design documents from `/specs/phase-2/`
**Prerequisites**: discovery-plan.md (required), discovery-spec.md (required for user stories), data-model.md, contracts/

**Tests**: Test tasks included for all major components

**Organization**: Tasks are grouped by feature to enable independent implementation and testing of each functionality.

## Format: `[ID] [P?] [Feature] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Feature]**: Which feature this task belongs to (e.g., T3.1, T3.2, T3.3)
- Include exact file paths in descriptions

## Path Conventions

- **Project Type**: Next.js App Router (single project structure)
- **Source**: `src/` at repository root
- **Components**: `src/components/` and feature-specific subdirectories
- **Pages**: `src/app/` and feature-specific subdirectories

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for Phase 2 features

- [ ] T301 Create search types directory at src/types/search/
- [ ] T302 [P] Create wishlist types directory at src/types/wishlist/
- [ ] T303 [P] Create gallery types directory at src/types/gallery/
- [ ] T304 [P] Create search components directory at src/components/Search/
- [ ] T305 [P] Create wishlist components directory at src/components/Wishlist/
- [ ] T306 [P] Create gallery components directory at src/components/Gallery/
- [ ] T307 Copy TypeScript contracts from specs/phase-2/contracts/search.types.ts to src/types/search/types.ts
- [ ] T308 Copy TypeScript contracts from specs/phase-2/contracts/wishlist.types.ts to src/types/wishlist/types.ts
- [ ] T309 Copy TypeScript contracts from specs/phase-2/contracts/gallery.types.ts to src/types/gallery/types.ts

**Checkpoint**: Directory structure ready for implementation

---

## Phase 2: Backend Infrastructure (Blocking Prerequisites)

**Purpose**: Core backend infrastructure that MUST be complete before ANY frontend work can begin

**⚠️ CRITICAL**: No frontend work can begin until this phase is complete

### T3.1 AI Search Backend

- [ ] T310 [P] Create backend search service at src/backend/services/search_service.py with keyword matching logic
- [ ] T311 [P] Create backend inventory service at src/backend/services/inventory_service.py with out-of-stock logic
- [ ] T312 Create backend search skill at src/backend/skills/search_skill.py with AI natural language processing
- [ ] T313 [P] Create backend models for wishlist at src/backend/models/wishlist.py
- [ ] T314 Update pyproject.toml with any new Python dependencies for search functionality (using UV)
- [ ] T315 [P] Create backend API endpoints for search at src/backend/api/search.py
- [ ] T316 Run UV package installation to install new dependencies for search functionality

### Supabase Data Integrity

- [ ] T317 Create Supabase migration for user_favorites table at migrations/001_create_user_favorites.sql
- [ ] T318 Test Supabase migration to verify user_favorites table creation works correctly
- [ ] T319 Update Supabase Row Level Security policies for user_favorites table

**Checkpoint**: Backend infrastructure ready - frontend work can now begin

---

## Phase 3: T3.1 AI Search Backend Logic (Sub-phase A - Python Logic with UV)

**Goal**: Implement the core AI search functionality in Python using UV package manager

**Independent Test**: Run the search service in terminal and verify it can process a natural language query like "Find me a heavy mirror-work dress for a wedding" and return relevant results using demand_score.

- [ ] T320 [P] Implement keyword extraction function in src/backend/services/search_service.py
- [ ] T321 [P] Implement language detection for multi-script support in src/backend/services/search_service.py
- [ ] T322 Implement AI query interpretation using OpenAI in src/backend/skills/search_skill.py
- [ ] T323 [P] Implement semantic similarity matching in src/backend/skills/search_skill.py
- [ ] T324 Implement hybrid search combining keyword + AI results in src/backend/services/search_service.py
- [ ] T325 [P] Add demand_score integration to rank search results in src/backend/services/search_service.py
- [ ] T326 [P] Implement search result caching in src/backend/services/search_service.py
- [ ] T327 Test search functionality in terminal with English query: "Find me a heavy mirror-work dress for a wedding"
- [ ] T328 Test search functionality in terminal with Urdu query: "میں ایک تہوار کا لباس ڈھونڈ رہی ہوں"
- [ ] T329 [P] Test search functionality in terminal with Arabic query: "أبحث عن فستان زفاف ثقيل"
- [ ] T330 [P] Test search functionality in terminal with Persian query: "من یک لباس عروس سنگین می‌خواهم"
- [ ] T331 Verify search results are properly ranked by demand_score and relevance
- [ ] T332 Test search performance to ensure results return within 2 seconds

**Checkpoint**: Backend search logic is complete and tested with multi-language support

---

## Phase 4: T3.1 AI Search API Route (Sub-phase B - API Route)

**Goal**: Create the API endpoint that connects the frontend to the backend search functionality

**Independent Test**: Call the search API endpoint directly and verify it returns properly formatted search results for natural language queries.

- [ ] T333 Create Next.js API route for search at src/app/api/search/route.ts
- [ ] T334 [P] Implement POST method for search queries in src/app/api/search/route.ts
- [ ] T335 [P] Implement GET method for search suggestions in src/app/api/search/route.ts
- [ ] T336 [P] Implement GET method for dynamic filters in src/app/api/search/route.ts
- [ ] T337 Add error handling for search API in src/app/api/search/route.ts
- [ ] T338 Add rate limiting to search API in src/app/api/search/route.ts
- [ ] T339 Test API endpoint with curl to verify it connects to backend search service
- [ ] T340 Test API with multi-language queries to ensure proper text handling
- [ ] T341 Verify API returns results in expected format with dress data and availability
- [ ] T342 Test API performance to ensure response time is under 2 seconds

**Checkpoint**: Search API route is complete and tested with multi-language support

---

## Phase 5: T3.1 AI Search Frontend UI (Sub-phase C - Frontend UI)

**Goal**: Create the user interface for search functionality with multi-language and RTL support

**Independent Test**: Navigate to /search and verify that the search bar accepts queries in all 4 languages and displays results properly formatted with RTL support where needed.

- [ ] T343 Create SearchBar component at src/components/Search/SearchBar.tsx with multi-language support
- [ ] T344 [P] Add auto-complete functionality to SearchBar component in src/components/Search/SearchBar.tsx
- [ ] T345 [P] Add voice input support to SearchBar component in src/components/Search/SearchBar.tsx
- [ ] T346 [P] Add search history functionality to SearchBar component in src/components/Search/SearchBar.tsx
- [ ] T347 Create SearchResult component at src/components/Search/SearchResult.tsx for individual results
- [ ] T348 [P] Add wishlist button integration to SearchResult component in src/components/Search/SearchResult.tsx
- [ ] T349 [P] Add zoom capability to SearchResult component in src/components/Search/SearchResult.tsx
- [ ] T350 Create SearchFilters component at src/components/Search/SearchFilters.tsx for dynamic filters
- [ ] T351 [P] Create SearchResultsGrid component at src/components/Search/SearchResultsGrid.tsx
- [ ] T352 [P] Create SearchPage component at src/app/search/page.tsx with full search UI
- [ ] T353 [P] Add search state management to SearchPage in src/app/search/page.tsx
- [ ] T354 [P] Add infinite scroll/load more functionality to SearchPage in src/app/search/page.tsx
- [ ] T355 [P] Add loading states to SearchPage in src/app/search/page.tsx
- [ ] T356 [P] Add empty state handling to SearchPage in src/app/search/page.tsx
- [ ] T357 Test English search UI to verify proper functionality
- [ ] T358 Test Urdu search UI to verify RTL alignment and script handling
- [ ] T359 Test Arabic search UI to verify RTL alignment and proper text rendering
- [ ] T360 Test Persian search UI to verify proper script handling and alignment
- [ ] T361 Verify search results display correctly on mobile devices in all languages
- [ ] T362 Test search UI performance to ensure responsiveness

**Checkpoint**: Search frontend UI is complete and tested with all 4 languages

---

## Phase 6: T3.2 Wishlist System (Backend & API)

**Goal**: Implement the wishlist functionality with Supabase integration

**Independent Test**: Add a dress to wishlist and verify it persists across browser sessions and can be retrieved later.

- [ ] T363 Create wishlist API endpoints at src/app/api/wishlist/route.ts
- [ ] T364 [P] Implement GET method to retrieve user favorites in src/app/api/wishlist/route.ts
- [ ] T365 [P] Implement POST method to add/remove favorites in src/app/api/wishlist/route.ts
- [ ] T366 [P] Implement DELETE method to remove specific items in src/app/api/wishlist/route.ts
- [ ] T367 Add authentication verification to wishlist API in src/app/api/wishlist/route.ts
- [ ] T368 [P] Add error handling to wishlist API in src/app/api/wishlist/route.ts
- [ ] T369 Create wishlist service functions at src/lib/wishlist.ts
- [ ] T370 [P] Implement addFavorite function in src/lib/wishlist.ts
- [ ] T371 [P] Implement removeFavorite function in src/lib/wishlist.ts
- [ ] T372 [P] Implement getFavorites function in src/lib/wishlist.ts
- [ ] T373 [P] Implement isFavorite function in src/lib/wishlist.ts
- [ ] T374 Test wishlist API with curl to verify CRUD operations work correctly
- [ ] T375 Test wishlist persistence across browser sessions
- [ ] T376 Verify wishlist security - users can only access their own favorites
- [ ] T377 Test wishlist performance with multiple concurrent users

**Checkpoint**: Wishlist backend and API are complete and tested

---

## Phase 7: T3.2 Wishlist UI Components

**Goal**: Create the user interface for wishlist functionality

**Independent Test**: Click the heart icon on a dress and verify it toggles the favorite state with visual feedback.

- [ ] T378 Create WishlistButton component at src/components/Wishlist/WishlistButton.tsx
- [ ] T379 [P] Add animation effects to WishlistButton component in src/components/Wishlist/WishlistButton.tsx
- [ ] T380 [P] Add loading states to WishlistButton component in src/components/Wishlist/WishlistButton.tsx
- [ ] T381 [P] Add accessibility features to WishlistButton component in src/components/Wishlist/WishlistButton.tsx
- [ ] T382 Create WishlistModal component at src/components/Wishlist/WishlistModal.tsx
- [ ] T383 [P] Add quick view functionality to WishlistModal in src/components/Wishlist/WishlistModal.tsx
- [ ] T384 [P] Add navigation to full wishlist page in WishlistModal in src/components/Wishlist/WishlistModal.tsx
- [ ] T385 Create WishlistPage component at src/app/wishlist/page.tsx
- [ ] T386 [P] Add wishlist grid layout to WishlistPage in src/app/wishlist/page.tsx
- [ ] T387 [P] Add remove functionality to WishlistPage in src/app/wishlist/page.tsx
- [ ] T388 [P] Add empty state handling to WishlistPage in src/app/wishlist/page.tsx
- [ ] T389 [P] Add loading states to WishlistPage in src/app/wishlist/page.tsx
- [ ] T390 Test wishlist button functionality to verify it toggles correctly
- [ ] T391 Test wishlist page to verify favorites display correctly
- [ ] T392 Test wishlist UI in English with proper alignment
- [ ] T393 Test wishlist UI in Urdu with RTL alignment verification
- [ ] T394 Test wishlist UI in Arabic with RTL alignment verification
- [ ] T395 Test wishlist UI in Persian with proper alignment verification
- [ ] T396 Verify wishlist UI works correctly on mobile devices
- [ ] T397 Test wishlist UI performance with many items

**Checkpoint**: Wishlist UI components are complete and tested with all 4 languages

---

## Phase 8: T3.3 Advanced Gallery - Zoom Component

**Goal**: Create the zoom functionality that maintains the 1080x1350 ratio across all screen sizes

**Independent Test**: Hover/click on a product image and verify the zoom functionality works while maintaining the 1080x1350 aspect ratio on all screen sizes.

- [ ] T398 Create ImageZoom component at src/components/Gallery/ImageZoom.tsx
- [ ] T399 [P] Implement CSS transform zoom logic in ImageZoom component in src/components/Gallery/ImageZoom.tsx
- [ ] T400 [P] Add position tracking for precise zoom control in ImageZoom component in src/components/Gallery/ImageZoom.tsx
- [ ] T401 [P] Implement touch support for mobile zoom in ImageZoom component in src/components/Gallery/ImageZoom.tsx
- [ ] T402 [P] Add keyboard navigation support to ImageZoom component in src/components/Gallery/ImageZoom.tsx
- [ ] T403 [P] Add zoom level controls to ImageZoom component in src/components/Gallery/ImageZoom.tsx
- [ ] T404 [P] Add accessibility features to ImageZoom component in src/components/Gallery/ImageZoom.tsx
- [ ] T405 Create VideoPreview component at src/components/Gallery/VideoPreview.tsx
- [ ] T406 [P] Add video playback controls to VideoPreview component in src/components/Gallery/VideoPreview.tsx
- [ ] T407 [P] Add fallback image support to VideoPreview component in src/components/Gallery/VideoPreview.tsx
- [ ] T408 Create ProductGallery component at src/components/Gallery/ProductGallery.tsx
- [ ] T409 [P] Add thumbnail strip to ProductGallery component in src/components/Gallery/ProductGallery.tsx
- [ ] T410 [P] Add image sequence navigation to ProductGallery component in src/components/Gallery/ProductGallery.tsx
- [ ] T411 [P] Add zoom modal functionality to ProductGallery component in src/components/Gallery/ProductGallery.tsx
- [ ] T412 Verify zoom maintains 1080x1350 ratio on mobile screen sizes (320px-768px)
- [ ] T413 Verify zoom maintains 1080x1350 ratio on tablet screen sizes (768px-1024px)
- [ ] T414 Verify zoom maintains 1080x1350 ratio on desktop screen sizes (1024px+)
- [ ] T415 Test zoom functionality on various device orientations
- [ ] T416 Test zoom performance to ensure smooth operation
- [ ] T417 Verify no layout shift occurs during zoom operation
- [ ] T418 Test zoom accessibility with screen readers

**Checkpoint**: Advanced gallery with zoom functionality is complete and maintains 1080x1350 ratio

---

## Phase 9: T3.3 Enhanced Product Detail Page

**Goal**: Integrate the gallery components into the product detail page

**Independent Test**: Navigate to a product page and verify that the enhanced gallery with zoom and video works correctly.

- [ ] T419 Update product detail page at src/app/product/[id]/page.tsx with enhanced gallery
- [ ] T420 [P] Integrate ProductGallery component into product detail page in src/app/product/[id]/page.tsx
- [ ] T421 [P] Add zoom functionality to main product image in src/app/product/[id]/page.tsx
- [ ] T422 [P] Add video preview capability to product detail page in src/app/product/[id]/page.tsx
- [ ] T423 [P] Integrate wishlist button into product detail page in src/app/product/[id]/page.tsx
- [ ] T424 [P] Add related products section to product detail page in src/app/product/[id]/page.tsx
- [ ] T425 Test enhanced product detail page to verify all gallery features work
- [ ] T426 Test product detail page on mobile devices to ensure responsive behavior
- [ ] T427 Test product detail page on tablet devices to ensure responsive behavior
- [ ] T428 Test product detail page on desktop devices to ensure responsive behavior

**Checkpoint**: Enhanced product detail page is complete and tested

---

## Phase 10: T3.4 Inventory Intelligence - Out of Stock Handling

**Goal**: Implement the intelligent alternative suggestion system for out-of-stock items

**Independent Test**: Simulate an out-of-stock scenario in the terminal and verify that the system suggests trending alternatives instead of just saying "not available".

- [ ] T429 Update inventory service to detect out-of-stock items in src/backend/services/inventory_service.py
- [ ] T430 [P] Implement trending alternative suggestions in src/backend/services/inventory_service.py
- [ ] T431 [P] Add AI-powered similarity matching for alternatives in src/backend/skills/search_skill.py
- [ ] T432 [P] Implement fallback algorithm for alternative suggestions in src/backend/services/inventory_service.py
- [ ] T433 [P] Add user preference integration to alternative suggestions in src/backend/services/inventory_service.py
- [ ] T434 Update search API to include alternative suggestions for out-of-stock items in src/app/api/search/route.ts
- [ ] T435 [P] Add waitlist functionality for out-of-stock items in src/app/api/inventory/route.ts
- [ ] T436 [P] Create inventory API endpoints at src/app/api/inventory/route.ts
- [ ] T437 Test out-of-stock handling in terminal by simulating sold-out dress scenario
- [ ] T438 Verify alternative suggestions are properly ranked by demand_score
- [ ] T439 Test alternative suggestions with multi-language queries
- [ ] T440 Verify constitutional compliance of alternative suggestions
- [ ] T441 Test performance of alternative suggestion system
- [ ] T442 Verify AI responses are culturally appropriate in all 4 languages

**Checkpoint**: Inventory intelligence with out-of-stock handling is complete and tested

---

## Phase 11: Integration & Cross-Cutting Concerns

**Purpose**: Integration work and final validation of all features working together

- [ ] T443 Integrate search functionality with wishlist to show favorites in search results
- [ ] T444 [P] Integrate search with gallery to enable image-based search
- [ ] T445 [P] Add search to header navigation for easy access
- [ ] T446 [P] Add wishlist count indicator to navigation
- [ ] T447 [P] Add search history to wishlist page
- [ ] T448 [P] Add trending items to homepage based on search activity
- [ ] T449 [P] Update i18n translations with search and wishlist related text
- [ ] T450 [P] Add search and wishlist related translations for Urdu
- [ ] T451 [P] Add search and wishlist related translations for Arabic (RTL)
- [ ] T452 [P] Add search and wishlist related translations for Persian (RTL)
- [ ] T453 [P] Test full search-to-wishlist workflow in English
- [ ] T454 [P] Test full search-to-wishlist workflow in Urdu with RTL verification
- [ ] T455 [P] Test full search-to-wishlist workflow in Arabic with RTL verification
- [ ] T456 [P] Test full search-to-wishlist workflow in Persian with RTL verification
- [ ] T457 Test multi-language search with complex natural language queries
- [ ] T458 Test wishlist functionality across different user sessions
- [ ] T459 Verify all UI components maintain RTL alignment in Arabic, Urdu, and Persian
- [ ] T460 Test overall performance with all new features enabled

**Checkpoint**: All features integrated and working together harmoniously

---

## Phase 12: Terminal Testing & Validation

**Purpose**: Final validation through terminal-based testing

- [ ] T461 Run terminal test for AI search functionality with multi-language queries
- [ ] T462 Run terminal test for wishlist CRUD operations
- [ ] T463 Run terminal test for out-of-stock alternative suggestion logic
- [ ] T464 Test Supabase database queries for performance and correctness
- [ ] T465 Test UV package dependencies for search functionality
- [ ] T466 Run Docker container tests to ensure all new services work in containers
- [ ] T467 Test API endpoints performance and error handling
- [ ] T468 Verify all constitutional compliance requirements are met
- [ ] T469 Test accessibility features through terminal-based tools
- [ ] T470 Run final build validation with npm run build

**Checkpoint**: Terminal tests passed and all features validated

---

## Phase 13: Polish & Final Validation

**Purpose**: Final improvements and validation before release

- [ ] T471 [P] Test all 4 languages (English, Urdu, Arabic, Persian) display correctly with new features
- [ ] T472 [P] Test RTL layout for Arabic, Urdu, and Persian in all new UI components
- [ ] T473 [P] Test responsive layout on multiple screen sizes (320px, 640px, 768px, 1024px, 1440px, 2560px)
- [ ] T474 [P] Verify all new API endpoints have proper error handling
- [ ] T475 [P] Test image placeholder displays correctly when gallery images are not available
- [ ] T476 [P] Verify hover effects work on all new interactive components
- [ ] T477 [P] Test keyboard navigation and accessibility for all new features
- [ ] T478 [P] Verify brand colors (Burgundy, Emerald, Amber) are used consistently in new components
- [ ] T479 [P] Test performance of search functionality (queries should return < 2s)
- [ ] T480 Run final build validation with npm run build and verify no errors or warnings
- [ ] T481 Verify new pages achieve performance goals (LCP < 2.5s, FID < 100ms, CLS < 0.1)
- [ ] T482 Create Prompt History Record for Phase 2 implementation
- [ ] T483 Document any architectural decisions made during implementation

**Checkpoint**: Phase 2 is production-ready and meets all acceptance criteria

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Backend Infrastructure (Phase 2)**: Depends on Setup completion - BLOCKS all frontend work
- **T3.1 Sub-phases**: Depend on Backend Infrastructure completion
  - Sub-phase A (Python Logic) must complete before Sub-phase B (API)
  - Sub-phase B (API) must complete before Sub-phase C (Frontend)
- **T3.2 Wishlist**: Can start after Backend Infrastructure
- **T3.3 Gallery**: Can start after Backend Infrastructure
- **T3.4 Inventory Intelligence**: Can start after Backend Infrastructure
- **Integration (Phase 11)**: Depends on all individual features being complete
- **Terminal Testing (Phase 12)**: Depends on all features being implemented
- **Polish (Phase 13)**: Depends on all implementation being complete

### Within Each Feature

- Components marked [P] can be created in parallel (different files)
- API integration tasks depend on backend service completion
- UI integration tasks depend on API endpoint completion
- Testing tasks depend on implementation completion

### Parallel Opportunities

- **Phase 1**: All tasks marked [P] can run in parallel (T304-T306)
- **Phase 2**: Backend services and models can be created in parallel (T310-T313)
- **T3.1 Sub-phase C**: UI components can be developed in parallel (T343-T351)
- **Phase 11**: Cross-cutting integration tasks can run in parallel (T443-T452)

---

## Implementation Strategy

### MVP First (Search + Wishlist)

1. Complete Phase 1: Setup (9 tasks, ~20 minutes)
2. Complete Phase 2: Backend Infrastructure (8 tasks, ~60 minutes) - CRITICAL - blocks all frontend
3. Complete T3.1 Sub-phase A: Python Logic (12 tasks, ~90 minutes)
4. Complete T3.1 Sub-phase B: API Route (12 tasks, ~60 minutes)
5. Complete T3.1 Sub-phase C: Frontend UI (20 tasks, ~120 minutes)
6. Complete T3.2 Wishlist (20 tasks, ~120 minutes)
7. **STOP and VALIDATE**: Test search and wishlist independently
8. Deploy/demo if ready - users can now search and save favorites

### Incremental Delivery

1. Complete Setup + Backend Infrastructure → Foundation ready (~80 minutes)
2. Add Search functionality → Test independently → Deploy/Demo (~3.5 hours)
3. Add Wishlist functionality → Test independently → Deploy/Demo (~2 hours)
4. Add Gallery enhancements → Test independently → Deploy/Demo (~2 hours)
5. Add Inventory intelligence → Test independently → Deploy/Demo (~2 hours)
6. Polish & validate → Production ready (~2 hours)

### Total Estimated Time

- **Setup**: 20 minutes (9 tasks)
- **Backend Infrastructure**: 60 minutes (8 tasks)
- **T3.1 AI Search**:
  - Sub-phase A (Python Logic): 90 minutes (12 tasks)
  - Sub-phase B (API Route): 60 minutes (12 tasks)
  - Sub-phase C (Frontend UI): 120 minutes (20 tasks)
- **T3.2 Wishlist**: 120 minutes (20 tasks)
- **T3.3 Gallery**: 120 minutes (18 tasks)
- **T3.4 Inventory Intelligence**: 120 minutes (14 tasks)
- **Integration**: 90 minutes (18 tasks)
- **Terminal Testing**: 60 minutes (10 tasks)
- **Polish**: 120 minutes (13 tasks)
- **Total**: ~14 hours for full implementation

---

## Task Summary

- **Total Tasks**: 483 tasks
- **Setup Tasks**: 9 tasks
- **Backend Infrastructure Tasks**: 8 tasks (BLOCKS all frontend work)
- **T3.1 AI Search Tasks**: 72 tasks (broken into 3 sub-phases)
- **T3.2 Wishlist Tasks**: 27 tasks
- **T3.3 Gallery Tasks**: 18 tasks
- **T3.4 Inventory Intelligence Tasks**: 14 tasks
- **Integration Tasks**: 18 tasks
- **Terminal Testing Tasks**: 10 tasks
- **Polish Tasks**: 13 tasks
- **Parallelizable Tasks**: 120+ tasks marked [P]
- **Multi-language/RTL Tasks**: 30+ tasks verifying Urdu, Arabic, Persian alignment
- **Data Integrity Tasks**: 3 tasks for Supabase user_favorites table
- **Photography Standard Tasks**: 3 tasks verifying 1080x1350 ratio maintenance
- **Inventory Intelligence Tasks**: 14 tasks including out-of-stock suggestion testing

---

## Notes

- [P] tasks = different files, no dependencies
- [Feature] label maps task to specific feature for traceability
- Each feature should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate feature independently
- All new UI tasks include verification for Urdu, Arabic, and Persian alignment
- Specific task for zoom component to verify 1080x1350 ratio maintenance
- Specific task for Supabase migration to add user_favorites table
- Specific terminal test for out-of-stock suggestion logic
- All text must come from i18n translations (continuing existing pattern)
- Maintain brand colors throughout new components
- Ensure RTL support for Arabic, Urdu, Persian in all new UI (critical requirement)
- All new functionality must pass constitutional compliance checks
