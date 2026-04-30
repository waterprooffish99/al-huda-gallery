---
id: 2
title: create-specification
stage: spec
date: 2026-01-08
surface: agent
model: claude-sonnet-4-5-20250929
feature: al-huda-gallery
branch: master
user: WaterProof Fish
command: /sp.specification
labels: [specification, al-huda-gallery, phase-1]
links:
  spec: specs/al-huda-gallery/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/al-huda-gallery/spec.md
tests:
 - none
---

## Prompt

```
/sp.specification

Project: Al Huda Gallery – Women's Balochi Dress Platform
Phase: 1 (Core Platform)

1. Scope of This Specification

This specification defines exactly what will be built in Phase 1 for Al Huda Gallery.

It covers:

Website behavior

AI autonomous messaging behavior

Catalog management

Language handling

Agent responsibilities

Non-functional requirements

It explicitly excludes:

RAG

Online checkout

Automated price negotiation

Men's clothing

2. User Types
2.1 Customer (External)

Browses women's Balochi dresses

Communicates via WhatsApp, Instagram, Facebook

Speaks English, Urdu, Arabic, or Persian

2.2 Shop Owner (Internal)

Manages dress catalog

Uploads and removes images

Handles final bargaining and payments

Monitors conversations

3. Website Functional Requirements
3.1 Home Page

Displays Al Huda Gallery logo

Highlights latest women's collections

Shows cultural brand identity

Includes clear WhatsApp contact CTA

Supports language switching

3.2 Collections Page

Lists women's Balochi dresses only

Shows large, high-quality images

Supports filtering by:

Color

Category

Availability

Shows trending designs first

3.3 Product Detail Page

Displays multiple images per dress

Shows available colors

Provides WhatsApp, Instagram, Facebook buttons

No price is finalized on the website

3.4 About Page

Explains what women's Balochi dresses are

Builds cultural trust

Content rendered in all supported languages

3.5 Contact Page

WhatsApp

Instagram

Facebook Messenger

No email dependency

4. Catalog Management Requirements
4.1 Dress Entity

Each dress must contain:

Unique ID

Name

Category

Available colors

Images (multiple)

Status:

Active

Archived

Demand score (manual or inferred)

4.2 Catalog Operations

Add new designs

Update existing designs

Archive low-demand designs

Restore archived designs

No permanent deletion in Phase 1

4.3 AI Catalog Rules

AI must only show active designs

Archived designs must never appear in replies

High-demand designs are prioritized

5. Autonomous Messaging Specification
5.1 Supported Platforms

WhatsApp Business

Instagram DM

Facebook Messenger

5.2 Message Flow

Customer sends message

Language detected automatically

Greeting is sent

Intent is identified:

What is a Balochi dress

Show designs

Available colors

Delivery information

Images are shared when relevant

Escalation offered when needed

5.3 AI Boundaries

AI may:

Answer FAQs

Show images

Explain delivery

AI must escalate when:

Price discussion begins

Custom work is requested

Payment is mentioned

6. Language Support Specification
6.1 Supported Languages

English (base)

Urdu

Arabic

Persian

6.2 Translation Rules

English is the canonical source

All responses translated dynamically

Tone must remain polite and culturally respectful

7. AI Agent & Skill Specification
7.1 Core Skills
Product Catalog Skill

Fetch active designs

Rank by demand

Filter by color and category

Media Delivery Skill

Attach images and videos

Optimize media size for platform

Language Detection Skill

Detect customer language

Route response accordingly

Reply Composition Skill

Generate polite, clear replies

Maintain women-only context

Human Escalation Skill

Transfer conversation instantly

Preserve chat context

7.2 Subagents
Catalog Agent

Reads catalog

Applies visibility rules

Sales Assistant Agent

Handles greetings and FAQs

Media Agent

Sends images and videos

Language Agent

Performs translation

Escalation Agent

Hands over to shop owner

Each agent must be:

Stateless or minimally stateful

Independently testable

Replaceable

8. UX/UI Specification

Mobile-first

Clean, modern layout

Large visuals

Minimal text

Always-visible WhatsApp CTA

Brand colors derived from logo

No dark patterns

No clutter

9. Non-Functional Requirements
9.1 Performance

Fast page load

CDN-backed images

9.2 Reliability

Partial system failure must not crash the whole platform

9.3 Security

No public exposure of admin functions

Safe handling of customer messages

9.4 Maintainability

Modular services

Clear boundaries

Spec-aligned code only

10. Analytics Requirements (Minimal)

Track:

Most requested designs

Language usage

Platform source

No customer profiling beyond operational need

11. Deployment Constraints

Cloud-native

Container-friendly

Independent service deployment

Zero-downtime updates preferred

12. Acceptance Criteria

The system is complete when:

Website is live and branded

Autonomous replies work across platforms

Language switching works correctly

Only women's designs are shown

Manual escalation works instantly

Catalog updates reflect without redeploy

13. Change Management

Any future change must:

Start from Constitution

Update Specification

Never bypass Spec Driven Development
```

## Response snapshot

Created a comprehensive specification document for the Al Huda Gallery Phase 1 project at specs/al-huda-gallery/spec.md. The specification includes:

- Detailed scope of Phase 1 requirements
- Clear user type definitions (Customer and Shop Owner)
- Complete website functional requirements (Home Page, Collections, Product Detail, About, Contact)
- Catalog management requirements with dress entity specifications
- Autonomous messaging specification with platform support and message flow
- Language support specification for all four required languages
- AI agent and skill specifications with clear boundaries for AI behavior
- UX/UI specifications following mobile-first approach
- Non-functional requirements for performance, reliability, security and maintainability
- Analytics requirements for operational tracking
- Deployment constraints for cloud-native architecture
- Acceptance criteria for project completion
- Change management process

The specification aligns with the project constitution and clearly defines boundaries for AI behavior while ensuring women-only focus and cultural sensitivity.

## Outcome

- ✅ Impact: Created comprehensive Phase 1 specification aligned with project constitution
- 🧪 Tests: none
- 📁 Files: Created specs/al-huda-gallery/spec.md with complete specification
- 🔁 Next prompts: Can proceed with planning and task breakdown based on this specification
- 🧠 Reflection: The specification provides clear boundaries for development while maintaining focus on cultural values and business requirements

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): not applicable
- Prompt variant (if applicable): not applicable
- Next experiment (smallest change to try): not applicable