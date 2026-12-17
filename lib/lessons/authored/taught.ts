import type { TaughtChoice, TaughtIdea, TaughtQuickGo } from "../../lesson-contract";

export interface TaughtSection extends TaughtIdea {
  readonly heading: string;
}

export interface TaughtLesson {
  readonly hook: string;
  readonly why: string;
  readonly sections: readonly TaughtSection[];
  readonly summary?: readonly string[];
}

export const c = (text: string, correct: boolean, why: string): TaughtChoice => ({ text, correct, why });
export const q = (prompt: string, choices: readonly TaughtChoice[], why = ""): TaughtQuickGo => ({ prompt, choices, why });
