# Plain language, eighteen lessons

Eighteen authored lessons rewritten for a 12-year-old reading English as a
second language, in five batches:

1. `fractions`, `photosynthesis`
2. `decimals`, `fraction-ops`, `factors-primes`, `percentages`
3. `negatives`, `place-value`, `multiplication`, `order-ops`
4. `algebra-expressions`, `coordinates`, `algebra-expand`, `straight-lines`
5. `completing-square`, `quadratics`, `surds`, `indices-intro`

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
| quadratics | 109 → 233 | 80 → 20 | 41 → 15 |
| surds | 136 → 240 | 92 → 26 | 37 → 15 |
| indices-intro | 134 → 306 | 97 → 15 | 41 → 15 |

The sentence count roughly doubles because long sentences were split. No
teaching sentence in any of the eighteen is over 15 words. A few counters
report more than 15 for `surds`: those runs are separate sentences that begin
with a root sign, which the counter joins because it wants a capital letter
after the full stop.

## The exam words stay, and each one is taught

Dropping *denominator* from `fractions` in the first batch was wrong. A learner
who never meets the exam's word is less ready, not more. Every lesson keeps the
technical vocabulary, and from the fifth batch the rule is stricter: a term must
be taught in plain words before it is used, and no term may be left named but
undefined. That is why `surds` now states the pattern
`(a + b)(a − b) = a² − b²` where it names the difference of two squares.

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

## The checks are plain, and the marks are not touched

From the fourth batch the prior-knowledge questions and the marked checks are
rewritten as well. The rule: change the QUESTION WORDING and the EXPLANATION
prose; change nothing that decides a mark.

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
- Negatives says what the sizes are not: "The signs decide the answer, not the
  sizes."
- Place-value keeps both halves: "a whole part and a fraction that ignore each
  other".
- Multiplication keeps the justification: "The split is legal, because the two
  parts are the whole number. Nothing is lost, and nothing is counted twice."
- Quadratics keeps both halves of its slip: "If (x + 2)(x + 3) = 6, then
  x + 2 = 6. Or x + 3 = 6."
- Completing-square writes the numbers back into its check: "The completed form
  gives 9 − 4. That is also 5."

## Figure captions

Every caption is learner-facing prose. From the fifth batch the rule is: a
caption sentence over 20 words gets split.

- completing-square: four captions of 31 to 33 words, now all 12 words or fewer.
- quadratics: three captions, now 12, 11 and 11 words at the longest, with the
  same total words per caption.
- indices-intro: three captions of 57, 41 and 58 words, now 11 words or fewer.
- surds: no caption was over 20 words.

## Where plain language still costs precision

1. **photosynthesis**: "a plant is not a solar panel" stays, against the
   no-metaphor rule. It carries the point that respiration continues in light.
2. **decimals**: the 0.999… argument is short steps about cut-off copies. The
   conclusion and the algebra are the same, but the formal limit is not named.
   **Out of scope**: this is a proof written in plain words.
3. **factors-primes**: the uniqueness argument keeps the contradiction but drops
   "multiset of prime factors". **Out of scope**: a formal proof of unique
   factorisation is not a plain-language text.
4. **fraction-ops**: the old sentence about scaling the part size and the count
   together is now shown as worked numbers rather than named as scaling.
5. **algebra-expressions**: "x squared" stays in words instead of printing x².
6. **coordinates**: "collinear" is used and never taught plainly, and "gradient"
   is used in the crossing section although this lesson does not teach it.
7. **algebra-expand**: "commutative" appears without a plain gloss.
8. **straight-lines**: "coincident" is described ("every point is shared") but
   not defined, "undefined" for a vertical gradient is named and not defined,
   and one worked example says "under 80 gigabytes" where it used to print
   `g < 80`.
9. **completing-square**: "axis of symmetry" appears in one model answer and is
   not defined in the lesson.
10. **quadratics**: "x squared" stays in words.
11. **surds**: the product rule's condition (both numbers zero or more) is
    carried by a separate sentence rather than by the notation.
12. **indices-intro**: the written-out cancellation
    `a⁵ ÷ a² = (a × a × a × a × a)/(a × a)` is gone from the prose. The rule,
    the "two copies cancel" sentence and the card notation remain.
13. **all eighteen**: the mark schemes are byte-identical and so are still dense,
    by design. The practice hints and transfer questions are untouched.

## Judging this before scaling

Read `fractions-new.md` beside `fractions-old.md` first. The test is whether a
weak reader can finish one paragraph without a lookup, and whether anything true
was lost. Eighteen lessons have now passed that test and the gates. It is text
work, not engineering, and the audio renderer re-renders only the frames whose
words changed.
