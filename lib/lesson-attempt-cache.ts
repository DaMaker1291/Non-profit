// A completed lesson item, remembered on THIS device so a reload shows the
// settled result instead of a blank box that invites a second submission.
// The server remains the authority: its event id is derived from the learner,
// concept and item, so a lost cache or another device cannot double-count.
import type { LessonCheckResult } from "./api/client";

export type StoredLessonAttempt = {
  answer?: string;
  answers?: string[];
  working?: string[];
  verdict: LessonCheckResult;
};

const PREFIX = "openmind:lesson-attempt:";

function keyFor(learnerId: string, conceptId: string, itemId: string, language?: string): string {
  const suffix = language && language !== "en" ? `:${language}` : "";
  return `${PREFIX}${learnerId}:${conceptId}:${itemId}${suffix}`;
}

export function readStoredAttempt(
  learnerId: string,
  conceptId: string,
  itemId: string,
  language?: string,
): StoredLessonAttempt | null {
  try {
    const raw = localStorage.getItem(keyFor(learnerId, conceptId, itemId, language));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredLessonAttempt>;
    if (!parsed || typeof parsed !== "object" || !parsed.verdict || typeof parsed.verdict.correct !== "boolean") {
      return null;
    }
    return parsed as StoredLessonAttempt;
  } catch {
    return null;
  }
}

export function clearStoredAttempt(learnerId: string, conceptId: string, itemId: string, language?: string): void {
  try {
    localStorage.removeItem(keyFor(learnerId, conceptId, itemId, language));
  } catch {
    // A blocked store has nothing to clear.
  }
}

export function writeStoredAttempt(
  learnerId: string,
  conceptId: string,
  itemId: string,
  attempt: StoredLessonAttempt,
  language?: string,
): void {
  try {
    localStorage.setItem(keyFor(learnerId, conceptId, itemId, language), JSON.stringify(attempt));
  } catch {
    // Storage is an enhancement, not the record. A denied quota must not turn a
    // successful server marking into an error on screen.
  }
}

/** Remove this learner's cached attempts. Called when a record is erased or a
 *  device learner is forgotten: the server record is gone, so a local copy of
 *  the answer and its feedback must not remain readable on the device. */
/** Remove every cached attempt, whoever owns it. This is for the explicit
 *  "reset device progress" control: the route's readiness summary is gone, so a
 *  cached verdict must not reappear over a blank assessment after a reload.
 *  The server's own record is untouched. */
export function clearAllLessonAttempts(): void {
  try {
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const key = localStorage.key(i);
      if (key?.startsWith(PREFIX)) localStorage.removeItem(key);
    }
  } catch {
    // Storage is unavailable; there is nothing cached to remove.
  }
}

export function clearLessonAttempts(learnerId: string): void {
  try {
    const prefix = `${PREFIX}${learnerId}:`;
    for (let i = localStorage.length - 1; i >= 0; i -= 1) {
      const key = localStorage.key(i);
      if (key?.startsWith(prefix)) localStorage.removeItem(key);
    }
  } catch {
    // Nothing to clear, or storage is unavailable.
  }
}
