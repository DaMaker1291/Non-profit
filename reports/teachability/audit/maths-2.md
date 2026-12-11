# Maths-2 teachability audit

**Scope:** the 12 concepts in `reports/teachability/groups/maths-2.json`.
**Method:** every dossier was read in full; each lesson was scored 0–3 on the 17
rubric dimensions and walked through as a first-time learner with the declared
prerequisites. This is an AI-assisted instructional review. It is **not** a
teacher review, a learner trial or evidence of learning.

## Gate result

| Concept | Accuracy | Explanation | Prerequisites | Worked examples | Feedback | Assessment | Stage | Status |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| `proportion` | 2 | 2 | 3 | 3 | 3 | 3 | 3 | correction-required |
| `rounding` | 3 | 3 | 3 | 3 | 2 | **1** | 3 | correction-required |
| `order-ops` | 3 | 2 | 2 | 3 | 3 | 2 | 3 | internally-audited |
| `indices-intro` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `standard-form` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `algebra-expressions` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `algebra-expand` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `linear-equations` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `inequalities` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `simultaneous` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `coordinates` | 3 | 3 | 3 | 3 | 3 | 3 | 3 | ready-for-qualified-educator-review |
| `straight-lines` | 2 | 3 | 3 | 3 | 3 | 3 | 3 | correction-required |

**3 lessons require correction, 1 is internally audited with a coverage fix,
and 8 can go to a qualified educator for review.** No lesson is teacher-approved
or learner-tested. A score of 2 meets the standard; a score below 2 in an
essential dimension fails. Scores are not averaged into a single grade.

## Corrections required

### `proportion` — self-contradictory misconception

The m3 explanation says the quotient changes for the sequence 3, 6, 9, 12, then
states that 3/1, 6/2, 9/3 and 12/4 are all 3. The sequence in fact has a constant
quotient; the intended point is that equal steps alone do not decide proportion.
**Fix:** rewrite m3 so 3, 6, 9, 12 is the case where the quotient happens to be
constant, and 5, 8, 11, 14 is the case where it is not.

### `rounding` — assessment contradicts its own precision rule

a1 asks for 0.649 to **two decimal places**, and the marking criteria say
"Keeps exactly two decimal places", but the accepted answers include `0.650`.
That is a three-decimal-place answer and contradicts the objective being tested.
**Fix:** remove `0.650`, keep `0.65` (and `.65`), and add feedback that 0.650
states a different accuracy.

### `straight-lines` — parallel claim ignores the same line

The lesson says "Two lines with the same m are parallel ... and never meet." If
the intercepts are also equal, the two equations describe the same line, which
has infinitely many shared points. **Fix:** qualify the claim with "different
intercepts" and add a one-line coincident case.

## Correction short of a hard failure

### `order-ops` — powers are named but not taught or assessed

The rank order says "Powers come next" and the curriculum reference includes
powers, but the only teaching is the clause "a power is a multiplication of
equal factors written compactly". There is no powers worked example and no
powers assessment item. The three stated objectives do not mention powers, so
this is a coverage gap rather than a broken objective, but a learner cannot
demonstrate the full advertised order. **Fix:** add one powers example and one
item (for example 3 + 2³ × 2), or remove powers from the advertised order for
this lesson.

## What is strong across the group

- Every lesson has measurable objectives with observable evidence, named
  prerequisites with diagnostic answers, and worked examples whose steps carry
  reasons rather than unexplained calculations.
- Guided practice is consistently followed by specific feedback that names the
  likely slip and the correct move. None of the twelve relies on "try again".
- Misconceptions are taught with belief, reason, correction and a contrast pair,
  not merely listed.
- Transfer and spaced retrieval are present in all twelve, and the assessments
  ask for explanation or a different representation in most lessons.
- The essential teaching is self-contained. No lesson depends on a video, an
  external site or a live model for its core explanation.

## What the group does not establish

- No qualified mathematics teacher has read, corrected or approved these
  lessons. `ready-for-qualified-educator-review` means ready to be sent for that
  review, not approved.
- No learner has used the lessons. No independent-work result, delayed-retention
  result or transfer result exists.
- No assistive-technology test is recorded. The lessons author text alternatives
  for screen-reader, dyslexia, motor and other needs, but no screen-reader user
  has tested them. Accessibility is scored 2, not 3, for that reason.
- No teacher delivery sequence, timing or differentiation plan exists; teacher
  usability is scored 2. A teacher can use the objectives, answers and
  misconceptions, but the lesson is not yet a full classroom pack.
- This is 12 of 136 concepts. The group result must not be read as a whole-
  curriculum result.

## Novice walkthrough summary

The strongest openings are concrete and answer "why": the pizza slice for
fractions, the unit rate for proportion, the lift load for inequalities, the
taxi fare for straight lines. In most lessons the first demanding step is a
negative sign or a bracket, and the worked example checks it by substitution.
The first losses found by this review are local, not structural:

- `proportion`: the m3 contradiction.
- `rounding`: the accepted 0.650 answer.
- `order-ops`: the unexplained powers term.
- `straight-lines`: the unqualified parallel claim.

All other lessons gave the simulated novice a route from the opening example to
the independent task without an untaught prerequisite or an unexplained jump.

## Evidence status

This file records **internal instructional assessment only**. It is separate
from technical completeness, teacher approval, learner success and long-term
outcomes. No teacher or learner record was created or changed by this audit.
