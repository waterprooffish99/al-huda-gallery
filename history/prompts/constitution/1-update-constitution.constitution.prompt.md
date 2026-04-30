---
id: 1
title: update-constitution
stage: constitution
date: 2026-01-08
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: master
user: WaterProof Fish
command: /sp.constitution
labels: [constitution, governance, al-huda-gallery]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
tests:
 - none
---

## Prompt

```
/sp.constitution

Project Name: Al Huda Gallery – Women's Balochi Dress Platform

1. Vision

Al Huda Gallery is a women-only Balochi cultural fashion brand that sells handcrafted Balochi dresses worldwide through social platforms and a modern web presence.

The system must:

Showcase women's Balochi dresses beautifully

Support fast, photo-first selling

Automate repetitive customer replies

Support multilingual audiences

Remain simple, stable, and cloud-native

Scale without breaking if one part fails

The website and AI system exist to support social selling, not replace it.

2. Core Principles

Women-Only Focus
All designs, visuals, language, tone, and AI behavior must strictly target women's Balochi dresses only.

Image-First Experience
Photos and videos are the primary selling tool. Text supports visuals, not the other way around.

Simplicity Over Complexity
No unnecessary features. No overengineering. Everything must be easy to use by non-technical users.

Human-Assisted AI
AI assists sales but never fully replaces the shop owner in bargaining, customization, or final deal closure.

Cloud-Native & Fault-Tolerant
If one service fails, the system must degrade gracefully without crashing the whole platform.

Spec-Driven Development Discipline
All features must be derived from specifications, not ad-hoc coding.

3. Brand & Identity Rules

Brand Name: Al Huda Gallery

Logo Usage:

The provided Al Huda Gallery logo must appear:

In the website header

On the home hero section

As favicon

In AI-generated media where applicable

Logo colors must influence the site color palette

Visual Tone:

Elegant

Cultural

Modern

Decent and premium

Target Audience:

Women customers

Balochistan, Pakistan, Khaleej, and international buyers

4. Supported Languages (Mandatory)

The system must support four languages:

English (base language)

Urdu

Arabic

Persian

Rules:

English is the source language

AI dynamically translates responses

Customers interact in their preferred language automatically

5. What This System Must Do
Website Responsibilities

Display women's Balochi dress collections

Highlight new and trending designs

Provide direct contact via:

WhatsApp

Instagram

Facebook

Load fast on mobile devices

Allow easy catalog updates (add/remove designs)

AI Responsibilities

Auto-reply on WhatsApp, Instagram, and Facebook

Detect customer language

Explain what a Balochi dress is

Show available designs and colors

Share images and videos

Ask budget range politely

Explain worldwide delivery

Escalate to human when required

Explicitly Out of Scope

❌ No RAG

❌ No automated checkout

❌ No AI price negotiation

❌ No men's clothing

6. Autonomous Messaging Scope

AI is allowed to:

Greet customers

Answer FAQs

Send catalog images

Explain process and delivery

AI must escalate to human when:

Price bargaining begins

Custom embroidery is requested

Payment confirmation is needed

Customer requests urgent delivery

7. System Architecture Principles

Frontend: Modern web framework, mobile-first

Backend: Modular microservices

Database: Central catalog and customer metadata

Media Storage: Cloud storage with CDN

Messaging Layer: Separate service per platform

Each service must:

Be independently deployable

Fail without crashing others

Be replaceable without rewriting the system

8. AI Agent Model (Claude-Compatible)

The system must be designed using skills and subagents.

Required Core Skills

Product Catalog Skill

Media Delivery Skill

Language Detection Skill

Reply Composition Skill

Human Escalation Skill

Required Subagents

Catalog Agent
Knows designs, colors, availability, status (active/archived)

Sales Assistant Agent
Handles greetings and common questions

Media Agent
Sends photos and videos efficiently

Language Agent
Translates naturally into supported languages

Escalation Agent
Transfers control to the human owner instantly

9. Catalog Management Rules

Designs must be:

Addable

Editable

Archivable (not deleted permanently)

Low-demand designs must not be shown by AI

Trending designs must be prioritized in replies

No redeploy should be required for catalog updates

10. UX/UI Rules

Mobile-first design

Large imagery

Clear call-to-action buttons

Language switch visible

WhatsApp contact always accessible

No clutter

No confusing navigation

11. Analytics & Learning (Non-Intrusive)

The system may track:

Most requested designs

Language distribution

Platform source (WhatsApp, Instagram, Facebook)

No invasive tracking. No ads logic.

12. Ethics & Trust

Respect cultural values

No misleading claims

No fake availability

Clear delivery expectations

Honest representation of handmade work

13. Future-Ready (But Not Built Now)

The architecture must allow:

Adding RAG later (without refactor)

Adding recommendations later

Adding demand prediction later

But none of these are implemented in Phase 1.

14. Definition of Done

The project is considered compliant with this Constitution only if:

Women-only focus is enforced

Multilingual replies work

Autonomous replies assist but escalate correctly

Catalog updates are easy

Website is fast, modern, and image-first

System remains stable under partial failure
```

## Response snapshot

Created a comprehensive constitution file for Al Huda Gallery with all the specified principles and requirements. The constitution includes:

- Core Principles (Women-Only Focus, Image-First Experience, etc.)
- Brand & Identity Rules
- Supported Languages requirements
- System Responsibilities for both website and AI
- Autonomous Messaging Scope with clear boundaries
- System Architecture Principles
- Required Skills and Subagents
- Catalog Management Rules
- UX/UI Rules
- Analytics & Learning guidelines
- Ethics & Trust principles
- Future-Ready considerations
- Definition of Done
- Governance section

The constitution is now stored in .specify/memory/constitution.md with version 1.0.0.

## Outcome

- ✅ Impact: Created initial project constitution with comprehensive guidelines for Al Huda Gallery
- 🧪 Tests: none
- 📁 Files: Updated .specify/memory/constitution.md with complete constitution
- 🔁 Next prompts: Can proceed with feature specification and planning based on this constitution
- 🧠 Reflection: The constitution provides clear boundaries and principles that will guide all future development decisions

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): not applicable
- Prompt variant (if applicable): not applicable
- Next experiment (smallest change to try): not applicable