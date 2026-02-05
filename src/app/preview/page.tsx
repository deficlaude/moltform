"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, saveSession } from "@/lib/storage";
import {
  Lock,
  ArrowRight,
  Warning,
  Brain,
  UserCircle,
  Database,
  Lightning,
} from "@phosphor-icons/react";

interface GeneratedFiles {
  soul: string;
  user: string;
  memory: string;
}

interface CoherenceResult {
  coherent: boolean;
  issues: Array<{
    type: string;
    severity: string;
    description: string;
    suggestion: string;
  }>;
}

const tabMeta = [
  { key: "soul" as const, label: "SOUL.md", icon: Brain, accent: "coral" },
  { key: "user" as const, label: "USER.md", icon: UserCircle, accent: "mint" },
  { key: "memory" as const, label: "MEMORY.md", icon: Database, accent: "gold" },
] as const;

const accentBar: Record<string, string> = {
  coral: "bg-coral",
  mint: "bg-mint",
  gold: "bg-gold",
};

export default function PreviewPage() {
  const router = useRouter();
  const [files, setFiles] = useState<GeneratedFiles | null>(null);
  const [coherence, setCoherence] = useState<CoherenceResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"soul" | "user" | "memory">("soul");
  const [highlights, setHighlights] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Extract key highlights from session answers
  useEffect(() => {
    const session = getSession();
    if (!session) return;
    const h: string[] = [];
    
    const tone = session.answers["soul_tone"]?.answer;
    if (tone && typeof tone === "string") {
      h.push(`Tone: ${tone.replace(/—.*/, "").trim()}`);
    }
    
    const autonomy = session.answers["soul_autonomy"]?.answer;
    if (autonomy && typeof autonomy === "string") {
      h.push(`Autonomy: ${autonomy.split("—")[0].trim()}`);
    }
    
    const roles = session.answers["user_roles"]?.answer;
    if (Array.isArray(roles) && roles.length > 0) {
      h.push(`Roles: ${roles.slice(0, 3).join(", ")}`);
    }
    
    const people = session.answers["user_key_people"]?.answer;
    if (people && typeof people === "string") {
      // Extract names (words before parentheses or dashes)
      const names = people.match(/\b[A-Z][a-z]+\b/g);
      if (names && names.length > 0) {
        h.push(`Key people: ${[...new Set(names)].slice(0, 4).join(", ")}`);
      }
    }
    
    setHighlights(h);
  }, []);

  useEffect(() => {
    async function generate() {
      const session = getSession();
      if (!session || Object.keys(session.answers).length === 0) {
        router.push("/interview");
        return;
      }

      if (session.generatedFiles) {
        setFiles(session.generatedFiles);
        setCoherence(session.coherenceResult || null);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers: session.answers }),
        });

        if (!res.ok) throw new Error("Generation failed");

        const data = await res.json();
        setFiles(data.files);
        setCoherence(data.coherence);

        const updated = { ...session };
        updated.generatedFiles = data.files;
        updated.coherenceResult = data.coherence;
        saveSession(updated);
      } catch {
        setError("Failed to generate files. Please try again.");
      }

      setLoading(false);
    }

    generate();
  }, [router]);

  async function handleCheckout() {
    if (!email.trim()) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setCheckoutError("Please enter a valid email address.");
      return;
    }

    setCheckoutLoading(true);
    setCheckoutError(null);

    try {
      const session = getSession();
      if (!session) throw new Error("No session found");

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: session.id,
          email,
          files,
          coherence,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Checkout failed");
      }

      const { url } = await res.json();
      window.location.href = url;
    } catch (err) {
      setCheckoutError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
      setCheckoutLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 mosaic-bg">
        <div className="h-6 w-6 border border-forest border-t-transparent animate-spin" />
        <h2 className="font-display text-xl font-bold text-forest tracking-tight">
          Generating your config files...
        </h2>
        <span className="mono-label">~10 seconds</span>
      </div>
    );
  }

  if (error || !files) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 mosaic-bg">
        <p className="text-coral font-mono text-sm">{error || "Something went wrong."}</p>
        <button
          onClick={() => window.location.reload()}
          className="border border-grid/20 px-6 py-2 font-mono text-xs uppercase tracking-widest text-forest hover:border-forest transition-colors"
        >
          Try again
        </button>
      </div>
    );
  }

  const currentTab = tabMeta.find((t) => t.key === activeTab) || tabMeta[0];

  return (
    <div className="min-h-screen mosaic-bg pb-20 sm:pb-0">
      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden hairline-t bg-paper/95 backdrop-blur-sm p-4">
        <a
          href="#checkout"
          className="w-full flex items-center justify-center gap-2 bg-forest text-paper py-3 font-mono text-xs uppercase tracking-widest"
        >
          Get my files — $9
          <ArrowRight size={14} weight="bold" />
        </a>
      </div>

      <div className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-10">
            <span className="mono-label mb-3 block">Preview</span>
            <h1 className="font-display text-3xl font-bold text-forest tracking-tight sm:text-4xl">
              Your config files are ready
            </h1>
            <div className="flex items-start gap-3 mt-4">
              <div className="w-px h-8 bg-grid/20 mt-1" />
              <p className="text-grid text-sm">
                Preview below. Pay $9 to unlock the full files.
              </p>
            </div>
          </div>

          {/* Key highlights */}
          {highlights.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="inline-flex items-center gap-1.5 border border-grid/20 bg-white px-3 py-1.5"
                >
                  <Lightning size={10} weight="fill" className="text-gold" />
                  <span className="font-mono text-[10px] tracking-[0.05em] text-forest">
                    {h}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* File badges */}
          <div className="flex gap-3 mb-6">
            {tabMeta.map((tab) => (
              <div
                key={tab.key}
                className="inline-flex items-center gap-1.5 border border-grid/20 px-3 py-1"
              >
                <tab.icon size={12} weight="thin" />
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-grid">
                  {tab.label}
                </span>
              </div>
            ))}
          </div>

          {/* Coherence warnings */}
          {coherence && !coherence.coherent && (
            <div className="mb-6 flex gap-3 border border-gold/50 bg-gold/10 p-4">
              <Warning size={16} weight="bold" className="text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-forest mb-1">
                  Inconsistencies detected
                </p>
                {coherence.issues.map((issue, i) => (
                  <p key={i} className="text-sm text-grid mt-1">
                    {issue.description}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Tab navigation */}
          <div className="flex gap-px bg-grid/20 mb-0">
            {tabMeta.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                  activeTab === tab.key
                    ? "bg-white text-forest"
                    : "bg-paper text-grid/60 hover:text-forest"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* File preview */}
          <div className="border border-grid/20 bg-white">
            {/* Accent bar */}
            <div className={`h-0.5 ${accentBar[currentTab.accent]}`} />

            <FilePreview content={files[activeTab]} />
          </div>

          {/* CTA with email capture */}
          <div className="mt-10" id="checkout">
            <div className="corner-markers corner-markers-bottom border border-grid/20 bg-white p-10 relative">
              <div className="text-center">
                <span className="mono-label mb-3 block">Unlock</span>
                <h3 className="font-display text-2xl font-bold text-forest tracking-tight mb-2">
                  $9, one time.
                </h3>
                <p className="text-grid text-sm mb-6">
                  Full files + one free regeneration within 30 days.
                </p>

                {/* Email + pay */}
                <div className="max-w-sm mx-auto">
                  <div className="flex gap-px mb-3">
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setCheckoutError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && email.trim()) handleCheckout();
                      }}
                      className="flex-1 border border-grid/20 bg-paper px-4 py-3 font-mono text-xs text-forest placeholder:text-grid/40 focus:outline-none focus:border-forest transition-colors"
                    />
                    <button
                      onClick={handleCheckout}
                      disabled={checkoutLoading || !email.trim()}
                      className="bg-forest text-paper px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      {checkoutLoading ? (
                        <div className="h-3 w-3 border border-paper border-t-transparent animate-spin" />
                      ) : (
                        <>
                          Pay $9
                          <ArrowRight size={12} weight="bold" />
                        </>
                      )}
                    </button>
                  </div>
                  {checkoutError && (
                    <p className="text-coral font-mono text-[10px] mt-2">{checkoutError}</p>
                  )}
                  <p className="mono-label mt-3 text-grid/40">
                    Receipt + re-download link sent to your email
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FilePreview({ content }: { content: string }) {
  const lines = content.split("\n");
  const visibleCount = Math.max(Math.floor(lines.length * 0.3), 5);
  const visible = lines.slice(0, visibleCount).join("\n");
  const hasBlurred = lines.length > visibleCount;

  return (
    <div>
      {/* Visible portion */}
      <pre className="p-6 text-xs leading-relaxed whitespace-pre-wrap font-mono text-forest">
        {visible}
      </pre>

      {/* Fake placeholder blocks — NOT real content */}
      {hasBlurred && (
        <div className="relative px-6 pb-6">
          <div
            className="blur-[6px] select-none pointer-events-none opacity-50 space-y-2"
            aria-hidden="true"
          >
            <div className="h-3 bg-grid/15 w-full" />
            <div className="h-3 bg-grid/15 w-11/12" />
            <div className="h-3 bg-grid/15 w-4/5" />
            <div className="h-3 bg-grid/15 w-full" />
            <div className="h-3 bg-grid/15 w-3/4" />
            <div className="h-2 bg-grid/8 w-full mt-3" />
            <div className="h-3 bg-grid/15 w-full" />
            <div className="h-3 bg-grid/15 w-5/6" />
            <div className="h-3 bg-grid/15 w-full" />
            <div className="h-3 bg-grid/15 w-2/3" />
            <div className="h-2 bg-grid/8 w-full mt-3" />
            <div className="h-3 bg-grid/15 w-full" />
            <div className="h-3 bg-grid/15 w-4/5" />
            <div className="h-3 bg-grid/15 w-11/12" />
            <div className="h-3 bg-grid/15 w-3/5" />
          </div>

          {/* Gradient overlay to paper */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-paper/60 to-paper flex items-center justify-center">
            <div className="text-center">
              <Lock size={20} weight="thin" className="text-grid mx-auto mb-2" />
              <span className="mono-label">
                Unlock full files — <span className="text-forest font-semibold">$9</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
