# PRD: Agent Config Generator

## Introduction

A web application that generates optimized configuration files (SOUL.md, USER.md, MEMORY.md) for OpenClaw/Moltbot users through a guided conversational interview. Most users struggle to configure these files effectively because they don't know what information matters or how to articulate it. This tool uses therapeutic interview techniques (OARS methodology from Motivational Interviewing) to extract the right information and generate production-ready config files.

**Business model:** $5 one-time payment per generation. Users complete the interview, preview generated files, pay, then download.

---

## Goals

- Guide users through a conversational interview that extracts communication preferences, personal context, and memory configuration
- Generate three cohesive, cross-referenced markdown files optimized for OpenClaw
- Achieve 95% gross margin ($5 revenue, ~$0.25 LLM cost per generation)
- Capture email for receipts and re-download access
- Launch as standalone brand (name TBD)

---

## User Flow

```
Landing Page
    ↓
Email Capture (simple form)
    ↓
Interview: SOUL.md questions (~5 min)
    ↓
Interview: USER.md questions (~8 min)
    ↓
Interview: MEMORY.md questions (~3 min)
    ↓
Coherence Check (AI cross-references answers, flags conflicts)
    ↓
Preview (editable preview of all 3 files)
    ↓
Payment ($5 via Stripe)
    ↓
Download (zip with 3 .md files)
    ↓
Confirmation email with re-download link
```

---

## User Stories

### US-001: Project scaffolding and base layout
**Description:** As a developer, I need the project structure and shared layout so all pages have consistent styling.

**Acceptance Criteria:**
- [ ] Next.js 16 project initialized with App Router
- [ ] Tailwind CSS configured
- [ ] shadcn/ui installed with base components (Button, Input, Card, Dialog)
- [ ] Base layout with centered content container (max-w-2xl)
- [ ] Custom font configured (warm, retro aesthetic — e.g., Space Grotesk or similar)
- [ ] Color palette defined in Tailwind config (warm tones, not corporate)
- [ ] Typecheck passes

---

### US-002: Landing page with value proposition
**Description:** As a visitor, I want to understand what this tool does so I can decide whether to use it.

**Acceptance Criteria:**
- [ ] Hero section with headline, subheadline, and CTA button
- [ ] Brief explanation of what SOUL.md, USER.md, MEMORY.md are
- [ ] "How it works" section (3 steps: Answer questions → Preview files → Download)
- [ ] Price displayed clearly ($5 one-time)
- [ ] CTA button navigates to /start
- [ ] Mobile responsive
- [ ] Typecheck passes
- [ ] Verify changes work in browser

---

### US-003: Email capture page
**Description:** As a user, I want to provide my email so I can receive my files and re-download later.

**Acceptance Criteria:**
- [ ] Email input with validation (valid email format)
- [ ] "Start Interview" button disabled until valid email entered
- [ ] Email stored in database with session ID
- [ ] Session ID stored in cookie for flow continuity
- [ ] Privacy note: "We'll send your files here. No spam."
- [ ] Navigates to /interview/soul on submit
- [ ] Typecheck passes
- [ ] Verify changes work in browser

---

### US-004: Database schema for sessions
**Description:** As a developer, I need to persist session data so users can complete the flow across page reloads.

**Acceptance Criteria:**
- [ ] Database table: `sessions` with columns:
  - `id` (uuid, primary key)
  - `email` (string, required)
  - `status` (enum: 'interview_soul' | 'interview_user' | 'interview_memory' | 'preview' | 'paid' | 'completed')
  - `soul_answers` (jsonb, nullable)
  - `user_answers` (jsonb, nullable)
  - `memory_answers` (jsonb, nullable)
  - `generated_files` (jsonb, nullable)
  - `stripe_payment_id` (string, nullable)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)
- [ ] Prisma schema defined and migration generated
- [ ] Typecheck passes

---

### US-005: Interview UI component (chat interface)
**Description:** As a user, I want a conversational interface so the interview feels natural, not like a form.

**Acceptance Criteria:**
- [ ] Chat-style UI with message bubbles (assistant left, user right)
- [ ] Typing indicator when assistant is "thinking"
- [ ] Text input at bottom with send button
- [ ] Auto-scroll to latest message
- [ ] Support for multiple-choice responses (rendered as clickable buttons)
- [ ] Support for scale questions (1-10 slider or button row)
- [ ] Progress indicator showing current section (SOUL / USER / MEMORY)
- [ ] Mobile responsive
- [ ] Typecheck passes
- [ ] Verify changes work in browser

---

### US-006: Interview orchestration logic (server actions)
**Description:** As a developer, I need server-side logic to manage interview state and generate contextual follow-up questions.

**Acceptance Criteria:**
- [ ] Server action: `getNextQuestion(sessionId, section, previousAnswers)`
- [ ] Server action: `submitAnswer(sessionId, section, questionId, answer)`
- [ ] Questions served from predefined question bank (not generated on the fly for MVP)
- [ ] Answers stored in session record as structured JSON
- [ ] Section transitions handled (SOUL → USER → MEMORY → preview)
- [ ] Reflective summaries generated after each answer using LLM
- [ ] Typecheck passes

---

### US-007: SOUL.md question bank
**Description:** As a user, I want to answer questions about my communication preferences so my agent knows how to interact with me.

**Acceptance Criteria:**
- [ ] Question bank defined as TypeScript constant with structure:
  ```ts
  { id: string, type: 'open' | 'choice' | 'scale', question: string, options?: string[], followUp?: string }
  ```
- [ ] Minimum 6 questions covering:
  - Communication style preferences
  - Response format preferences (brevity vs detail)
  - Pushback/challenge preferences
  - Negative constraints (what to never do)
  - Uncertainty handling
  - External content boundaries
- [ ] Questions use OARS methodology (open-ended, non-leading)
- [ ] Typecheck passes

---

### US-008: USER.md question bank
**Description:** As a user, I want to answer questions about my context so my agent understands who I am.

**Acceptance Criteria:**
- [ ] Question bank with minimum 8 questions covering:
  - Current work/role
  - Key projects and priorities
  - Important people and relationships
  - Communication dynamics with those people
  - Personal goals and blockers
  - Decision-making style
  - What ideal help looks like
- [ ] Mix of open-ended and looking-forward/looking-back questions
- [ ] Typecheck passes

---

### US-009: MEMORY.md question bank
**Description:** As a user, I want to configure how my agent retains information over time.

**Acceptance Criteria:**
- [ ] Question bank with minimum 4 questions covering:
  - What should always be logged
  - What should never be logged
  - Importance scoring preferences
  - Known corrections/mistakes to avoid
- [ ] Typecheck passes

---

### US-010: File generation logic
**Description:** As a user, I want my answers transformed into properly formatted markdown files.

**Acceptance Criteria:**
- [ ] Server action: `generateFiles(sessionId)`
- [ ] LLM prompt templates for each file type that:
  - Take structured answers as input
  - Output well-formatted markdown
  - Follow OpenClaw conventions from source article
- [ ] Coherence check: LLM reviews all 3 files together, flags contradictions
- [ ] If contradictions found, return them for user review (stored in session)
- [ ] Generated files stored in session record
- [ ] Typecheck passes

---

### US-011: Preview page with edit capability
**Description:** As a user, I want to review and edit my generated files before paying.

**Acceptance Criteria:**
- [ ] Three-tab interface (SOUL.md | USER.md | MEMORY.md)
- [ ] Each tab shows markdown preview with syntax highlighting
- [ ] "Edit" button toggles to editable textarea
- [ ] Edits saved to session on blur/change
- [ ] Coherence warnings displayed if present (from US-010)
- [ ] "Proceed to Payment" button at bottom
- [ ] Typecheck passes
- [ ] Verify changes work in browser

---

### US-012: Stripe integration for payment
**Description:** As a user, I want to pay $5 to download my files.

**Acceptance Criteria:**
- [ ] Stripe Checkout session created with $5 price
- [ ] Success URL: /download?session_id={sessionId}
- [ ] Cancel URL: /preview?session_id={sessionId}
- [ ] Webhook handler for `checkout.session.completed`
- [ ] Session status updated to 'paid' on successful payment
- [ ] Stripe payment ID stored in session record
- [ ] Typecheck passes

---

### US-013: Download page and file delivery
**Description:** As a user, I want to download my generated files after payment.

**Acceptance Criteria:**
- [ ] Page checks session status is 'paid'
- [ ] If not paid, redirect to /preview
- [ ] Generate zip file containing SOUL.md, USER.md, MEMORY.md
- [ ] Auto-download triggered on page load
- [ ] "Download Again" button for manual re-download
- [ ] Session status updated to 'completed'
- [ ] Typecheck passes
- [ ] Verify changes work in browser

---

### US-014: Confirmation email with re-download link
**Description:** As a user, I want to receive my files via email so I can access them later.

**Acceptance Criteria:**
- [ ] Email sent on successful payment (use Resend or similar)
- [ ] Email contains:
  - Thank you message
  - Re-download link (valid for 30 days)
  - Brief instructions for using files with OpenClaw
- [ ] Re-download link includes signed token for security
- [ ] Typecheck passes

---

### US-015: Re-download authentication
**Description:** As a user, I want to re-download my files using the email link.

**Acceptance Criteria:**
- [ ] Route: /redownload?token={signedToken}
- [ ] Token validated (signature check, expiry check)
- [ ] If valid, serve zip download
- [ ] If invalid/expired, show error with option to contact support
- [ ] Typecheck passes
- [ ] Verify changes work in browser

---

## Non-Goals (V1)

- **No voice input** — V2 feature, skip for MVP
- **No demo responses** — Users preview files directly, no test chat
- **No user accounts** — Email-only, no passwords or OAuth
- **No API access** — Download only, no programmatic regeneration
- **No refresh reminders** — No push notifications or scheduled emails
- **No OpenClaw direct integration** — Copy/paste or manual upload
- **No free tier** — Pay-to-generate only
- **No multiple generations per session** — One generation per $5 payment

---

## Technical Considerations

### Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** Postgres via Prisma (Supabase or Neon)
- **Payments:** Stripe Checkout
- **Email:** Resend
- **LLM:** Claude Sonnet 4 via Anthropic API
- **Hosting:** Vercel

### LLM Usage Pattern
- **Interview reflections:** Short completions after each answer (~200 tokens out)
- **File generation:** Three separate calls, one per file (~1000 tokens out each)
- **Coherence check:** Single call reviewing all three files (~500 tokens out)
- **Estimated total per session:** ~$0.25

### Security
- Session IDs are UUIDs, not sequential
- Re-download tokens are signed JWTs with 30-day expiry
- No sensitive data stored beyond email
- Stripe handles all payment data

### Design Direction
- Warm, retro aesthetic (not cold/corporate)
- Conversational UI should feel like chatting with a thoughtful friend
- Progress should feel effortless, not like filling out a form
- Preview should make users feel confident in what they're buying

---

## Open Items (Decide Before Dev)

1. **Brand name** — Need a name for standalone product
2. **Domain** — Based on brand name
3. **Exact question wording** — Question banks need final copy
4. **LLM prompt templates** — Need to be written and tested
5. **Email copy** — Confirmation email content
6. **Legal** — Terms of service, privacy policy (standard templates ok?)
