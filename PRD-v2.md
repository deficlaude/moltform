# PRD v2: Moltform — Agent Config Generator

## Introduction

A web application that generates optimized configuration files (SOUL.md, USER.md, MEMORY.md) for OpenClaw users through a guided stepped interview. Most users struggle to configure these files effectively because they don't know what information matters or how to articulate it. Moltform uses a Typeform-style stepped flow with conversational copy to extract the right information and generate production-ready config files.

**Name:** Moltform — "molt" = shed old skin and grow something better. You're shedding the generic AI defaults and growing a personalized agent config. The "form" is literal — it's a form. No pretense.

**Business model:** $9 one-time payment per generation. Includes 1 free regeneration within 30 days. Users complete the interview, see a partial preview (blurred sections), pay, then get full files.

---

## Goals

- Guide users through a ~8 minute stepped interview that extracts communication preferences, personal context, and memory configuration
- Generate three cohesive, cross-referenced markdown files optimized for OpenClaw
- Achieve 98% gross margin ($9 revenue, ~$0.08 LLM cost per generation, ~$0.16 if they use the free regen)
- Capture email for receipts and re-download access
- Ship fast — target 2-3 day build

---

## User Flow (Revised)

```
Landing Page → CTA
    ↓
Interview: SOUL questions (stepped form, ~3 min)
    ↓ (section summary — 1 LLM call)
Interview: USER questions (stepped form, ~4 min)
    ↓ (section summary — 1 LLM call)
Interview: MEMORY questions (stepped form, ~2 min)
    ↓ (section summary — 1 LLM call)
Generate Files (3 LLM calls + 1 coherence check)
    ↓
Partial Preview (blurred sections, highlights visible)
    ↓
Email + Payment ($9 Stripe)
    ↓
Download (zip) + Confirmation email
```

**Key changes from v1:**
- Email capture moved AFTER preview (see value first, then commit)
- Chat UI → stepped form (Typeform-style)
- Per-question reflections → section summaries only (3 LLM calls, not 20)
- LocalStorage for interview state (no database until payment)
- Server only handles: file generation, payment, delivery

---

## Architecture

### Client-Side (Interview Flow)
- Stepped form component with animated transitions
- All interview state stored in **LocalStorage** (keyed by random session ID)
- No server calls during the interview except section summaries
- Progress bar shows section + question count

### Server-Side (Generate + Pay + Deliver)
- **POST /api/generate** — takes all answers, returns 3 generated files + coherence check
- **POST /api/checkout** — creates Stripe session, stores generated files temporarily (server-side KV or memory store with TTL)
- **POST /api/webhook** — Stripe webhook, marks session paid, triggers email
- **GET /api/download/:token** — serves zip file (signed token)

### Why No Database
The interview takes 8-10 minutes. If someone abandons, they're gone — this audience doesn't come back to half-finished forms. LocalStorage handles the only state that matters during the flow. Server-side, we only need to hold generated files between "preview" and "download" — a simple KV store with 24h TTL handles this. If we need persistence later (analytics, re-generation), we add a DB in v2.

**Fallback:** If KV feels too ephemeral, use a single SQLite file or Vercel KV (Redis). Not Postgres + Prisma for an MVP.

---

## User Stories

### US-001: Project scaffolding
**As a developer, I need the project structure so all pages have consistent styling.**

- [ ] Next.js 15+ (App Router)
- [ ] Tailwind CSS + shadcn/ui (Button, Card, Input, Tabs, Slider, Badge)
- [ ] Base layout: centered container, max-w-2xl
- [ ] Color palette: warm tones (not corporate blue). Think amber/slate/warm-gray.
- [ ] Font: Space Grotesk or DM Sans (warm, modern)
- [ ] Responsive by default

---

### US-002: Landing page
**As a visitor, I want to understand what this tool does so I can decide whether to use it.**

- [ ] Hero: headline + subheadline + CTA
  - Headline idea: "Your AI is generic. Fix that in 8 minutes."
  - Sub: "Answer 20 questions. Get config files that make your AI agent actually useful."
- [ ] "How it works" — 3 visual steps: Answer → Preview → Download
- [ ] "What you get" — brief explanation of SOUL.md / USER.md / MEMORY.md with 1-line descriptions
- [ ] Price displayed: "$9 one-time. Includes free regen within 30 days."
- [ ] CTA → `/interview`
- [ ] Mobile responsive

---

### US-003: Stepped form component
**As a user, I want a clean, fast interview flow that feels conversational — not like a survey.**

This is the core UI component. Typeform-style: one question at a time, animated transitions, progress bar.

- [ ] Full-screen question display (one question visible at a time)
- [ ] Animated slide/fade transitions between questions
- [ ] Support for question types:
  - **choice:** Radio-style, single select. Click to advance.
  - **multiselect:** Checkbox-style, multiple select. "Continue" button to advance.
  - **scale:** Horizontal slider (1-10) with labeled endpoints.
  - **open:** Text area with placeholder text from `subtext` field. "Continue" button to advance.
- [ ] `allowOther` support: adds "Other" option with inline text input
- [ ] `elaborationPrompt` support: after answering, show optional follow-up textarea ("Want to add more?") with "Skip" / "Add" buttons
- [ ] Progress bar: shows current section + overall progress (e.g., "SOUL • 3 of 7")
- [ ] Section transitions: when moving between SOUL → USER → MEMORY, show section title card with description + estimated time
- [ ] Keyboard shortcuts: Enter to advance, number keys for choice selection
- [ ] All answers stored in LocalStorage as structured JSON
- [ ] Back button to revisit previous questions
- [ ] Mobile: full-width, large tap targets

**Design notes:**
- Questions should feel like they're being asked by a person, not rendered from a database
- Use conversational copy in subtext (already in question bank)
- Animate the question text in slightly (typewriter-lite effect or fade) to create pacing
- Background can shift color subtly between sections

---

### US-004: Section summaries (LLM)
**As a user, I want a brief summary after each section so I feel understood before moving on.**

- [ ] After completing each section (SOUL/USER/MEMORY), call LLM with section answers
- [ ] Display 2-3 sentence summary: "Here's what I picked up..."
- [ ] User can "Looks good" to continue or "Go back" to revise
- [ ] Loading state: subtle pulsing indicator (not a spinner)
- [ ] **3 total LLM calls** across the entire interview (1 per section)

---

### US-005: Question bank
**As a developer, I need the full question set defined as typed constants.**

Use the existing `question-bank-v2.ts` with these additions:

- [ ] Add `user_concrete_task` question to USER section:
  ```ts
  {
    id: 'user_concrete_task',
    type: 'open',
    question: "Describe a task you did this week that you wish your AI handled for you.",
    subtext: "Be specific — 'research competitor pricing' is better than 'help with work'.",
    required: true,
  }
  ```
- [ ] Add `memory_forgotten` question to MEMORY section:
  ```ts
  {
    id: 'memory_forgotten',
    type: 'open',
    question: "Tell me about a time an AI forgot something and it burned you.",
    subtext: "Or something a human assistant forgot. What matters is: what should never be forgotten?",
    required: false,
  }
  ```
- [ ] Total: 22 questions (10 multiselect, 7 choice, 2 scale, 3→4 open)
- [ ] Estimated time: ~9 minutes

---

### US-006: File generation (LLM)
**As a user, I want my answers transformed into properly formatted markdown files.**

- [ ] **POST /api/generate** endpoint
- [ ] Takes: all answers as structured JSON
- [ ] Returns: { soul: string, user: string, memory: string, coherence: CoherenceResult }
- [ ] Makes 4 LLM calls:
  1. Generate SOUL.md from soul answers + relevant user answers
  2. Generate USER.md from user answers
  3. Generate MEMORY.md from memory answers + relevant soul/user context
  4. Coherence check across all 3 files
- [ ] Use existing prompt templates from `prompt-templates.ts`
- [ ] LLM: Claude Sonnet 4 via Anthropic API
- [ ] Estimated cost per generation: ~$0.08 (4 calls × ~1500 tokens out avg × Sonnet pricing)
- [ ] Timeout: 30s max per call, 60s total

---

### US-007: Preview page (partial — anti-leak)
**As a user, I want to see enough of my generated files to know they're worth buying.**

- [ ] Route: `/preview`
- [ ] Three-tab interface: SOUL.md | USER.md | MEMORY.md
- [ ] Each tab shows a **partial preview**:
  - First ~30% of each file rendered as clean markdown
  - Remaining ~70% visible but **blurred with CSS** (`filter: blur(5px)` + `user-select: none`)
  - Blurred section has overlay text: "Unlock full files — $9"
- [ ] Key highlights called out above the preview (e.g., "Your agent tone: casual + direct", "Key people: Sarah, Mike, Koko")
- [ ] Coherence warnings displayed if any (from generation step)
- [ ] "Get my files — $9" CTA button (sticky at bottom on mobile)
- [ ] No edit capability in preview — editing unlocks after payment on the download page
- [ ] This is the conversion point: they see enough to know it's personalized, not enough to steal

---

### US-008: Email capture + Stripe payment
**As a user, I want to pay and receive my files.**

Email captured HERE — after they've seen the partial preview, not before.

- [ ] Modal or inline form: email input + "Pay $9" button
- [ ] Email validated (format check)
- [ ] On submit:
  1. Store generated files + email server-side (Vercel KV, 24h TTL)
  2. Create Stripe Checkout session ($9, metadata: session_id)
  3. Redirect to Stripe
- [ ] Success URL: `/download?session_id={id}`
- [ ] Cancel URL: `/preview` (files still in LocalStorage)
- [ ] Stripe webhook: `checkout.session.completed` → mark paid, trigger email
- [ ] Store `paid_at` timestamp — used for 30-day regen window

---

### US-009: Download + confirmation email
**As a user, I want to download my files, edit them, and get an email copy.**

- [ ] Route: `/download?session_id={id}`
- [ ] Verify payment status
- [ ] Show full unblurred files with **edit capability** (textarea toggle per file)
- [ ] Edits persist to server-side store (so re-download link serves edited versions)
- [ ] "Download as ZIP" button — generates zip: SOUL.md + USER.md + MEMORY.md
- [ ] "Download again" button for re-downloads
- [ ] Send confirmation email (Resend):
  - Thank you + receipt
  - Re-download link (signed JWT, 30-day expiry)
  - "Regenerate free within 30 days" link
  - Quick start: "Drop these files in your OpenClaw workspace"
- [ ] Page shows setup instructions

### US-010: Free regeneration (30-day window)
**As a returning user, I want to regenerate my files if my situation changes.**

- [ ] Route: `/regenerate?token={signedToken}`
- [ ] Token validated: signature check + paid_at within 30 days
- [ ] If valid: pre-fill interview with previous answers, allow edits
- [ ] On submit: regenerate files (same LLM flow), update stored files
- [ ] New download available immediately
- [ ] If expired: show "Your 30-day window has passed. Generate fresh files for $9."
- [ ] Only 1 free regen per purchase (tracked in KV store)

---

## Non-Goals (v1)

- No voice input
- No user accounts (email-only, no passwords)
- No demo/test chat with generated config
- No API access
- No free tier
- No multiple generations per session (1 free regen within 30 days is the exception)
- No direct OpenClaw integration
- No database (LocalStorage + KV only)
- No per-question LLM reflections

---

## Technical Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| Framework | Next.js 15+ (App Router) | Standard, Vercel-native |
| Styling | Tailwind + shadcn/ui | Fast, consistent |
| State | LocalStorage | No DB needed for interview flow |
| Server store | Vercel KV (Redis) | Hold generated files between preview→download. 24h TTL. |
| Payments | Stripe Checkout | Standard, handles all PCI |
| Email | Resend | Simple transactional email |
| LLM | Claude Sonnet 4 (Anthropic API) | Best quality/cost for generation |
| Hosting | Vercel | Zero config deployment |

### LLM Cost Breakdown
| Call | Tokens (est.) | Cost (est.) |
|------|---------------|-------------|
| Section summary × 3 | ~300 out each | ~$0.01 |
| SOUL.md generation | ~800 out | ~$0.01 |
| USER.md generation | ~1000 out | ~$0.02 |
| MEMORY.md generation | ~500 out | ~$0.01 |
| Coherence check | ~400 out | ~$0.01 |
| **Total** | **~4000 out** | **~$0.06-0.10** |

At $9 revenue (worst case $0.16 with regen): **~98% gross margin.**

---

## File Structure

```
app/
├── page.tsx                    # Landing page
├── interview/
│   └── page.tsx                # Stepped form (all sections)
├── preview/
│   └── page.tsx                # File preview + edit
├── download/
│   └── page.tsx                # Post-payment download
├── api/
│   ├── generate/route.ts       # LLM file generation
│   ├── checkout/route.ts       # Stripe session creation
│   ├── webhook/route.ts        # Stripe webhook
│   └── download/[token]/route.ts # Signed download link
├── components/
│   ├── stepped-form.tsx        # Core interview component
│   ├── question-types/         # Choice, multiselect, scale, open
│   ├── section-transition.tsx  # Section intro cards
│   ├── progress-bar.tsx        # Interview progress
│   ├── file-preview.tsx        # Markdown preview + edit
│   └── coherence-warning.tsx   # Conflict display
├── lib/
│   ├── questions.ts            # Question bank (from question-bank-v2.ts)
│   ├── prompts.ts              # LLM prompt templates
│   ├── generate.ts             # File generation logic
│   ├── storage.ts              # LocalStorage helpers
│   └── stripe.ts               # Stripe helpers
```

---

## Open Items

1. ~~Brand name~~ → **Moltform** (confirmed)
2. **Domain** — moltform.com? moltform.ai?
3. **Landing page copy** — need final headline/subheadline
4. **Email copy** — confirmation email content
5. **Legal** — ToS + privacy policy (use standard templates)
6. **Vercel KV** — confirm free tier is sufficient (~1KB per session × TTL)

---

## Build Order

Ship in this sequence — each step is deployable:

1. **US-001** — Scaffold + layout + colors
2. **US-002** — Landing page (deployable: shows what the product is)
3. **US-003 + US-005** — Stepped form + question bank (core UX)
4. **US-004** — Section summaries (LLM integration)
5. **US-006** — File generation
6. **US-007** — Preview page (deployable: full flow minus payment)
7. **US-008** — Stripe + email capture
8. **US-009** — Download + email + editing
9. **US-010** — Free regeneration flow

Steps 1-6 can run without any external services. Stripe + Resend added last.
