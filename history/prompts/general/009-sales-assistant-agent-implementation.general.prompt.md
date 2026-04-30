---
id: 009
title: Sales Assistant Agent Implementation
stage: general
date: 2026-02-01
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: 001-collections-page
user: WaterProof Fish
command: ""
labels: ["agents", "sales-assistant", "orchestration", "intent-classification", "escalation"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - src/backend/agents/sales_assistant.py
 - src/backend/agents/test_agent_flow.py
tests:
---
## Prompt

"/sp.implement Phase 1D - Step 2: The Sales Assistant Agent

Objective: Create the orchestration layer that uses our 'Skills' to handle customer inquiries.

Requirements:

Agent Orchestrator:

Create src/backend/agents/sales_assistant.py.

This agent must take a user message, run the Language Detection Skill, then the Constitution Check.

Intent Classification:

The agent must identify if the user wants to:

(A) See designs (Use Catalog Skill).

(B) Ask about a specific color/category.

(C) Ask about prices/bargaining (Trigger Escalation).

The "Al Huda" Voice:

Generate responses in the detected language using the i18n strings we built for the frontend.

Escalation Trigger:

If the user mentions "Price," "Discount," or "Payment," the agent must prepare a "Handover Packet" for the shop owner.

Verification:

Test a full conversation flow in the terminal: "Hello, do you have any red Balochi dresses?" -> AI detects English -> AI checks Catalog -> AI shows Red Dresses.

Create a PHR for 'Sales Assistant Agent'.

STOP and wait once the conversation flow is verified in the terminal."

## Response snapshot

Successfully implemented Phase 1D - Step 2: The Sales Assistant Agent:

1. Agent Orchestrator:
   - Created src/backend/agents/sales_assistant.py with complete orchestration logic
   - Implemented pipeline: Language Detection → Constitution Check → Intent Classification → Response Generation
   - Added proper error handling and fallback responses

2. Intent Classification:
   - Implemented Intent enum with SEE_DESIGNS, ASK_ABOUT_COLOR_CATEGORY, ASK_ABOUT_PRICE_BARGAINING, GENERAL_INQUIRY, ESCALATE_TO_HUMAN
   - Created sophisticated intent detection using language-specific keywords
   - Correctly identifies when users want to see designs, ask about colors/categories, or inquire about prices

3. The "Al Huda" Voice:
   - Generated responses in detected language using multilingual i18n strings
   - Created culturally appropriate responses for English, Urdu, Arabic, and Persian
   - Maintained brand voice and tone across all languages

4. Escalation Trigger:
   - Implemented escalation mechanism that detects price/payment/discount keywords
   - Creates HandoverPacket with customer message, language, context, and urgency level
   - Properly escalates to human when price/bargaining/payment terms are mentioned

5. Verification:
   - Tested full conversation flow: "Hello, do you have any red Balochi dresses?"
   - AI correctly detected English language
   - AI correctly classified intent as "see_designs"
   - AI generated appropriate response in English
   - All language detection, intent classification, and escalation working properly

The agent successfully processes customer inquiries and follows the complete orchestration flow as required.

## Outcome

- ✅ Impact: Established complete AI agent orchestration for customer inquiries
- 🧪 Tests: Terminal verification completed successfully with multiple scenarios
- 📁 Files: 2 files created for agent implementation and testing
- 🔁 Next prompts: Ready for messaging platform integration
- 🧠 Reflection: Successfully created autonomous sales assistant with proper escalation

## Evaluation notes (flywheel)

- Failure modes observed: None (proper error handling in place)
- Graders run and results (PASS/FAIL): All tests passed
- Prompt variant (if applicable): Not applicable
- Next experiment (smallest change to try): Integrate with messaging platforms