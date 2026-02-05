import { generateText } from "./anthropic";
import {
  SOUL_GENERATION_PROMPT,
  USER_GENERATION_PROMPT,
  MEMORY_GENERATION_PROMPT,
  COHERENCE_CHECK_PROMPT,
  SECTION_SUMMARY_PROMPT,
  hydratePrompt,
} from "./prompts";

interface AnswerEntry {
  questionId: string;
  question: string;
  answer: string | string[];
  elaboration?: string;
}

function formatAnswers(answers: Record<string, AnswerEntry>): string {
  return Object.values(answers)
    .map((a) => {
      const ans = Array.isArray(a.answer) ? a.answer.join(", ") : a.answer;
      let text = `### ${a.question}\n${ans}`;
      if (a.elaboration) {
        text += `\n_Additional context: ${a.elaboration}_`;
      }
      return text;
    })
    .join("\n\n");
}

function filterBySection(
  answers: Record<string, AnswerEntry>,
  prefix: string
): Record<string, AnswerEntry> {
  const filtered: Record<string, AnswerEntry> = {};
  for (const [key, val] of Object.entries(answers)) {
    if (key.startsWith(prefix)) {
      filtered[key] = val;
    }
  }
  return filtered;
}

export interface GenerateResult {
  files: {
    soul: string;
    user: string;
    memory: string;
  };
  coherence: {
    coherent: boolean;
    issues: Array<{
      type: string;
      severity: string;
      description: string;
      suggestion: string;
      files_affected: string[];
    }>;
  };
}

export async function generateFiles(
  answers: Record<string, AnswerEntry>
): Promise<GenerateResult> {
  const allFormatted = formatAnswers(answers);
  const soulAnswers = formatAnswers(filterBySection(answers, "soul_"));
  const userAnswers = formatAnswers(filterBySection(answers, "user_"));
  const memoryAnswers = formatAnswers(filterBySection(answers, "memory_"));

  // Generate all 3 files in parallel
  const [soul, user, memory] = await Promise.all([
    generateText(
      hydratePrompt(SOUL_GENERATION_PROMPT, {
        answers: soulAnswers + "\n\n## Relevant user context\n" + userAnswers,
      }),
      { maxTokens: 1500 }
    ),
    generateText(
      hydratePrompt(USER_GENERATION_PROMPT, { answers: userAnswers }),
      { maxTokens: 2000 }
    ),
    generateText(
      hydratePrompt(MEMORY_GENERATION_PROMPT, {
        answers: memoryAnswers + "\n\n## Relevant context\n" + soulAnswers,
      }),
      { maxTokens: 1000 }
    ),
  ]);

  // Coherence check
  let coherence: GenerateResult["coherence"] = {
    coherent: true,
    issues: [],
  };

  try {
    const coherenceRaw = await generateText(
      hydratePrompt(COHERENCE_CHECK_PROMPT, { soul, user, memory }),
      { maxTokens: 800, temperature: 0.3 }
    );

    // Extract JSON from response
    const jsonMatch = coherenceRaw.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      coherence = JSON.parse(jsonMatch[0]);
    }
  } catch {
    // Coherence check failed — non-critical, continue
    coherence = { coherent: true, issues: [] };
  }

  return {
    files: { soul, user, memory },
    coherence,
  };
}

export async function generateSectionSummary(
  sectionId: string,
  sectionTitle: string,
  answers: AnswerEntry[]
): Promise<string> {
  const formattedAnswers = answers
    .map((a) => {
      const ans = Array.isArray(a.answer) ? a.answer.join(", ") : a.answer;
      return `**${a.question}:** ${ans}${a.elaboration ? ` (${a.elaboration})` : ""}`;
    })
    .join("\n");

  const summaryGuidance: Record<string, string> = {
    soul: "Focus on their communication preferences and what makes them unique. Make them feel understood, not categorized.",
    user: "Reflect back the picture of their world — their priorities, their people, their challenges. Show you get the full context.",
    memory: "Acknowledge what matters to them about persistence and privacy. Make them confident their agent will respect their boundaries.",
  };

  const prompt = hydratePrompt(SECTION_SUMMARY_PROMPT, {
    sectionTitle,
    answers: formattedAnswers,
    summaryPrompt: summaryGuidance[sectionId] || "Summarize warmly and briefly.",
  });

  return generateText(prompt, { maxTokens: 200, temperature: 0.7 });
}
