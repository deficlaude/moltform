# Design Spec: Moltform

## Design Philosophy

### Core Principles

1. **Conversational, not clinical** — Questions feel like they're being asked by a thoughtful person, not rendered from a database. Every interaction should feel warm and considered.

2. **Progress feels tangible** — Users spend 9 minutes here. They need to feel momentum. Visual cues, subtle animations, and section transitions create a sense of forward movement.

3. **Vintage warmth, modern clarity** — Retro textures and analog-inspired elements (film grain, paper cards) paired with clean typography and generous whitespace. Think "well-organized scrapbook" not "cluttered nostalgia."

4. **The paywall earns trust** — The preview must show enough personalization to feel valuable, but the blur creates intrigue rather than frustration. This is a "peek through the curtain" moment.

### Aesthetic Direction

Warm analog meets digital precision. Cream backgrounds with amber and slate accents evoke polaroid photos and handwritten notes. Film grain overlays add texture without distraction. Cards feel like physical objects with subtle shadows and micro-rotations. Typography mixes editorial serif headers with clean sans-serif body text. The overall mood: a trusted friend helping you articulate something personal.

**Not this:** Corporate SaaS blue, sterile white backgrounds, generic Stripe checkout vibes, survey monkey energy.

**Yes this:** Typeform's pacing + Letterboxd's warmth + Are.na's texture.

### Inspiration

- Typeform (stepped flow, one question at a time)
- Letterboxd (warm colors, film-inspired textures)
- Linear (clean motion, deliberate pacing)
- Poolsuite FM (retro aesthetic, playful confidence)

---

## Color System

### Brand Colors

| Name | Hex | RGB | CSS Variable | Usage |
|------|-----|-----|--------------|-------|
| Amber | `#f59e0b` | rgb(245, 158, 11) | `--color-primary` | CTAs, progress indicators, focus states |
| Amber Dark | `#d97706` | rgb(217, 119, 6) | `--color-primary-dark` | Hover states, pressed buttons |
| Amber Light | `#fcd34d` | rgb(252, 211, 77) | `--color-primary-light` | Highlights, badges |

### Background Palette

| Name | Hex | RGB | CSS Variable | Usage |
|------|-----|-----|--------------|-------|
| Cream | `#fffbf5` | rgb(255, 251, 245) | `--color-bg` | Page background |
| Cream Dark | `#fef3e2` | rgb(254, 243, 226) | `--color-bg-alt` | Section backgrounds, alternating |
| Paper | `#ffffff` | rgb(255, 255, 255) | `--color-surface` | Cards, question containers |

### Neutral Palette (Slate-warm)

| Name | Hex | RGB | CSS Variable | Usage |
|------|-----|-----|--------------|-------|
| Slate 900 | `#1c1917` | rgb(28, 25, 23) | `--color-text` | Headings, primary text |
| Slate 700 | `#44403c` | rgb(68, 64, 60) | `--color-text-secondary` | Body text, descriptions |
| Slate 500 | `#78716c` | rgb(120, 113, 108) | `--color-text-muted` | Placeholders, captions |
| Slate 300 | `#d6d3d1` | rgb(214, 211, 209) | `--color-border` | Dividers, input borders |
| Slate 200 | `#e7e5e4` | rgb(231, 229, 228) | `--color-border-light` | Subtle separators |
| Slate 100 | `#f5f5f4` | rgb(245, 245, 244) | `--color-muted` | Disabled backgrounds |

### Semantic Colors

| Name | Hex | Usage |
|------|-----|-------|
| Success | `#16a34a` | Confirmation, completion states |
| Success Light | `#dcfce7` | Success backgrounds |
| Warning | `#eab308` | Caution states, coherence warnings |
| Warning Light | `#fef9c3` | Warning backgrounds |
| Error | `#dc2626` | Errors, validation failures |
| Error Light | `#fee2e2` | Error backgrounds |

### Section Color Accents

Each interview section has a subtle accent shift to create visual differentiation:

| Section | Accent | Background Tint | Usage |
|---------|--------|-----------------|-------|
| SOUL | `#f59e0b` (Amber) | `#fffbf5` | Personality, communication |
| USER | `#8b5cf6` (Violet) | `#faf5ff` | Personal context |
| MEMORY | `#06b6d4` (Cyan) | `#f0fdfa` | Memory configuration |

### Accessibility

- All text meets WCAG AA contrast (4.5:1 for body, 3:1 for large text)
- Amber on cream: 4.8:1 ✓
- Slate 700 on cream: 7.2:1 ✓
- Focus rings use 3px amber outline with 2px offset
- No information conveyed by color alone

---

## Typography

### Font Stack

```css
--font-display: 'Space Grotesk', system-ui, sans-serif;
--font-body: 'DM Sans', system-ui, sans-serif;
--font-handwriting: 'Kalam', cursive;
--font-mono: 'JetBrains Mono', ui-monospace, monospace;
```

**Font Sources:** Google Fonts
- Space Grotesk: 400, 500, 600, 700
- DM Sans: 400, 500, 600, 700
- Kalam: 400, 700
- JetBrains Mono: 400

### Type Scale

| Name | Size | Line Height | Weight | Font | Usage |
|------|------|-------------|--------|------|-------|
| Display | 56px / 3.5rem | 1.1 | 700 | Space Grotesk | Landing hero, final CTA |
| H1 | 40px / 2.5rem | 1.15 | 700 | Space Grotesk | Page titles |
| H2 | 32px / 2rem | 1.2 | 600 | Space Grotesk | Section headers |
| H3 | 24px / 1.5rem | 1.25 | 600 | Space Grotesk | Card titles, question text |
| Body Large | 20px / 1.25rem | 1.6 | 400 | DM Sans | Question subtext |
| Body | 16px / 1rem | 1.6 | 400 | DM Sans | Paragraphs |
| Body Small | 14px / 0.875rem | 1.5 | 400 | DM Sans | Captions, helper text |
| Caption | 12px / 0.75rem | 1.4 | 500 | DM Sans | Labels, badges |
| Handwriting | 18px / 1.125rem | 1.4 | 400 | Kalam | Personal notes, meta labels |
| Mono | 14px / 0.875rem | 1.6 | 400 | JetBrains Mono | Code, file content |

### Question Typography

Questions are the star — they deserve special treatment:

```css
.question-text {
  font-family: var(--font-display);
  font-size: 1.75rem;       /* 28px */
  font-weight: 600;
  line-height: 1.3;
  color: var(--color-text);
  letter-spacing: -0.01em;
}

.question-subtext {
  font-family: var(--font-body);
  font-size: 1.125rem;      /* 18px */
  font-weight: 400;
  line-height: 1.6;
  color: var(--color-text-secondary);
}
```

### Responsive Typography

| Breakpoint | Scale Factor | Question Size |
|------------|--------------|---------------|
| Mobile (<640px) | 0.85x | 24px |
| Tablet (640-1024px) | 0.95x | 26px |
| Desktop (>1024px) | 1x | 28px |

---

## Spacing System

### Base Unit

8px grid system. Everything snaps to multiples of 8.

### Spacing Scale

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| space-1 | 4px | `p-1` | Icon gaps |
| space-2 | 8px | `p-2` | Tight element gaps |
| space-3 | 12px | `p-3` | Input internal padding |
| space-4 | 16px | `p-4` | Default padding |
| space-5 | 20px | `p-5` | Option card padding |
| space-6 | 24px | `p-6` | Card padding |
| space-8 | 32px | `p-8` | Question card padding |
| space-10 | 40px | `p-10` | Section gaps |
| space-12 | 48px | `p-12` | Page section spacing |
| space-16 | 64px | `p-16` | Hero spacing |
| space-20 | 80px | `p-20` | Major section breaks |

### Question Card Spacing

```css
.question-card {
  padding: 2rem 2.5rem;     /* 32px 40px */
  margin-bottom: 1.5rem;    /* 24px */
}

.question-options {
  gap: 0.75rem;             /* 12px between options */
  margin-top: 2rem;         /* 32px from question */
}
```

---

## Border & Shadow

### Border Radius

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| radius-sm | 6px | `rounded-md` | Badges, small buttons |
| radius-md | 8px | `rounded-lg` | Inputs, option cards |
| radius-lg | 12px | `rounded-xl` | Cards |
| radius-xl | 16px | `rounded-2xl` | Question cards, modals |
| radius-full | 9999px | `rounded-full` | Pills, progress dots |

### Shadows

| Token | Value | Usage |
|-------|-------|-------|
| shadow-subtle | `0 1px 2px rgba(28, 25, 23, 0.04)` | Input fields |
| shadow-card | `0 4px 12px rgba(28, 25, 23, 0.06)` | Option cards |
| shadow-elevated | `0 8px 24px rgba(28, 25, 23, 0.08)` | Question cards |
| shadow-float | `0 20px 50px rgba(28, 25, 23, 0.12)` | Modals, active states |
| shadow-polaroid | `0 12px 32px rgba(28, 25, 23, 0.1), 0 2px 6px rgba(28, 25, 23, 0.06)` | Question cards (stacked effect) |

### Question Card Shadow Stack

To create the "stacked papers" effect:

```css
.question-card {
  box-shadow: 
    0 12px 32px rgba(28, 25, 23, 0.1),
    0 2px 6px rgba(28, 25, 23, 0.06);
}

/* Pseudo-elements for stacked effect */
.question-card::before {
  content: '';
  position: absolute;
  inset: 4px -2px -4px 2px;
  background: var(--color-surface);
  border-radius: inherit;
  transform: rotate(-1deg);
  z-index: -1;
  box-shadow: 0 4px 12px rgba(28, 25, 23, 0.04);
}

.question-card::after {
  content: '';
  position: absolute;
  inset: 8px -4px -8px 4px;
  background: var(--color-surface);
  border-radius: inherit;
  transform: rotate(1.5deg);
  z-index: -2;
  box-shadow: 0 4px 12px rgba(28, 25, 23, 0.03);
}
```

---

## Texture & Overlays

### Film Grain Overlay

A fixed overlay that adds analog texture to the entire viewport:

```css
.film-grain {
  position: fixed;
  inset: 0;
  z-index: 100;
  pointer-events: none;
  opacity: 0.08;
  background-image: url('/textures/grain.png');
  background-repeat: repeat;
  mix-blend-mode: multiply;
}
```

**Grain image specs:**
- 200x200px tileable PNG
- Grayscale noise at 15% density
- Export at 1x (let CSS repeat handle scaling)

### Dot Grid Background

Subtle radial dot pattern for depth:

```css
.dot-grid {
  background-image: radial-gradient(
    circle at center,
    var(--color-border-light) 0.5px,
    transparent 0.5px
  );
  background-size: 32px 32px;
}
```

### Section Background Tints

Each interview section has a barely-perceptible tint shift:

```css
[data-section="soul"] { background-color: #fffbf5; }
[data-section="user"] { background-color: #fdfaff; }
[data-section="memory"] { background-color: #f8fdfc; }
```

Transition between sections with 800ms ease.

---

## Motion & Animation

### Duration Tokens

| Token | Value | Usage |
|-------|-------|-------|
| duration-instant | 100ms | Hover states, micro-interactions |
| duration-fast | 200ms | Button presses, option selections |
| duration-normal | 300ms | Card transitions, fades |
| duration-slow | 500ms | Question transitions |
| duration-slower | 800ms | Section transitions |

### Easing Curves

| Token | Value | Usage |
|-------|-------|-------|
| ease-out | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Elements entering (primary) |
| ease-in | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving |
| ease-in-out | `cubic-bezier(0.4, 0, 0.2, 1)` | State changes, morphs |
| ease-spring | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful bounces |

### Core Animations

#### Question Entrance

```css
@keyframes question-enter {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.question-entering {
  animation: question-enter 500ms var(--ease-out) forwards;
}
```

#### Question Exit (Card Flip)

```css
@keyframes question-exit {
  to {
    opacity: 0;
    transform: translateX(-120%) rotate(-8deg);
  }
}

.question-exiting {
  animation: question-exit 400ms var(--ease-in-out) forwards;
}
```

#### Section Transition

```css
@keyframes section-reveal {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.section-entering {
  animation: section-reveal 800ms var(--ease-out) forwards;
}
```

#### Option Card Select

```css
@keyframes option-select {
  0% { transform: scale(1); }
  50% { transform: scale(0.97); }
  100% { transform: scale(1); }
}

.option-selected {
  animation: option-select 150ms var(--ease-spring);
}
```

#### Progress Pulse

```css
@keyframes progress-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}

.progress-loading {
  animation: progress-pulse 1.5s ease-in-out infinite;
}
```

#### Text Fade-In (for summaries)

```css
@keyframes text-fade-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.summary-text {
  animation: text-fade-in 600ms var(--ease-out) forwards;
  animation-delay: calc(var(--index) * 100ms);
}
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Component Library

### Question Card

The primary container for each interview question.

| Property | Value |
|----------|-------|
| Width | 100% (max 640px) |
| Background | `var(--color-surface)` |
| Border Radius | 16px |
| Padding | 32px 40px |
| Shadow | `shadow-polaroid` |

```tsx
<div className="relative bg-white rounded-2xl p-8 md:p-10 shadow-polaroid">
  <span className="font-handwriting text-slate-400 text-sm mb-4 block">
    Question 3 of 7
  </span>
  <h2 className="font-display text-2xl md:text-[28px] font-semibold text-slate-900 leading-tight">
    {question.text}
  </h2>
  {question.subtext && (
    <p className="font-body text-lg text-slate-600 mt-3 leading-relaxed">
      {question.subtext}
    </p>
  )}
  <div className="mt-8 space-y-3">
    {/* Options rendered here */}
  </div>
</div>
```

### Option Cards

#### Choice (Single Select)

| Property | Value |
|----------|-------|
| Background | `var(--color-surface)` |
| Border | 1px solid `var(--color-border-light)` |
| Border Radius | 8px |
| Padding | 16px 20px |
| Hover | Border color → `var(--color-primary)` |
| Selected | Background → `amber-50`, Border → 2px `var(--color-primary)` |

```tsx
<button 
  className={cn(
    "w-full text-left px-5 py-4 rounded-lg border transition-all duration-fast",
    "hover:border-amber-400 hover:shadow-card",
    selected && "bg-amber-50 border-2 border-amber-500"
  )}
>
  <span className="font-body text-base text-slate-700">{option.label}</span>
</button>
```

#### Multiselect (Checkbox)

Same as Choice but with checkbox indicator:

```tsx
<button className={cn(/* same styles */)}>
  <div className="flex items-center gap-3">
    <div className={cn(
      "w-5 h-5 rounded border-2 flex items-center justify-center",
      selected ? "bg-amber-500 border-amber-500" : "border-slate-300"
    )}>
      {selected && <Check className="w-3 h-3 text-white" />}
    </div>
    <span>{option.label}</span>
  </div>
</button>
```

#### Scale (Slider)

| Property | Value |
|----------|-------|
| Track Background | `var(--color-border-light)` |
| Track Height | 8px |
| Track Radius | 9999px |
| Fill | Linear gradient amber-400 → amber-500 |
| Thumb | 24px circle, white, shadow-card |

```tsx
<div className="space-y-4">
  <input 
    type="range" 
    min="1" 
    max="10"
    className="w-full accent-amber-500"
  />
  <div className="flex justify-between text-sm text-slate-500">
    <span>{scale.minLabel}</span>
    <span className="font-semibold text-amber-600 text-lg">{value}</span>
    <span>{scale.maxLabel}</span>
  </div>
</div>
```

#### Open (Textarea)

| Property | Value |
|----------|-------|
| Background | `var(--color-surface)` |
| Border | 1px solid `var(--color-border)` |
| Border Radius | 12px |
| Padding | 16px |
| Min Height | 120px |
| Font | 16px DM Sans |
| Focus | Border → `var(--color-primary)`, ring |

```tsx
<textarea
  placeholder={question.subtext}
  className={cn(
    "w-full min-h-[120px] p-4 rounded-xl border border-slate-300",
    "font-body text-base text-slate-900 placeholder:text-slate-400",
    "focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100",
    "transition-all duration-fast resize-none"
  )}
/>
```

### Progress Bar

Horizontal progress indicator with section labels.

| Property | Value |
|----------|-------|
| Track Background | `var(--color-border-light)` |
| Track Height | 4px |
| Fill | Gradient `amber-400` → `amber-500` |
| Section Dots | 12px circles |

```tsx
<div className="flex items-center gap-4">
  {/* Section indicators */}
  {['SOUL', 'USER', 'MEMORY'].map((section, i) => (
    <div key={section} className="flex items-center gap-2">
      <div className={cn(
        "w-3 h-3 rounded-full transition-colors",
        currentSection >= i ? "bg-amber-500" : "bg-slate-200"
      )} />
      <span className={cn(
        "text-xs font-medium uppercase tracking-wide",
        currentSection === i ? "text-amber-600" : "text-slate-400"
      )}>
        {section}
      </span>
    </div>
  ))}
</div>

{/* Progress track */}
<div className="h-1 bg-slate-200 rounded-full overflow-hidden mt-3">
  <div 
    className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all duration-slow"
    style={{ width: `${progress}%` }}
  />
</div>
```

### Section Transition Card

Full-screen interstitial between interview sections.

```tsx
<div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-cream to-cream-dark z-50">
  <div className="text-center max-w-md px-6">
    <div className={cn(
      "w-16 h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center",
      section === 'soul' && "bg-amber-100",
      section === 'user' && "bg-violet-100",
      section === 'memory' && "bg-cyan-100",
    )}>
      <SectionIcon className="w-8 h-8" />
    </div>
    <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
      {section.title}
    </h2>
    <p className="font-body text-lg text-slate-600 mb-2">
      {section.description}
    </p>
    <span className="font-handwriting text-slate-400">
      ~{section.estimatedTime} minutes
    </span>
  </div>
</div>
```

### Buttons

#### Primary (CTA)

| Property | Value |
|----------|-------|
| Background | `var(--color-primary)` → darken 10% hover |
| Text | White, 16px, 600 weight |
| Padding | 16px 32px |
| Border Radius | 9999px (pill) |
| Shadow | `0 4px 12px rgba(245, 158, 11, 0.3)` |

```tsx
<button className={cn(
  "px-8 py-4 rounded-full font-semibold text-white",
  "bg-amber-500 hover:bg-amber-600 active:bg-amber-700",
  "shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40",
  "transition-all duration-fast"
)}>
  Continue
</button>
```

#### Secondary

| Property | Value |
|----------|-------|
| Background | Transparent |
| Text | `var(--color-text-secondary)` |
| Border | 1px solid `var(--color-border)` |
| Hover | Background → `var(--color-muted)` |

```tsx
<button className={cn(
  "px-6 py-3 rounded-full font-medium text-slate-600",
  "border border-slate-300 hover:bg-slate-100",
  "transition-all duration-fast"
)}>
  Go back
</button>
```

#### Ghost / Link

```tsx
<button className="text-amber-600 hover:text-amber-700 font-medium underline underline-offset-2">
  Skip this question
</button>
```

### File Preview (with Blur)

#### Unblurred Section (top 30%)

```tsx
<div className="prose prose-slate max-w-none">
  <ReactMarkdown>{content.slice(0, splitIndex)}</ReactMarkdown>
</div>
```

#### Blurred Section (bottom 70%)

```tsx
<div className="relative mt-4">
  {/* Blurred content - NOT the actual content, just a placeholder */}
  <div 
    className="blur-[6px] select-none pointer-events-none opacity-70"
    aria-hidden="true"
  >
    <div className="space-y-3">
      {/* Fake content blocks */}
      <div className="h-4 bg-slate-200 rounded w-full" />
      <div className="h-4 bg-slate-200 rounded w-4/5" />
      <div className="h-4 bg-slate-200 rounded w-full" />
      {/* ... more placeholder lines */}
    </div>
  </div>
  
  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream/60 to-cream flex items-end justify-center pb-8">
    <div className="text-center">
      <Lock className="w-6 h-6 text-slate-400 mx-auto mb-2" />
      <p className="font-body text-slate-600">
        Unlock full files — <span className="font-semibold">$9</span>
      </p>
    </div>
  </div>
</div>
```

### Tab Navigation (Preview Page)

```tsx
<div className="flex gap-1 p-1 bg-slate-100 rounded-xl">
  {['SOUL.md', 'USER.md', 'MEMORY.md'].map(tab => (
    <button
      key={tab}
      className={cn(
        "px-4 py-2 rounded-lg text-sm font-medium transition-all",
        active === tab 
          ? "bg-white text-slate-900 shadow-sm" 
          : "text-slate-500 hover:text-slate-700"
      )}
    >
      {tab}
    </button>
  ))}
</div>
```

### Coherence Warning

```tsx
<div className="flex gap-3 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
  <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
  <div>
    <p className="font-medium text-yellow-800 text-sm">
      Potential conflict detected
    </p>
    <p className="text-yellow-700 text-sm mt-1">
      {warning.description}
    </p>
  </div>
</div>
```

### Loading States

#### Question Loading (Section Summary)

```tsx
<div className="bg-white rounded-2xl p-8 shadow-polaroid">
  <div className="space-y-4">
    <div className="h-6 bg-slate-100 rounded-lg w-3/4 animate-pulse" />
    <div className="h-4 bg-slate-100 rounded-lg w-full animate-pulse" />
    <div className="h-4 bg-slate-100 rounded-lg w-5/6 animate-pulse" />
  </div>
</div>
```

#### Summary Reveal

```tsx
<div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
  <p className="font-handwriting text-amber-700 text-sm mb-2">
    Here's what I picked up...
  </p>
  <p className="font-body text-slate-700 leading-relaxed">
    {summary}
  </p>
  <div className="flex gap-3 mt-6">
    <button className="btn-primary">Looks good</button>
    <button className="btn-secondary">Go back</button>
  </div>
</div>
```

---

## Layout System

### Page Container

```tsx
<main className="min-h-screen bg-cream">
  <div className="film-grain" />
  <div className="dot-grid fixed inset-0 pointer-events-none opacity-30" />
  
  <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    {children}
  </div>
</main>
```

### Interview Layout

Full-height centered, question card dominant:

```tsx
<div className="min-h-screen flex flex-col">
  {/* Progress bar - fixed top */}
  <header className="fixed top-0 inset-x-0 bg-cream/80 backdrop-blur-sm z-40 px-6 py-4">
    <ProgressBar />
  </header>
  
  {/* Question area - centered */}
  <main className="flex-1 flex items-center justify-center pt-20 pb-32 px-4">
    <div className="w-full max-w-xl">
      <QuestionCard />
    </div>
  </main>
  
  {/* Continue button - fixed bottom on mobile */}
  <footer className="fixed bottom-0 inset-x-0 p-4 bg-gradient-to-t from-cream via-cream to-transparent md:relative md:bg-none">
    <div className="max-w-xl mx-auto">
      <ContinueButton />
    </div>
  </footer>
</div>
```

### Preview Layout

Three-column on desktop, stacked on mobile:

```tsx
<div className="grid lg:grid-cols-[1fr,2fr] gap-8">
  {/* Sidebar - highlights */}
  <aside className="lg:sticky lg:top-24 lg:self-start">
    <HighlightsCard />
  </aside>
  
  {/* Main - tabbed preview */}
  <main>
    <TabNavigation />
    <FilePreview />
    <PaymentCTA />
  </main>
</div>
```

---

## Responsive Breakpoints

| Name | Min Width | Usage |
|------|-----------|-------|
| `sm` | 640px | Large phones, small adjustments |
| `md` | 768px | Tablets, layout shifts |
| `lg` | 1024px | Desktop, full layouts |
| `xl` | 1280px | Large desktop, max-widths hit |

### Key Responsive Behaviors

| Component | Mobile | Desktop |
|-----------|--------|---------|
| Question card | Full width, 24px padding | Max 640px, 40px padding |
| Progress bar | Simplified (dots only) | Full (dots + labels) |
| Continue button | Fixed bottom, full width | Inline, right-aligned |
| Preview tabs | Scrollable horizontal | Static row |
| Option cards | Stack vertically | Grid 2-up for short options |

---

## Icons

### Icon Set
Lucide Icons (consistent with shadcn/ui)

### Sizes

| Size | Dimensions | Usage |
|------|------------|-------|
| sm | 16px | Inline text, badges |
| md | 20px | Buttons, inputs |
| lg | 24px | Cards, navigation |
| xl | 32px | Section icons, empty states |

### Key Icons

| Icon | Name | Usage |
|------|------|-------|
| `ChevronRight` | Continue, next |
| `ChevronLeft` | Back, previous |
| `Check` | Selected, complete |
| `Lock` | Blurred content, paywall |
| `Download` | Download ZIP |
| `AlertTriangle` | Coherence warnings |
| `Sparkles` | SOUL section |
| `User` | USER section |
| `Brain` | MEMORY section |
| `FileText` | Generated files |

---

## Accessibility Checklist

- [x] Color contrast meets WCAG AA (4.5:1 body, 3:1 large)
- [x] Focus states visible on all interactive elements (3px amber ring)
- [x] Touch targets minimum 44x44px on mobile
- [x] No information conveyed by color alone
- [x] Text scalable to 200% without breaking layout
- [x] Reduced motion preference respected
- [x] Skip link available for keyboard users
- [x] Form inputs have visible labels
- [x] Error messages associated with inputs via aria-describedby
- [x] Progress announced to screen readers via aria-live

### Keyboard Navigation

| Key | Action |
|-----|--------|
| `Enter` | Advance to next question / Submit |
| `1-9` | Select option by number (choice questions) |
| `Space` | Toggle option (multiselect) |
| `Tab` | Navigate between options |
| `Shift+Tab` | Navigate backwards |
| `Backspace` | Go to previous question |

---

## Asset Guidelines

### Image Exports

| Asset | Format | Sizes |
|-------|--------|-------|
| Logo | SVG | - |
| OG Image | PNG | 1200x630 |
| Favicon | ICO + PNG | 32x32, 180x180 |
| Grain texture | PNG | 200x200 (tileable) |

### File Naming

```
moltform-logo.svg
moltform-og.png
moltform-favicon-32.png
moltform-apple-touch-icon.png
texture-grain.png
```

---

## CSS Custom Properties

```css
:root {
  /* Colors */
  --color-primary: #f59e0b;
  --color-primary-dark: #d97706;
  --color-primary-light: #fcd34d;
  
  --color-bg: #fffbf5;
  --color-bg-alt: #fef3e2;
  --color-surface: #ffffff;
  
  --color-text: #1c1917;
  --color-text-secondary: #44403c;
  --color-text-muted: #78716c;
  
  --color-border: #d6d3d1;
  --color-border-light: #e7e5e4;
  
  /* Typography */
  --font-display: 'Space Grotesk', system-ui, sans-serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
  --font-handwriting: 'Kalam', cursive;
  
  /* Spacing */
  --space-base: 8px;
  
  /* Shadows */
  --shadow-card: 0 4px 12px rgba(28, 25, 23, 0.06);
  --shadow-elevated: 0 8px 24px rgba(28, 25, 23, 0.08);
  --shadow-polaroid: 0 12px 32px rgba(28, 25, 23, 0.1), 0 2px 6px rgba(28, 25, 23, 0.06);
  
  /* Motion */
  --duration-fast: 200ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  
  /* Radii */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
}
```

---

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-02-04 | Initial design spec |
