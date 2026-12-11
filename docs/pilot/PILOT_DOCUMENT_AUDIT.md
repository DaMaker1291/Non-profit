# Audit of the existing pilot documents

**Date:** 10 December 2026
**Scope:** the documents that existed before this preparation pack. This audit
does not review teaching quality. It checks whether the documents can be used
by a teacher who has never seen OpenMind, and whether their claims agree with
the content they describe.

## 1. Documents read

- `docs/PILOT_PROTOCOL.md`
- `docs/PILOT_SCOPE.md`
- `docs/TEACHER_REVIEW_FORM.md`
- `docs/REVIEW_PACK.md`
- `docs/SUBJECT_REVIEW_PACK.md`
- `docs/TEACHER_DELIVERY.md`
- `docs/SAFEGUARDING.md`
- `docs/PRIVACY.md`
- `docs/PAPER_OFFLINE_AUDIT.md`
- `docs/VERIFICATION_COVERAGE.md`
- `audit/pilot-pack.json`
- `audit/teacher-readiness.md`
- `audit/item-reviews.json`
- the `fractions` authored lesson and its teaching plan

## 2. Findings

### Finding 1 — The review scope had three different sizes

`docs/PILOT_SCOPE.md` said the cluster was **14** concepts in one table,
**15** concepts in another place, and **154 items**. The generated
`audit/pilot-pack.json` and `docs/REVIEW_PACK.md` say **21 concepts and 228
items**.

**Why it matters:** a teacher cannot tell how much they are being asked to
review, and a review claim cannot be checked against a moving scope.

**Correction:** `PILOT_SCOPE.md` now states 21 concepts and 228 items, matching
the generated pack. The pack is the single source. The first classroom cycle
uses one lesson, not the whole pack.

### Finding 2 — Three different things are called "the pilot"

The repository contains:

1. a **CBSE Class 10, 12-lesson candidate** in `lib/pilot.ts`, with 0 approvals;
2. a **UK GCSE Mathematics, 21-concept review pack** in `audit/pilot-pack.json`;
3. a **cluster study protocol** in `docs/PILOT_PROTOCOL.md`, sized at about 26
   classes per arm.

All three are legitimate. None of them is the first classroom cycle. A teacher
reading the documents cannot tell which one they are in.

**Correction:** the new `README.md` names the first cycle as a separate
**Stage 0**: one teacher, one class, one lesson, no control group. The CBSE
candidate and the cluster study are explicitly outside it.

### Finding 3 — The protocol starts at a study that is too large for a first cycle

`docs/PILOT_PROTOCOL.md` §2 describes a pre-test/post-test study with 26 classes
per arm and blind marking. That is a sensible later study. It is not the first
thing a school should be asked to do. The protocol had no feasibility stage.

**Correction:** the protocol now has a Stage 0 section at the top. It points to
this pack and says that §2 does not size or justify Stage 0.

### Finding 4 — No teacher onboarding existed

The older documents assume the reader can find lessons, print them, download an
offline pack and read a content hash. `TEACHER_DELIVERY.md` is an engineering
record of the classroom model, not a guide for a teacher.

**Correction:** `TEACHER_GUIDE.md` and `ONE_PAGE.md` now explain what OpenMind
is, what the cycle tests, how to choose a delivery route, how to access the
offline pack, how to mark, how to record problems and what to send back.

### Finding 5 — The measures were named, but not operationalised

`PILOT_PROTOCOL.md` §8b names baseline, transfer, delayed retrieval,
misconception resolution, usability and accessibility. It gives no learner
items, no marking rule and no short class record. A teacher would have to
invent them, which would make two classes incomparable.

**Correction:** `EVALUATION.md` and `FORMS.md` now contain the design, the
items, the marking guide and the record. The items are new; they are not copies
of the lesson's assessment.

### Finding 6 — No feedback-to-improvement process for classroom findings

The in-app review workflow at `/lesson-review` records content findings against
a lesson version and hash, and creates improvement tasks. It does not cover a
projector failure, a network failure or a timing problem. There was no register
for those.

**Correction:** `FEEDBACK.md` defines the two channels, severity, triage order
and the retest rule. `ISSUES.md` is the empty register. A fix without a retest
stays open.

### Finding 7 — The review form asks for a content hash, but nothing printed it

`TEACHER_REVIEW_FORM.md` requires the exact content fingerprint. A teacher
reading a PDF or a web page had no way to obtain it.

**Correction:** the generated `LESSON_PACK_fractions.md` prints the version and
the SHA-256 content hash from `lessonContentHash`. The in-app review route
prints the same hash and refuses a review of a different version.

### Finding 8 — The five-subject review pack could be mistaken for this cycle

`docs/SUBJECT_REVIEW_PACK.md` contains five representative lessons, one per
subject. It is useful for a broad subject review. It is not the lesson this
cycle uses, and reviewing it would not review `fractions`.

**Correction:** the teacher guide names `fractions` and its pack. The subject
pack remains a separate, optional review.

### Finding 9 — The teacher-review form had no route to the lesson

The form was a printable record. It did not say where to find the lesson, its
version or its hash, and it did not say how to record the decision in the
product.

**Correction:** the form now points to `LESSON_PACK_fractions.md` and to
`/lesson-review/fractions`. A paper form left in a drawer still does not
change the lesson's review state; the route does.

### Finding 10 — Safeguarding and privacy existed, but not for a pilot

`SAFEGUARDING.md` covers the product's surfaces. `PRIVACY.md` covers the
platform's data. Neither gave a teacher a pre-pilot checklist: school approval,
a named adult, learner codes, withdrawal, storage and what not to collect.

**Correction:** `PRIVACY_AND_SAFEGUARDING.md` gives that checklist. It is not a
consent form and does not replace the school's process.

### Finding 11 — The lesson count in the older documents is stale

`audit/teacher-readiness.md` says **135 of 135** lessons and **23** authored
sequences. The live authored registry has **136** lessons with unique concept
ids, **136** plan records and **24** hand-authored sequences. `npm run
scope:check` reports 136 authored lessons, and that is the scope-freeze figure.

**Why it matters:** a teacher reading “135 of 135” beside “24 authored
sequences” cannot tell which number is current. The selected lesson is not
affected, but the counts around it are.

## Dated correction — 10 December 2026

The lesson's `a4` item was replaced because it asked addition with different
denominators, which the lesson defers to `fraction-ops`. The live lesson is now
version **1.1.1**, content hash
`47e1e12cddd719670639d8161be163ad18cbcd1a5562d207963ccbbc66d0c8e7`.
`audit/lesson-catalogue.json` and `reports/print-evidence/summary.json` still
name version 1.1.0: they are dated snapshots, not current lesson evidence. The
current pack and rehearsal record are
[`LESSON_PACK_fractions.md`](LESSON_PACK_fractions.md) and
[`CLASSROOM_CHECK.md`](CLASSROOM_CHECK.md).

**Correction:** the new teacher guide uses 136 and 24. The older audit files
are left as historical records; this note is the current reading. Regenerating
`audit/teacher-readiness.md` would update its matrix, but it would not review
anything.

## Second dated correction — 10 December 2026

The teacher pack used `/lesson-review/maths/fractions`. The app route is
`/lesson-review/[conceptId]`, so that path returned 404. The working URL is
`/lesson-review/fractions`. Every reference in the pack now uses the working
URL. The classroom rehearsal now opens that page, checks version 1.1.1, the
current content hash, all six checks and the disabled submit button, and
submits no review. The submission path is exercised separately with the ratio
fixture at the HTTP and browser levels; that is technical evidence, not a
fractions review.

## 3. What the older documents get right

- The protocol's ethics, sample-size and threat sections are strong. They are
  the right basis for Stage 1.
- The review form's checks are specific and usable with a lesson pack.
- The subject review pack is a good sample for a broad review.
- The paper/offline audit is unusually honest about what was not tested.
- The verification coverage page separates structural checks, prompt-derived
  answers and human review. That separation is the reason this audit can say
  "0 reviewed" without contradicting a green test run.

## 4. What remains inadequate

These cannot be fixed by another document:

1. No qualified teacher has read the lesson.
2. No school has approved the cycle.
3. No learner has used the lesson.
4. No accessibility user has tested it.
5. No physical print, school network, projector or old device has been tested.
6. No second marker has marked a sample.
7. No delayed check has been run.

The pack prepares these steps. It does not take them.

## 5. Integrity check

- No review record was created for this audit.
- No real learner data was created or copied. The rehearsal created synthetic test accounts and answers in a scratch store; it recorded no review and no learner result.
- `audit/item-reviews.json` still has no reviews.
- The lesson contracts still report `learnerTesting: []`.
- The counts in this audit come from `audit/pilot-pack.json` and the authored
  lesson, not from a hand-written table.
