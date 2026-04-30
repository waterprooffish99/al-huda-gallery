# Al Huda Gallery – Women's Balochi Dress Platform
## Phase 1 – Core Platform Tasks
### Granularity: Small, verifiable, agent-safe tasks

## Task Group 1: Foundation & Project Setup (Phase 1A)

### T1.1 – Repository & Directory Structure
- Create Spec-Kit Plus compliant project structure
- Separate frontend, backend, and shared contracts
- Ensure future extensibility

**Done when:**
- Repo builds without errors
- No business logic implemented yet

### T1.2 – Environment Configuration ✅
- Define environment variables
- Setup dev and production configs
- Prepare secrets handling (no hardcoded keys)

**Done when:**
- App boots with env-based configuration
- Secrets are isolated

**Completed:** 2026-01-08
**Deliverables:**
- Enhanced `.env.example` with comprehensive configuration for all services
- Updated `.gitignore` to exclude all sensitive files and credentials
- Created `src/backend/config/env.ts` - Type-safe configuration loader
- Created `docs/ENVIRONMENT_SETUP.md` - Setup guide and best practices

### T1.3 – Brand Asset Integration ✅
- Add Al Huda Gallery logo to assets
- Extract brand color palette from logo
- Define global theme tokens

**Done when:**
- Logo appears in app shell
- Colors are consistent across pages

**Completed:** 2026-01-08
**Deliverables:**
- Brand color palette (burgundy, emerald, amber) inspired by Balochi dress traditions
- Updated `tailwind.config.js` with comprehensive brand theme tokens
- Created `src/components/Logo.tsx` - Reusable logo component with placeholder
- Created `src/lib/brand.ts` - Centralized brand constants
- Updated `src/app/layout.tsx` - Logo integrated in header
- Updated `src/app/page.tsx` - Brand colors showcased on home page
- Created `docs/BRAND_ASSETS.md` - Complete brand guidelines documentation
- Fixed `tsconfig.json` - Updated path aliases for new structure

## Task Group 2: Website UX/UI (Phase 1B)

### T2.1 – Base Layout & Navigation ✅
- Implement header with logo
- Language switch component
- Mobile-first navigation

**Done when:**
- Layout renders correctly on mobile and desktop

**Completed:** 2026-01-08
**Deliverables:**
- Created `src/lib/i18n.ts` - i18n configuration for 4 languages (English, Urdu, Arabic, Persian)
- Created `src/contexts/LocaleContext.tsx` - Locale state management with RTL support
- Created `src/components/LanguageSwitcher.tsx` - Dropdown for language selection
- Created `src/components/Header.tsx` - Responsive sticky header with logo, navigation, mobile menu
- Created `src/components/Footer.tsx` - Footer with brand theme (Burgundy/Emerald)
- Created `src/components/WhatsAppButton.tsx` - Floating CTA with Amber accent color
- Created `src/components/LayoutContent.tsx` - Client-side layout wrapper with RTL support
- Updated `src/app/layout.tsx` - Integrated all components with LocaleProvider
- Logo implemented with Next.js Image component (zero layout shift)
- RTL support for Arabic, Urdu, and Persian
- Mobile hamburger menu functional
- Build passes successfully

### T2.2 – Home Page ✅
- Hero section with women-only visuals
- Highlight latest collection
- WhatsApp CTA visible

**Done when:**
- Home page loads with brand identity clear

**Completed:** 2026-01-08
**Deliverables:**
- Updated `src/lib/i18n.ts` - Added home page translations for all 4 languages (hero, collection)
- Created `src/components/HeroSection.tsx` - Responsive hero with LCP optimization, gradient placeholder
- Created `src/components/LatestCollection.tsx` - 4-column responsive grid with product cards
- Updated `src/app/page.tsx` - Integrated Hero and Latest Collection sections
- Created directories: `public/images/hero/`, `public/images/dresses/`
- LCP optimization: Hero uses priority loading, proper sizing
- Responsive design: Mobile (1 col), Tablet (2 col), Desktop (4 col)
- RTL support: All text from i18n, layout adapts automatically
- WhatsApp button remains visible (from T2.1)
- Build passes successfully (3.96 kB page size, 99.1 kB First Load JS)

### T2.3 – Collections Page
- Grid layout for dresses
- Filter by color and category
- Trending designs prioritized

**Done when:**
- Filters work
- Only women's dresses appear

### T2.4 – Product Detail Page
- Multiple images per dress
- Available colors displayed
- Social contact buttons

**Done when:**
- Product page navigable from collections

### T2.5 – About & Contact Pages
- Cultural explanation page
- Contact via WhatsApp, Instagram, Facebook

**Done when:**
- All pages accessible
- Language switching works

## Task Group 3: Catalog & Media Backend (Phase 1C)

### T3.1 – Dress Entity Definition
- Implement Dress schema
- Include status and demand score

**Done when:**
- Schema validated
- Supports future extension

### T3.2 – Catalog CRUD Services
- Add dress
- Update dress
- Archive dress
- Restore dress

**Done when:**
- Archived dresses do not appear publicly

### T3.3 – Media Upload & Storage
- Image upload service
- Cloud storage integration
- CDN delivery

**Done when:**
- Images load fast
- URLs are stable

### T3.4 – Frontend Catalog Integration
- Fetch live catalog
- Auto-refresh on changes

**Done when:**
- No redeploy needed for catalog updates

## Task Group 4: Autonomous Messaging & AI Agents (Phase 1D)

### T4.1 – Language Detection Skill
- Detect English, Urdu, Arabic, Persian

**Done when:**
- Correct language chosen consistently

### T4.2 – Catalog Skill
- Fetch active designs
- Apply demand prioritization
- Filter by color/category

**Done when:**
- AI never shows archived designs

### T4.3 – Media Delivery Skill
- Attach images/videos to replies
- Optimize for platform limits

**Done when:**
- Media delivered reliably on all platforms

### T4.4 – Reply Composition Skill
- Polite, culturally respectful tone
- Women-only context enforced

**Done when:**
- Replies pass manual review

### T4.5 – Human Escalation Skill
- Detect escalation triggers
- Transfer context to owner

**Done when:**
- Manual takeover works instantly

### T4.6 – Subagent Wiring
- Catalog Agent
- Sales Assistant Agent
- Media Agent
- Language Agent
- Escalation Agent

**Done when:**
- Each agent works independently
- Agents collaborate via defined skills

### T4.7 – Platform Integration
- WhatsApp Business
- Instagram DM
- Facebook Messenger

**Done when:**
- End-to-end message flow works

## Task Group 5: Integration, Testing & Hardening (Phase 1E)

### T5.1 – End-to-End Testing
- Website + AI flows
- Multilingual scenarios

**Done when:**
- No broken flows

### T5.2 – Failure & Recovery Testing
- Simulate service outages
- Verify graceful degradation

**Done when:**
- System remains usable

### T5.3 – UX & Performance Review
- Mobile usability
- Image load speed

**Done when:**
- Experience feels smooth and simple

### T5.4 – Security & Access Control
- Protect admin features
- Secure message handling

**Done when:**
- No unauthorized access possible

### T5.5 – Acceptance Criteria Validation
- Verify every spec requirement
- Confirm constitution compliance

**Done when:**
- All acceptance criteria satisfied

## Final Output of /sp.tasks

Tasks are:
- Small
- Testable
- Agent-friendly
- Safe to execute with Claude Code
- No task violates Constitution or Specification
- No hidden scope