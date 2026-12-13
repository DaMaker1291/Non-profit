# Launch readiness — 13 December 2026

Live: https://non-profit-bay.vercel.app. `/api/health` names the commit the site
is serving; this audit ran against `4ba98f9`, and the guest-note fix beside it
shipped in the commit that carries this file. Every figure below was read from
the code, the live site or the live database on this date. Where a thing was not
tried, it says so.

**Stage:** pre-pilot. The product is built and measured; no teacher has reviewed
a lesson and no class has used one. 136 lessons, 92 courses, 24 authored base
plans, **0 educator-reviewed, 0 learner-tested**.

## What works today for a real learner

- The front page renders at 360 px with no sideways scroll, and its primary
  action leads to the guided start: `/` → `/start` ("Start from the beginning").
- A free profile is made with no account: `/onboarding` → "Continue without an
  account" → "About you" → "What are you studying?" → course screen. All five
  screens fitted 360 px.
- A lesson is nine steps read in order with Next, and the check comes after
  them. `place-value` and `fractions` both opened as "Step 1 of 9".
- A lesson is saved on the phone: "Save lesson for offline · 651 KB", and the
  card then reports "Saved on this phone". The size is measured by the server.
- The saved lesson opens with the network cut, in the same stepper, and its
  check marks on the device: "Assessment marked on this device. It has not
  reached OpenMind's server."
- A marked check reaches the learner's record: the export at
  `/api/my-data` grew from 0 to 2 evidence events after one marked answer, and
  an answer marked offline reached the record once the connection returned.
- Lessons on the live site report the mark honestly: "Not yet — recorded as a
  wrong first attempt".
- A guest is told where their mark is: "Saved in this device's private record."
  (before this commit the same line asked them to "create an account to keep
  this record", for a mark the server had already written).
- 136 lessons exist, across 92 courses; 24 of them are the authored base set and
  112 are plans over the same genome.

## What works for a teacher

- A teacher can make a class and set an assignment; the API end-to-end suite
  walks that lifecycle, and it passed 909 assertions with 0 failures.
- A marked answer is evidence the teacher side can read: evidence, impact and
  evidence-summary doors are covered by that same suite, including the data
  export and erasure a privacy promise needs.
- Print and paper routes exist for a class set, and a lesson review surface
  exists at `/lesson-review`.
- A teacher's setup is separate from a learner's: account, then where they are.

## What is still unproven or missing

- **No teacher has reviewed a lesson.** 0 of 136 plans are educator-reviewed.
- **No class has tried one.** 0 of 136 plans are learner-tested.
- **Usage cannot be seen.** `OPENMIND_USAGE_SECRET` is not set in Vercel, so
  `/owner-9c41d7a2` answers "Stats are not set up yet." The count itself works:
  2,544 lesson opens across 136 lessons are in the store, the latest today.
  The dashboard counts lesson opens only — a marked answer would not appear in
  it even with the key set.
- **The teacher path was not walked this turn.** Only the learner path was.
- **The AI tutor is off.** `/api/ready` reports `ai.provider: "offline"`.
- **The course screen gates everything.** Country, qualification, tier and year
  must all be set before "Save my course" enables; until then every lesson URL
  returns to it. Correct, but a disabled button is the only sign.
- **Nothing separates real visitors from test traffic.** 30 profiles exist in
  the store, and today's rows came from this audit's own walks.

## Evidence for this file

- `npm run test:isolated -- --only e2e`: 909 passed, 0 failed.
  (`npx tsc --noEmit`, `npm run build`, `npm run verify` were green at this same
  commit.)
- Learner walk at 360×900 on the live site: 16 passed, 0 failed.
- Sign-up walk on the live site: 5 screens, a profile stored, a course saved.
