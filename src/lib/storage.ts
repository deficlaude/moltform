/**
 * LocalStorage helpers for interview state.
 * All interview data lives client-side until generation.
 */

const STORAGE_KEY = 'moltform_session';

export interface SessionData {
  id: string;
  answers: Record<string, {
    questionId: string;
    question: string;
    answer: string | string[];
    elaboration?: string;
  }>;
  currentSection: 'soul' | 'user' | 'memory';
  currentQuestionIndex: number;
  sectionSummaries: Record<string, string>;
  generatedFiles?: {
    soul: string;
    user: string;
    memory: string;
  };
  coherenceResult?: {
    coherent: boolean;
    issues: Array<{
      type: string;
      severity: string;
      description: string;
      suggestion: string;
      files_affected: string[];
    }>;
  };
  startedAt: string;
}

function generateId(): string {
  return crypto.randomUUID?.() || 
    Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getSession(): SessionData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function createSession(): SessionData {
  const session: SessionData = {
    id: generateId(),
    answers: {},
    currentSection: 'soul',
    currentQuestionIndex: 0,
    sectionSummaries: {},
    startedAt: new Date().toISOString(),
  };
  saveSession(session);
  return session;
}

export function saveSession(session: SessionData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Storage full or unavailable — silent fail
  }
}

export function clearSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function saveAnswer(
  questionId: string,
  question: string,
  answer: string | string[],
  elaboration?: string,
): void {
  const session = getSession();
  if (!session) return;
  session.answers[questionId] = { questionId, question, answer, elaboration };
  saveSession(session);
}

export function getAnswer(questionId: string): string | string[] | undefined {
  const session = getSession();
  return session?.answers[questionId]?.answer;
}
