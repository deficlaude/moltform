/**
 * Moltform Question Bank v2 — Hybrid Approach
 * 
 * Design principles:
 * - ~80% multiple choice / multi-select for speed
 * - 3-4 strategic open-ended questions where personalization matters
 * - Optional elaboration fields that don't block progress
 * - Smart multi-select to capture multiple signals per question
 * 
 * Estimated time: ~8-10 minutes (down from 15-16)
 */

export type QuestionType = 'open' | 'choice' | 'multiselect' | 'scale';

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  subtext?: string;
  options?: string[];
  scaleLabels?: { low: string; high: string };
  allowOther?: boolean; // For choice/multiselect: adds "Other" option with text input
  elaborationPrompt?: string; // Optional "Want to add more?" prompt
  required: boolean;
}

export interface QuestionSection {
  id: 'soul' | 'user' | 'memory';
  title: string;
  description: string;
  estimatedMinutes: number;
  questions: Question[];
}

// =============================================================================
// SOUL.md QUESTIONS (7 questions, ~3 min)
// =============================================================================

const soulQuestions: Question[] = [
  {
    id: 'soul_annoyances',
    type: 'multiselect',
    question: "What annoys you about AI responses? (select all that apply)",
    options: [
      "Corporate/formal tone",
      "Too much hedging and caveats",
      "Overly enthusiastic ('Great question!')",
      "Wall of text when I want a quick answer",
      "Numbered lists for everything",
      "Repeating my question back to me",
      "Too much emoji or formatting",
      "Sounds like a help desk",
      "Refuses things it could easily do",
      "Doesn't remember context"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'soul_good_response',
    type: 'multiselect',
    question: "What makes an AI response feel *right*? (select all that apply)",
    options: [
      "Gets to the point immediately",
      "Shows it actually understood my context",
      "Picks up on small details I mentioned",
      "Explains its reasoning",
      "Challenges my thinking constructively",
      "Sounds like a smart colleague",
      "Gives me options, not just one answer",
      "Admits when it's uncertain",
      "Matches my energy/tone"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'soul_detail_level',
    type: 'scale',
    question: "How much detail do you want in responses?",
    scaleLabels: { 
      low: "Just the answer", 
      high: "Full reasoning included" 
    },
    required: true,
  },
  {
    id: 'soul_pushback',
    type: 'choice',
    question: "When you're making a decision, what do you want?",
    options: [
      "Challenge my thinking—play devil's advocate",
      "Support my direction—help me execute",
      "Give me the facts and let me decide",
      "High stakes = challenge me, low stakes = just execute"
    ],
    required: true,
  },
  {
    id: 'soul_tone',
    type: 'choice',
    question: "What tone should your agent use?",
    options: [
      "Casual—talk to me like a friend",
      "Professional but warm—smart colleague energy",
      "Formal—keep it buttoned up",
      "Mirror my tone—match how I'm talking"
    ],
    required: true,
  },
  {
    id: 'soul_uncertainty',
    type: 'choice',
    question: "When your agent isn't sure about something, what should it do?",
    options: [
      "Flag it and ask before proceeding",
      "Give its best answer but note the uncertainty",
      "Just give the best answer—I'll push back if needed"
    ],
    required: true,
  },
  {
    id: 'soul_autonomy',
    type: 'choice',
    question: "How autonomous should your agent be?",
    options: [
      "Always check before taking any action",
      "Handle routine stuff, check on anything important",
      "Act freely, but never touch money/legal/public comms without asking",
      "Full autonomy—tell me what you did after"
    ],
    elaborationPrompt: "Any specific actions that should ALWAYS require your approval?",
    required: true,
  },
];

// =============================================================================
// USER.md QUESTIONS (8 questions, ~4 min)
// =============================================================================

const userQuestions: Question[] = [
  {
    id: 'user_roles',
    type: 'multiselect',
    question: "What hats do you wear? (select all that apply)",
    options: [
      "Founder / Co-founder",
      "Executive / C-suite",
      "Manager / Team lead",
      "Individual contributor",
      "Investor / Trader",
      "Advisor / Consultant",
      "Creator / Content",
      "Developer / Engineer",
      "Designer",
      "Sales / BD",
      "Marketing / Growth",
      "Operations",
      "Freelancer / Solo"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'user_industry',
    type: 'multiselect',
    question: "What space do you work in? (select all that apply)",
    options: [
      "Crypto / Web3",
      "AI / ML",
      "Fintech",
      "SaaS",
      "E-commerce",
      "Gaming",
      "Media / Content",
      "Healthcare",
      "Enterprise / B2B",
      "Consumer / B2C",
      "Agency / Services"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'user_mental_energy',
    type: 'multiselect',
    question: "Where does your mental energy actually go? (select top 3-5)",
    options: [
      "Research and staying current",
      "Building / shipping product",
      "Managing people",
      "Meetings and calls",
      "Sales and BD",
      "Strategy and planning",
      "Writing and content",
      "Fundraising / investor relations",
      "Operations and admin",
      "Trading / portfolio management",
      "Client work / delivery",
      "Learning new skills"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'user_current_focus',
    type: 'open',
    question: "What's the main thing consuming your brain right now?",
    subtext: "The project, problem, or goal that's on your mind even when you're not working.",
    elaborationPrompt: "What's blocking you on this?",
    required: true,
  },
  {
    id: 'user_key_people',
    type: 'open',
    question: "Who are the 3-5 people you work with most? For each, give their name and your dynamic.",
    subtext: "Example: 'Sarah (my manager)—supportive but busy. Mike (co-founder)—we argue productively.'",
    required: true,
  },
  {
    id: 'user_communication_style',
    type: 'choice',
    question: "Does your communication style change based on who you're talking to?",
    options: [
      "No—I'm pretty consistent with everyone",
      "Slightly—more formal with some people",
      "Yes—I code-switch significantly based on the person"
    ],
    elaborationPrompt: "If it varies, who gets what style?",
    required: true,
  },
  {
    id: 'user_thinking_style',
    type: 'multiselect',
    question: "What's true about how you think and work? (select all that apply)",
    options: [
      "I'm systems-first—always building processes",
      "I decide fast and correct course later",
      "I need to get it right the first time",
      "I think out loud and iterate",
      "I go deep on research before acting",
      "I trust my gut over analysis",
      "I prefer async over real-time communication",
      "I context-switch constantly",
      "I batch similar tasks together",
      "I work in sprints/bursts of intensity"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'user_ideal_help',
    type: 'multiselect',
    question: "What would help you most right now? (select top 3)",
    options: [
      "Research and synthesis",
      "Writing and drafting",
      "Managing communications (email/messages)",
      "Organizing and prioritizing",
      "Thinking through decisions",
      "Building systems and automations",
      "Staying on top of industry/market",
      "Managing projects and tasks",
      "Preparing for meetings",
      "Creative brainstorming"
    ],
    allowOther: true,
    elaborationPrompt: "Anything specific you wish an AI could do for you?",
    required: true,
  },
  {
    id: 'user_concrete_task',
    type: 'open',
    question: "Describe a task you did this week that you wish your AI handled for you.",
    subtext: "Be specific — 'research competitor pricing' is better than 'help with work'.",
    required: true,
  },
];

// =============================================================================
// MEMORY.md QUESTIONS (5 questions, ~2 min)
// =============================================================================

const memoryQuestions: Question[] = [
  {
    id: 'memory_always_log',
    type: 'multiselect',
    question: "What should your agent ALWAYS remember? (select all that apply)",
    options: [
      "Decisions I make",
      "Project updates and progress",
      "People and relationship context",
      "Preferences I express",
      "Systems and processes we create",
      "Goals and priorities",
      "Meeting notes and takeaways",
      "Research and insights",
      "Mistakes to avoid repeating"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'memory_never_log',
    type: 'multiselect',
    question: "What should NEVER be stored in memory? (select all that apply)",
    options: [
      "Venting or emotional processing",
      "Sensitive financial details",
      "Confidential client/business info",
      "Personal relationship stuff",
      "Health information",
      "Casual hypotheticals / brainstorms",
      "Anything that could leak and cause damage",
      "Trade signals or alpha"
    ],
    allowOther: true,
    required: true,
  },
  {
    id: 'memory_aggressiveness',
    type: 'scale',
    question: "How aggressive should memory logging be?",
    scaleLabels: {
      low: "Log almost everything—context is king",
      high: "Minimal—only what I explicitly ask to remember"
    },
    required: true,
  },
  {
    id: 'memory_importance_filter',
    type: 'choice',
    question: "When deciding if something is worth remembering, what filter should your agent use?",
    options: [
      "Does it help me make better decisions?",
      "Does it improve our systems/processes?",
      "Will I need this information again?",
      "Is it about people or relationships?",
      "Only log if I explicitly say to"
    ],
    required: true,
  },
  {
    id: 'memory_forgotten',
    type: 'open',
    question: "Tell me about a time an AI forgot something and it burned you.",
    subtext: "Or something a human assistant forgot. What matters is: what should never be forgotten?",
    required: false,
  },
  {
    id: 'memory_corrections',
    type: 'open',
    question: "What do AIs (or people) often get wrong about you?",
    subtext: "Example: 'AIs assume I want approval at every step, but I want them to just execute the system we built.'",
    elaborationPrompt: "Any other corrections to pre-load?",
    required: true,
  },
];

// =============================================================================
// SECTION DEFINITIONS
// =============================================================================

export const questionSections: QuestionSection[] = [
  {
    id: 'soul',
    title: 'How Your Agent Thinks',
    description: "Quick questions about communication style and boundaries.",
    estimatedMinutes: 3,
    questions: soulQuestions,
  },
  {
    id: 'user',
    title: 'Who You Are',
    description: "Context about your work, your people, and what you need help with.",
    estimatedMinutes: 4,
    questions: userQuestions,
  },
  {
    id: 'memory',
    title: 'What Gets Remembered',
    description: "Configure what your agent retains over time.",
    estimatedMinutes: 2,
    questions: memoryQuestions,
  },
];

// =============================================================================
// STATS
// =============================================================================

/*
 * QUESTION COUNT BY TYPE:
 * 
 * SOUL.md (7 questions):
 *   - 2 multiselect
 *   - 4 choice
 *   - 1 scale
 *   - 0 open
 * 
 * USER.md (8 questions):
 *   - 4 multiselect
 *   - 2 choice
 *   - 2 open (current focus + key people)
 * 
 * MEMORY.md (5 questions):
 *   - 2 multiselect
 *   - 1 choice
 *   - 1 scale
 *   - 1 open (corrections)
 * 
 * TOTAL: 20 questions
 *   - 8 multiselect (40%)
 *   - 7 choice (35%)
 *   - 2 scale (10%)
 *   - 3 open (15%)
 * 
 * ESTIMATED TIME: 8-10 minutes
 * 
 * OPEN-ENDED QUESTIONS (strategic 3):
 *   1. user_current_focus — What's consuming your brain (too specific to multiple choice)
 *   2. user_key_people — Names and dynamics (can't be pre-defined)
 *   3. memory_corrections — What AIs get wrong (needs their words)
 */

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

export function getQuestionById(id: string): Question | undefined {
  for (const section of questionSections) {
    const question = section.questions.find(q => q.id === id);
    if (question) return question;
  }
  return undefined;
}

export function getSectionById(id: 'soul' | 'user' | 'memory'): QuestionSection | undefined {
  return questionSections.find(s => s.id === id);
}

export function getTotalQuestions(): number {
  return questionSections.reduce((sum, section) => sum + section.questions.length, 0);
}

export function getTotalEstimatedMinutes(): number {
  return questionSections.reduce((sum, section) => sum + section.estimatedMinutes, 0);
}

export function getOpenEndedQuestions(): Question[] {
  const openQuestions: Question[] = [];
  for (const section of questionSections) {
    openQuestions.push(...section.questions.filter(q => q.type === 'open'));
  }
  return openQuestions;
}
