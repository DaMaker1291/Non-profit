# Maths group 3 — teachability audit

**Group:** `maths-3`  
**Lessons:** 12 (quadratics through transformations)  
**Reviewer:** OpenMind content audit (AI-assisted)  
**Method:** Every dossier was read in full. Every worked result, assessment answer, discriminant, coordinate rule and unit was checked by hand. The walkthrough is a simulated first-time learner with the declared prerequisites. It is not a teacher review, a learner trial or outcome evidence.

## Result

| Lesson | Stage | Score /51 | Essential minimum | Status | Main finding |
| --- | ---: | ---: | ---: | --- | --- |
| `quadratics` | 3 | 42 | 1 | correction-required | Foundation label includes Higher-only discriminant and completing the square; no worked example for them |
| `sim-equations-quad` | 3 | 49 | 2 | internally-audited | Strong; add a drawn line–parabola graph |
| `sequences` | 1 | 47 | 1 | correction-required | Declares no prerequisites but depends on `4n`; no route to algebraic notation |
| `functions` | 3 | 44 | 1 | correction-required | Fahrenheit transfer's swap-and-solve derivation is algebraically false |
| `trig-ratios` | 2 | 48 | 2 | ready-for-qualified-educator-review | Strong, self-contained, with a right-triangle figure |
| `trig-identity` | 4 | 49 | 2 | internally-audited | Strong; no drawn unit circle or trig graphs |
| `circle-theorems` | 3 | 49 | 2 | internally-audited | Strong reasoning; no drawn circle diagrams |
| `pythagoras` | 2 | 48 | 2 | internally-audited | Strong; no drawn right-triangle diagram |
| `angles-lines` | 1 | 48 | 2 | internally-audited | Strong; no drawn parallel-line or polygon diagrams |
| `area-perimeter` | 1 | 49 | 2 | internally-audited | Strong; area models and L-shape are not drawn |
| `volume` | 2 | 49 | 2 | internally-audited | Strong; cuboid/cylinder nets are not drawn |
| `transformations` | 2 | 46 | 1 | correction-required | Foundation label includes Higher-only negative/fractional factors and composition |

**Totals:** 4 correction-required, 7 internally audited, 1 ready for qualified educator review.  
No lesson is educator-reviewed, learner-tested or outcomes-evaluated. The ready status means a qualified teacher can review it; it is not approval.

## Hard failures

1. **`functions` — false transfer derivation.** The transfer says `F = (5/9)(C − 32)` is the swapped equation and that solving for F gives `F = (9/5)C + 32`. Those equations are not equivalent. The final formula is correct, but a learner who follows the stated step is misled. Correct route: start from `C = (5/9)(F − 32)`, multiply by `9/5` to get `(9/5)C = F − 32`, then add 32. The rest of the lesson — notation, composition, inverse and domain — is correct.
2. **`sequences` — undeclared algebra prerequisite.** The lesson says `Concept ids: none`, but d1 targets `algebra-expressions` and the first explanation uses `4n`. A learner who cannot read that notation has no declared route into the lesson. Declare `algebra-expressions` and add a one-line re-teach plus a check, or introduce the notation before use.
3. **`quadratics` — misleading stage.** The lesson declares Foundation to Higher, but the discriminant and completing the square are Higher-tier GCSE content. A Foundation learner is promised material outside that tier. Change the level to Higher or provide a separate Foundation route.
4. **`transformations` — misleading stage.** The lesson declares Foundation to Higher, but negative and fractional scale factors and composition are Higher-tier content. Change the level to Higher or split a Foundation route that omits them.

## What is strong

- **`sim-equations-quad`** teaches the geometry of the discriminant, keeps both roots, pairs each x with its own y, and uses a break-even interval in transfer. Its only real gap is a drawn graph.
- **`trig-ratios`** derives the ratios from similar triangles, teaches the unknown-in-the-denominator rearrangement, and checks calculator mode. It is the clearest lesson in the group.
- **`trig-identity`** uses the unit circle to explain signs, identities and asymptotes, derives the exact values from the special triangles, and solves a full-turn equation with both solutions.
- **`circle-theorems`** makes the same-arc condition the central decision and places the tangent right angle correctly at the point of contact.
- **`pythagoras`**, **`angles-lines`**, **`area-perimeter`** and **`volume`** all explain why the method works, not only the procedure. Their arithmetic, units and feedback are accurate.

## Cross-cutting defects

1. **Drawn representations are missing in 10 of 12 lessons.** `quadratics`, `sim-equations-quad`, `sequences`, `trig-identity`, `circle-theorems`, `pythagoras`, `angles-lines`, `area-perimeter`, `volume` and `transformations` describe their figures in prose but do not provide a drawn figure. `trig-ratios` has a right-triangle figure and `functions` has a vertical-line figure. Geometry and graph lessons need real diagrams, not only captions.
2. **No separate teacher guidance in any lesson.** The content is usable by a teacher, but there are no lesson-structure notes, likely pupil responses, differentiation routes or assessment guidance in the lesson itself. The teacher-usability score is 2, not 3, across the group.
3. **No screen-reader test.** The accessibility text is thoughtful, but no assistive-technology user has tested these lessons. The accessibility score is 2, not 3.
4. **No learner evidence.** Every lesson has zero reviews and zero learner-testing records. The audit can establish internal content quality only; it cannot establish that pupils learn.

## Remediation order

1. Correct the `functions` Fahrenheit derivation. This is a factual error and must be fixed before any learner sees it.
2. Correct the two stage claims (`quadratics`, `transformations`) and the `sequences` prerequisite.
3. Add the missing diagrams, starting with `circle-theorems`, `trig-identity`, `transformations` and `area-perimeter`.
4. Add the missing discriminant/completing-square worked example and modelling assessment in `quadratics`.
5. Add teacher notes and run a real screen-reader review.
6. Send the corrected lessons to a qualified maths teacher. That review is still absent.

## Limits of this audit

This is an internal, AI-assisted content review. It is not a teacher review, not a learner trial and not evidence of learning. No teacher approval, learner result or long-term outcome is claimed. The `ready-for-qualified-educator-review` status means the lesson is ready to be shown to a qualified teacher; it does not mean the teacher has approved it.
