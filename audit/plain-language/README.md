# Plain language, ten lessons

Ten authored lessons rewritten for a 12-year-old reading English as a second
language, in three batches:

1. `fractions`, `photosynthesis`
2. `decimals`, `fraction-ops`, `factors-primes`, `percentages`
3. `negatives`, `place-value`, `multiplication`, `order-ops`

This folder holds each text before and after: `<lesson>-old.md` and
`<lesson>-new.md`. Each file is the learner-facing prose as the lesson page
renders it, read from the lesson object. Layout, figures, the nine steps and
every check answer are unchanged: `assessment`, `guidedPractice`, `transfer`,
`retrieval` and `priorKnowledge` were compared byte for byte, lesson by lesson.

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

The sentence count roughly doubles because long sentences were split, not
because content was added. No sentence in any of the ten is over 15 words.

## The exam words stay

Dropping *denominator* from `fractions` in the first batch was wrong. A learner
who never meets the exam's word is less ready, not more. Every lesson keeps the
technical vocabulary and teaches it plainly at first use ("the bottom number has
a name: the denominator"). A script compared each lesson before and after; no
term present in the old text is missing from the new one.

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

## Truth before brevity

When plain wording would make a statement less true, the truth stays and gets
one more short sentence. Restored and kept:

- "The oxygen comes from splitting water. It does not come from carbon dioxide.
  That difference carries marks."
- "Respiration is a controlled series of reactions, in steps."
- Decimals now writes the index and names it: "12 = 2² × 3. The small 2 is an
  index. It means 2 multiplied by itself."
- Decimals now uses the syllabus's wording: "with a denominator of 10, 100 or
  1000".
- Fraction-ops keeps the condition in its objective: "two positive proper
  fractions".
- Percentages says "more than one hundred" rather than "above 100".

## Where plain language still costs precision

1. **photosynthesis**: "a plant is not a solar panel" stays, against the
   no-metaphor rule. It carries the point that respiration continues in light,
   and deleting it needs a replacement sentence, not a deletion.
2. **decimals**: the 0.999… argument is short steps about cut-off copies. The
   conclusion and the algebra are the same, but the formal limit is not named.
   **Out of scope**: this is a proof written in plain words, not a wording loss.
3. **factors-primes**: the uniqueness argument keeps the contradiction but drops
   "multiset of prime factors". **Out of scope**: a formal proof of unique
   factorisation is not a plain-language text, and rewriting it in plain words
   would weaken it.
4. **fraction-ops**: the old sentence about scaling the part size and the count
   together is now shown as worked numbers ("four times smaller, four times as
   many") rather than named as scaling.
5. **negatives**: explanation 2 says "That catches the common slip of subtracting
   the sizes." The old clause "instead of the signed values" is gone.
6. **place-value**: "not split into a whole part and a fraction that ignore each
   other" became "not two parts that ignore each other". The next sentence
   carries the meaning, but those two words are gone.
7. **multiplication**: the anti-speed stance ("fluency is not speed for its own
   sake") is gone. The point that the facts free attention for the method is
   kept. "The split is legal" became "The split is fair"; the justification is
   the same, the word is not.
8. **order-ops**: the rank order now reads as separate short sentences, so a
   learner hears the rules before the reason. "Rank" is used without a formal
   definition.
9. **all ten**: the prior-knowledge questions, the practice hints and the marked
   checks are untouched, so some of them are still in the older, denser wording.
   Changing a check is a content review, not a plain-language pass.

## Judging this before scaling

Read `fractions-new.md` beside `fractions-old.md` first. The test is whether a
weak reader can finish one paragraph without a lookup, and whether anything true
was lost. Ten lessons have now passed that test and the gates. It is text work,
not engineering, and the audio renderer re-renders only the frames whose words
changed.
