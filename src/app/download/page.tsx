"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Brain,
  UserCircle,
  Database,
  DownloadSimple,
  PencilSimple,
  Check,
  ArrowLeft,
} from "@phosphor-icons/react";

interface GeneratedFiles {
  soul: string;
  user: string;
  memory: string;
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

export default function DownloadPage() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const isDev = params.get("dev") === "true";

  const [files, setFiles] = useState<GeneratedFiles | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"soul" | "user" | "memory">("soul");
  const [editing, setEditing] = useState(false);
  const [editContent, setEditContent] = useState("");

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID provided.");
      setLoading(false);
      return;
    }

    // In dev mode, load from localStorage
    if (isDev) {
      try {
        const raw = localStorage.getItem("moltform_session");
        if (raw) {
          const session = JSON.parse(raw);
          if (session.generatedFiles) {
            setFiles(session.generatedFiles);
          } else {
            setError("No generated files found. Please complete the interview first.");
          }
        }
      } catch {
        setError("Failed to load session.");
      }
      setLoading(false);
      return;
    }

    // Production: fetch from server store
    // TODO: implement GET /api/session/:id once KV is set up
    setError("Payment verification pending. Please wait...");
    setLoading(false);
  }, [sessionId, isDev]);

  function startEditing() {
    if (!files) return;
    setEditContent(files[activeTab]);
    setEditing(true);
  }

  function saveEdit() {
    if (!files) return;
    setFiles({ ...files, [activeTab]: editContent });
    setEditing(false);

    // Also update localStorage
    try {
      const raw = localStorage.getItem("moltform_session");
      if (raw) {
        const session = JSON.parse(raw);
        if (session.generatedFiles) {
          session.generatedFiles[activeTab] = editContent;
          localStorage.setItem("moltform_session", JSON.stringify(session));
        }
      }
    } catch {
      // silent
    }
  }

  function downloadZip() {
    if (!files) return;

    // Create zip-like download (individual files as a single download)
    // For a real zip, use JSZip. For now, download each file individually.
    const fileMap = {
      soul: "SOUL.md",
      user: "USER.md",
      memory: "MEMORY.md",
    };

    for (const [key, filename] of Object.entries(fileMap)) {
      const content = files[key as keyof GeneratedFiles];
      const blob = new Blob([content], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center mosaic-bg">
        <div className="flex flex-col items-center gap-4">
          <div className="h-6 w-6 border border-forest border-t-transparent animate-spin" />
          <span className="mono-label">Verifying payment...</span>
        </div>
      </div>
    );
  }

  if (error || !files) {
    return (
      <div className="flex min-h-screen items-center justify-center mosaic-bg px-6">
        <div className="border border-grid/20 bg-white p-10 max-w-md text-center">
          <p className="text-coral font-mono text-sm mb-4">{error || "Something went wrong."}</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 mono-label hover:text-forest transition-colors"
          >
            <ArrowLeft size={12} /> Back to home
          </a>
        </div>
      </div>
    );
  }

  const currentTab = tabMeta.find((t) => t.key === activeTab) || tabMeta[0];

  return (
    <div className="min-h-screen mosaic-bg">
      <div className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8">
            <span className="mono-label mb-3 block">Download</span>
            <h1 className="font-display text-3xl font-bold text-forest tracking-tight sm:text-4xl">
              Your files are ready
            </h1>
            <div className="flex items-start gap-3 mt-4">
              <div className="w-px h-8 bg-grid/20 mt-1" />
              <p className="text-grid text-sm">
                Edit below if needed, then download all three files.
              </p>
            </div>
          </div>

          {/* Setup instructions */}
          <div className="border border-forest/20 bg-forest/5 p-6 mb-8">
            <span className="mono-label text-forest mb-2 block">Quick start</span>
            <p className="text-sm text-forest leading-relaxed">
              Drop <code className="font-mono text-[11px] bg-white/60 px-1">SOUL.md</code>,{" "}
              <code className="font-mono text-[11px] bg-white/60 px-1">USER.md</code>, and{" "}
              <code className="font-mono text-[11px] bg-white/60 px-1">MEMORY.md</code> into
              your OpenClaw workspace directory. Your agent will read them on next session start.
            </p>
          </div>

          {/* Download button */}
          <button
            onClick={downloadZip}
            className="w-full flex items-center justify-center gap-2 bg-forest text-paper py-4 font-mono text-xs uppercase tracking-widest hover:bg-forest-light transition-colors mb-8"
          >
            <DownloadSimple size={16} weight="bold" />
            Download all files
          </button>

          {/* Tab navigation */}
          <div className="flex gap-px bg-grid/20 mb-0">
            {tabMeta.map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  setEditing(false);
                }}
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

          {/* File viewer/editor */}
          <div className="border border-grid/20 bg-white">
            <div className={`h-0.5 ${accentBar[currentTab.accent]}`} />

            {/* Toolbar */}
            <div className="flex items-center justify-between px-6 py-3 hairline-b">
              <span className="mono-label">{currentTab.label}</span>
              {editing ? (
                <button
                  onClick={saveEdit}
                  className="inline-flex items-center gap-1.5 mono-label text-forest hover:text-forest-light transition-colors"
                >
                  <Check size={12} weight="bold" /> Save
                </button>
              ) : (
                <button
                  onClick={startEditing}
                  className="inline-flex items-center gap-1.5 mono-label hover:text-forest transition-colors"
                >
                  <PencilSimple size={12} /> Edit
                </button>
              )}
            </div>

            {editing ? (
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="w-full min-h-[400px] p-6 text-xs leading-relaxed font-mono text-forest bg-white border-0 resize-y focus:outline-none"
              />
            ) : (
              <pre className="p-6 text-xs leading-relaxed whitespace-pre-wrap font-mono text-forest overflow-auto max-h-[600px]">
                {files[activeTab]}
              </pre>
            )}
          </div>

          {/* Re-download + regen info */}
          <div className="mt-8 text-center">
            <p className="mono-label mb-2">
              Free regeneration available within 30 days
            </p>
            <p className="text-grid/60 text-xs">
              Check your email for a re-download link and regeneration instructions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
