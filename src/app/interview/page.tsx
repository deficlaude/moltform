"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  questionSections,
  type Question,
  type QuestionSection,
} from "@/lib/questions";
import {
  getSession,
  createSession,
  saveSession,
  type SessionData,
} from "@/lib/storage";
import { QuestionChoice } from "@/components/interview/question-choice";
import { QuestionMultiselect } from "@/components/interview/question-multiselect";
import { QuestionScale } from "@/components/interview/question-scale";
import { QuestionOpen } from "@/components/interview/question-open";
import { Elaboration } from "@/components/interview/elaboration";
import {
  Brain,
  UserCircle,
  Database,
} from "@phosphor-icons/react";

type Phase =
  | "question"
  | "elaboration"
  | "section-transition"
  | "section-summary"
  | "complete";

const sectionMeta = [
  { id: "soul", label: "SOUL", icon: Brain, accent: "coral" },
  { id: "user", label: "USER", icon: UserCircle, accent: "mint" },
  { id: "memory", label: "MEMORY", icon: Database, accent: "gold" },
] as const;

const accentColors = {
  coral: { border: "border-coral", bg: "bg-coral", text: "text-coral" },
  mint: { border: "border-mint", bg: "bg-mint", text: "text-mint" },
  gold: { border: "border-gold", bg: "bg-gold", text: "text-gold" },
};

export default function InterviewPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("section-transition");
  const [animState, setAnimState] = useState<"enter" | "exit" | "none">("none");
  const [summaryText, setSummaryText] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);

  useEffect(() => {
    const existing = getSession();
    if (existing) {
      setSession(existing);
      setSectionIndex(
        questionSections.findIndex((s) => s.id === existing.currentSection) || 0
      );
      setQuestionIndex(existing.currentQuestionIndex || 0);
      if (existing.currentQuestionIndex > 0) {
        setPhase("question");
      }
    } else {
      setSession(createSession());
    }
  }, []);

  const currentSection: QuestionSection | undefined =
    questionSections[sectionIndex];
  const currentQuestion: Question | undefined =
    currentSection?.questions[questionIndex];

  const totalQuestions = questionSections.reduce(
    (s, sec) => s + sec.questions.length,
    0
  );
  const answeredSoFar =
    questionSections
      .slice(0, sectionIndex)
      .reduce((s, sec) => s + sec.questions.length, 0) + questionIndex;
  const progressPct = (answeredSoFar / totalQuestions) * 100;

  const sectionId = currentSection?.id || "soul";
  const currentMeta =
    sectionMeta.find((m) => m.id === sectionId) || sectionMeta[0];
  const colors = accentColors[currentMeta.accent];

  const animate = useCallback((fn: () => void) => {
    setAnimState("exit");
    setTimeout(() => {
      fn();
      setAnimState("enter");
      setTimeout(() => setAnimState("none"), 300);
    }, 250);
  }, []);

  function saveAndAdvance(
    answer: string | string[],
    elaboration?: string | null
  ) {
    if (!session || !currentQuestion) return;

    const updated = { ...session };
    updated.answers[currentQuestion.id] = {
      questionId: currentQuestion.id,
      question: currentQuestion.question,
      answer,
      elaboration: elaboration || undefined,
    };
    updated.currentQuestionIndex = questionIndex + 1;
    saveSession(updated);
    setSession(updated);

    if (currentQuestion.elaborationPrompt && phase === "question") {
      setPhase("elaboration");
      return;
    }

    advanceToNext(updated);
  }

  function advanceToNext(sess: SessionData) {
    const nextQIdx = questionIndex + 1;

    if (currentSection && nextQIdx < currentSection.questions.length) {
      animate(() => {
        setQuestionIndex(nextQIdx);
        setPhase("question");
      });
    } else {
      generateSectionSummary(sess);
    }
  }

  function handleElaboration(text: string | null) {
    if (!session || !currentQuestion) return;

    if (text) {
      const updated = { ...session };
      if (updated.answers[currentQuestion.id]) {
        updated.answers[currentQuestion.id].elaboration = text;
      }
      saveSession(updated);
      setSession(updated);
      advanceToNext(updated);
    } else {
      advanceToNext(session);
    }
  }

  async function generateSectionSummary(sess: SessionData) {
    setPhase("section-summary");
    setSummaryLoading(true);

    const sectionAnswers =
      currentSection?.questions
        .map((q) => sess.answers[q.id])
        .filter(Boolean) || [];

    try {
      const res = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: currentSection?.id,
          sectionTitle: currentSection?.title,
          answers: sectionAnswers,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setSummaryText(data.summary || "Great answers — let's keep going.");
      } else {
        setSummaryText("Got it — moving on to the next section.");
      }
    } catch {
      setSummaryText("Got it — moving on to the next section.");
    }

    setSummaryLoading(false);
  }

  function advanceSection() {
    const nextSec = sectionIndex + 1;

    if (nextSec < questionSections.length) {
      if (session) {
        const updated = { ...session };
        updated.currentSection = questionSections[nextSec].id;
        updated.currentQuestionIndex = 0;
        if (currentSection) {
          updated.sectionSummaries[currentSection.id] = summaryText;
        }
        saveSession(updated);
        setSession(updated);
      }

      animate(() => {
        setSectionIndex(nextSec);
        setQuestionIndex(0);
        setPhase("section-transition");
        setSummaryText("");
      });
    } else {
      if (session && currentSection) {
        const updated = { ...session };
        updated.sectionSummaries[currentSection.id] = summaryText;
        saveSession(updated);
      }
      setPhase("complete");
      router.push("/preview");
    }
  }

  function goBack() {
    if (phase === "elaboration") {
      setPhase("question");
      return;
    }
    if (questionIndex > 0) {
      animate(() => {
        setQuestionIndex(questionIndex - 1);
        setPhase("question");
      });
    } else if (sectionIndex > 0) {
      const prevSection = questionSections[sectionIndex - 1];
      animate(() => {
        setSectionIndex(sectionIndex - 1);
        setQuestionIndex(prevSection.questions.length - 1);
        setPhase("question");
      });
    }
  }

  if (!session) return null;

  const contentAnimClass =
    animState === "exit"
      ? "animate-question-exit"
      : animState === "enter"
        ? "animate-question-enter"
        : "";

  return (
    <div className="min-h-screen mosaic-bg flex flex-col transition-colors duration-700" data-section={sectionId}>
      {/* Progress header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-paper/90 backdrop-blur-sm hairline-b">
        <div className="mx-auto max-w-2xl px-6 py-4">
          {/* Section indicators */}
          <div className="flex items-center justify-between mb-3">
            {sectionMeta.map((meta, i) => {
              const c = accentColors[meta.accent];
              return (
                <div key={meta.id} className="flex items-center gap-2">
                  <div
                    className={`h-2 w-2 transition-colors ${
                      sectionIndex >= i ? c.bg : "bg-grid/20"
                    }`}
                  />
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.1em] transition-colors hidden sm:inline ${
                      sectionIndex === i ? c.text : "text-grid/40"
                    }`}
                  >
                    {meta.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Progress track */}
          <div className="h-px bg-grid/20 relative">
            <div
              className="absolute inset-y-0 left-0 bg-forest transition-all"
              style={{
                width: `${progressPct}%`,
                transitionDuration: "500ms",
              }}
            />
          </div>

          <div className="mt-2 flex justify-between">
            <span className="mono-label">
              {currentSection?.title}
            </span>
            <span className="mono-label">
              {questionIndex + 1}/{currentSection?.questions.length}
            </span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex flex-1 items-center justify-center pt-28 pb-24 px-6">
        <div className={`w-full max-w-xl ${contentAnimClass}`}>
          {/* Section transition */}
          {phase === "section-transition" && currentSection && (
            <div className="flex flex-col items-center text-center gap-6">
              <div className={`w-10 h-10 flex items-center justify-center ${colors.bg}`}>
                <currentMeta.icon size={20} weight="thin" className={currentMeta.accent === "mint" ? "text-forest" : "text-paper"} />
              </div>
              <div>
                <span className="mono-label mb-2 block">{currentMeta.label}.md</span>
                <h2 className="font-display text-3xl font-bold text-forest tracking-tight sm:text-4xl">
                  {currentSection.title}
                </h2>
              </div>
              <p className="text-grid text-sm max-w-md leading-relaxed">
                {currentSection.description}
              </p>
              <span className="mono-label">
                {currentSection.questions.length} questions · ~{currentSection.estimatedMinutes} min
              </span>
              <button
                onClick={() => setPhase("question")}
                className="mt-2 bg-forest text-paper px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light transition-colors"
              >
                {sectionIndex === 0 ? "Begin" : "Continue"}
              </button>
            </div>
          )}

          {/* Question */}
          {phase === "question" && currentQuestion && (
            <div className="flex flex-col items-start gap-6">
              {/* Question card */}
              <div className="w-full border border-grid/20 bg-white p-8 md:p-10">
                <div className={`inline-block w-1 h-6 ${colors.bg} mr-3 align-middle`} />
                <span className="mono-label align-middle">
                  Q{questionIndex + 1}
                </span>
                <h2 className="font-display text-xl font-bold text-forest tracking-tight sm:text-2xl mt-4 leading-tight">
                  {currentQuestion.question}
                </h2>
                {currentQuestion.subtext && currentQuestion.type !== "open" && (
                  <p className="mt-3 text-sm text-grid leading-relaxed">
                    {currentQuestion.subtext}
                  </p>
                )}
              </div>

              {/* Options */}
              <div className="w-full">
                {currentQuestion.type === "choice" && (
                  <QuestionChoice
                    options={currentQuestion.options || []}
                    allowOther={currentQuestion.allowOther}
                    onSelect={(val) => saveAndAdvance(val)}
                  />
                )}
                {currentQuestion.type === "multiselect" && (
                  <QuestionMultiselect
                    options={currentQuestion.options || []}
                    allowOther={currentQuestion.allowOther}
                    onSubmit={(vals) => saveAndAdvance(vals)}
                  />
                )}
                {currentQuestion.type === "scale" && (
                  <QuestionScale
                    scaleLabels={currentQuestion.scaleLabels}
                    onSubmit={(val) => saveAndAdvance(val)}
                  />
                )}
                {currentQuestion.type === "open" && (
                  <QuestionOpen
                    subtext={currentQuestion.subtext}
                    required={currentQuestion.required}
                    onSubmit={(val) => saveAndAdvance(val)}
                  />
                )}
              </div>
            </div>
          )}

          {/* Elaboration */}
          {phase === "elaboration" && currentQuestion?.elaborationPrompt && (
            <Elaboration
              prompt={currentQuestion.elaborationPrompt}
              onSubmit={handleElaboration}
            />
          )}

          {/* Section summary */}
          {phase === "section-summary" && (
            <div className="flex flex-col items-center text-center gap-6">
              {summaryLoading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="h-6 w-6 border border-forest border-t-transparent animate-spin" />
                  <span className="mono-label">Processing answers...</span>
                </div>
              ) : (
                <>
                  <p className="text-grid text-sm max-w-md leading-relaxed">
                    {summaryText}
                  </p>
                  <button
                    onClick={advanceSection}
                    className="bg-forest text-paper px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-forest-light transition-colors"
                  >
                    {sectionIndex < questionSections.length - 1
                      ? "Next section →"
                      : "Generate my files →"}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Back button */}
      {phase === "question" && (questionIndex > 0 || sectionIndex > 0) && (
        <div className="fixed bottom-6 left-6 z-30">
          <button
            onClick={goBack}
            className="mono-label hover:text-forest transition-colors"
          >
            ← Back
          </button>
        </div>
      )}
    </div>
  );
}
