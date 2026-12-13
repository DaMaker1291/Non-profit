# Plain language, fourteen lessons

Fourteen authored lessons rewritten for a 12-year-old reading English as a
second language, in four batches:

1. `fractions`, `photosynthesis`
2. `decimals`, `fraction-ops`, `factors-primes`, `percentages`
3. `negatives`, `place-value`, `multiplication`, `order-ops`
4. `algebra-expressions`, `coordinates`, `algebra-expand`, `straight-lines`

This folder holds each text before and after: `<lesson>-old.md` and
`<lesson>-new.md`. Each file is the learner-facing prose as the lesson page
renders it. Figures, notation, worked numbers and every check result are
unchanged; the audit script compares those byte for byte, lesson by lesson.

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

The sentence count roughly doubles because long sentences were split, not
because content was added. No teaching sentence in any of the fourteen is over
15 words.

## The exam words stay

Dropping *denominator* from `fractions` in the first batch was wrong. A learner
who never meets the exam's word is less ready, not more. Every lesson keeps the
technical vocabulary and teaches it plainly at first use. A script compared
each lesson before and after; no term present in the old text is missing from
the new one.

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

## The checks are plain now too

From the fourth batch, the prior-knowledge questions and the marked checks are
rewritten as well. The rule was: change the QUESTION WORDING and the EXPLANATION
prose, and change nothing that decides a mark.

Asserted byte-identical against the previous commit, per lesson: every options
list, every `check.accepted` list, every mark-scheme array, every id and kind,
every `targets` list, the number of bullets in each mark scheme, and every array
length. Also asserted: the set of numbers in each prior-knowledge answer and in
each model answer. One deliberate difference is reported: in
`algebra-expressions`, `x = y = 2` became `x = 2 and y = 2`, so the number 2
appears twice instead of once, with the same value.

`straight-lines` had its mark-scheme bullets rewritten by the first pass. They
were restored: a mark scheme is the marking rule, so it stays as it was.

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
- Place-value keeps both halves of the number: "a whole part and a fraction
  that ignore each other".
- Multiplication keeps the justification for the split: "The split is legal,
  because the two parts are the whole number. Nothing is lost, and nothing is
  counted twice."

## Where plain language still costs precision

1. **photosynthesis**: "a plant is not a solar panel" stays, against the
   no-metaphor rule. It carries the point that respiration continues in light.
2. **decimals**: the 0.999… argument is short steps about cut-off copies. The
   conclusion and the algebra are the same, but the formal limit is not named.
   **Out of scope**: this is a proof written in plain words, not a wording loss.
3. **factors-primes**: the uniqueness argument keeps the contradiction but drops
   "multiset of prime factors". **Out of scope**: a formal proof of unique
   factorisation is not a plain-language text.
4. **fraction-ops**: the old sentence about scaling the part size and the count
   together is now shown as worked numbers rather than named as scaling.
5. **algebra-expressions**: "x squared" stays in words instead of printing x².
   Two mark-scheme bullets are still 17 words long, because a mark scheme is
   not teaching prose.
6. **coordinates**: "collinear" is used and never taught plainly, and "gradient"
   is used in the crossing section although this lesson does not teach it.
7. **algebra-expand**: "commutative" appears without a plain gloss, and the
   distributive law is named one paragraph before the reason is given.
8. **straight-lines**: "coincident" is described ("every point is shared") but
   not defined, "undefined" for a vertical gradient is named and not defined,
   and one worked example now says "under 80 gigabytes" where it used to print
   `g < 80`.
9. **all fourteen**: the practice hints and the transfer questions are untouched,
   so some are still in the older, denser wording. They are not part of this
   pass.

## Judging this before scaling

Read `fractions-new.md` beside `fractions-old.md` first. The test is whether a
weak reader can finish one paragraph without a lookup, and whether anything true
was lost. Fourteen lessons have now passed that test and the gates. It is text
work, not engineering, and the audio renderer re-renders only the frames whose
words changed.
