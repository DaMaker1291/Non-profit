# Classroom Mode — user-journey audit and delivery record

Date: 2026-12-10. No commit, push or deployment was made. No teacher or learner was
contacted. No production learner store was written to: the API suite ran against a
runner-created scratch store (`scripts/test-isolation.mjs --init`) with the two-key
test approval (`OPENMIND_TEST_SCRATCH=1` and `OPENMIND_TEST_CONTENT_APPROVALS=1`).

This document is the audit required before building, and the record of what was
built. It separates three things that are easy to blur: what already worked, what
was added, and what still needs a person in a real room.

---

## 1. What already existed

The inspection covered the routes and modules below. Each row is a capability that
was read in the source, not assumed from a route name.

| Capability | Where it lives | State before this change |
|---|---|---|
| Teacher account and teacher console | `app/teacher/page.tsx`, `lib/server/authority.ts` | Working. Class ownership, co-teachers, join codes, roster, per-student evidence drawer. |
| Class and school structures | `app/api/classes/route.ts`, `lib/types.ts` (`ClassRoster`) | Working. Course, tier, year group, join-code rotation and revocation, member removal. |
| Projector presentation | `app/teach/[subject]/[concept]/page.tsx`, `components/classroom-presenter.tsx`, `lib/classroom-session.ts` | Working. Slides built from the authored lesson, six classroom contexts, keyboard control, group mode, revealable answers, teacher notes, links to print. |
| Printable worksheet, key and guide | `app/print/[subject]/[concept]/{page,key,guide}` | Working, generated from the same authored lesson. |
| Offline pack and offline study | `app/offline/*`, `lib/offline-pack.ts`, `components/offline-authored-assessment.tsx`, `lib/sync-queue.ts` | Working. Keyed items marked on the device with the online marking rules, answers queued and replayed with a stable submission id. |
| Shared-device identity | `components/classroom-pins.tsx`, `app/kiosk/page.tsx`, `lib/server/kiosk.ts` | Working. Teacher mints a code and a PIN per pupil, so a shared device records against the right learner without a personal login. |
| Live classroom | `app/api/classroom/route.ts`, `app/api/classroom/stream/route.ts`, `components/live-classroom.tsx`, `lib/server/classroom.ts` | Partly working. Server-owned room, SSE versions, one four-option item, auto-marking, per-pupil participation, pause/resume/end. |
| Independent assessment | `components/authored-assessment.tsx`, `lib/lesson-assessment.ts` | Working. Keyed, multi-part, gap-fill, matching, ordering, diagram and structured items; partial credit; no invented score for prose. |
| Teacher-set work and review loop | `components/assignments.tsx`, `/api/assignments`, `/api/needs` | Working for **asynchronous** work: set, monitor, interventions, baselines. |
| Explicit classroom activity states | — | **Missing.** The room rendered one chip with four sentences chosen inline in the component. |
| Teacher marking and written feedback inside a live room | — | **Missing.** The only verdict was the computer's; there was no mark override, note, or return. |
| Work preserved on the device mid-answer | — | **Missing.** A dropped connection before submit lost the selected option. |

### Gaps confirmed by reading, not by guessing

1. **One auto-marked verdict, no teacher judgement.** `classroomSessionView` returned
   `correct` and, to the teacher only, `answerIndex`. Nothing could record a
   person's mark, a note, or the act of returning it.
2. **No state vocabulary.** The status line was a `useMemo` returning one of four
   strings. It could not distinguish "answer sent, awaiting review" from "answer
   sent, feedback returned", and it had no live region.
3. **A selected answer lived only in React state.** A reload or a lost connection
   discarded it.
4. **No path from the room to the presentation.** A teacher could publish an
   activity but had to find the projector page for the same lesson by other means.

### What was deliberately NOT built

- **A second identity system with an anonymous join code.** The product already
  has two no-personal-account paths that are stronger than a temporary code: the
  class PIN on a shared device (`app/kiosk`) and the anonymous practice profile
  (`lib/anon-practice.ts`). A third path would either duplicate the first or
  create a weaker one, and a short code that admits a stranger to a class session
  is a safeguarding decision that needs a real school's policy, not a feature
  guess. Recommendation recorded in §7.
- **A whiteboard.** It is not a teaching gap this product has, and it would carry
  images, handwriting and voice — sensitive data with no agreed need.
- **AI handwriting marking.** Not evidence of understanding, and not safe to add
  without a stated need and a privacy decision.

---

## 2. What was added

### 2.1 A single activity-state model (`lib/classroom-state.ts`)

One pure function turns the room's facts into exactly one state. It is not a
component and it performs no I/O, so the rules can be checked and a screen cannot
invent a state the room is not in.

| State id | Label a pupil reads | When it is the truth |
|---|---|---|
| `session-not-started` | Not started | No session exists for the class. |
| `session-ended` | Session ended | The room ended. Stays ended; it does not fall back to "waiting". |
| `waiting-for-teacher` | Waiting | Room open, no activity published. |
| `ready-to-begin` | Ready | Activity published, pupil has not joined. |
| `activity-locked` | Locked | Submissions closed by the teacher. |
| `in-progress` | In progress / Answer chosen | Pupil is choosing. "Answer chosen" only when a draft really is on the device. |
| `answer-held-on-device` | Held on this device | Offline, and the draft write succeeded. |
| `waiting-for-connection` | No connection | Offline with no draft. Says the answer will not reach the teacher. |
| `answer-submitted` | Answer sent | Server accepted the answer; no person has reviewed it. |
| `changes-waiting-to-sync` | Sent — reconnecting | Answer accepted, connection now down. Does not claim the room is current. |
| `teacher-reviewing` | Teacher reviewing | A person marked it; the note is not returned yet. |
| `feedback-available` | Feedback ready | The teacher returned the note. |
| `activity-complete` | Complete | Feedback returned and the pupil marked the follow-up done on this device. |

Every state carries a `detail` sentence, an `announce` flag and a tone. The tone is
carried by a border **and** by the label text, so colour is never the only signal.

Honesty rules encoded in it, and each is a branch:

- "Saved on this device" requires a successful write, reported by the caller.
- A submission the server has not accepted is never shown as submitted.
- "Feedback ready" requires a returned review, not merely a submission.
- An ended room stays ended.
- Offline changes the sentence, not the claim: an unsent answer says it is unsent.

### 2.2 Device-held answers (`lib/classroom-draft.ts`)

The selected option is written to `sessionStorage`, keyed by **room and activity
version**. A draft for an older activity is discarded instead of being offered as
the answer to a new one. `saveClassroomDraft` reads the value back and returns
`true` only when the device really holds it, so the "saved on this device" sentence
is never shown after a failed write.

### 2.3 Teacher marking and returned feedback (`/api/classroom` action `review`)

- The teacher sees each pupil's chosen answer, the computer's verdict, and a
  per-pupil review panel.
- A whole-number mark out of the item's own total. Out-of-range marks are refused
  (`awarded_out_of_range`), not clamped.
- A written note, bounded at 900 characters.
- **Return** is a separate decision from **mark**: `reviewed` keeps the note
  private, `returned` sends it. A teacher can mark a whole class and release the
  notes together.
- An optional follow-up concept, chosen from the class's own assignable list
  (the picker is in the review row; the route refuses anything outside the
  course with `follow_up_not_in_course`).
- The reviewer's account id and the time are stored, so "who marked this" is not
  inferred later.
- Only the owning teacher account may review. A pupil calling `review` gets 403.

### 2.4 Mark provenance, stated to the pupil

`markSource` is `computer` or `teacher`. The pupil's receipt shows the mark, a chip
naming who marked it, and one sentence that cannot overclaim:

- computer, correct: "A computer marked this correct. No person has reviewed it yet."
- computer, wrong: "A computer marked this as not yet correct. No person has reviewed it yet."
- teacher, full: "Your teacher confirmed full marks for this answer."
- teacher, part: "Your teacher gave part of the mark. The feedback below says what was missing."
- teacher, none: "Your teacher marked this answer as not yet correct…"

### 2.5 The feedback panel a pupil receives

Four parts, in the order a pupil can use them:

1. The correct answer — revealed only after the pupil's own answer exists.
2. The pupil's own answer, with one sentence on what to do with the comparison.
3. The teacher's note. If the teacher sent none, the screen says so; it does not
   invent a reason.
4. A next action: the follow-up the teacher set, or the lesson again.

When no person has reviewed the answer, the screen says that plainly and does not
guess why the pupil chose what they chose.

### 2.6 Connective tissue, not a second app

The published activity now links straight to the projector view of the same
concept (`/teach/<subject>/<concept>`). Learn, Classroom and Teach open the same
authored lesson, so the presentation cannot drift from the item on the pupils'
screens.

---

## 3. User journeys

Status vocabulary: **built and checked** = exercised by an automated check;
**built, not viewed** = code path exists and the build passes, but no browser walk
was taken; **absent** = not supported.

| Journey | Status | Where |
|---|---|---|
| A. Teacher prepares a lesson | Built and checked (existing) | `/teacher/setup` saves the classroom profile and derives a plan; `/teacher` lists classes and set work. |
| B. Teacher presents a lesson | Built, not viewed | `/teach/<subject>/<concept>`, and the new **Present this lesson** link from a live activity. |
| C. A group uses one shared device | Built and checked (existing) | `/kiosk` code + PIN; shared-device classroom context in the presenter. |
| D. A learner completes independent work | Built and checked | `/learn/<subject>/<concept>` and the authored assessment. |
| E. A teacher reviews learner work | Built and checked | New `review` action: mark, note, follow-up, return. Proved over HTTP and then in Chrome: the teacher marked a real pupil's answer and sent it. |
| F. A learner receives feedback | Built and checked in a browser | `me.submission.reviewState`, `feedback`, `markSource`, `correctChoiceIndex`. A Chrome pupil received the note with no reload, and a third Chrome profile read the same note from the server. |
| G. Learner completes a follow-up | Built and checked (choice), not viewed (completion) | The review panel now has a **What should this pupil do next?** picker; the chosen concept is validated against the class's course and linked in the pupil panel. "I have done the follow-up" is device-local and was not exercised in the walk. |
| H. Same lesson from an offline pack | Built and checked (existing) | `/offline`, offline-authored assessment, `/print`. Not re-tested in this change. |
| I. Connection interruption during supported work | Built, not exercised in a browser | Draft held in `sessionStorage`; state switches to `answer-held-on-device` / `waiting-for-connection`. The write is read back, so "saved on this device" cannot be shown after a failed write. The network was not actually cut in the walk. |
| J. Recovery without silent loss | Partly checked | The draft is cleared only after the server's view contains the submission. Live-room recovery after a real drop was not exercised; the offline queue's guarantees are covered by existing engine checks. |

### What this means

The **server** half of journeys E, F and G is proven: a real teacher account, a real
class, two real pupil accounts, a real published activity, real submissions, a real
review, and a real returned note, all over HTTP against a scratch store. The
**screen** half of F and G, and the whole of I and J in a browser, are not proven.
That is the next check for a human, and it is named in §7.

---

## 4. Offline and connection limits, stated plainly

- The **live classroom needs a server connection.** A pupil screen follows the
  room over Server-Sent Events; a teacher's publish, pause, review and end are
  writes on the server. Two devices cannot run a live room with no connection
  between them, and nothing here claims they can.
- **A selected answer survives on the device** through a lost connection or a
  reload, and the screen says it has not been sent. It is not merged, not replayed
  automatically and not shown to the teacher until the pupil sends it and the
  server accepts it.
- **The projector presentation and the printed pack work offline** after they are
  loaded or printed. That is the existing offline path and it was not changed.
- **An offline classroom session** (no connection, several devices) is not
  supported. The supported offline shape is one teacher computer or a printed
  pack, with written work collected on paper.

---

## 5. Checks performed

| Check | Result |
|---|---|
| `npm run typecheck` | Passed. |
| `npm run build` | Passed. |
| `npm run verify:classroom2` against a scratch store with two-key test approvals | **52 passed, 0 failed**, including the new review loop. |
| `node scripts/verify-live-browser.mjs` — four independent Chrome processes | **54 passed, 0 failed.** Real sign-in through the form, two pupils, no reloads, the teacher's review, the returned note, the persisted room after a refresh, and a third device reading the same note. |
| The pupil feedback panel at 320, 375, 430, 768, 1024 and 1440 px | No horizontal overflow at any of the six widths. |
| The teacher review panel at 768, 1024 and 1440 px | No horizontal overflow at any of the three widths. |
| Existing duplicate-submission, pause, end, non-member and second-teacher refusals | Still pass; the change did not weaken the room's access rules. |
| Assignment publication gate | Still refuses an unapproved lesson and accepts an approved one. |
| Pupil answer-key exposure | A pupil view has no `answerIndex` before submission; `correctChoiceIndex` appears only with the pupil's own submission. |
| Cross-pupil leakage | A pupil still receives exactly one participant row, their own, and another pupil's answer is untouched by a review. |

Not performed: a screen-reader pass; a real projector; a real shared device; a
200% text-size pass; an actual classroom. Widths were measured on the two new
panels, not on every screen in the product. No accessibility or offline claim
beyond the two above is made.

---

## 6. What still needs a person

1. **A teacher** to use the review panel in a lesson and say whether marking one
   answer at a time fits the pace of a real class, or whether the class needs a
   faster whole-room release.
2. **A pupil** to read the feedback panel and say whether the four parts are
   usable, and whether "computer marked" versus "teacher marked" is clear.
3. **An accessibility user** to test the state strip, the 48 px answer buttons and
   the review textarea with a screen reader and at 200% text size. Width was
   measured; assistive technology was not.
4. **A real projector** at the back of a room. Widths down to 320 px were
   measured in Chrome, but a phone in a hand and a projector on a wall were not.
5. **A school** to decide whether a temporary join code is acceptable at all,
   before any code is written for it. This is a safeguarding decision, not an
   engineering one.

No teacher approval and no learner outcome is claimed anywhere in this change.

---

## 7. Recommendation on a temporary join code

Do not build it yet, and do not build it as a second identity.

- The product already lets a pupil answer on a shared device with a class code and
  a PIN (`/kiosk`), which records against the right learner without a personal
  login.
- The product already lets a reader answer with an anonymous device profile
  (`lib/anon-practice.ts`).
- A short, temporary code that admits an unnamed device into a live class is a
  third path. It would either replicate the PIN (so it should be the PIN) or admit
  someone the teacher cannot identify (which a school must authorise first).
- The safe version, if a school asks for it, is: teacher-created, expires with the
  session, teacher admits each device, non-identifying display labels only, and
  the room closes and revokes the code on end. That is a separate, reviewed change
  with a named school's policy behind it.

## 8. What was not changed

Lesson content, the teachability gate, the scope freeze, the offline pack format,
the sync queue's guarantees, the assessment marking engine, and every existing
refusal in the classroom door. No test was weakened; the new checks were added
beside the old ones and run together.
