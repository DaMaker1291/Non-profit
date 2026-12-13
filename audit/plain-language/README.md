# Plain language, six lessons

Two lessons rewritten first (`fractions`, `photosynthesis`), then four more
(`decimals`, `fraction-ops`, `factors-primes`, `percentages`). Every lesson is
rewritten for a 12-year-old reading English as a second language. This folder
holds each text before and after, so the change can be judged line by line.

Files, one old and one new per lesson:

`fractions`, `photosynthesis`, `decimals`, `fraction-ops`, `factors-primes`,
`percentages` — `<lesson>-old.md` and `<lesson>-new.md`.

Each file is the learner-facing prose exactly as the lesson page renders it,
read from the lesson object (old = `git show HEAD`, new = the working tree).
Layout, figures, the nine-step structure and every check answer are unchanged:
`assessment`, `guidedPractice`, `transfer`, `retrieval` and `priorKnowledge` were
compared byte for byte before and after, lesson by lesson.

## Measured

| Lesson | Sentences before → after | Over 12 words before → after | Longest before → after |
|---|---|---|---|
| fractions | 99 → 182 | 67 → 10 | 38 → 15 |
| photosynthesis | 102 → 194 | 66 → 10 | 38 → 15 |
| decimals | 157 → 288 | 100 → 15 | 36 → 15 |
| fraction-ops | 126 → 270 | 98 → 23 | 35 → 15 |
| factors-primes | 149 → 281 | 93 → 23 | 47 → 15 |
| percentages | 82 → 178 | 59 → 10 | 39 → 15 |

The sentence count roughly doubles because long sentences were split, not
because content was added. No sentence in any of the six is over 15 words.

## The exam words stay

Correction from the first batch: dropping *denominator* from `fractions` was
wrong. A learner who never meets the exam's word is less ready, not more. Every
lesson now keeps the technical vocabulary and teaches it plainly at first use
("the bottom number has a name: the denominator").

Terms checked present before and after, lesson by lesson:

- **fractions**: denominator, numerator, equivalent, common denominator, number
  line.
- **photosynthesis**: chlorophyll, chloroplast, stomata, palisade, glucose,
  starch, cellulose, amino acid, xylem, limiting factor, compensation point,
  denature, optimum, diffusion, respiration.
- **decimals**: decimal point, decimal places, tenths, hundredths, thousandths,
  place value, terminating, recurring, denominator, numerator, simplest form,
  rational, irrational, long division.
- **fraction-ops**: numerator, denominator, common denominator, lowest common
  multiple, proper fraction, improper fraction, mixed number, simplify,
  reciprocal, divisor, dividend.
- **factors-primes**: factor, factor pair, multiple, prime number, composite,
  prime factor, prime factorisation, factor tree, highest common factor, lowest
  common multiple, index notation, divisible, square root.
- **percentages**: per cent, percentage, denominator, hundredths, simplest form,
  multiplier, percentage increase, percentage decrease, discount, original,
  reverse percentage.

## Truth before brevity

Correction 2: when plain wording would make a statement less true, the truth
stays and gets one more short sentence. Two that were restored:

- Photosynthesis now says "The oxygen comes from splitting water. It does not
  come from carbon dioxide. That difference carries marks."
- Photosynthesis now says "Respiration is a controlled series of reactions, in
  steps." The trap that lost that detail has it back.

## Where plain language still costs precision

Recorded rather than hidden.

1. **fractions**: the word *denominator* is now taught once, then most of the
   lesson says "bottom number". Exam wording uses the technical word, so the
   learner meets it, but sees it less often than an exam paper would.
2. **fractions**: "two integers written above and below a line" became "two
   numbers on a line". Nothing here depends on the word *integer*.
3. **decimals**: products are sometimes written "2 squared times 3" where an
   exam writes an index. The index notation is not practised in this prose.
4. **decimals**: "can be written over 10, 100, 1000" says "over" where the
   syllabus says "with a denominator of".
5. **decimals**: the 0.999… argument is now short steps about cut-off copies.
   The conclusion and the algebra are the same; the formal limit is not named.
6. **fraction-ops**: the objective no longer says "positive proper fractions".
   A proper fraction is positive here, and the counter-case is still stated.
7. **fraction-ops**: the old sentence about scaling the part size and the count
   together is now shown as worked numbers ("four times smaller, four times as
   many") rather than named as scaling.
8. **factors-primes**: the uniqueness argument keeps the contradiction but drops
   "multiset of prime factors" and "no common factor".
9. **factors-primes**: the identity HCF × LCM = product is stated and its limits
   are stated, but the reasoning is four short sentences rather than one formal
   one.
10. **percentages**: "a percentage above one hundred" is now "above 100". Same
    meaning, plainer notation.
11. **photosynthesis**: "a plant is not a solar panel" stays, against the
    no-metaphor rule. It carries the point that respiration continues in light,
    and deleting it needs a replacement sentence, not a deletion.

## Judging this before scaling

Read `fractions-new.md` beside `fractions-old.md` first. The test is whether a
weak reader can finish one paragraph without a lookup, and whether anything true
was lost. The same pass then ran on five more. It is text work, not engineering,
and the audio renderer re-renders only the frames whose words changed.
