# OpenMind first classroom pilot — preparation pack

**Status: PREPARED, NOT RUN.**

No teacher has reviewed this lesson. No learner has used it in a recorded
pilot. No result exists. This pack prepares the first cycle; it does not claim
that the cycle has happened.

The project's honest position is **0 educator-reviewed lessons, 0
learner-tested lessons and 0 outcome studies**. This pack is how the first of
each is supposed to start.

## What this pilot is

One teacher, one class, one lesson, one cycle.

| Item | Decision |
|---|---|
| Course | UK GCSE Mathematics (AQA), Foundation and Higher tiers |
| Class | One Year 10 class, mixed tier |
| Lesson | **Fractions** (`fractions`), authored lesson version **1.1.1** |
| Cycle | One 60-minute lesson, then a delayed check 7–10 days later |
| Evidence | Paper baseline, paper independent task, misconception check, delayed check, teacher debrief |
| Comparison | None. This is a feasibility and descriptive pilot, not a trial. |
| Claim | None about learning gains beyond this class. |

The lesson is chosen because it is in the 21-concept GCSE review pack, its
generated practice answers are re-derived by machine, it carries an authored
lesson contract with three named misconceptions, and it has a printable
worksheet and an offline pack. The authored assessment is teacher-marked; the
machine check covers the generated practice, not the written answers. The direct
next concept, `fraction-ops`, names `fractions` as a prerequisite.

## Which review is the first one?

The first cycle's review is the **`fractions` lesson**, at
`/lesson-review/fractions`. It records six checks against version 1.1.1
and its content hash.

The 21-concept, 228-item generated bank is a **later review queue**. Its record
is `audit/item-reviews.json` and is maintained by the project; a teacher does
not edit that file. Do not ask a teacher to review 228 items before the first
classroom cycle.

## The materials a teacher needs

| Material | Who uses it | Purpose |
|---|---|---|
| [`ONE_PAGE.md`](./ONE_PAGE.md) | Teacher | The checklist to hold during the lesson |
| [`TEACHER_GUIDE.md`](./TEACHER_GUIDE.md) | Teacher | The full instructions, including no-device and shared-device delivery |
| [`LESSON_PACK_fractions.md`](./LESSON_PACK_fractions.md) | Teacher | The lesson to review: objectives, explanation, examples, assessment, expected answers, misconceptions, provenance and limitations |
| [`FORMS.md`](./FORMS.md) | Teacher and learners | The baseline, independent task, delayed check, marking guide, observation log and debrief |
| [`forms.html`](./forms.html) | Teacher | The same Forms A–G as a self-contained, print-ready A4 packet |

The forms packet is generated from `FORMS.md` by `npm run pilot:forms`; it needs
pandoc.
| [`EVALUATION.md`](./EVALUATION.md) | Teacher and project owner | What each measure can and cannot show |
| [`PRIVACY_AND_SAFEGUARDING.md`](./PRIVACY_AND_SAFEGUARDING.md) | Teacher and school | Consent, data minimisation, storage and the safeguarding route |
| [`FEEDBACK.md`](./FEEDBACK.md) | Teacher and project owner | How a classroom problem becomes a tracked correction |
| [`ISSUES.md`](./ISSUES.md) | Project owner | The live issue register and the known limitations |
| [`CLASSROOM_CHECK.md`](./CLASSROOM_CHECK.md) | Project owner | What was rehearsed locally, and what was not |
| [`PILOT_DOCUMENT_AUDIT.md`](./PILOT_DOCUMENT_AUDIT.md) | Project owner | The audit of the older pilot documents and the contradictions found |

The teacher-facing lesson itself is at:

- digital lesson: `/learn/maths/fractions`
- teacher-led presentation: `/teach/maths/fractions`
- pupil worksheet: `/print/maths/fractions`
- teacher guide: `/print/maths/fractions/guide`
- teacher answer key: `/print/maths/fractions/key` (teacher account required)
- offline pack: `/offline/study?concept=fractions`
- content review route: `/lesson-review/fractions` (teacher account required)

A teacher who has never used OpenMind should read `TEACHER_GUIDE.md` first,
then `LESSON_PACK_fractions.md`. Section 5 of the guide is the order to follow:
read the pack, record the review, print, then teach. Keep `ONE_PAGE.md` on the
desk during the lesson; it is the checklist, not the full instructions.

**Accounts.** The review route, the teacher-led presentation and the answer key
need a teacher account. If the school has no teacher account, the project owner
creates one for the reviewer; do not use a learner account. The offline pack
needs a learner account and one download with internet. The pupil worksheet, the
teacher guide, the lesson pack and the paper forms need no account. If learner
accounts are not ready, use the printed route for the lesson; the review still
needs the teacher account.

## The nine completion criteria

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | The existing pilot documentation has been audited | Prepared | `PILOT_DOCUMENT_AUDIT.md` |
| 2 | A teacher can understand and run the proposed activity | Prepared, not tested with a teacher | `TEACHER_GUIDE.md`, `ONE_PAGE.md` |
| 3 | A suitable lesson has been identified for review | Prepared | `LESSON_PACK_fractions.md`, version 1.1.1 |
| 4 | Baseline and independent assessments are prepared | Prepared | `FORMS.md` Forms B and C |
| 5 | A delayed assessment is prepared | Prepared | `FORMS.md` Form D |
| 6 | Offline and shared-device instructions are clear | Prepared and locally rehearsed | `TEACHER_GUIDE.md` §6, `CLASSROOM_CHECK.md` |
| 7 | Privacy and safeguarding are documented | Prepared | `PRIVACY_AND_SAFEGUARDING.md` |
| 8 | Feedback can become concrete improvements | Prepared | `FEEDBACK.md`, `ISSUES.md`, `/lesson-review` |
| 9 | Remaining external dependencies are named | Prepared | This page, §"What is still missing" |

"Prepared" means the document or instrument exists and has been checked
locally. It does not mean a teacher, a school, a learner or an accessibility
user has approved it.

## What is still missing

These are external dependencies. Documents cannot close them.

1. **A qualified GCSE mathematics teacher.** Nobody has reviewed the lesson.
2. **School approval and a named responsible adult.** The project must not
   recruit or contact children directly.
3. **The school's own consent and assent process.** This pack is not a consent
   form and does not replace one.
4. **A real class.** No learner has used the lesson.
5. **A real accessibility user.** No screen-reader, low-vision, motor or
   colour-vision user has tested the lesson or the print sheet.
6. **A physical printer and a real school network.** Print-to-PDF was tested;
   paper was not. A school LAN, filter and old Android device were not tested.
7. **A second marker.** One teacher marking their own class is not blind
   marking. A second marker for a sample would strengthen the result.
8. **A delayed check that actually happens.** The instrument exists; the
   follow-up does not.

## What this pack does not claim

- It does not claim the pilot has run.
- It does not claim the lesson is teacher-approved.
- It does not claim any learner learned anything.
- It does not claim the platform works on every device, network or printer.
- It does not claim that the 15 interface languages mean translated lessons.
  The lesson is in English; only the interface is translated.
- It does not claim that a passing browser check is evidence of teaching
  quality.

## The one action that starts the pilot

Ask one qualified GCSE mathematics teacher, through the school's normal
approval route, to review `LESSON_PACK_fractions.md`, record the six checks at
`/lesson-review/fractions`, and, if the review does not ask for changes,
run one 60-minute cycle with one Year 10 class. If the review asks for changes,
make them and regenerate the pack before teaching.

That is the whole next step. Do not add features, subjects, languages or
lessons before it happens.
