# Plain language, twenty-four lessons, and four thin pages started

Twenty-two authored lessons rewritten for a 12-year-old reading English as a
second language, in six batches:

1. `fractions`, `photosynthesis`
2. `decimals`, `fraction-ops`, `factors-primes`, `percentages`
3. `negatives`, `place-value`, `multiplication`, `order-ops`
4. `algebra-expressions`, `coordinates`, `algebra-expand`, `straight-lines`
5. `completing-square`, `quadratics`, `surds`, `indices-intro`
6. `linear-equations`, `cells`, `equations-stoich`, `electricity-circuits`
7. `moles-calcs`, `energy-changes` — the last two full lessons
8. the first four thin pages: `circle-area-arc`, `bearings`,
   `proportional-graphs`, `number-bases`

This folder holds each text before and after: `<lesson>-old.md` and
`<lesson>-new.md`. Figures, notation, worked numbers and every check result are
unchanged; a script compares those byte for byte, lesson by lesson.

## Measured

| Lesson | Sentences before → after | Over 12 words before → after | Longest before → after |
|---|---|---|---|
| fractions | 99 → 182 | 67 → 10 | 38 → 15 |
| photosynthesis | 102 → 194 | 66 → 10 | 38 → 15 |
| decimals | 157 → 288 | 100 → 15 | 36 → 15 |
| fraction-ops | 126 → 270 | 98 → 23 | 35 → 15 |
| factors-primes | 149 → 281 | 93 → 23 | 47 → 15 |
| percentages | 82 → 178 | 59 → 10 | 39 → 15 |
| negatives | 142 → 287 | 106 → 21 | 45 → 15 |
| place-value | 80 → 147 | 46 → 8 | 37 → 14 |
| multiplication | 79 → 155 | 56 → 8 | 33 → 14 |
| order-ops | 86 → 176 | 59 → 8 | 34 → 15 |
| algebra-expressions | 112 → 219 | 82 → 25 | 42 → 15 |
| coordinates | 144 → 289 | 92 → 28 | 43 → 15 |
| algebra-expand | 139 → 267 | 90 → 33 | 40 → 15 |
| straight-lines | 136 → 269 | 102 → 22 | 38 → 15 |
| completing-square | 128 → 262 | 95 → 30 | 38 → 15 |
| quadratics | 109 → 233 | 80 → 19 | 41 → 14 |
| surds | 136 → 240 | 92 → 26 | 37 → 15 |
| indices-intro | 134 → 306 | 97 → 15 | 41 → 15 |
| linear-equations | 111 → 219 | 65 → 16 | 37 → 15 |
| cells | 102 → 229 | 72 → 20 | 48 → 15 |
| equations-stoich | 95 → 181 | 55 → 11 | 43 → 14 |
| electricity-circuits | 100 → 202 | 68 → 13 | 38 → 15 |
| moles-calcs | 183 → 314 | 112 → 21 | 33 → 15 |
| energy-changes | 110 → 219 | 78 → 19 | 49 → 15 |

The sentence count roughly doubles because long sentences were split. No
teaching sentence is over 15 words. A few counters report more: those runs are
separate sentences that begin with a quote, a root sign or an answer line, which
the counter joins because it wants a capital letter after the full stop.

One sentence stays above the limit in `equations-stoich`: its 27-word a2 model
answer. That string is also one of the item's accepted answers, and the engine
marks an answer by comparing the two, so splitting it would change what the item
accepts. It is left as written and reported here.

## The first four thin pages

The catalogue holds 136 concept pages. Before this pass, 24 had a written plan
and 112 carried a supplemental plan: real authored teaching, but a generic
route through it. These four are the first of the 112, in the order the store's
usage data supports (maths 24 of 40 lesson opens; chemistry 8; biology 8).

| Page | Prose rewritten | Sentence limit met | Plan entry written | Picture the concept needs |
|---|---|---|---|---|
| circle-area-arc | yes | yes | yes | yes — a 90° sector of a cut circle, measured at 320 by the walk |
| bearings | yes | yes | yes | yes — a ray from north at 035° in the lesson, 045° in the plan |
| proportional-graphs | yes | yes | yes | yes — the points on the line, drawn as a scatter |
| number-bases | yes | yes | yes | yes — a base-2 place-value grid for 1101 |

So these four are now full lessons by the project's own rules: prose at the
standard of the 24, a sentence limit that holds, an authored plan with six idea
paragraphs, three traps and its review state printed, the picture the idea
needs, a walk row, and an entry in the review pack. They are `unreviewed`, not
`supplemental`: an author wrote them, and no subject teacher has read them.

Anchoring them in the review pack pulled in four auctions' worth of
prerequisites, and six of those concepts named a slip with no repair. A repair
is what the lesson's slip branch opens with, so six were written, and the six
beliefs they name needed coaching lines in Spanish, French, Portuguese and
German. All of that is in this change because the pack gate refuses the
anchors without it.

The two new drawings came from two new figure kinds, `ray` and `grid`. A bearing
is an angle from north, and the axes figure it replaced drew a 45° line above
the east arrow — a gradient read as an angle from x. A base is a set of columns,
and the flow it replaced showed the division route without ever showing what a
digit is worth. Both kinds own one geometry function that the page and the
published twin both call.

Two limit exceptions in this batch, both because the string is also an accepted
answer: `number-bases` a4 is 21 words, and the earlier `equations-stoich` a2 is
27 words.

## The exam words stay, and each one is taught

Dropping *denominator* from `fractions` in the first batch was wrong. A learner
who never meets the exam's word is less ready, not more. Every lesson keeps the
technical vocabulary. From batch 5 the rule is stricter: a term must be taught in
plain words before it is used, and no term may be left named but undefined. Two
more rules came with batch 6:

- a term that only a model answer uses must still be glossed in the lesson. That
  covered `organelle`, `active transport` and `gradient` in `cells`, and
  `coefficient` in `linear-equations`;
- `axis of symmetry` is now glossed in `completing-square`, where only the model
  answer used it: "The vertical line through it is the axis of symmetry. The
  curve mirrors on each side of that line."

Where a power was written as words while the card next to it printed the symbol,
the prose now prints the symbol. That is 16 places in `quadratics` and 14 in
`algebra-expressions`, all now `x²`.

- **fractions**: denominator, numerator, equivalent, common denominator, number
  line.
- **photosynthesis**: chlorophyll, chloroplast, stomata, palisade, glucose,
  starch, cellulose, amino acid, xylem, limiting factor, compensation point,
  denature, optimum, diffusion, respiration.
- **decimals**: decimal point, decimal places, tenths, hundredths, thousandths,
  place value, terminating, recurring, denominator, numerator, simplest form,
  rational, irrational, long division, index.
- **fraction-ops**: numerator, denominator, common denominator, lowest common
  multiple, proper fraction, improper fraction, mixed number, simplify,
  reciprocal, divisor, dividend, positive.
- **factors-primes**: factor, factor pair, multiple, prime number, composite,
  prime factor, prime factorisation, factor tree, highest common factor, lowest
  common multiple, index notation, divisible, square root.
- **percentages**: per cent, percentage, denominator, hundredths, simplest form,
  multiplier, percentage increase, percentage decrease, discount, original,
  reverse percentage.
- **negatives**: negative, positive, integer, number line, sign, minus, add,
  subtract, temperature, debt, zero, square root, reciprocal, common denominator.
- **place-value**: place value, digit, column, ones, tens, hundreds, thousands,
  expanded form, decimal point, placeholder, compare.
- **multiplication**: product, factor, multiple, times table, multiplier, array,
  column method, carry, partial product, square number.
- **order-ops**: order of operations, brackets, powers, indices, exponent, base,
  left to right, expression, evaluate, substitute.
- **algebra-expressions**: expression, term, coefficient, variable, unknown,
  constant, like terms, simplify, collect, substitute, evaluate, expand, power.
- **coordinates**: ordered pair, x-axis, y-axis, origin, quadrant, coordinate,
  horizontal, vertical, table of values, substitute, intercept, simultaneous
  equations, intersection.
- **algebra-expand**: expand, bracket, term, coefficient, like terms, simplify,
  collect, distributive law, area model, product, factorise, difference of two
  squares, commutative.
- **straight-lines**: gradient, rise, run, y-intercept, x-intercept, substitute,
  parallel, coincident, perpendicular, negative reciprocal, undefined, rate,
  coordinates, displacement, acceleration, velocity.
- **completing-square**: perfect square, coefficient, constant, expand,
  quadratic, equation, square root, turning point, minimum, maximum, axis of
  symmetry, parabola, factorise, difference of two squares.
- **quadratics**: quadratic, parabola, coefficient, root, solution, x-intercept,
  discriminant, zero product property, linear equation, factorising, expanding,
  constant, completing the square, turning point, vertex, axis of symmetry,
  repeated root, square root.
- **surds**: square root, irrational, surd, exact value, approximation, perfect
  square, factor, product rule, coefficient, like surds, denominator,
  rationalise, conjugate, difference of two squares, expression.
- **indices-intro**: index, base, exponent, power, evaluate, coefficient,
  reciprocal, undefined, root, square root, cube root, fourth root, substitute.
- **linear-equations**: expression, unknown, equation, inverse operation,
  coefficient, constant, bracket, substitution, solution, balance, two-step.
- **cells**: membrane, cytoplasm, nucleus, mitochondria, ribosomes, organelle,
  cell wall, cellulose, chloroplast, chlorophyll, permanent vacuole, specialised,
  biconcave, haemoglobin, active transport, gradient, diffusion, concentration,
  surface area, volume, respiration, stem cell.
- **equations-stoich**: coefficient, subscript, conservation of mass, mole,
  Avogadro's number, relative formula mass, balanced equation, reactant, product.
- **electricity-circuits**: circuit, current, coulomb, ampere, ammeter, potential
  difference, volt, voltmeter, resistance, ohm, proportional, filament,
  thermistor, diode, series, parallel, gradient, battery, component.

## The checks are plain, and the marks are not touched

From batch 4 the prior-knowledge questions and the marked checks are rewritten
as well. The rule: change the QUESTION WORDING and the EXPLANATION prose; change
nothing that decides a mark.

Asserted byte-identical against the previous commit, per lesson: every options
list, every `check.accepted` list, every mark-scheme array, every id, kind and
target list, the bullet count of each mark scheme, and every array length. Also
asserted: the set of numbers in each model answer. Where a number had to move to
make a sentence plain, it is listed here.

One value change to know about: in `algebra-expressions`, `x = y = 2` became
`x = 2 and y = 2`, so the number 2 appears twice. The value is the same.

## Truth before brevity

When plain wording would make a statement less true, the truth stays and gets
one more short sentence. Restored and kept:

- "The oxygen comes from splitting water. It does not come from carbon dioxide.
  That difference carries marks."
- "Respiration is a controlled series of reactions, in steps."
- Decimals writes the index and names it: "12 = 2² × 3. The small 2 is an index."
- Decimals uses the syllabus's wording: "with a denominator of 10, 100 or 1000".
- Fraction-ops keeps the condition: "two positive proper fractions".
- Percentages says "more than one hundred", not "above 100".
- Negatives: "The signs decide the answer, not the sizes."
- Place-value: "a whole part and a fraction that ignore each other".
- Multiplication: "The split is legal, because the two parts are the whole number.
  Nothing is lost, and nothing is counted twice."
- Quadratics: "If (x + 2)(x + 3) = 6, then x + 2 = 6. Or x + 3 = 6."
- Completing-square: "The completed form gives 9 − 4. That is also 5."
- Surds: "The pattern is (a + b)(a − b) = a² − b²."

## Figure captions

Every caption is learner-facing prose. From batch 5 the rule is: a caption
sentence over 20 words gets split.

- completing-square: four captions of 31 to 33 words, now 12 words or fewer.
- quadratics: three captions, now 12, 11 and 11 words at the longest.
- indices-intro: three captions of 57, 41 and 58 words, now 11 words or fewer.
- surds: no caption was over 20 words.
- linear-equations: three captions, all now 12 words or fewer.
- cells: four captions, now 15 words or fewer, each still 32 to 40 words long.
- equations-stoich: three captions of 23 to 31 words, now 12 words or fewer.
- electricity-circuits: four captions, now 11 words or fewer; the a4 diagram
  caption was 34 words in one sentence and is now five short ones.

## Where plain language still costs precision

1. **photosynthesis**: "a plant is not a solar panel" stays, against the
   no-metaphor rule. It carries the point that respiration continues in light.
2. **decimals**: the 0.999… argument is short steps about cut-off copies. The
   conclusion and the algebra are the same, but the formal limit is not named.
   **Out of scope**: this is a proof written in plain words.
3. **factors-primes**: the uniqueness argument keeps the contradiction but drops
   "multiset of prime factors". **Out of scope**: a formal proof of unique
   factorisation is not a plain-language text.
4. **fraction-ops**: scaling is shown as worked numbers rather than named.
5. **coordinates**: "collinear" is used and never taught plainly, and "gradient"
   is used in the crossing section although this lesson does not teach it.
6. **algebra-expand**: "commutative" appears without a plain gloss.
7. **straight-lines**: "coincident" is described but not defined, "undefined" for
   a vertical gradient is named and not defined, and one worked example says
   "under 80 gigabytes" where it used to print `g < 80`.
8. **surds**: the product rule's condition (both numbers zero or more) is carried
   by a separate sentence rather than by the notation.
9. **indices-intro**: the written-out cancellation
   `a⁵ ÷ a² = (a × a × a × a × a)/(a × a)` is gone from the prose. The rule, the
   "two copies cancel" sentence and the card notation remain.
10. **equations-stoich**: the 27-word a2 model answer is also an accepted answer,
    so it stays. That is the one sentence over the limit.
11. **cells**: "the summary's causal sentence" is now two short sentences, so the
    reason is stated twice rather than as one "because" claim.
12. **all twenty-two**: the mark schemes are byte-identical and so still dense, by
    design. The practice hints and transfer questions are untouched.

## Judging this before scaling

Read `fractions-new.md` beside `fractions-old.md` first. The test is whether a
weak reader can finish one paragraph without a lookup, and whether anything true
was lost. Twenty-two lessons have now passed that test and the gates. It is text
work, not engineering, and the audio renderer re-renders only the frames whose
words changed.
