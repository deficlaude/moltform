import Link from "next/link";
import {
  Brain,
  UserCircle,
  Database,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";
import { OrbitGraph } from "@/components/orbit-graph";
import { TestimonialCard } from "@/components/testimonial-card";

export default function Home() {
  return (
    <div className="min-h-screen mosaic-bg">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-paper/80 backdrop-blur-sm hairline-b">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-forest flex items-center justify-center">
              <span className="text-paper font-display font-bold text-sm">M</span>
            </div>
            <span className="font-display font-semibold text-forest text-sm tracking-tight">
              Moltform
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-8">
            <span className="mono-label">01. How it works</span>
            <span className="mono-label">02. What you get</span>
            <span className="mono-label">03. Pricing</span>
          </div>
          <Link
            href="/interview"
            className="bg-forest text-paper px-4 py-2 text-xs font-mono uppercase tracking-widest hover:bg-forest-light transition-colors"
          >
            Start
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-px h-12 bg-forest mt-1" />
            <span className="mono-label pt-1">
              Agent configuration tool · 22 questions · ~8 min
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">
            <div className="flex-1">
              <h1 className="font-display text-5xl sm:text-7xl lg:text-[96px] font-bold text-forest tracking-tight leading-[0.9] max-w-4xl">
                Your AI is
                <br />
                generic.
              </h1>

              <div className="mt-10 flex items-start gap-4">
                <div className="w-px h-16 bg-grid/20" />
                <div>
                  <p className="text-grid text-lg max-w-lg leading-relaxed">
                    Answer 22 questions. Get three config files that make your agent
                    understand how you think, work, and communicate.
                  </p>
                  <Link
                    href="/interview"
                    className="inline-flex items-center gap-2 mt-6 bg-forest text-paper px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light transition-colors group"
                  >
                    Start the interview
                    <ArrowRight
                      size={14}
                      weight="bold"
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Orbit graph */}
            <div className="hidden lg:block flex-shrink-0 mt-8 lg:mt-0">
              <OrbitGraph />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <div className="hairline-b" />
      </div>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <span className="mono-label mb-8 block">02. Process</span>

          <div className="grid sm:grid-cols-3 gap-px bg-grid/20">
            {[
              {
                num: "01",
                title: "Answer",
                desc: "22 questions about your style, context, and preferences. Mostly clicking — 4 short written answers.",
              },
              {
                num: "02",
                title: "Preview",
                desc: "We generate three personalized config files. Review a preview before you pay.",
              },
              {
                num: "03",
                title: "Download",
                desc: "Drop them in your OpenClaw workspace. Your agent immediately gets better.",
              },
            ].map((step) => (
              <div key={step.num} className="bg-paper p-8">
                <span className="mono-label text-grid/60">{step.num}</span>
                <h3 className="font-display text-2xl font-bold text-forest mt-3 mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-grid text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <div className="hairline-b" />
      </div>

      {/* What you get — Bento grid */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <span className="mono-label mb-8 block">03. Output files</span>

          <div className="grid sm:grid-cols-2 gap-px bg-grid/20">
            {/* SOUL */}
            <div className="bg-white p-8 accent-coral">
              <div className="flex items-center gap-3 mb-4">
                <Brain size={20} weight="thin" className="text-coral" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-grid">
                  SOUL.md
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-forest tracking-tight mb-2">
                How your agent thinks
              </h3>
              <p className="text-grid text-sm leading-relaxed">
                Tone, detail level, when to challenge you, when to just execute.
                Communication style that matches yours.
              </p>
              <div className="mt-6 p-3 bg-paper border border-grid/10 font-mono text-[10px] text-grid/60">
                <div>## Communication Style</div>
                <div className="text-coral">Direct. No fluff. Answer first,</div>
                <div className="text-coral">reasoning available on request.</div>
              </div>
            </div>

            {/* USER */}
            <div className="bg-white p-8 accent-mint">
              <div className="flex items-center gap-3 mb-4">
                <UserCircle size={20} weight="thin" className="text-mint" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-grid">
                  USER.md
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-forest tracking-tight mb-2">
                Who you are
              </h3>
              <p className="text-grid text-sm leading-relaxed">
                Your work, your people, your priorities. Context that makes
                every response relevant.
              </p>
              <div className="mt-6 p-3 bg-paper border border-grid/10 font-mono text-[10px] text-grid/60">
                <div>## Current Focus</div>
                <div className="text-mint">Shipping v2 by Friday. The</div>
                <div className="text-mint">bottleneck is the API layer.</div>
              </div>
            </div>

            {/* MEMORY */}
            <div className="bg-white p-8 accent-gold sm:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Database size={20} weight="thin" className="text-gold" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-grid">
                  MEMORY.md
                </span>
              </div>
              <div className="sm:flex sm:items-start sm:gap-12">
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-forest tracking-tight mb-2">
                    What gets remembered
                  </h3>
                  <p className="text-grid text-sm leading-relaxed">
                    What stays private. How your agent builds knowledge over time.
                    What it should never forget — and never log.
                  </p>
                </div>
                <div className="mt-6 sm:mt-0 p-3 bg-paper border border-grid/10 font-mono text-[10px] text-grid/60 sm:w-64">
                  <div>## Always Log</div>
                  <div className="text-gold">- Decisions I make</div>
                  <div className="text-gold">- Project status changes</div>
                  <div className="text-gold">- Mistakes to avoid</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <div className="hairline-b" />
      </div>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <span className="mono-label mb-8 block">04. Feedback</span>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-grid/20">
            <div className="bg-paper p-4">
              <TestimonialCard
                quote="Went from generic ChatGPT to an agent that actually knows how I work. The memory config alone was worth it — no more re-explaining context every session."
                name="Alex K."
                title="Eng Lead · SaaS"
              />
            </div>
            <div className="bg-paper p-4">
              <TestimonialCard
                quote="8 minutes and my agent stopped sounding like a help desk. It picks up on context now, challenges me when I need it, stays quiet when I don't."
                name="Sarah M."
                title="Founder · Web3"
              />
            </div>
            <div className="bg-paper p-4 hidden lg:block">
              <TestimonialCard
                quote="I tried writing these files myself three times. Moltform asked the right questions I didn't know to answer. The output was better than my manual attempts."
                name="Jordan T."
                title="Advisor · Crypto"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <div className="hairline-b" />
      </div>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="mx-auto max-w-xl">
          <div className="corner-markers corner-markers-bottom border border-grid/20 p-10 bg-white relative">
            <div className="text-center">
              <span className="mono-label mb-4 block">05. Get started</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest tracking-tight mb-3">
                $9, one time.
              </h2>
              <p className="text-grid text-sm mb-8">
                Includes one free regeneration within 30 days.
              </p>
              <Link
                href="/interview"
                className="inline-flex items-center gap-2 bg-forest text-paper px-8 py-4 font-mono text-xs uppercase tracking-widest hover:bg-forest-light transition-colors"
              >
                Configure my agent
                <ArrowRight size={14} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="hairline-t px-6 py-6">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <span className="mono-label">Moltform</span>
          <span className="mono-label">Built for OpenClaw</span>
        </div>
      </footer>
    </div>
  );
}
