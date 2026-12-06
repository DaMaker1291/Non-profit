// ─────────────────────────────────────────────────────────────────────────────
// A LOCAL HINT THAT A STARTING-POINT CHECK WAS LEFT UNFINISHED.
//
// The diagnostic itself already resumes server-side: the sitting is stored with
// its ladder, and reopening the page continues at the question it reached. What
// the server cannot tell a CLIENT before the page opens is whether the learner
// has a sitting in progress — and Home's one recommendation should say "continue
// the check you started", not "find your starting point" as though it were new.
//
// So this is a HINT, not evidence and not a second record: one localStorage key
// naming the subject and when it was left. It is allowed to be absent on another
// device, and its absence only costs a slightly less specific sentence. It never
// decides whether the learner is placed — `state.diagnostics` and the evidence
// ledger do that. Clearing it on finish means the completion is still the
// server's fact, not this marker's.
// ─────────────────────────────────────────────────────────────────────────────

const KEY = "openmind:diagnostic:unfinished";

export interface UnfinishedDiagnostic {
  subject: string;
  at: number;
}

function storage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Remember that a sitting has been opened and not closed. */
export function markDiagnosticStarted(subject: string, at: number = Date.now()): void {
  const store = storage();
  if (!store) return;
  try {
    store.setItem(KEY, JSON.stringify({ subject, at } satisfies UnfinishedDiagnostic));
  } catch {
    // A full or disabled store is not a reason to break the sitting.
  }
}

/** The sitting was closed (or the page knows it is no longer unfinished). */
export function markDiagnosticFinished(subject?: string): void {
  const store = storage();
  if (!store) return;
  try {
    const held = unfinishedDiagnostic();
    if (!subject || !held || held.subject === subject) store.removeItem(KEY);
  } catch {
    // As above: the marker is an optimisation, never the record.
  }
}

/** The subject of an unfinished sitting, or null. Never invents one. */
export function unfinishedDiagnostic(): UnfinishedDiagnostic | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UnfinishedDiagnostic>;
    if (typeof parsed.subject !== "string" || !parsed.subject) return null;
    if (typeof parsed.at !== "number" || !Number.isFinite(parsed.at)) return null;
    return { subject: parsed.subject, at: parsed.at };
  } catch {
    return null;
  }
}
