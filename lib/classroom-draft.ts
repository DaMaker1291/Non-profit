// ── THE ANSWER ON THIS DEVICE, BEFORE THE SERVER HAS IT ─────────────────────
//
// A pupil in a classroom types or taps an answer. If the connection drops
// before they send it, the answer must not disappear — that is the difference
// between "the internet is bad" and "my work is gone".
//
// This holds ONE draft: the current session's current activity and the one
// choice the pupil has selected. It is deliberately not a queue. A live
// classroom answer belongs to one activity in one room, and an old room's
// answer must never be sent into a new one. The draft therefore carries the
// session id and activity version, and a mismatch reads as no draft.
//
// EVERY WRITE IS REPAIRED BY THE CALLER. `save` returns true only when
// storage accepted the value, so a screen can say "saved on this device" only
// when that sentence is true. A blocked storage (private mode, a full disk)
// returns false and the component says the answer is on screen only.
// ─────────────────────────────────────────────────────────────────────────────

const KEY = "openmind:classroom-draft";

export interface ClassroomDraft {
  sessionId: string;
  activityVersion: number;
  choiceIndex: number;
  at: number;
}

function store(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage ?? null;
  } catch {
    return null;
  }
}

/** Write the one draft. Returns whether the device really holds it. */
export function saveClassroomDraft(draft: ClassroomDraft): boolean {
  const s = store();
  if (!s) return false;
  try {
    s.setItem(KEY, JSON.stringify(draft));
    // Read back: a storage that silently drops the write must not be reported
    // as a save. This is the whole point of the function's return value.
    const check = s.getItem(KEY);
    if (!check) return false;
    const parsed = JSON.parse(check) as ClassroomDraft;
    return parsed.sessionId === draft.sessionId
      && parsed.activityVersion === draft.activityVersion
      && parsed.choiceIndex === draft.choiceIndex;
  } catch {
    return false;
  }
}

/** The draft for THIS room and THIS activity, or null. A draft for an older
 *  activity is discarded rather than offered: sending it would answer a
 *  question the pupil is no longer looking at. */
export function readClassroomDraft(sessionId: string, activityVersion: number): ClassroomDraft | null {
  const s = store();
  if (!s) return null;
  try {
    const raw = s.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ClassroomDraft>;
    if (
      parsed.sessionId !== sessionId
      || parsed.activityVersion !== activityVersion
      || typeof parsed.choiceIndex !== "number"
      || !Number.isFinite(parsed.choiceIndex)
    ) {
      s.removeItem(KEY);
      return null;
    }
    return {
      sessionId,
      activityVersion,
      choiceIndex: parsed.choiceIndex,
      at: typeof parsed.at === "number" ? parsed.at : Date.now(),
    };
  } catch {
    return null;
  }
}

// ── THE FOLLOW-UP, MARKED DONE BY THE PUPIL ────────────────────────────────
// Not a mastery record, and never sent anywhere. It exists so the screen stops
// asking a pupil to do something they have just done. It is stored here rather
// than in a component so that one module owns everything this device remembers
// about a room.
const FOLLOW_UP_KEY = "openmind:classroom-followup";

/** True only when this device recorded the follow-up for THIS room and
 *  activity. A write that failed reads as not done, never as done. */
export function readFollowUpDone(sessionId: string, activityVersion: number): boolean {
  const s = store();
  if (!s) return false;
  try {
    return s.getItem(FOLLOW_UP_KEY) === `${sessionId}:${activityVersion}`;
  } catch {
    return false;
  }
}

export function saveFollowUpDone(sessionId: string, activityVersion: number): boolean {
  const s = store();
  if (!s) return false;
  try {
    const value = `${sessionId}:${activityVersion}`;
    s.setItem(FOLLOW_UP_KEY, value);
    return s.getItem(FOLLOW_UP_KEY) === value;
  } catch {
    return false;
  }
}

export function clearClassroomDraft(): void {
  const s = store();
  if (!s) return;
  try {
    s.removeItem(KEY);
  } catch {
    /* nothing to clear */
  }
}
