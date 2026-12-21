# Teacher guide and answer key check — 21 December 2026

Checked by `node scripts/answer-key-check.mjs`.

## Result

- **15271 checks passed, 0 failed.**
- Lessons checked: **400** (136 English authored lessons plus 11 draft languages × 24 translated lessons = 264).
- Per language: en:136, es:24, fr:24, pt:24, sw:24, ar:24, hi:24, bn:24, ha:24, am:24, id:24, vi:24.

## What this proves

For every checked lesson, the built answer key and teacher guide are generated from the same lesson record as the digital lesson. The gate compares the built sheets against that record:

- Every answer-key answer equals the lesson's own model answer (assessment) or check answer (prior knowledge, guided practice, transfer, retrieval).
- Every key's marking notes equal the lesson's marking notes.
- Every teacher-guide answer equals the lesson's guided-practice and prior-knowledge answer.
- Every teacher-guide mark and the total equal the lesson's assessment marks.
- The teacher-guide exit ticket is the lesson's first transfer task (or first assessment when there is no transfer task).

## What this does not prove

- It does not prove the lesson's own answer is mathematically or scientifically right. Subject accuracy is reviewed separately by the lesson and assessment gates (`npm run verify`, `scripts/assessment-marking-check.mjs`, `scripts/lesson-full-audit.mjs`).
- It does not judge translation quality. All 264 translated lessons are machine drafts. A native teacher must check the wording, including the answers in the printed key.
- A translated answer may differ in wording from the English answer. The gate checks that the key matches its own translated lesson, not the English wording.

## Failures

- None.
