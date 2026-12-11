# Lesson teachability rubric

This is the reviewer instruction for the 136-concept audit. Read the full dossier
for every concept in your group. Do not rate a dimension because a field exists;
quote or paraphrase the actual teaching and say why it meets or fails the
standard. This is a simulated instructional review by an AI, not a teacher
review and not a learner trial.

## Scores

0 — Missing, incorrect or unusable.
1 — Present but insufficient.
2 — Meets the required standard.
3 — Particularly strong.

Score these seventeen dimensions for every lesson:

1. Subject accuracy.
2. Learning objective clarity.
3. Prerequisite handling.
4. Explanation quality.
5. Conceptual depth.
6. Worked examples.
7. Guided practice.
8. Independent practice.
9. Feedback quality.
10. Misconception coverage.
11. Assessment alignment.
12. Transfer and application.
13. Retrieval and retention.
14. Stage appropriateness.
15. Accessibility.
16. Teacher usability.
17. Offline usability.

Essential dimensions: subject accuracy, explanation quality, prerequisite
handling, worked examples, feedback quality, assessment alignment, stage
appropriateness. A lesson with any essential dimension below 2 fails.

## Hard failures

Record any of these explicitly, with the evidence:

- Core subject content is inaccurate.
- The explanation is insufficient to teach the stated concept.
- Essential prior knowledge is assumed but not named or checked.
- Questions are presented before the required teaching.
- Examples are incorrect or unexplained.
- Feedback does not help a learner improve.
- Assessment does not test the stated objectives.
- Essential teaching depends on inaccessible third-party material.
- The educational stage is misleading.

## Evidence

For every dimension, write one short reason. For every score below 2, quote the
specific sentence, equation, step or omission that supports the score. For
accuracy, always name what you checked. Do not invent research or learner data.

## Status

Use only these internally-audited statuses:

- `correction-required` — any hard failure or essential score below 2.
- `structurally-complete` — all parts exist but the content was not fully audited.
- `internally-audited` — all dimensions scored and no hard failure.
- `ready-for-qualified-educator-review` — internally audited and no correction
  required. This is not teacher approval.

Never write `educator-reviewed`, `learner-tested` or `outcomes-evaluated`.
Those require a named human and real evidence.

## Output

Write one JSON file and one Markdown file in `reports/teachability/audit/` for
your group. The JSON shape is:

```json
{
  "group": "maths-1",
  "reviewer": "OpenMind content audit (AI-assisted)",
  "method": "Full dossier read; simulated novice walkthrough; no learner evidence.",
  "lessons": [
    {
      "conceptId": "...",
      "subject": "...",
      "stage": 0,
      "intendedLearner": "...",
      "scores": { "accuracy": 2, "objectives": 2, "...": 2 },
      "evidence": { "accuracy": "...", "objectives": "...", "...": "..." },
      "hardFailures": [],
      "strengths": ["..."],
      "defects": ["..."],
      "requiredFixes": ["..."],
      "noviceWalkthrough": "One paragraph: where a first-time learner would first be lost or would succeed.",
      "status": "internally-audited"
    }
  ]
}
```

Every one of the seventeen keys must be present in `scores` and `evidence`.
Be concise but specific. Do not edit lesson source files in this pass.
