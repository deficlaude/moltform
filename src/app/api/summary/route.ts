import { NextRequest, NextResponse } from "next/server";
import { generateSectionSummary } from "@/lib/generate";

/**
 * POST /api/summary
 * Generates a brief section summary after completing a section.
 * Uses Claude Sonnet 4 when ANTHROPIC_API_KEY is set, otherwise stub.
 */
export async function POST(req: NextRequest) {
  try {
    const { section, sectionTitle, answers } = await req.json();

    // Use real LLM if available
    if (process.env.ANTHROPIC_API_KEY && answers?.length > 0) {
      try {
        const summary = await generateSectionSummary(
          section,
          sectionTitle,
          answers
        );
        return NextResponse.json({ summary });
      } catch (error) {
        console.error("LLM summary failed, falling back to stub:", error);
        // Fall through to stub
      }
    }

    // Stub fallback
    const summaries: Record<string, string> = {
      soul: "Got it — you want an agent that's direct, respects your time, and knows when to challenge vs. execute. That'll shape everything about how it communicates.",
      user: "Clear picture of your world. Your agent will understand your priorities, your people, and where you actually need help — not just generic assistance.",
      memory: "Memory configured. Your agent knows what to track, what to forget, and how to avoid repeating past mistakes.",
    };

    const summary =
      summaries[section] || "Great answers. Moving on to the next section.";

    return NextResponse.json({ summary });
  } catch {
    return NextResponse.json(
      { summary: "Got it — let's keep going." },
      { status: 200 }
    );
  }
}
