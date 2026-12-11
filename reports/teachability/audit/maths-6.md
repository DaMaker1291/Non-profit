# maths-6 teachability audit

**Group:** maths-6 (8 lessons)
**Reviewer:** OpenMind content audit (AI-assisted)
**Method:** full dossier read for every lesson, simulated first-time learner walkthrough with the declared prerequisites, and independent recomputation of the mathematics. This is not a teacher review, a learner trial or an outcome study.

## Result

All 8 lessons are **correction-required**. The structural parts exist, but three lessons contain wrong answers or a wrong intermediate value, and all eight have at least one objective that the graded assessment does not test. The common pattern is not missing sections; it is a lesson that teaches an idea and then assesses a different one.

| Lesson | Score /51 | Hard failure | Status |
|---|---:|---|---|
| `bearings` | 28 | Wrong transfer bearing; no measurement practice; assessment omits cosine rule | correction-required |
| `proportional-graphs` | 31 | No plotted graph despite a graph-recognition objective | correction-required |
| `quadratic-graphs` | 31 | Discriminant objective not assessed | correction-required |
| `algebraic-fractions` | 31 | Assessment accepts answers without the required domain | correction-required |
| `iteration` | 29 | Wrong value in r2; accuracy-and-check objective not assessed | correction-required |
| `circle-geometry-adv` | 28 | Wrong transfer radius; alternate-segment objective not assessed | correction-required |
| `number-bases` | 31 | Hex/binary grouping objective not assessed | correction-required |
| `logic-maths` | 30 | No truth-table grid; converse objective not assessed | correction-required |

The total is a descriptive sum of the seventeen 0–3 ratings, not a mastery or pass mark. The hard failures govern the status.

## Cross-group findings

1. **Assessment alignment is the dominant defect.** Seven lessons have at least one stated objective that no graded item tests; `algebraic-fractions` goes further and marks an answer correct while it omits the domain the objective requires.
2. **The assessment is narrower than the teaching.** The transfer task often tests the missing objective, but a transfer is not a substitute for a graded check of the same objective. A learner can pass the assessment without demonstrating the full objective.
3. **Graph and table lessons need the object.** `proportional-graphs` and `quadratic-graphs` describe graphs without rendering one; `logic-maths` describes truth-table rows without a table. The contract's `maths.graph` block is rendered as a text expression, and only a `figure` draws a picture.
4. **Teacher usability and accessibility are boilerplate.** The lessons carry the same three generic alternatives and no teacher notes, timing, board sequence or differentiation. No screen-reader or enlargement test is recorded for any lesson.
5. **Three mathematical errors are the highest priority**, because a learner who trusts the lesson will learn a false rule.

## Lesson findings

### bearings — 28/51

**Works:** the north/clockwise convention, the reverse-bearing rule and w2's cosine-rule arithmetic are correct. The misconception cards on doubling and anticlockwise measurement are relevant.

**Hard failures:**

- Transfer t1 says: “the bearing is approximately 110° − 46° = 064°.” With A = 12 km on 110° and B = 9 km on 050°, A→B is about 24° west of north, so the bearing is about **336°**, not 064°.
- Objective 1 is to measure a bearing, but the lesson has no diagram, protractor placement or measurement exercise. It only says “draw a north line at the point” in prose.
- a1 accepts `45` and `45°` although the objective and marking require the three-digit `045`. Objective 3, the cosine-rule navigation, has no assessment item.

**Fix:** correct the transfer to about 336°; add a labelled diagram and a protractor task; add a cosine-rule assessment item; remove the non-three-digit accepted answer.

### proportional-graphs — 31/51

**Works:** the direct/inverse definitions, constants, ratio/product tests and factory transfer are correct. The misconception on a straight line with an intercept is strong.

**Hard failure:** the lesson's core diagnostic is a graph, but no graph is rendered. r3 is the string `direct: y = 1.5x; inverse: y = 24/x`; there is no plotted line or hyperbola. The learner is asked to recognise a shape they never see.

**Fix:** add a plotted direct line through the origin and an inverse hyperbola, with labelled points and a table alternative for non-visual access. Add teacher notes with board examples.

### quadratic-graphs — 31/51

**Works:** the roots, vertex, y-intercept, symmetry and ball transfer are all correct. The algebra-to-sketch argument is coherent.

**Hard failure:** objective 3 is the discriminant, but a1/a2 test roots and vertex, a3 explains the sketch, and the transfer uses the ball. The discriminant appears only in guided p3. A learner can pass every graded item without using it.

**Fix:** add a graded discriminant item such as “How many times does y = x² + 2x + 5 cross the x-axis?”; add a rendered parabola for w1 and the transfer; add teacher notes.

### algebraic-fractions — 31/51

**Works:** the explanation of why term-by-term cancellation is invalid, the domain restriction and the extraneous-solution warning are accurate and well sequenced. w1/w2 and the rate transfer are correct.

**Hard failure:** the assessment contradicts the objective. a1 accepts bare `x-3` and `x − 3` without `x ≠ −3`, and a2 accepts the fraction without `x ≠ 0, −1`. A learner can leave out the domain and still be marked correct, although objective 1 requires the restriction.

**Fix:** remove the bare accepted answers; require the restriction in a1 and a2; add a teacher note on the domain and a screen-reader check of the fraction notation.

### iteration — 29/51

**Works:** the fixed-point explanation, w1 and w2, the convergence discussion and the population transfer are correct. The distinction between algebraic equivalence and iteration stability is strong.

**Hard failures:**

- r2 says: “Starting at 2 gives about 2.621, then 2.585, then 2.596.” The second value is wrong: ∛(20 − 2.621) ≈ **2.590**, matching w2's 2.591. The 2.585 value contradicts the worked example.
- Objective 3, solve x³ + x = 20 to a stated accuracy and check the result, has no graded item. a1/a2 are single steps and a3 is an explanation.

**Fix:** correct the r2 sequence (2.621, 2.590, 2.592 or recompute consistently); add a graded item that solves x³ + x = 20 to two decimal places and checks the residual; add calculator and screen-reader notes.

### circle-geometry-adv — 28/51

**Works:** the intersecting-chords and tangent-secant formulas are stated correctly, and w1/w2 apply them correctly. The whole-secant misconception is clear.

**Hard failures:**

- Transfer t1 says: “then CD = 4 + 6.75 = 10.75 m, and the radius is 5.375 m.” CD is not a diameter, as the same answer says; half of an arbitrary chord is not the radius. With A(0,0), B(12,0), P(3,0), C(3,4), D(3,−6.75), the centre is (6,−1.375) and the radius is about **6.16 m**, not 5.375 m.
- Objective 3, the alternate segment and equal tangents in a multi-step problem, has no worked example or assessment item. a3 explains similarity, not the angle theorem.
- The sentence “The tangent length is squared because the two tangent segments from P are equal” is an imprecise reason; the square comes from the secant similarity, not from equal tangents alone.

**Fix:** correct the radius using the perpendicular bisectors or coordinates; add a worked alternate-segment/equal-tangent example and a matching item; rewrite the tangent-secant explanation; add labelled diagrams.

### number-bases — 31/51

**Works:** all conversions are correct: 1011₂ = 11, 2A₁₆ = 42, 42 = 101010₂ = 132₅, F0₁₆, and 5C = 92. The repeated-division explanation is accurate.

**Hard failure:** objective 3 is hex/binary grouping, but a3 is a base-5 conversion. The only hex grouping is guided p3 and the transfer, so the graded assessment does not test the objective.

**Fix:** add a graded binary-to-hex and hex-to-binary item; add a place-value table or figure; add teacher notes.

### logic-maths — 30/51

**Works:** the truth conditions, implication, converse counterexample, contrapositive, De Morgan and security-rule transfer are correct.

**Hard failures:**

- Objective 1 is to complete a four-row truth table, but w1/w2 describe the rows in prose; no truth-table grid is rendered. a3 also asks for a truth-table argument without a table.
- Objective 2 requires distinguishing the converse, but a2 asks for the contrapositive; no graded item asks for the converse. The converse appears only in misconception m2.

**Fix:** add a four-row truth-table grid for w1, w2 and a3; add a graded converse item; add teacher notes and a screen-reader table description.

## What this does and does not establish

This audit establishes that these eight lessons were read in full, that their mathematics was independently recomputed, and that specific teaching and assessment defects are present. It does **not** establish that any learner understood the lessons, that a teacher approved them, or that the corrected versions will improve learning. Those require a qualified teacher's review and a supervised learner trial with independent and delayed assessment.

No lesson source files were edited in this pass.
