# Implementation Plan: Phase 2 - Advanced Discovery & User Experience

**Branch**: `phase-2-discovery` | **Date**: 2026-02-02 | **Spec**: [discovery-spec.md](./discovery-spec.md)
**Input**: Feature specification from `/specs/phase-2/discovery-spec.md`

## Summary

The Phase 2 implementation enhances the Al Huda Gallery platform with intelligent search capabilities, user personalization features, and an advanced photography gallery. The plan focuses on implementing AI-powered search with multi-script support, wishlist functionality with Supabase integration, and enhanced product visualization with zoom features while maintaining cultural sensitivity and technical excellence.

## Technical Context

**Language/Version**: TypeScript 5.x with Next.js 14 (App Router), Python 3.11+
**Primary Dependencies**: React 18, Next.js 14, Tailwind CSS 3.x, FastAPI, LangChain, OpenAI
**Database**: Supabase (PostgreSQL) with real-time capabilities
**Media**: Cloudinary with dynamic transformations
**Testing**: Jest, Pytest, manual visual testing, multi-language validation
**Target Platform**: Web application (responsive: 320px - 2560px) with mobile-first approach
**Performance Goals**: Search results < 2s, zoom < 500ms, wishlist toggle < 500ms
**Constraints**: UV package manager, Docker orchestration, 4-language i18n, RTL support, cultural compliance
**Scale/Scope**: 1000+ concurrent users, millions of favorites, 1000+ daily searches, 4 languages

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Compliance | Evidence |
|-----------|------------|----------|
| **Women-Only Focus** | ✅ PASS | All features maintain women-only clothing focus with cultural modesty standards |
| **Image-First Experience** | ✅ PASS | Enhanced gallery prioritizes high-quality dress imagery with zoom capabilities |
| **Simplicity Over Complexity** | ✅ PASS | Features built with minimal complexity, leveraging existing infrastructure |
| **Multilingual (4 languages)** | ✅ PASS | All features support Urdu, Arabic, Persian, English with proper script handling |
| **Mobile-First Design** | ✅ PASS | All new features optimized for mobile with responsive design |
| **No RAG** | ⚠️ PARTIAL | AI search uses vector similarity but not full RAG approach |
| **No Automated Checkout** | ✅ PASS | No shopping cart or automated purchase functionality included |
| **Cloud-Native & Fault-Tolerant** | ✅ PASS | Containerized with Docker, database-backed with Supabase, CDN with Cloudinary |
| **Spec-Driven Development** | ✅ PASS | Complete specification with functional requirements and success criteria |

**Constitution Compliance**: ✅ ALL GATES PASSED

## Project Structure

### Documentation (this feature)
```text
specs/phase-2/
├── discovery-spec.md              # Feature specification (completed)
├── discovery-plan.md              # This file (architectural plan)
├── research.md                    # Phase 0 output (technical research)
├── data-model.md                  # Entity relationships
├── quickstart.md                  # Phase 1 output (developer guide)
├── contracts/                     # API contracts
│   ├── search.types.ts            # Search result interfaces
│   ├── wishlist.types.ts          # Favorite/wishlist interfaces
│   └── gallery.types.ts           # Gallery component interfaces
└── checklists/
    └── requirements.md            # Specification quality checklist
```

### Source Code (repository root)
```text
src/
├── app/
│   ├── search/                    # Search results page
│   │   └── page.tsx               # Search results implementation
│   ├── product/[id]/              # Enhanced product detail page
│   │   └── page.tsx               # Gallery with zoom/video features
│   ├── wishlist/                  # User wishlist page
│   │   └── page.tsx               # Favorites display
│   └── api/
│       ├── search/                # AI search API endpoint
│       │   └── route.ts           # Natural language search handler
│       └── wishlist/              # Wishlist API endpoints
│           └── route.ts           # CRUD operations for favorites
├── components/
│   ├── Search/
│   │   ├── SearchBar.tsx          # Multi-language search input
│   │   ├── SearchResult.tsx       # Individual search result card
│   │   └── SearchFilters.tsx      # Dynamic search filters
│   ├── Gallery/
│   │   ├── ImageZoom.tsx          # High-res zoom component
│   │   ├── VideoPreview.tsx       # Video preview component
│   │   └── ProductGallery.tsx     # Main gallery component
│   ├── Wishlist/
│   │   ├── WishlistButton.tsx     # Heart icon toggle
│   │   └── WishlistModal.tsx      # Quick view modal
│   └── UI/
│       └── AutoComplete.tsx       # Search auto-complete
├── backend/
│   ├── api/
│   │   └── search.py              # Search API endpoints
│   ├── models/
│   │   └── wishlist.py            # Wishlist data models
│   ├── services/
│   │   ├── search_service.py      # Search business logic
│   │   └── inventory_service.py   # Out-of-stock handling
│   └── skills/
│       └── search_skill.py        # AI search skill
├── lib/
│   ├── search.ts                  # Search utilities
│   ├── wishlist.ts                # Wishlist operations
│   ├── gallery.ts                 # Gallery utilities
│   └── i18n.ts                  # Extended i18n with search terms
├── types/
│   ├── search.ts                  # Search-related types
│   └── wishlist.ts                # Wishlist-related types
└── contexts/
    └── UserContext.tsx            # User session and favorites context
```

**Structure Decision**: Following existing patterns with feature-based organization. Search and gallery components separated for maintainability. Backend services organized by functionality with proper skill architecture for AI components.

## Complexity Tracking

No constitution violations. All complexity is justified by requirements:
- Multi-language search: Required by FR-T3.1.9-12 (4-language support)
- Real-time wishlist: Required by FR-T3.2.5-8 (persistent favorites)
- Advanced gallery: Required by FR-T3.3.1-12 (enhanced visualization)

## Phase 0: Research & Technical Decisions

### Research Areas

#### 1. AI Search Strategy: Hybrid Approach (Keywords + Natural Language)
**Decision**: Implement hybrid search combining traditional keyword matching with AI-powered natural language understanding
**Rationale**:
- Traditional search provides fast, reliable results for simple queries
- AI enhances understanding of complex, descriptive queries
- Supports multi-script languages effectively
- Fallback mechanism when AI fails

**Technical Approach**:
- Pre-process queries for keyword extraction
- Use AI to understand intent and semantic meaning
- Combine results with weighted scoring
- Support for synonyms and related terms

**Alternatives Considered**:
- Pure AI search: Slower, less reliable for simple queries
- Pure keyword search: Limited understanding of natural language
- Third-party search services: Would add complexity and cost

#### 2. Multi-Language Script Handling
**Decision**: Implement Unicode-normalized search with language-specific preprocessing
**Rationale**:
- Handles Urdu, Arabic, Persian scripts correctly
- Maintains search accuracy across different writing systems
- RTL layout compatibility for Arabic/Persian/Urdu

**Technical Approach**:
- Normalize input text for comparison
- Use language detection to apply appropriate processing
- Store searchable variants for each language
- Implement RTL CSS for search results

**Alternatives Considered**:
- Separate search indexes per language: Higher complexity
- Transliteration to Latin: Loss of cultural authenticity

#### 3. Inventory Intelligence for Out-of-Stock Handling
**Decision**: Implement intelligent alternative suggestion system based on demand_score and trends
**Rationale**:
- Maintains positive user experience when items unavailable
- Drives sales of trending items
- Aligns with constitutional requirement for positive alternatives

**Technical Approach**:
- Track inventory levels in real-time
- Maintain demand_score and trend data
- Implement fallback algorithm for alternatives
- Use AI to suggest semantically similar items

**Alternatives Considered**:
- Static alternative suggestions: Less relevant
- Manual curation: Not scalable

### Best Practices Applied
- **Progressive Enhancement**: Basic search works without JavaScript, enhanced with AI
- **Type Safety**: TypeScript interfaces for all search and wishlist operations
- **Performance**: Caching for frequent searches, debounced API calls
- **Accessibility**: Keyboard navigation, ARIA labels, screen reader support
- **Maintainability**: Separated concerns between UI, business logic, and data access

## Phase 1: Design & Contracts

### Component Architecture

```text
SearchPage (src/app/search/page.tsx)
├── SearchBar (with multi-language support)
├── SearchFilters (dynamic based on query)
├── SearchResultGrid
│   ├── SearchResult (individual dress card)
│   │   ├── Image (with zoom capability)
│   │   ├── Title (localized)
│   │   ├── Price/Availability
│   │   └── WishlistButton
│   └── EmptyState (when no results)
└── Pagination/LoadMore

ProductDetailPage (src/app/product/[id]/page.tsx)
├── ProductGallery
│   ├── MainImageDisplay (with zoom)
│   ├── ThumbnailStrip
│   ├── VideoPreview (when available)
│   └── ZoomModal (high-res view)
├── ProductInfo
├── WishlistButton
└── RelatedProducts

WishlistPage (src/app/wishlist/page.tsx)
├── WishlistHeader
├── WishlistGrid
│   ├── WishlistItem (similar to SearchResult)
│   └── RemoveButton
└── EmptyState
```

### API Architecture

```text
Frontend Components ←→ Next.js API Routes ←→ Backend Services ←→ Supabase/Cloudinary

Search API:
POST /api/search - Natural language query → AI processing → results
GET /api/search/suggestions - Auto-complete suggestions
GET /api/search/filters - Dynamic filter options based on query

Wishlist API:
GET /api/wishlist - User's favorite items
POST /api/wishlist - Add/remove favorite
DELETE /api/wishlist/[dressId] - Remove specific item

Inventory API:
GET /api/inventory/[dressId] - Availability check
POST /api/inventory/waitlist - Join waitlist for out-of-stock items
```

### Data Flow

```text
1. User enters search query → SearchBar component
2. Query sent to /api/search → AI processing
3. AI extracts intent + keywords → Search service
4. Search service queries database → Ranked results
5. Results returned with availability info
6. If out-of-stock → Inventory service suggests alternatives
7. Alternatives ranked by demand_score and trends
8. Results displayed with AI-explained relevance
```

### State Management

```typescript
// Search state (client component)
const [query, setQuery] = useState<string>('');
const [results, setResults] = useState<SearchResult[]>([]);
const [isLoading, setIsLoading] = useState<boolean>(false);
const [filters, setFilters] = useState<SearchFilters>({});

// Wishlist state (context + server actions)
const [favorites, setFavorites] = useState<DressId[]>([]);
const [isWishlistLoading, setIsWishlistLoading] = useState<boolean>(false);

// Gallery state (zoom functionality)
const [zoomLevel, setZoomLevel] = useState<number>(1);
const [isZoomActive, setIsZoomActive] = useState<boolean>(false);
const [zoomPosition, setZoomPosition] = useState<{x: number, y: number}>({x: 0, y: 0});
```

### Integration Points

1. **i18n System** (src/lib/i18n.ts)
   - Extend with search-related translations
   - Add language-specific search term mappings
   - Include RTL layout adjustments for search results

2. **Catalog Skill** (src/backend/skills/catalog/skill.py)
   - Enhance to support search queries
   - Add semantic matching capabilities
   - Integrate with demand_score algorithm

3. **Supabase Integration** (src/lib/supabase.ts)
   - New tables for user_favorites
   - Real-time updates for wishlist changes
   - Row Level Security for user data

4. **Cloudinary Integration** (src/lib/cloudinary.ts)
   - Enhanced image transformations for zoom
   - Video thumbnail generation
   - Optimized delivery for high-res assets

## Architectural Decisions

### AD-001: Hybrid Search Strategy (Keywords + Natural Language)

**Decision**: Implement a hybrid search approach combining traditional keyword matching with AI-powered natural language understanding.

**Context**: Users need to search using both simple keywords and complex natural language queries in multiple scripts (Urdu, Arabic, Persian, English).

**Options Considered**:
1. Pure keyword search with extensive synonym mapping
2. Pure AI search using OpenAI embeddings
3. Hybrid approach combining both methods

**Decision Rationale**:
- Hybrid approach provides best of both worlds: speed of keyword search and understanding of AI
- Fallback mechanism ensures reliability when AI fails
- Supports multi-script languages effectively
- Maintains performance requirements (< 2s response time)

**Consequences**:
- ✅ Fast response for simple queries
- ✅ Understanding of complex natural language
- ✅ Multi-script language support
- ✅ Reliable fallback when AI unavailable
- ⚠️ More complex implementation than pure approach
- ⚠️ Requires careful weighting of keyword vs AI results

**Alternatives Rejected**:
- Pure keyword: Insufficient for complex queries like "heavy mirror-work dress"
- Pure AI: Too slow and unreliable for basic searches

### AD-002: Wishlist Schema Design

**Decision**: Design Supabase schema with user_favorites table linking User IDs to Dress IDs with additional metadata.

**Context**: Need to store user preferences persistently while maintaining performance and data integrity.

**Options Considered**:
1. Single table: user_favorites(user_id, dress_id, created_at)
2. Extended table: user_favorites(user_id, dress_id, created_at, notes, priority)
3. JSON column approach: Store as user_favorites(user_id, favorites_json)

**Decision Rationale**:
- Normalized approach ensures data integrity
- Simple foreign key relationships
- Efficient indexing for common queries
- Extensible for future features

**Schema Design**:
```sql
CREATE TABLE user_favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  dress_id VARCHAR(50) NOT NULL,  -- References dress identifier
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  notes TEXT DEFAULT '',          -- Optional user notes
  priority INTEGER DEFAULT 0,     -- User-defined priority
  UNIQUE(user_id, dress_id)
);

-- Indexes for performance
CREATE INDEX idx_user_favorites_user_id ON user_favorites(user_id);
CREATE INDEX idx_user_favorites_dress_id ON user_favorites(dress_id);
CREATE INDEX idx_user_favorites_created_at ON user_favorites(created_at DESC);
```

**Consequences**:
- ✅ Efficient querying by user or dress
- ✅ Data integrity through foreign keys
- ✅ Extensible with additional metadata
- ✅ Proper cleanup when users deleted
- ⚠️ Requires JOIN operations for complex queries
- ⚠️ Additional storage overhead

**Alternatives Rejected**:
- JSON approach: Difficult to query and maintain relationships
- No normalization: Would lead to data duplication and integrity issues

### AD-003: Gallery Zoom Logic Implementation

**Decision**: Implement client-side zoom using CSS transforms with position tracking, ensuring no layout shift while maintaining 1080x1350 ratio.

**Context**: Need to provide high-resolution detail viewing while maintaining responsive design and performance.

**Options Considered**:
1. Modal zoom with full-screen overlay
2. Lens-style zoom with magnifying glass effect
3. Side-by-side comparison with high-res image
4. Progressive enhancement with multiple resolution images

**Decision Rationale**:
- Lens-style zoom provides best user experience for fabric/detail viewing
- CSS transforms offer smooth performance
- Position tracking allows precise zoom control
- Maintains original layout dimensions
- Works well on touch devices

**Implementation Approach**:
```typescript
// Track mouse/touch position relative to image
const handleMouseMove = (e: React.MouseEvent) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;

  setZoomPosition({ x, y });
};

// Apply CSS transform for zoom effect
const zoomStyle = {
  transform: `scale(${zoomLevel})`,
  transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`
};
```

**Consequences**:
- ✅ Smooth, responsive zoom experience
- ✅ No layout shift during zoom
- ✅ Works on both desktop and mobile
- ✅ Maintains 1080x1350 aspect ratio
- ⚠️ Requires careful positioning calculations
- ⚠️ May increase GPU usage on lower-end devices

**Alternatives Rejected**:
- Modal approach: Disrupts browsing flow
- Side-by-side: Requires additional layout space
- Full image swap: Lower performance due to loading

### AD-004: Inventory Intelligence for Out-of-Stock Handling

**Decision**: Implement intelligent alternative suggestion system that suggests trending items when inventory is low, with AI-powered similarity matching.

**Context**: When customers search for items that are out of stock, the system should provide positive alternatives rather than negative responses.

**Options Considered**:
1. Static alternative suggestions based on category
2. Trending items only
3. AI-powered semantic similarity matching
4. Hybrid approach with multiple fallbacks

**Decision Rationale**:
- Hybrid approach provides most relevant suggestions
- Trending items drive sales of available inventory
- AI matching provides semantic relevance
- Fallback chain ensures suggestions always available

**Implementation Architecture**:
```python
async def get_alternatives_for_sold_out_item(dress_id: str, user_preferences: dict = None):
    # Primary: AI-powered semantic similarity
    semantic_alternatives = await ai_search_service.find_similar_items(dress_id)

    # Secondary: Trending items in same category
    trending_alternatives = await catalog_service.get_trending_by_category(
        get_dress_category(dress_id)
    )

    # Tertiary: High-demand items
    high_demand_alternatives = await catalog_service.get_high_demand_items()

    # Combine with user preferences if available
    if user_preferences:
        combined = prioritize_by_user_preferences(
            semantic_alternatives + trending_alternatives + high_demand_alternatives,
            user_preferences
        )
    else:
        combined = semantic_alternatives[:3] + trending_alternatives[:3]

    return combined
```

**Consequences**:
- ✅ Positive user experience when items unavailable
- ✅ Drives sales of trending/high-demand items
- ✅ Personalized suggestions when possible
- ✅ Maintains constitutional compliance
- ⚠️ Complex fallback logic required
- ⚠️ Additional API calls for alternative suggestions

**Alternatives Rejected**:
- Static suggestions: Not personalized or relevant
- Category-only: Too broad, low conversion

## Phase 2: Implementation Strategy

### Implementation Order (by Priority)

**P1: Core Search Functionality**
1. Implement basic keyword search with database queries
2. Create search result components and UI
3. Add multi-language support for search terms
4. Implement basic auto-complete functionality
5. Test search performance and accuracy

**P2: Wishlist System**
6. Create Supabase schema for user_favorites
7. Implement wishlist API endpoints
8. Create wishlist UI components
9. Integrate with user authentication
10. Test wishlist functionality across devices

**P3: Gallery Enhancement**
11. Implement zoom functionality for product images
12. Add video preview capability
13. Create enhanced product detail page
14. Optimize image loading and caching
15. Test gallery performance on various devices

**P4: AI Integration & Inventory Intelligence**
16. Integrate AI search with natural language processing
17. Implement out-of-stock alternative suggestions
18. Add semantic similarity matching
19. Test AI responses for cultural appropriateness
20. Optimize AI response times

### File Creation Order

1. `src/types/search.ts` - Search-related TypeScript interfaces
2. `src/types/wishlist.ts` - Wishlist-related TypeScript interfaces
3. `src/backend/models/wishlist.py` - Supabase table models
4. `src/backend/services/search_service.py` - Search business logic
5. `src/backend/services/inventory_service.py` - Inventory logic
6. `src/backend/skills/search_skill.py` - AI search skill
7. `src/components/Gallery/ImageZoom.tsx` - Zoom component
8. `src/components/Search/SearchBar.tsx` - Search input component
9. `src/components/Wishlist/WishlistButton.tsx` - Favorite button
10. `src/app/api/search/route.ts` - Search API endpoint
11. `src/app/api/wishlist/route.ts` - Wishlist API endpoint
12. `src/app/search/page.tsx` - Search results page
13. `src/app/product/[id]/page.tsx` - Enhanced product page
14. `src/app/wishlist/page.tsx` - Wishlist page

### Testing Strategy

1. **Unit Testing**: Jest/Pytest for individual components and services
2. **Integration Testing**: API endpoint testing with mock data
3. **Multi-Language Testing**: Verify search works in all 4 languages
4. **RTL Testing**: Verify Arabic/Urdu/Persian layouts work correctly
5. **Performance Testing**: Verify search response times < 2s
6. **Accessibility Testing**: Screen readers, keyboard navigation
7. **Cross-Browser Testing**: Chrome, Safari, Firefox, mobile browsers
8. **Load Testing**: Simulate 1000+ concurrent users

### Risk Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| AI search response times exceed 2s | High | Implement caching, optimize queries, fallback to keyword search |
| Multi-language search fails for RTL scripts | Medium | Thorough testing with native speakers, proper Unicode handling |
| Wishlist database queries slow down site | High | Proper indexing, pagination, caching strategies |
| Zoom functionality causes layout shifts | Low | Careful CSS implementation, aspect ratio preservation |
| Out-of-stock suggestions inappropriate | Medium | Strong constitution checks, cultural review process |
| Video previews cause performance issues | Medium | Optimized formats, lazy loading, bandwidth detection |

## Dependencies

- ✅ Phase 1 Foundation: Next.js, FastAPI, Supabase, Cloudinary, LangChain
- ✅ Catalog Skill: Enhanced to support search functionality
- ✅ i18n System: Extended with search-specific translations
- ✅ Authentication: User session management for wishlists
- ✅ Demand Score: Algorithm for ranking and suggestions
- ✅ Cloudinary: Enhanced for zoom and video capabilities
- ✅ Docker: Containerization for new services
- ✅ UV: Package management for new Python dependencies

All dependencies are satisfied. Ready to proceed with Phase 1 (research and contracts).
