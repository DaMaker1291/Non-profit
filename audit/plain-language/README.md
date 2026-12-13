# Plain language, on two lessons

Two lessons rewritten for a 12-year-old reading English as a second language:
`fractions` (maths) and `photosynthesis` (biology). This folder holds both texts
before and after, so the change can be judged line by line.

Files:

- `fractions-old.md`, `fractions-new.md`
- `photosynthesis-old.md`, `photosynthesis-new.md`

Each file is the learner-facing prose exactly as the lesson page renders it,
read straight from the lesson object (old = `git show HEAD`, new = the working
tree). Layout, figures, the nine-step structure and every check answer are
unchanged.

## Measured

| | before | after |
|---|---|---|
| Fractions, sentences | 99 | 179 |
| Fractions, over 12 words | 67 | 10 |
| Fractions, longest sentence | 38 words | 15 words |
| Photosynthesis, sentences | 102 | 191 |
| Photosynthesis, over 12 words | 66 | 10 |
| Photosynthesis, longest sentence | 38 words | 15 words |

The sentence count roughly doubles because long sentences were split, not
because content was added. Ten sentences in each new lesson are still over 12
words: they are the worked-example prompts and a few definition sentences, and
the longest is 15 words. None is over 15.

Knowledge terms were checked before and after: no term present in the old text is
missing from the new one. Fractions keeps *denominator*, *equivalent*, *common
denominator*, *number line*. Photosynthesis keeps *chlorophyll*, *chloroplast*,
*stomata*, *palisade*, *glucose*, *starch*, *cellulose*, *amino acid*, *xylem*,
*limiting factor*, *compensation point*, *denature*, *optimum*, *diffusion*.

## What was not rewritten

- The check questions, their answers and marking, the hints, and the practice
  feedback. The brief was to keep the checks; those strings are also the closest
  thing this lesson has to an exam surface, and changing them is a content review,
  not a plain-language pass.
- The genome title and blurb of each concept, the figures, and their numbers.
- The plan in `lib/lesson-plans.ts`, except the two fields that still render on
  these pages: `usedFor` and the figure caption.

## Where plain language cost precision

Recorded here rather than hidden:

1. **Fractions: "denominator".** The teaching text now says "bottom number"
   almost everywhere. The word *denominator* still appears in the practice and
   check text, so a learner meets it, but the lesson no longer introduces it as
   a named term. Exam wording uses it. A future pass should name it once, in
   plain words, at the first use.
2. **Fractions: "two integers" became "two numbers".** The old text said a rule
   about two integers written above and below a line. The new text says two
   numbers on a line. Nothing in the lesson depends on the word *integer*, but
   the distinction is now less exact.
3. **Photosynthesis: respiration is described as releasing energy from glucose.**
   The old trap text added that it happens in a "controlled series of reactions".
   That detail is dropped from the trap. It is correct in the explanation's
   sense of a living cell, but a learner will not read that respiration is
   enzyme-controlled and stepwise here. The enzymes idea is introduced in the
   temperature paragraph, so the omission is partial, not total.
4. **Photosynthesis: "oxygen comes from water, not from carbon dioxide".** The
   new text says the oxygen comes from splitting water. The contrast with carbon
   dioxide is no longer spelled out in the same sentence.
5. **Photosynthesis: "a plant is not a solar panel"** was kept as an image,
   although the brief asked to avoid metaphor. It is one sentence, it carries the
   lesson's point about respiration continuing in light, and removing it would
   need a replacement sentence rather than a deletion. Flagged as a deliberate
   exception.

## Judging this before scaling

Read `fractions-new.md` beside `fractions-old.md` first. The test is whether a
weak reader can finish one paragraph without a lookup, and whether anything true
was lost. If the answer is yes on both, the same pass can be run on the other
22 lessons: it is text work, not engineering, and the audio renderer re-renders
only the frames whose words changed.
