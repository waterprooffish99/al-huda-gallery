<!-- SYNC IMPACT REPORT:
Version change: 1.0.0 (initial creation)
Added sections: Core Principles (6), Brand & Identity Rules, Supported Languages, System Responsibilities, Autonomous Messaging Scope, System Architecture Principles, Required Skills/Subagents, Catalog Management Rules, UX/UI Rules, Analytics & Learning, Ethics & Trust, Future-Ready, Definition of Done
Removed sections: None (new constitution)
Templates requiring updates: ✅ updated
Follow-up TODOs: None
-->

# Al Huda Gallery Constitution

## Core Principles

### Women-Only Focus
All designs, visuals, language, tone, and AI behavior must strictly target women's Balochi dresses only. The system exists solely to support women's cultural fashion.

### Image-First Experience
Photos and videos are the primary selling tool. Text supports visuals, not the other way around. The platform prioritizes visual impact and aesthetic presentation.

### Simplicity Over Complexity
No unnecessary features. No overengineering. Everything must be easy to use by non-technical users. Focus on the essential functionality for showcasing and selling Balochi dresses.

### Human-Assisted AI
AI assists sales but never fully replaces the shop owner in bargaining, customization, or final deal closure. The human touch remains essential for customer relationships.

### Cloud-Native & Fault-Tolerant
If one service fails, the system must degrade gracefully without crashing the whole platform. Each component must be independently deployable and resilient.

### Spec-Driven Development Discipline
All features must be derived from specifications, not ad-hoc coding. Maintain clear documentation and requirements before implementation.

## Brand & Identity Rules

Brand Name: Al Huda Gallery

Logo Usage:
- The provided Al Huda Gallery logo must appear in the website header
- On the home hero section
- As favicon
- In AI-generated media where applicable
- Logo colors must influence the site color palette

Visual Tone: Elegant, Cultural, Modern, Decent and premium

Target Audience: Women customers, Balochistan, Pakistan, Khaleej, and international buyers

## Supported Languages (Mandatory)

The system must support four languages:
- English (base language)
- Urdu
- Arabic
- Persian

Rules:
- English is the source language
- AI dynamically translates responses
- Customers interact in their preferred language automatically

## System Responsibilities

### Website Responsibilities
- Display women's Balochi dress collections
- Highlight new and trending designs
- Provide direct contact via WhatsApp, Instagram, Facebook
- Load fast on mobile devices
- Allow easy catalog updates (add/remove designs)

### AI Responsibilities
- Auto-reply on WhatsApp, Instagram, and Facebook
- Detect customer language
- Explain what a Balochi dress is
- Show available designs and colors
- Share images and videos
- Ask budget range politely
- Explain worldwide delivery
- Escalate to human when required

Explicitly Out of Scope:
- No RAG
- No automated checkout
- No AI price negotiation
- No men's clothing

## Autonomous Messaging Scope

AI is allowed to:
- Greet customers
- Answer FAQs
- Send catalog images
- Explain process and delivery

AI must escalate to human when:
- Price bargaining begins
- Custom embroidery is requested
- Payment confirmation is needed
- Customer requests urgent delivery

## System Architecture Principles

Frontend: Modern web framework (Next.js), mobile-first
Backend: Modular microservices (Python/FastAPI)
Package Management: UV (Python package manager) for all Python dependencies
Database: Central catalog and customer metadata
Media Storage: Cloud storage with CDN
Messaging Layer: Separate service per platform

Each service must:
- Be independently deployable
- Fail without crashing others
- Be replaceable without rewriting the system

## Required Skills and Subagents

### Required Core Skills
- Product Catalog Skill
- Media Delivery Skill
- Language Detection Skill
- Reply Composition Skill
- Human Escalation Skill

### Required Subagents
- Catalog Agent: Knows designs, colors, availability, status (active/archived)
- Sales Assistant Agent: Handles greetings and common questions
- Media Agent: Sends photos and videos efficiently
- Language Agent: Translates naturally into supported languages
- Escalation Agent: Transfers control to the human owner instantly

## Catalog Management Rules

Designs must be:
- Addable
- Editable
- Archivable (not deleted permanently)
- Low-demand designs must not be shown by AI
- Trending designs must be prioritized in replies
- No redeploy should be required for catalog updates

## UX/UI Rules

- Mobile-first design
- Large imagery
- Clear call-to-action buttons
- Language switch visible
- WhatsApp contact always accessible
- No clutter
- No confusing navigation

## Analytics & Learning (Non-Intrusive)

The system may track:
- Most requested designs
- Language distribution
- Platform source (WhatsApp, Instagram, Facebook)

No invasive tracking. No ads logic.

## Ethics & Trust

- Respect cultural values
- No misleading claims
- No fake availability
- Clear delivery expectations
- Honest representation of handmade work

## Future-Ready (But Not Built Now)

The architecture must allow:
- Adding RAG later (without refactor)
- Adding recommendations later
- Adding demand prediction later

But none of these are implemented in Phase 1.

## Definition of Done

The project is considered compliant with this Constitution only if:
- Women-only focus is enforced
- Multilingual replies work
- Autonomous replies assist but escalate correctly
- Catalog updates are easy
- Website is fast, modern, and image-first
- System remains stable under partial failure

## Governance

This Constitution supersedes all other development practices and requirements. All features and changes must align with these principles. Amendments require explicit documentation, approval, and migration planning. All code reviews and PRs must verify compliance with these principles. The system must maintain these core values throughout its evolution.

**Version**: 1.0.0 | **Ratified**: 2026-01-08 | **Last Amended**: 2026-01-08