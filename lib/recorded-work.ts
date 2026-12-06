// ─────────────────────────────────────────────────────────────────────────────
// ONE SIGNAL THAT RECORDED WORK HAS LANDED.
//
// The usability test found the defect this module exists to prevent: a lesson
// check said "recorded on this concept", and My Evidence still said "Nothing
// recorded yet" until a hard reload. The answer HAD been written — the server
// response said so — but every surface was reading the learner model it had
// fetched at boot. The evidence and the screens had drifted apart.
//
// This is deliberately NOT a progress store. There is exactly one source of
// truth (the server's learner record), and this is only the announcement that
// it changed. A surface does not apply a local delta, invent a mastery, or keep
// a parallel copy: it re-reads the record through the same API it already uses.
// That is why a refresh, a second tab and a resumed session all agree.
//
// The event is fired only after a write the server CONFIRMED. An offline answer
// held in the sync queue is not announced as recorded — it is not recorded yet,
// and saying otherwise is the same lie in the other direction.
// ─────────────────────────────────────────────────────────────────────────────

/** The browser event. Exported so a subscriber cannot misspell it. */
export const RECORDED_EVENT = "openmind:recorded";

export interface RecordedDetail {
  /** The concept the write was about, when the caller knows it. */
  conceptId?: string | null;
  /** Where the write came from, for diagnostics — never rendered. */
  source?: string;
}

/**
 * Announce that the server has confirmed a recorded attempt.
 *
 * Safe to call on the server (and in the static build): with no `window` there
 * is nothing to notify, and this must never make a successful answer throw.
 */
export function announceRecorded(detail: RecordedDetail = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.dispatchEvent(new CustomEvent<RecordedDetail>(RECORDED_EVENT, { detail }));
  } catch {
    // An environment without CustomEvent is not a reason to fail the answer.
  }
}
