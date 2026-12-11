// ── WHAT IS HAPPENING, SAID PLAINLY ─────────────────────────────────────────
//
// A pupil in a live classroom is looking at one screen and needs one answer:
// what is the class waiting for, and is my work safe? The room already knows
// every fact that decides this, but before this module it rendered one chip
// with four sentences, chosen inline in the component. That is how a pupil
// reads "Live — answer on your device" while their answer has in fact arrived
// and their teacher has already returned a note on it.
//
// This module is the single place that turns the room's facts into ONE state.
// It is pure: no React, no fetch, no storage. So the rules can be checked by a
// script, and a screen cannot quietly invent a state the room is not in.
//
// THE HONESTY RULES, and each one is a line of code below:
//
//   · "Saved on this device" is only ever said when a write to this device
//     succeeded. `hasSavedDraft` is set by the caller after storage confirmed
//     the write, never because the pupil typed something.
//   · A submission the server has not accepted is never shown as submitted.
//   · "Your teacher has returned feedback" requires a returned review, not
//     merely a submitted answer.
//   · An ended room stays ended: it does not fall back to "waiting to start".
//   · Offline changes the sentence, not the work: an answer held on the
//     device says where it is, and never claims the teacher can see it.
// ─────────────────────────────────────────────────────────────────────────────

import type { ClassroomReviewState } from "./types";

export type ClassroomActivityStateId =
  | "session-not-started"
  | "session-ended"
  | "waiting-for-teacher"
  | "ready-to-begin"
  | "activity-locked"
  | "in-progress"
  | "answer-held-on-device"
  | "waiting-for-connection"
  | "changes-waiting-to-sync"
  | "answer-submitted"
  | "teacher-reviewing"
  | "feedback-available"
  | "activity-complete";

export type ClassroomStateTone = "wait" | "neutral" | "good" | "warn";

export interface ClassroomActivityState {
  id: ClassroomActivityStateId;
  /** Two or three words. The label a pupil reads first. */
  label: string;
  /** One sentence: what this means for the pupil, and what to do now. */
  detail: string;
  /** True when a screen reader must announce the change. Ordinary slide
   *  progress is not announced; a change of state is. */
  announce: boolean;
  tone: ClassroomStateTone;
}

export interface ClassroomStateFacts {
  /** The server has answered at least once. */
  hasSession: boolean;
  sessionStatus: "live" | "paused" | "ended" | null;
  /** An activity is published. */
  hasActivity: boolean;
  /** The published activity is accepting submissions. */
  submissionsOpen: boolean;
  /** This pupil has taken their place in the room. */
  joined: boolean;
  /** A choice is held on THIS device, written successfully. */
  hasSavedDraft: boolean;
  /** The server accepted this pupil's answer to the current activity. */
  submitted: boolean;
  /** The teacher's review of that answer, if any. */
  reviewState: ClassroomReviewState | null;
  /** The browser reports a usable connection right now. */
  online: boolean;
  /** The pupil has marked the teacher's follow-up as done. */
  followUpDone: boolean;
}

/**
 * THE ONE STATE. The order of the branches is the priority of the truth:
 * a room that has ended outranks an activity that is closed; a submitted
 * answer outranks the fact that submissions have since closed, because the
 * pupil's own work is the more useful thing to report.
 */
export function classroomActivityState(facts: ClassroomStateFacts): ClassroomActivityState {
  if (!facts.hasSession) {
    return {
      id: "session-not-started",
      label: "Not started",
      detail: "Your teacher has not opened a classroom session yet. Nothing is lost; there is nothing to do on this screen until they do.",
      announce: true,
      tone: "wait",
    };
  }
  if (facts.sessionStatus === "ended") {
    return {
      id: "session-ended",
      label: "Session ended",
      detail: "This session is closed. Answers already sent are recorded; this screen will not take new ones.",
      announce: true,
      tone: "neutral",
    };
  }

  // ── THE PUPIL'S OWN ANSWER COMES FIRST ──────────────────────────────────
  // Once the server has the answer, the state of the room is no longer the
  // most useful fact. What the pupil needs is whether it arrived and whether
  // a person has looked at it.
  if (facts.submitted) {
    if (!facts.online) {
      return {
        id: "changes-waiting-to-sync",
        label: "Sent — reconnecting",
        detail: "Your answer reached the server, but this device has lost its connection. The room will update when it returns; nothing you sent is lost.",
        announce: true,
        tone: "warn",
      };
    }
    if (facts.reviewState === "returned") {
      if (facts.followUpDone) {
        return {
          id: "activity-complete",
          label: "Complete",
          detail: "Your teacher returned feedback and you have done the follow-up. You can still read the feedback below.",
          announce: true,
          tone: "good",
        };
      }
      return {
        id: "feedback-available",
        label: "Feedback ready",
        detail: "Your answer has arrived and your teacher has returned feedback. Read it below, then do the next step it names.",
        announce: true,
        tone: "good",
      };
    }
    if (facts.reviewState === "reviewed") {
      return {
        id: "teacher-reviewing",
        label: "Teacher reviewing",
        detail: "Your teacher has marked this answer but has not sent it back yet. You do not need to do anything.",
        announce: true,
        tone: "neutral",
      };
    }
    return {
      id: "answer-submitted",
      label: "Answer sent",
      detail: "Your answer arrived. A computer has marked it; your teacher may still review it and send a note.",
      announce: true,
      tone: "neutral",
    };
  }

  // ── NOTHING TO ANSWER YET ───────────────────────────────────────────────
  if (!facts.hasActivity) {
    return {
      id: "waiting-for-teacher",
      label: "Waiting",
      detail: "The room is open. Your teacher has not published an activity yet; when they do, it appears here on its own.",
      announce: true,
      tone: "wait",
    };
  }

  if (!facts.joined) {
    return {
      id: "ready-to-begin",
      label: "Ready",
      detail: "An activity is ready. Join the room to answer it; joining shows your teacher you are present, and nothing else.",
      announce: true,
      tone: "neutral",
    };
  }

  if (facts.sessionStatus !== "live" || !facts.submissionsOpen) {
    if (facts.hasSavedDraft) {
      return {
        id: "activity-locked",
        label: "Locked",
        detail: "Your teacher has closed this activity. Your unsent choice is still held on this device and is not sent.",
        announce: true,
        tone: "warn",
      };
    }
    return {
      id: "activity-locked",
      label: "Locked",
      detail: "Your teacher has closed this activity. Nothing can be sent now; wait for the next one.",
      announce: true,
      tone: "warn",
    };
  }

  // ── THE PUPIL IS WORKING ────────────────────────────────────────────────
  if (!facts.online) {
    if (facts.hasSavedDraft) {
      return {
        id: "answer-held-on-device",
        label: "Held on this device",
        detail: "Your choice is saved on this device but has not been sent. It stays here until you send it; nothing is sent on its own.",
        announce: true,
        tone: "warn",
      };
    }
    return {
      id: "waiting-for-connection",
      label: "No connection",
      detail: "This device is offline. You can still read the question and choose an answer; it will not reach your teacher until the connection returns.",
      announce: true,
      tone: "warn",
    };
  }

  if (facts.hasSavedDraft) {
    return {
      id: "in-progress",
      label: "Answer chosen",
      detail: "Your chosen answer is saved on this device. Send it when you are ready; you can change it until you do.",
      announce: false,
      tone: "neutral",
    };
  }

  return {
    id: "in-progress",
    label: "In progress",
    detail: "Choose one answer, then send it. You can change your choice until you send.",
    announce: false,
    tone: "neutral",
  };
}

/**
 * WHO MARKED IT. A computer's verdict and a teacher's verdict are different
 * claims, and the pupil is told which one they are reading. `reviewed` and
 * `returned` mean a person looked at the answer; `unmarked` means only the
 * computer has.
 */
export function markSourceOf(reviewState: ClassroomReviewState | null | undefined): "computer" | "teacher" {
  return reviewState === "reviewed" || reviewState === "returned" ? "teacher" : "computer";
}

/** The sentence a pupil reads under their mark. Never says a teacher agreed
 *  when only the computer has marked, and never says "saved" — the answer is
 *  on the server or it is not. */
export function markSentence(input: {
  correct: boolean;
  reviewState: ClassroomReviewState | null | undefined;
  teacherAwarded: number;
  marks: number;
}): string {
  const source = markSourceOf(input.reviewState);
  if (source === "teacher") {
    return input.teacherAwarded === input.marks
      ? "Your teacher confirmed full marks for this answer."
      : input.teacherAwarded > 0
        ? "Your teacher gave part of the mark. The feedback below says what was missing."
        : "Your teacher marked this answer as not yet correct. The feedback below says what to change.";
  }
  return input.correct
    ? "A computer marked this correct. No person has reviewed it yet."
    : "A computer marked this as not yet correct. No person has reviewed it yet.";
}

/** One line for a teacher: how much of the room still needs a person. */
export function reviewQueueLine(submitted: number, reviewed: number): string {
  if (submitted === 0) return "No answers to review yet.";
  const waiting = Math.max(0, submitted - reviewed);
  if (waiting === 0) return `All ${submitted} submitted ${submitted === 1 ? "answer has" : "answers have"} been reviewed by you.`;
  return `${waiting} of ${submitted} submitted ${submitted === 1 ? "answer needs" : "answers need"} your review.`;
}
