# Lesson audio audit — Batch 41

Measured with ffmpeg only, against local files. Generated 2026-12-15T18:19:46.727Z. No sound was played out loud on this Mac.

## The honest paragraph

**No human has heard this audio yet.** Every number below is an objective measurement of the decoded audio (ffmpeg EBU R128 loudness and true peak, sample-level clipping, silence detection, duration and script word count). Measurements show the files are within the stated limits; they do not show that the synthetic voice is pleasant, intelligible to a weak English listener, or acceptable to a teacher. That judgement still needs a person.

To re-render and re-measure one lesson after a human says the voice is wrong or right, run one command:

```bash
npm run audio:recheck -- --concept=<concept-id>
```

For example: `npm run audio:recheck -- --concept=fractions`. It uses the same voice (`piper en_GB-cori-high`), the same EBU R128 loudness normalisation, the fixed edge trimming and the same audit, and prints that lesson's before/after numbers.

## Scope and granularity

The 136 lessons are stored as 2,966 per-frame clips (2,977 `.m4a` files including 6 chemistry placement and 5 marked-check instruction clips). A learner hears a lesson's frames in order, so the 136 lesson rows below measure the concatenated lesson audio; the per-frame appendix (`audit/lesson-audio-files.csv`) records every clip's own numbers. The rules are applied to the 136 lesson units; per-frame clips are short fragments and are checked for loudness, true peak, clipping, gaps and padding, not for fragment-level words per minute.

Rules: WPM 120–145 · loudness -16 LUFS ±1 LU · true peak < -1.5 dBFS · internal gap ≤ 0.5 s · start/end padding ≤ 0.2 s · 0 clipped samples.

## Result

- **136 / 136 lesson audio units pass every rule.**
- **2966 / 2966 lesson frame clips** pass loudness, true peak, clipping, gap and padding when measured individually (per-frame pacing is not a rule; the 136 lesson units carry the WPM rule).
- Supporting clips (placement + marked-check): **11 / 11** pass every rule.
- Before this batch: **0 / 136** lesson units passed every rule.
- Drift check: **2966 / 2966** lesson frames have the same numbers in the page caption/notation and the spoken script, in the same order; **0** unexpected dropped words; **0** raw HTML tags read aloud. 53 computing code-listing frames are shown on screen and intentionally not read aloud (their caption is read).

## Worst lesson by each number

| Number | After (worst lesson) | Value | Before (worst lesson) | Value |
| --- | --- | --- | --- | --- |
| lowest WPM | physics/astrophysics | 133.85 | maths/financial-maths | 123.15 |
| highest WPM | maths/order-ops | 134.26 | maths/loci-constructions | 170.74 |
| lowest loudness | maths/decimals | -16.50 LUFS | maths/division | -16.30 LUFS |
| highest loudness | maths/fractions | -16.00 LUFS | maths/surds | -15.90 LUFS |
| highest true peak | chemistry/equations-stoich | -1.70 dBFS | physics/radioactivity | 3.30 dBFS |
| longest internal gap | maths/fractions | 0.42 s | maths/polynomials | 1.81 s |
| longest start padding | maths/loci-constructions | 0.10 s | maths/indices-intro | 0.06 s |
| longest end padding | computing/recursion | 0.15 s | maths/scatter-correlation | 0.50 s |
| most clipped samples | maths/place-value | 0.00 | maths/data-charts | 144.00 |

## Worst individual clip by each number (all 2,977 files)

These are the worst single `.m4a` clips. Per-clip WPM is not a rule because a frame is a short fragment; the 136 lesson units above carry the WPM rule.

| Number | Worst clip | Value |
| --- | --- | --- |
| lowest loudness | maths/simultaneous/trap-fix | -17.00 LUFS |
| highest loudness | maths/fraction-ops/idea-4 | -15.30 LUFS |
| highest true peak | chemistry/equations-stoich/see-3 | -1.70 dBFS |
| longest internal gap | computing/instructions/marked-check | 0.43 s |
| longest start padding | computing/instructions/marked-check | 0.12 s |
| longest end padding | maths/fractions/example-2-2 | 0.17 s |
| most clipped samples | maths/place-value/start | 0.00 |

## Before and after — all 136 lesson units

| Lesson | Before pass | Before WPM | Before LUFS | Before TP | Before gap | Before pad (start/end) | Before clipped | After WPM | After LUFS | After TP | After gap | After pad (start/end) | After clipped | After pass |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| biology/biodiversity | wpm, truePeak, gap, padding | 157.4 | -16.20 | -0.10 | 0.52 | 0.00 / 0.45 | 0 | 134.1 | -16.30 | -3.20 | 0.35 | 0.09 / 0.13 | 0 | PASS |
| biology/breathing-gas | wpm, truePeak, gap, padding, clipping | 151.0 | -16.10 | 2.60 | 0.52 | 0.00 / 0.35 | 56 | 134.1 | -16.30 | -1.90 | 0.32 | 0.07 / 0.12 | 0 | PASS |
| biology/cells | wpm, truePeak, gap, padding, clipping | 152.5 | -16.10 | 1.50 | 0.51 | 0.00 / 0.33 | 17 | 134.2 | -16.30 | -2.90 | 0.34 | 0.06 / 0.14 | 0 | PASS |
| biology/circulation | wpm, truePeak, gap, padding, clipping | 153.5 | -16.10 | 1.00 | 0.51 | 0.00 / 0.39 | 21 | 134.1 | -16.40 | -2.40 | 0.33 | 0.08 / 0.14 | 0 | PASS |
| biology/diffusion | wpm, truePeak, gap, padding | 153.9 | -16.00 | 0.00 | 0.52 | 0.00 / 0.33 | 0 | 134.1 | -16.30 | -1.80 | 0.34 | 0.08 / 0.14 | 0 | PASS |
| biology/digestion | wpm, truePeak, gap, padding, clipping | 146.7 | -16.20 | 0.10 | 0.58 | 0.00 / 0.33 | 2 | 134.1 | -16.30 | -1.90 | 0.32 | 0.07 / 0.10 | 0 | PASS |
| biology/ecosystems | wpm, truePeak, gap, padding, clipping | 149.5 | -16.30 | 1.90 | 0.50 | 0.00 / 0.34 | 60 | 134.1 | -16.30 | -3.10 | 0.33 | 0.07 / 0.14 | 0 | PASS |
| biology/enzymes | wpm, truePeak, padding, clipping | 159.1 | -16.10 | 2.20 | 0.50 | 0.00 / 0.34 | 45 | 134.1 | -16.30 | -2.30 | 0.35 | 0.05 / 0.12 | 0 | PASS |
| biology/evolution | wpm, truePeak, gap, padding, clipping | 150.7 | -16.10 | 0.90 | 0.54 | 0.00 / 0.32 | 7 | 134.1 | -16.30 | -3.00 | 0.32 | 0.10 / 0.14 | 0 | PASS |
| biology/genetics | wpm, truePeak, gap, padding, clipping | 155.5 | -16.00 | 1.30 | 0.60 | 0.00 / 0.34 | 22 | 134.1 | -16.30 | -2.80 | 0.34 | 0.07 / 0.13 | 0 | PASS |
| biology/hormones | wpm, truePeak, gap, padding, clipping | 152.5 | -16.00 | 0.60 | 0.52 | 0.00 / 0.43 | 5 | 134.1 | -16.30 | -1.90 | 0.34 | 0.05 / 0.09 | 0 | PASS |
| biology/immune-health | truePeak, gap, padding, clipping | 139.4 | -16.10 | 1.20 | 1.28 | 0.00 / 0.37 | 8 | 134.1 | -16.50 | -2.00 | 0.31 | 0.06 / 0.12 | 0 | PASS |
| biology/microscopy | truePeak, gap, padding, clipping | 132.2 | -16.10 | 2.20 | 0.52 | 0.00 / 0.34 | 24 | 133.9 | -16.30 | -2.40 | 0.28 | 0.08 / 0.13 | 0 | PASS |
| biology/nervous-system | wpm, truePeak, padding, clipping | 153.1 | -16.00 | 1.30 | 0.50 | 0.00 / 0.30 | 24 | 134.1 | -16.30 | -2.10 | 0.34 | 0.07 / 0.12 | 0 | PASS |
| biology/photosynthesis | truePeak, gap, padding, clipping | 136.2 | -16.10 | 1.10 | 0.53 | 0.00 / 0.34 | 10 | 134.1 | -16.40 | -2.50 | 0.31 | 0.06 / 0.11 | 0 | PASS |
| biology/respiration | wpm, truePeak, gap, padding | 149.0 | -16.10 | -0.20 | 0.54 | 0.00 / 0.44 | 0 | 134.1 | -16.30 | -2.30 | 0.33 | 0.09 / 0.12 | 0 | PASS |
| chemistry/acids-bases | wpm, truePeak, gap, padding, clipping | 154.8 | -16.00 | 1.80 | 1.30 | 0.00 / 0.32 | 49 | 134.1 | -16.30 | -3.30 | 0.34 | 0.07 / 0.13 | 0 | PASS |
| chemistry/analysis-tests | wpm, truePeak, gap, padding, clipping | 147.9 | -15.90 | 2.70 | 0.52 | 0.00 / 0.43 | 44 | 134.1 | -16.30 | -2.80 | 0.32 | 0.00 / 0.10 | 0 | PASS |
| chemistry/atoms-elements | wpm, truePeak, gap, padding, clipping | 156.2 | -16.00 | 0.80 | 0.55 | 0.00 / 0.42 | 15 | 134.1 | -16.30 | -2.20 | 0.34 | 0.07 / 0.11 | 0 | PASS |
| chemistry/compounds-mixtures | wpm, truePeak, padding, clipping | 158.4 | -16.00 | 0.60 | 0.46 | 0.00 / 0.30 | 8 | 134.1 | -16.30 | -2.80 | 0.35 | 0.06 / 0.13 | 0 | PASS |
| chemistry/covalent-bonding | wpm, truePeak, gap, padding, clipping | 163.5 | -16.20 | 0.70 | 0.87 | 0.00 / 0.33 | 8 | 134.1 | -16.30 | -2.60 | 0.36 | 0.08 / 0.12 | 0 | PASS |
| chemistry/electrolysis | wpm, truePeak, gap, padding, clipping | 155.3 | -16.10 | 0.60 | 0.52 | 0.00 / 0.30 | 5 | 134.1 | -16.30 | -1.90 | 0.33 | 0.09 / 0.12 | 0 | PASS |
| chemistry/electron-shells | wpm, truePeak, gap, padding, clipping | 154.1 | -16.10 | 0.50 | 1.14 | 0.00 / 0.40 | 5 | 134.1 | -16.30 | -3.00 | 0.34 | 0.06 / 0.12 | 0 | PASS |
| chemistry/energy-changes | truePeak, gap, padding, clipping | 135.4 | -16.00 | 1.10 | 0.54 | 0.00 / 0.33 | 19 | 133.9 | -16.40 | -2.20 | 0.30 | 0.07 / 0.12 | 0 | PASS |
| chemistry/equations-stoich | wpm, truePeak, gap, padding, clipping | 153.9 | -16.10 | 1.90 | 0.51 | 0.00 / 0.41 | 18 | 134.2 | -16.30 | -1.70 | 0.34 | 0.07 / 0.14 | 0 | PASS |
| chemistry/equilibria | truePeak, gap, padding, clipping | 143.2 | -16.20 | 0.30 | 1.04 | 0.00 / 0.33 | 1 | 134.1 | -16.30 | -3.10 | 0.31 | 0.00 / 0.13 | 0 | PASS |
| chemistry/ionic-bonding | wpm, truePeak, gap, padding, clipping | 153.6 | -16.20 | 0.90 | 0.52 | 0.00 / 0.32 | 13 | 134.1 | -16.30 | -2.30 | 0.34 | 0.07 / 0.11 | 0 | PASS |
| chemistry/metallic-bonding | wpm, truePeak, gap, padding, clipping | 148.7 | -16.30 | 1.10 | 0.50 | 0.00 / 0.40 | 21 | 134.1 | -16.30 | -2.10 | 0.32 | 0.07 / 0.10 | 0 | PASS |
| chemistry/moles-calcs | truePeak, gap, padding, clipping | 142.3 | -16.00 | 0.60 | 0.86 | 0.00 / 0.34 | 6 | 134.1 | -16.40 | -2.10 | 0.31 | 0.08 / 0.10 | 0 | PASS |
| chemistry/organic-intro | wpm, truePeak, gap, padding, clipping | 157.4 | -16.10 | 0.80 | 0.53 | 0.00 / 0.34 | 21 | 134.2 | -16.30 | -2.50 | 0.34 | 0.08 / 0.11 | 0 | PASS |
| chemistry/periodic-table | wpm, truePeak, padding, clipping | 160.5 | -16.20 | 0.70 | 0.50 | 0.00 / 0.34 | 10 | 134.0 | -16.00 | -2.40 | 0.24 | 0.07 / 0.10 | 0 | PASS |
| chemistry/rates-reaction | truePeak, gap, padding, clipping | 142.4 | -16.20 | 0.10 | 0.99 | 0.00 / 0.44 | 1 | 134.0 | -16.30 | -1.90 | 0.31 | 0.08 / 0.11 | 0 | PASS |
| computing/ai-basics | wpm, truePeak, padding, clipping | 150.9 | -16.10 | 1.10 | 0.47 | 0.00 / 0.33 | 34 | 134.1 | -16.40 | -2.50 | 0.33 | 0.07 / 0.15 | 0 | PASS |
| computing/algorithms-search | wpm, truePeak, padding, clipping | 157.5 | -16.00 | 2.20 | 0.48 | 0.00 / 0.39 | 32 | 134.2 | -16.30 | -2.90 | 0.36 | 0.09 / 0.11 | 0 | PASS |
| computing/algorithms-sort | wpm, truePeak, padding, clipping | 148.4 | -16.20 | 2.70 | 0.49 | 0.00 / 0.33 | 38 | 134.1 | -16.40 | -3.30 | 0.32 | 0.07 / 0.10 | 0 | PASS |
| computing/binary-data | truePeak, gap, padding, clipping | 140.8 | -16.10 | 0.10 | 0.53 | 0.00 / 0.38 | 2 | 134.0 | -16.30 | -3.00 | 0.30 | 0.07 / 0.11 | 0 | PASS |
| computing/complexity | wpm, truePeak, gap, padding, clipping | 165.6 | -16.00 | 2.00 | 0.52 | 0.00 / 0.34 | 29 | 134.2 | -16.40 | -3.30 | 0.37 | 0.06 / 0.13 | 0 | PASS |
| computing/conditionals | wpm, truePeak, gap, padding, clipping | 149.4 | -16.10 | 0.70 | 0.52 | 0.00 / 0.47 | 13 | 134.1 | -16.30 | -2.00 | 0.33 | 0.07 / 0.11 | 0 | PASS |
| computing/cybersecurity | wpm, truePeak, gap, padding | 161.4 | -16.10 | -0.60 | 0.52 | 0.00 / 0.38 | 0 | 134.1 | -16.40 | -2.30 | 0.35 | 0.07 / 0.10 | 0 | PASS |
| computing/databases-sql | wpm, truePeak, gap, padding, clipping | 156.4 | -15.90 | 0.70 | 0.52 | 0.00 / 0.50 | 4 | 134.3 | -16.40 | -2.90 | 0.34 | 0.07 / 0.12 | 0 | PASS |
| computing/dictionaries | wpm, truePeak, gap, padding, clipping | 154.1 | -16.10 | 1.00 | 0.52 | 0.00 / 0.42 | 15 | 134.1 | -16.40 | -3.20 | 0.35 | 0.06 / 0.13 | 0 | PASS |
| computing/functions-code | wpm, truePeak, gap, padding, clipping | 155.0 | -16.00 | 0.40 | 0.50 | 0.00 / 0.48 | 2 | 134.2 | -16.30 | -2.90 | 0.35 | 0.09 / 0.10 | 0 | PASS |
| computing/lists-arrays | wpm, truePeak, gap, padding, clipping | 148.9 | -15.90 | 1.90 | 0.51 | 0.00 / 0.33 | 31 | 134.2 | -16.30 | -1.80 | 0.33 | 0.07 / 0.11 | 0 | PASS |
| computing/loops | wpm, truePeak, gap, padding, clipping | 159.6 | -16.00 | 2.60 | 0.52 | 0.00 / 0.33 | 60 | 134.2 | -16.30 | -3.20 | 0.35 | 0.06 / 0.13 | 0 | PASS |
| computing/networks | wpm, truePeak, padding, clipping | 153.4 | -16.00 | 1.30 | 0.50 | 0.00 / 0.33 | 17 | 134.2 | -16.40 | -2.90 | 0.35 | 0.09 / 0.14 | 0 | PASS |
| computing/recursion | wpm, truePeak, gap, padding, clipping | 154.6 | -16.10 | 2.00 | 1.15 | 0.00 / 0.35 | 32 | 134.2 | -16.40 | -3.60 | 0.34 | 0.07 / 0.15 | 0 | PASS |
| computing/statistics-data | wpm, truePeak, gap, padding, clipping | 160.0 | -16.10 | 2.60 | 0.52 | 0.00 / 0.34 | 56 | 134.1 | -16.30 | -1.80 | 0.34 | 0.07 / 0.13 | 0 | PASS |
| computing/variables | wpm, truePeak, gap, padding, clipping | 158.5 | -16.20 | 0.90 | 0.51 | 0.00 / 0.30 | 18 | 134.2 | -16.40 | -3.20 | 0.34 | 0.07 / 0.14 | 0 | PASS |
| computing/web-stack | wpm, truePeak, gap, padding, clipping | 152.7 | -16.00 | 1.30 | 0.51 | 0.00 / 0.34 | 29 | 134.2 | -16.40 | -3.30 | 0.34 | 0.07 / 0.12 | 0 | PASS |
| computing/what-is-code | wpm, truePeak, padding | 162.8 | -16.20 | -0.30 | 0.49 | 0.00 / 0.33 | 0 | 134.2 | -16.40 | -3.00 | 0.36 | 0.09 / 0.12 | 0 | PASS |
| maths/addition | wpm, truePeak, gap, padding | 155.6 | -16.20 | -0.30 | 0.51 | 0.00 / 0.31 | 0 | 134.2 | -16.30 | -2.70 | 0.34 | 0.05 / 0.12 | 0 | PASS |
| maths/algebra-expand | wpm, truePeak, gap, padding, clipping | 148.1 | -16.10 | 0.60 | 0.52 | 0.00 / 0.32 | 6 | 134.2 | -16.40 | -2.70 | 0.32 | 0.07 / 0.11 | 0 | PASS |
| maths/algebra-expressions | truePeak, gap, padding, clipping | 139.2 | -16.10 | 0.20 | 0.53 | 0.00 / 0.34 | 1 | 134.1 | -16.40 | -2.60 | 0.31 | 0.06 / 0.10 | 0 | PASS |
| maths/algebraic-fractions | truePeak, gap, padding, clipping | 144.6 | -16.30 | 0.70 | 1.55 | 0.00 / 0.37 | 13 | 134.1 | -16.40 | -2.80 | 0.32 | 0.06 / 0.12 | 0 | PASS |
| maths/angles-lines | truePeak, gap, padding | 130.2 | -16.30 | 0.00 | 0.92 | 0.00 / 0.34 | 0 | 134.0 | -16.40 | -3.20 | 0.27 | 0.05 / 0.09 | 0 | PASS |
| maths/area-perimeter | truePeak, gap, padding, clipping | 139.6 | -16.20 | 1.80 | 0.61 | 0.00 / 0.32 | 7 | 134.0 | -16.40 | -2.00 | 0.31 | 0.07 / 0.10 | 0 | PASS |
| maths/averages | truePeak, gap, padding, clipping | 140.6 | -16.30 | 1.40 | 0.65 | 0.00 / 0.32 | 3 | 134.1 | -16.30 | -2.70 | 0.31 | 0.00 / 0.13 | 0 | PASS |
| maths/bearings | truePeak, gap, padding, clipping | 144.8 | -16.10 | 2.20 | 0.51 | 0.00 / 0.39 | 25 | 134.0 | -16.40 | -2.50 | 0.32 | 0.07 / 0.12 | 0 | PASS |
| maths/binomial | wpm, truePeak, gap, padding, clipping | 152.6 | -16.00 | 0.90 | 1.32 | 0.00 / 0.46 | 18 | 134.1 | -16.40 | -3.00 | 0.34 | 0.08 / 0.13 | 0 | PASS |
| maths/bounds | truePeak, gap, padding, clipping | 142.0 | -16.20 | 1.00 | 0.50 | 0.00 / 0.34 | 26 | 134.0 | -16.40 | -2.10 | 0.30 | 0.00 / 0.11 | 0 | PASS |
| maths/calculus-diff | truePeak, gap, padding | 137.9 | -16.00 | -0.10 | 0.54 | 0.00 / 0.33 | 0 | 134.0 | -16.40 | -2.80 | 0.28 | 0.07 / 0.11 | 0 | PASS |
| maths/calculus-int | wpm, truePeak, gap, padding, clipping | 146.3 | -16.00 | 2.20 | 1.06 | 0.00 / 0.38 | 98 | 134.1 | -16.30 | -2.60 | 0.31 | 0.06 / 0.10 | 0 | PASS |
| maths/circle-area-arc | truePeak, gap, padding | 135.7 | -16.20 | -0.30 | 0.69 | 0.00 / 0.30 | 0 | 134.0 | -16.40 | -2.10 | 0.30 | 0.07 / 0.10 | 0 | PASS |
| maths/circle-geometry-adv | truePeak, gap, padding, clipping | 143.8 | -16.00 | 1.50 | 1.54 | 0.00 / 0.34 | 12 | 134.1 | -16.40 | -2.80 | 0.32 | 0.09 / 0.12 | 0 | PASS |
| maths/circle-theorems | wpm, truePeak, gap, padding, clipping | 155.4 | -16.10 | 0.30 | 0.89 | 0.00 / 0.33 | 4 | 134.2 | -16.30 | -2.70 | 0.34 | 0.07 / 0.11 | 0 | PASS |
| maths/completing-square | wpm, truePeak, gap, padding, clipping | 154.4 | -16.20 | 0.60 | 0.51 | 0.00 / 0.33 | 4 | 134.2 | -16.40 | -2.30 | 0.34 | 0.06 / 0.13 | 0 | PASS |
| maths/coordinates | truePeak, padding, clipping | 141.2 | -16.20 | 2.20 | 0.49 | 0.00 / 0.34 | 29 | 134.0 | -16.50 | -3.20 | 0.31 | 0.07 / 0.12 | 0 | PASS |
| maths/data-charts | wpm, truePeak, gap, padding, clipping | 153.0 | -16.10 | 3.00 | 0.51 | 0.00 / 0.39 | 144 | 134.2 | -16.40 | -2.70 | 0.33 | 0.07 / 0.11 | 0 | PASS |
| maths/decimals | truePeak, gap, padding, clipping | 136.6 | -16.10 | 3.20 | 0.85 | 0.00 / 0.43 | 68 | 134.0 | -16.50 | -2.20 | 0.31 | 0.06 / 0.10 | 0 | PASS |
| maths/division | truePeak, gap, padding, clipping | 141.0 | -16.30 | 0.50 | 0.52 | 0.00 / 0.33 | 7 | 134.2 | -16.40 | -2.20 | 0.31 | 0.07 / 0.10 | 0 | PASS |
| maths/factors-primes | truePeak, gap, padding, clipping | 140.8 | -16.00 | 0.60 | 1.50 | 0.00 / 0.30 | 26 | 134.1 | -16.40 | -2.90 | 0.32 | 0.06 / 0.10 | 0 | PASS |
| maths/financial-maths | truePeak, gap, padding, clipping | 123.2 | -16.30 | 1.30 | 0.59 | 0.00 / 0.47 | 9 | 134.1 | -16.40 | -2.00 | 0.25 | 0.07 / 0.10 | 0 | PASS |
| maths/fraction-ops | truePeak, gap, padding, clipping | 135.5 | -16.10 | 0.10 | 0.51 | 0.00 / 0.33 | 1 | 134.1 | -16.00 | -1.80 | 0.40 | 0.06 / 0.12 | 0 | PASS |
| maths/fractions | truePeak, gap, padding, clipping | 143.8 | -16.00 | 1.80 | 0.81 | 0.05 / 0.32 | 31 | 134.2 | -16.00 | -1.80 | 0.42 | 0.00 / 0.12 | 0 | PASS |
| maths/functions | wpm, truePeak, gap, padding, clipping | 147.5 | -16.10 | 0.70 | 0.78 | 0.00 / 0.37 | 7 | 134.1 | -16.40 | -3.30 | 0.32 | 0.07 / 0.10 | 0 | PASS |
| maths/growth-decay | truePeak, gap, padding, clipping | 130.7 | -16.20 | 1.60 | 0.52 | 0.00 / 0.33 | 22 | 134.0 | -16.40 | -2.50 | 0.28 | 0.00 / 0.10 | 0 | PASS |
| maths/indices-intro | wpm, truePeak, gap, padding | 160.5 | -16.10 | -0.30 | 0.66 | 0.06 / 0.44 | 0 | 134.2 | -16.30 | -2.00 | 0.36 | 0.00 / 0.14 | 0 | PASS |
| maths/inequalities | wpm, truePeak, gap, padding, clipping | 166.7 | -16.10 | 1.50 | 0.51 | 0.00 / 0.33 | 22 | 134.2 | -16.30 | -2.70 | 0.37 | 0.08 / 0.14 | 0 | PASS |
| maths/iteration | truePeak, gap, padding, clipping | 130.9 | -16.20 | 1.20 | 0.51 | 0.00 / 0.34 | 3 | 133.9 | -16.30 | -2.70 | 0.27 | 0.06 / 0.11 | 0 | PASS |
| maths/kinematics | wpm, truePeak, gap, padding, clipping | 149.7 | -16.00 | 0.40 | 1.22 | 0.00 / 0.32 | 5 | 134.1 | -16.30 | -2.10 | 0.30 | 0.07 / 0.11 | 0 | PASS |
| maths/linear-equations | wpm, truePeak, gap, padding, clipping | 148.1 | -16.20 | 1.50 | 0.84 | 0.00 / 0.44 | 32 | 134.2 | -16.30 | -3.20 | 0.33 | 0.08 / 0.10 | 0 | PASS |
| maths/loci-constructions | wpm, truePeak, gap, padding, clipping | 170.7 | -16.00 | 0.90 | 0.53 | 0.00 / 0.35 | 6 | 134.2 | -16.30 | -3.00 | 0.38 | 0.10 / 0.12 | 0 | PASS |
| maths/logic-maths | wpm, truePeak, gap, padding, clipping | 153.0 | -16.10 | 1.00 | 0.52 | 0.00 / 0.30 | 15 | 134.2 | -16.40 | -3.20 | 0.33 | 0.07 / 0.12 | 0 | PASS |
| maths/logs | truePeak, gap, padding, clipping | 144.9 | -16.00 | 1.70 | 1.06 | 0.00 / 0.40 | 24 | 134.1 | -16.30 | -3.30 | 0.33 | 0.07 / 0.14 | 0 | PASS |
| maths/matrices-intro | wpm, truePeak, padding, clipping | 149.2 | -16.10 | 0.60 | 0.50 | 0.00 / 0.31 | 16 | 134.1 | -16.30 | -2.80 | 0.33 | 0.07 / 0.11 | 0 | PASS |
| maths/mixture-problems | truePeak, gap, padding | 143.2 | -16.00 | 0.00 | 1.38 | 0.00 / 0.45 | 0 | 134.1 | -16.40 | -2.30 | 0.32 | 0.07 / 0.11 | 0 | PASS |
| maths/multiplication | truePeak, gap, padding | 134.3 | -16.10 | 0.30 | 1.49 | 0.00 / 0.34 | 0 | 134.0 | -16.40 | -3.60 | 0.30 | 0.06 / 0.11 | 0 | PASS |
| maths/negatives | wpm, truePeak, gap, padding, clipping | 156.6 | -16.10 | 2.90 | 1.62 | 0.00 / 0.39 | 48 | 134.2 | -16.30 | -2.70 | 0.34 | 0.07 / 0.14 | 0 | PASS |
| maths/number-bases | wpm, truePeak, padding | 150.1 | -16.30 | 0.00 | 0.47 | 0.00 / 0.34 | 0 | 134.2 | -16.30 | -3.00 | 0.34 | 0.08 / 0.12 | 0 | PASS |
| maths/order-ops | wpm, truePeak, gap, padding, clipping | 146.6 | -16.00 | 0.80 | 1.46 | 0.00 / 0.31 | 3 | 134.3 | -16.40 | -2.30 | 0.33 | 0.05 / 0.12 | 0 | PASS |
| maths/percentages | wpm, truePeak, gap, padding, clipping | 145.8 | -16.00 | 1.50 | 0.54 | 0.00 / 0.37 | 16 | 134.1 | -16.40 | -2.60 | 0.33 | 0.07 / 0.14 | 0 | PASS |
| maths/place-value | wpm, truePeak, padding, clipping | 153.7 | -16.20 | 0.20 | 0.50 | 0.00 / 0.47 | 3 | 134.2 | -16.40 | -3.70 | 0.34 | 0.08 / 0.11 | 0 | PASS |
| maths/polynomials | wpm, truePeak, gap, padding, clipping | 149.0 | -16.20 | 0.40 | 1.81 | 0.00 / 0.39 | 2 | 134.1 | -16.40 | -3.10 | 0.33 | 0.07 / 0.12 | 0 | PASS |
| maths/probability-basics | truePeak, gap, padding, clipping | 143.2 | -16.00 | 0.60 | 0.53 | 0.00 / 0.49 | 2 | 134.0 | -16.30 | -2.10 | 0.31 | 0.07 / 0.12 | 0 | PASS |
| maths/proof | wpm, truePeak, padding, clipping | 165.9 | -16.20 | 0.70 | 0.48 | 0.00 / 0.42 | 7 | 134.2 | -16.30 | -2.20 | 0.36 | 0.07 / 0.14 | 0 | PASS |
| maths/proportion | truePeak, gap, padding, clipping | 143.3 | -16.10 | 1.80 | 0.50 | 0.00 / 0.34 | 25 | 134.2 | -16.40 | -3.00 | 0.31 | 0.07 / 0.12 | 0 | PASS |
| maths/proportional-graphs | truePeak, gap, padding | 142.5 | -16.10 | -0.10 | 0.67 | 0.00 / 0.44 | 0 | 134.0 | -16.40 | -2.90 | 0.30 | 0.06 / 0.09 | 0 | PASS |
| maths/pythagoras | wpm, truePeak, gap, padding, clipping | 155.1 | -16.30 | 0.50 | 0.51 | 0.00 / 0.44 | 5 | 134.1 | -16.30 | -2.60 | 0.34 | 0.07 / 0.14 | 0 | PASS |
| maths/quadratic-graphs | wpm, truePeak, gap, padding, clipping | 151.3 | -16.20 | 2.70 | 0.63 | 0.00 / 0.47 | 74 | 134.2 | -16.30 | -2.90 | 0.33 | 0.07 / 0.11 | 0 | PASS |
| maths/quadratics | wpm, truePeak, gap, padding, clipping | 150.2 | -16.10 | 0.70 | 0.95 | 0.00 / 0.43 | 5 | 134.1 | -16.40 | -1.80 | 0.34 | 0.00 / 0.12 | 0 | PASS |
| maths/ratio | wpm, truePeak, gap, padding, clipping | 159.7 | -16.20 | 2.40 | 0.50 | 0.00 / 0.31 | 31 | 134.2 | -16.40 | -1.90 | 0.35 | 0.08 / 0.11 | 0 | PASS |
| maths/rounding | wpm, truePeak, padding, clipping | 149.4 | -16.10 | 0.50 | 0.49 | 0.00 / 0.42 | 2 | 134.1 | -16.40 | -2.50 | 0.32 | 0.08 / 0.13 | 0 | PASS |
| maths/scatter-correlation | truePeak, gap, padding, clipping | 143.3 | -16.10 | 0.10 | 0.56 | 0.00 / 0.50 | 2 | 134.1 | -16.40 | -2.30 | 0.31 | 0.07 / 0.09 | 0 | PASS |
| maths/sequences | truePeak, gap, padding | 144.5 | -16.00 | -0.50 | 1.51 | 0.00 / 0.31 | 0 | 134.1 | -16.40 | -3.40 | 0.32 | 0.07 / 0.11 | 0 | PASS |
| maths/sets-venn | wpm, truePeak, gap, padding, clipping | 148.0 | -16.20 | 1.20 | 0.88 | 0.00 / 0.46 | 5 | 134.1 | -16.40 | -3.30 | 0.33 | 0.06 / 0.15 | 0 | PASS |
| maths/sim-equations-quad | wpm, truePeak, gap, padding, clipping | 145.9 | -16.10 | 0.80 | 0.54 | 0.00 / 0.39 | 2 | 134.1 | -16.30 | -1.80 | 0.31 | 0.07 / 0.10 | 0 | PASS |
| maths/simultaneous | truePeak, gap, padding, clipping | 136.5 | -16.30 | 1.80 | 0.65 | 0.00 / 0.33 | 10 | 134.0 | -16.40 | -3.40 | 0.29 | 0.06 / 0.08 | 0 | PASS |
| maths/standard-form | truePeak, gap, padding, clipping | 130.7 | -16.00 | 1.30 | 0.56 | 0.00 / 0.44 | 7 | 134.1 | -16.30 | -2.50 | 0.27 | 0.07 / 0.09 | 0 | PASS |
| maths/straight-lines | wpm, truePeak, padding, clipping | 154.8 | -16.30 | 1.50 | 0.50 | 0.00 / 0.33 | 14 | 134.2 | -16.40 | -1.90 | 0.35 | 0.09 / 0.11 | 0 | PASS |
| maths/subtraction | wpm, truePeak, padding, clipping | 147.8 | -16.10 | 0.20 | 0.50 | 0.00 / 0.33 | 1 | 134.2 | -16.30 | -2.90 | 0.32 | 0.07 / 0.09 | 0 | PASS |
| maths/surds | truePeak, gap, padding, clipping | 126.9 | -15.90 | 1.40 | 0.52 | 0.00 / 0.30 | 14 | 134.0 | -16.40 | -1.90 | 0.26 | 0.06 / 0.11 | 0 | PASS |
| maths/transformations | wpm, truePeak, padding, clipping | 151.6 | -16.10 | 0.80 | 0.50 | 0.00 / 0.44 | 8 | 134.2 | -16.30 | -2.90 | 0.34 | 0.09 / 0.13 | 0 | PASS |
| maths/tree-diagrams | truePeak, gap, padding, clipping | 134.4 | -16.10 | 1.30 | 0.51 | 0.00 / 0.33 | 16 | 134.0 | -16.30 | -2.60 | 0.29 | 0.07 / 0.13 | 0 | PASS |
| maths/trig-identity | wpm, truePeak, gap, padding, clipping | 145.2 | -16.10 | 0.90 | 0.51 | 0.00 / 0.33 | 5 | 134.1 | -16.30 | -2.60 | 0.32 | 0.07 / 0.09 | 0 | PASS |
| maths/trig-ratios | truePeak, gap, padding, clipping | 133.1 | -16.20 | 0.20 | 0.56 | 0.00 / 0.33 | 2 | 134.1 | -16.30 | -1.80 | 0.29 | 0.08 / 0.10 | 0 | PASS |
| maths/trig-rule | wpm, truePeak, gap, padding, clipping | 159.4 | -16.10 | 2.10 | 0.52 | 0.00 / 0.47 | 16 | 134.1 | -16.30 | -3.00 | 0.34 | 0.09 / 0.11 | 0 | PASS |
| maths/vectors | wpm, truePeak, gap, padding, clipping | 154.4 | -16.00 | 1.80 | 0.51 | 0.00 / 0.40 | 7 | 134.1 | -16.40 | -2.50 | 0.34 | 0.09 / 0.11 | 0 | PASS |
| maths/volume | wpm, truePeak, gap, padding, clipping | 153.7 | -16.10 | 1.50 | 0.85 | 0.00 / 0.31 | 36 | 134.1 | -16.30 | -2.40 | 0.34 | 0.10 / 0.12 | 0 | PASS |
| physics/astrophysics | wpm, truePeak, gap, padding, clipping | 147.5 | -16.10 | 1.90 | 0.65 | 0.00 / 0.30 | 37 | 133.8 | -16.40 | -2.60 | 0.28 | 0.05 / 0.10 | 0 | PASS |
| physics/atoms-nucleus | truePeak, gap, padding, clipping | 142.2 | -16.20 | 0.90 | 0.97 | 0.00 / 0.42 | 14 | 134.1 | -16.30 | -2.00 | 0.31 | 0.06 / 0.13 | 0 | PASS |
| physics/electricity-circuits | wpm, truePeak, gap, padding, clipping | 155.9 | -16.20 | 1.70 | 0.72 | 0.00 / 0.40 | 40 | 134.0 | -16.40 | -3.30 | 0.35 | 0.07 / 0.15 | 0 | PASS |
| physics/em-induction | truePeak, gap, padding, clipping | 138.9 | -16.00 | 2.40 | 1.33 | 0.00 / 0.34 | 44 | 134.0 | -16.30 | -2.60 | 0.30 | 0.08 / 0.11 | 0 | PASS |
| physics/energy-conservation | truePeak, gap, padding, clipping | 143.9 | -16.00 | 2.10 | 1.52 | 0.00 / 0.38 | 77 | 134.0 | -16.30 | -2.80 | 0.32 | 0.07 / 0.14 | 0 | PASS |
| physics/forces-basics | wpm, truePeak, gap, padding, clipping | 158.5 | -15.90 | 1.70 | 1.30 | 0.00 / 0.38 | 66 | 134.1 | -16.30 | -2.10 | 0.33 | 0.07 / 0.14 | 0 | PASS |
| physics/gravity-fields | wpm, truePeak, gap, padding, clipping | 150.1 | -16.00 | 1.00 | 0.61 | 0.00 / 0.30 | 10 | 134.0 | -16.40 | -2.30 | 0.31 | 0.06 / 0.12 | 0 | PASS |
| physics/light-optics | truePeak, gap, padding | 135.3 | -16.10 | 0.00 | 0.71 | 0.00 / 0.33 | 0 | 134.0 | -16.30 | -3.30 | 0.30 | 0.06 / 0.11 | 0 | PASS |
| physics/magnetism | wpm, truePeak, gap, padding | 150.3 | -16.10 | -0.60 | 0.67 | 0.00 / 0.33 | 0 | 134.2 | -16.30 | -2.50 | 0.34 | 0.09 / 0.12 | 0 | PASS |
| physics/momentum | wpm, truePeak, gap, padding | 156.2 | -16.10 | -0.70 | 1.56 | 0.00 / 0.30 | 0 | 134.0 | -16.30 | -2.70 | 0.31 | 0.10 / 0.11 | 0 | PASS |
| physics/motion-graphs | wpm, truePeak, gap, padding, clipping | 157.1 | -16.10 | 2.40 | 0.52 | 0.00 / 0.39 | 68 | 134.1 | -16.30 | -2.30 | 0.32 | 0.07 / 0.12 | 0 | PASS |
| physics/newton-laws | wpm, truePeak, gap, padding, clipping | 145.4 | -16.20 | 0.10 | 0.51 | 0.00 / 0.45 | 1 | 134.1 | -16.30 | -2.60 | 0.32 | 0.05 / 0.11 | 0 | PASS |
| physics/pressure-fluids | wpm, truePeak, gap, padding, clipping | 159.3 | -16.20 | 1.00 | 0.61 | 0.00 / 0.33 | 15 | 134.2 | -16.40 | -3.70 | 0.33 | 0.09 / 0.10 | 0 | PASS |
| physics/radioactivity | truePeak, gap, padding, clipping | 144.8 | -16.00 | 3.30 | 0.93 | 0.00 / 0.34 | 67 | 134.1 | -16.30 | -2.80 | 0.32 | 0.07 / 0.11 | 0 | PASS |
| physics/sound-acoustics | wpm, truePeak, gap, padding | 151.0 | -16.30 | -0.10 | 0.99 | 0.05 / 0.31 | 0 | 134.0 | -16.30 | -2.30 | 0.32 | 0.00 / 0.11 | 0 | PASS |
| physics/thermal-physics | truePeak, gap, padding, clipping | 142.3 | -16.00 | 0.40 | 0.95 | 0.00 / 0.31 | 2 | 133.9 | -16.40 | -2.40 | 0.30 | 0.07 / 0.11 | 0 | PASS |
| physics/waves-basics | truePeak, gap, padding, clipping | 134.6 | -16.00 | 1.20 | 0.52 | 0.00 / 0.39 | 19 | 134.0 | -16.40 | -2.10 | 0.28 | 0.06 / 0.09 | 0 | PASS |
| physics/work-power | truePeak, gap, padding | 144.4 | -16.20 | -0.40 | 0.52 | 0.00 / 0.31 | 0 | 134.1 | -16.30 | -2.50 | 0.31 | 0.07 / 0.11 | 0 | PASS |

## All 136 lesson units after the fix

| Lesson | Frames | Seconds | Words | WPM | LUFS | True peak | Clipped | Gap | Start pad | End pad | Pass |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| biology/biodiversity | 22 | 229.6 | 513 | 134.1 | -16.30 | -3.20 | 0 | 0.35 | 0.09 | 0.13 | PASS |
| biology/breathing-gas | 22 | 250.1 | 559 | 134.1 | -16.30 | -1.90 | 0 | 0.32 | 0.07 | 0.12 | PASS |
| biology/cells | 22 | 170.3 | 381 | 134.2 | -16.30 | -2.90 | 0 | 0.34 | 0.06 | 0.14 | PASS |
| biology/circulation | 23 | 234.0 | 523 | 134.1 | -16.40 | -2.40 | 0 | 0.33 | 0.08 | 0.14 | PASS |
| biology/diffusion | 22 | 207.6 | 464 | 134.1 | -16.30 | -1.80 | 0 | 0.34 | 0.08 | 0.14 | PASS |
| biology/digestion | 23 | 263.2 | 588 | 134.1 | -16.30 | -1.90 | 0 | 0.32 | 0.07 | 0.10 | PASS |
| biology/ecosystems | 22 | 235.4 | 526 | 134.1 | -16.30 | -3.10 | 0 | 0.33 | 0.07 | 0.14 | PASS |
| biology/enzymes | 22 | 215.2 | 481 | 134.1 | -16.30 | -2.30 | 0 | 0.35 | 0.05 | 0.12 | PASS |
| biology/evolution | 23 | 239.9 | 536 | 134.1 | -16.30 | -3.00 | 0 | 0.32 | 0.10 | 0.14 | PASS |
| biology/genetics | 22 | 234.5 | 524 | 134.1 | -16.30 | -2.80 | 0 | 0.34 | 0.07 | 0.13 | PASS |
| biology/hormones | 22 | 236.2 | 528 | 134.1 | -16.30 | -1.90 | 0 | 0.34 | 0.05 | 0.09 | PASS |
| biology/immune-health | 22 | 235.0 | 525 | 134.1 | -16.50 | -2.00 | 0 | 0.31 | 0.06 | 0.12 | PASS |
| biology/microscopy | 22 | 241.4 | 539 | 133.9 | -16.30 | -2.40 | 0 | 0.28 | 0.08 | 0.13 | PASS |
| biology/nervous-system | 22 | 255.0 | 570 | 134.1 | -16.30 | -2.10 | 0 | 0.34 | 0.07 | 0.12 | PASS |
| biology/photosynthesis | 22 | 147.2 | 329 | 134.1 | -16.40 | -2.50 | 0 | 0.31 | 0.06 | 0.11 | PASS |
| biology/respiration | 22 | 216.5 | 484 | 134.1 | -16.30 | -2.30 | 0 | 0.33 | 0.09 | 0.12 | PASS |
| chemistry/acids-bases | 22 | 278.7 | 623 | 134.1 | -16.30 | -3.30 | 0 | 0.34 | 0.07 | 0.13 | PASS |
| chemistry/analysis-tests | 23 | 290.9 | 650 | 134.1 | -16.30 | -2.80 | 0 | 0.32 | 0.00 | 0.10 | PASS |
| chemistry/atoms-elements | 22 | 222.8 | 498 | 134.1 | -16.30 | -2.20 | 0 | 0.34 | 0.07 | 0.11 | PASS |
| chemistry/compounds-mixtures | 22 | 225.0 | 503 | 134.1 | -16.30 | -2.80 | 0 | 0.35 | 0.06 | 0.13 | PASS |
| chemistry/covalent-bonding | 23 | 298.8 | 668 | 134.1 | -16.30 | -2.60 | 0 | 0.36 | 0.08 | 0.12 | PASS |
| chemistry/electrolysis | 23 | 315.5 | 705 | 134.1 | -16.30 | -1.90 | 0 | 0.33 | 0.09 | 0.12 | PASS |
| chemistry/electron-shells | 22 | 248.3 | 555 | 134.1 | -16.30 | -3.00 | 0 | 0.34 | 0.06 | 0.12 | PASS |
| chemistry/energy-changes | 22 | 193.5 | 432 | 133.9 | -16.40 | -2.20 | 0 | 0.30 | 0.07 | 0.12 | PASS |
| chemistry/equations-stoich | 22 | 162.3 | 363 | 134.2 | -16.30 | -1.70 | 0 | 0.34 | 0.07 | 0.14 | PASS |
| chemistry/equilibria | 22 | 256.0 | 572 | 134.1 | -16.30 | -3.10 | 0 | 0.31 | 0.00 | 0.13 | PASS |
| chemistry/ionic-bonding | 22 | 298.4 | 667 | 134.1 | -16.30 | -2.30 | 0 | 0.34 | 0.07 | 0.11 | PASS |
| chemistry/metallic-bonding | 23 | 259.0 | 579 | 134.1 | -16.30 | -2.10 | 0 | 0.32 | 0.07 | 0.10 | PASS |
| chemistry/moles-calcs | 23 | 210.3 | 470 | 134.1 | -16.40 | -2.10 | 0 | 0.31 | 0.08 | 0.10 | PASS |
| chemistry/organic-intro | 23 | 279.1 | 624 | 134.2 | -16.30 | -2.50 | 0 | 0.34 | 0.08 | 0.11 | PASS |
| chemistry/periodic-table | 22 | 238.3 | 532 | 134.0 | -16.00 | -2.40 | 0 | 0.24 | 0.07 | 0.10 | PASS |
| chemistry/rates-reaction | 23 | 222.5 | 497 | 134.0 | -16.30 | -1.90 | 0 | 0.31 | 0.08 | 0.11 | PASS |
| computing/ai-basics | 21 | 161.1 | 360 | 134.1 | -16.40 | -2.50 | 0 | 0.33 | 0.07 | 0.15 | PASS |
| computing/algorithms-search | 22 | 184.2 | 412 | 134.2 | -16.30 | -2.90 | 0 | 0.36 | 0.09 | 0.11 | PASS |
| computing/algorithms-sort | 21 | 178.5 | 399 | 134.1 | -16.40 | -3.30 | 0 | 0.32 | 0.07 | 0.10 | PASS |
| computing/binary-data | 22 | 201.9 | 451 | 134.0 | -16.30 | -3.00 | 0 | 0.30 | 0.07 | 0.11 | PASS |
| computing/complexity | 20 | 157.8 | 353 | 134.2 | -16.40 | -3.30 | 0 | 0.37 | 0.06 | 0.13 | PASS |
| computing/conditionals | 22 | 183.0 | 409 | 134.1 | -16.30 | -2.00 | 0 | 0.33 | 0.07 | 0.11 | PASS |
| computing/cybersecurity | 21 | 170.0 | 380 | 134.1 | -16.40 | -2.30 | 0 | 0.35 | 0.07 | 0.10 | PASS |
| computing/databases-sql | 21 | 161.3 | 361 | 134.3 | -16.40 | -2.90 | 0 | 0.34 | 0.07 | 0.12 | PASS |
| computing/dictionaries | 22 | 176.3 | 394 | 134.1 | -16.40 | -3.20 | 0 | 0.35 | 0.06 | 0.13 | PASS |
| computing/functions-code | 22 | 170.9 | 382 | 134.2 | -16.30 | -2.90 | 0 | 0.35 | 0.09 | 0.10 | PASS |
| computing/lists-arrays | 22 | 182.9 | 409 | 134.2 | -16.30 | -1.80 | 0 | 0.33 | 0.07 | 0.11 | PASS |
| computing/loops | 22 | 190.4 | 426 | 134.2 | -16.30 | -3.20 | 0 | 0.35 | 0.06 | 0.13 | PASS |
| computing/networks | 21 | 158.3 | 354 | 134.2 | -16.40 | -2.90 | 0 | 0.35 | 0.09 | 0.14 | PASS |
| computing/recursion | 21 | 172.6 | 386 | 134.2 | -16.40 | -3.60 | 0 | 0.34 | 0.07 | 0.15 | PASS |
| computing/statistics-data | 21 | 192.4 | 430 | 134.1 | -16.30 | -1.80 | 0 | 0.34 | 0.07 | 0.13 | PASS |
| computing/variables | 22 | 179.8 | 402 | 134.2 | -16.40 | -3.20 | 0 | 0.34 | 0.07 | 0.14 | PASS |
| computing/web-stack | 21 | 164.1 | 367 | 134.2 | -16.40 | -3.30 | 0 | 0.34 | 0.07 | 0.12 | PASS |
| computing/what-is-code | 22 | 178.4 | 399 | 134.2 | -16.40 | -3.00 | 0 | 0.36 | 0.09 | 0.12 | PASS |
| maths/addition | 21 | 190.1 | 425 | 134.2 | -16.30 | -2.70 | 0 | 0.34 | 0.05 | 0.12 | PASS |
| maths/algebra-expand | 22 | 206.2 | 461 | 134.2 | -16.40 | -2.70 | 0 | 0.32 | 0.07 | 0.11 | PASS |
| maths/algebra-expressions | 22 | 172.8 | 386 | 134.1 | -16.40 | -2.60 | 0 | 0.31 | 0.06 | 0.10 | PASS |
| maths/algebraic-fractions | 21 | 213.0 | 476 | 134.1 | -16.40 | -2.80 | 0 | 0.32 | 0.06 | 0.12 | PASS |
| maths/angles-lines | 22 | 233.7 | 522 | 134.0 | -16.40 | -3.20 | 0 | 0.27 | 0.05 | 0.09 | PASS |
| maths/area-perimeter | 22 | 221.6 | 495 | 134.0 | -16.40 | -2.00 | 0 | 0.31 | 0.07 | 0.10 | PASS |
| maths/averages | 22 | 261.3 | 584 | 134.1 | -16.30 | -2.70 | 0 | 0.31 | 0.00 | 0.13 | PASS |
| maths/bearings | 21 | 182.2 | 407 | 134.0 | -16.40 | -2.50 | 0 | 0.32 | 0.07 | 0.12 | PASS |
| maths/binomial | 21 | 217.9 | 487 | 134.1 | -16.40 | -3.00 | 0 | 0.34 | 0.08 | 0.13 | PASS |
| maths/bounds | 21 | 210.8 | 471 | 134.0 | -16.40 | -2.10 | 0 | 0.30 | 0.00 | 0.11 | PASS |
| maths/calculus-diff | 21 | 209.1 | 467 | 134.0 | -16.40 | -2.80 | 0 | 0.28 | 0.07 | 0.11 | PASS |
| maths/calculus-int | 21 | 219.2 | 490 | 134.1 | -16.30 | -2.60 | 0 | 0.31 | 0.06 | 0.10 | PASS |
| maths/circle-area-arc | 21 | 180.8 | 404 | 134.0 | -16.40 | -2.10 | 0 | 0.30 | 0.07 | 0.10 | PASS |
| maths/circle-geometry-adv | 23 | 201.4 | 450 | 134.1 | -16.40 | -2.80 | 0 | 0.32 | 0.09 | 0.12 | PASS |
| maths/circle-theorems | 24 | 231.7 | 518 | 134.2 | -16.30 | -2.70 | 0 | 0.34 | 0.07 | 0.11 | PASS |
| maths/completing-square | 22 | 194.1 | 434 | 134.2 | -16.40 | -2.30 | 0 | 0.34 | 0.06 | 0.13 | PASS |
| maths/coordinates | 22 | 184.0 | 411 | 134.0 | -16.50 | -3.20 | 0 | 0.31 | 0.07 | 0.12 | PASS |
| maths/data-charts | 22 | 224.4 | 502 | 134.2 | -16.40 | -2.70 | 0 | 0.33 | 0.07 | 0.11 | PASS |
| maths/decimals | 23 | 157.2 | 351 | 134.0 | -16.50 | -2.20 | 0 | 0.31 | 0.06 | 0.10 | PASS |
| maths/division | 21 | 151.6 | 339 | 134.2 | -16.40 | -2.20 | 0 | 0.31 | 0.07 | 0.10 | PASS |
| maths/factors-primes | 22 | 179.0 | 400 | 134.1 | -16.40 | -2.90 | 0 | 0.32 | 0.06 | 0.10 | PASS |
| maths/financial-maths | 21 | 182.1 | 407 | 134.1 | -16.40 | -2.00 | 0 | 0.25 | 0.07 | 0.10 | PASS |
| maths/fraction-ops | 22 | 157.5 | 352 | 134.1 | -16.00 | -1.80 | 0 | 0.40 | 0.06 | 0.12 | PASS |
| maths/fractions | 22 | 144.4 | 323 | 134.2 | -16.00 | -1.80 | 0 | 0.42 | 0.00 | 0.12 | PASS |
| maths/functions | 23 | 230.9 | 516 | 134.1 | -16.40 | -3.30 | 0 | 0.32 | 0.07 | 0.10 | PASS |
| maths/growth-decay | 21 | 206.8 | 462 | 134.0 | -16.40 | -2.50 | 0 | 0.28 | 0.00 | 0.10 | PASS |
| maths/indices-intro | 22 | 222.7 | 498 | 134.2 | -16.30 | -2.00 | 0 | 0.36 | 0.00 | 0.14 | PASS |
| maths/inequalities | 22 | 234.2 | 524 | 134.2 | -16.30 | -2.70 | 0 | 0.37 | 0.08 | 0.14 | PASS |
| maths/iteration | 21 | 186.8 | 417 | 133.9 | -16.30 | -2.70 | 0 | 0.27 | 0.06 | 0.11 | PASS |
| maths/kinematics | 21 | 218.4 | 488 | 134.1 | -16.30 | -2.10 | 0 | 0.30 | 0.07 | 0.11 | PASS |
| maths/linear-equations | 22 | 195.8 | 438 | 134.2 | -16.30 | -3.20 | 0 | 0.33 | 0.08 | 0.10 | PASS |
| maths/loci-constructions | 21 | 203.4 | 455 | 134.2 | -16.30 | -3.00 | 0 | 0.38 | 0.10 | 0.12 | PASS |
| maths/logic-maths | 21 | 177.5 | 397 | 134.2 | -16.40 | -3.20 | 0 | 0.33 | 0.07 | 0.12 | PASS |
| maths/logs | 20 | 184.4 | 412 | 134.1 | -16.30 | -3.30 | 0 | 0.33 | 0.07 | 0.14 | PASS |
| maths/matrices-intro | 21 | 196.0 | 438 | 134.1 | -16.30 | -2.80 | 0 | 0.33 | 0.07 | 0.11 | PASS |
| maths/mixture-problems | 21 | 171.9 | 384 | 134.1 | -16.40 | -2.30 | 0 | 0.32 | 0.07 | 0.11 | PASS |
| maths/multiplication | 22 | 156.2 | 349 | 134.0 | -16.40 | -3.60 | 0 | 0.30 | 0.06 | 0.11 | PASS |
| maths/negatives | 22 | 165.9 | 371 | 134.2 | -16.30 | -2.70 | 0 | 0.34 | 0.07 | 0.14 | PASS |
| maths/number-bases | 21 | 175.3 | 392 | 134.2 | -16.30 | -3.00 | 0 | 0.34 | 0.08 | 0.12 | PASS |
| maths/order-ops | 21 | 143.5 | 321 | 134.3 | -16.40 | -2.30 | 0 | 0.33 | 0.05 | 0.12 | PASS |
| maths/percentages | 21 | 169.1 | 378 | 134.1 | -16.40 | -2.60 | 0 | 0.33 | 0.07 | 0.14 | PASS |
| maths/place-value | 20 | 134.6 | 301 | 134.2 | -16.40 | -3.70 | 0 | 0.34 | 0.08 | 0.11 | PASS |
| maths/polynomials | 21 | 227.7 | 509 | 134.1 | -16.40 | -3.10 | 0 | 0.33 | 0.07 | 0.12 | PASS |
| maths/probability-basics | 23 | 246.3 | 550 | 134.0 | -16.30 | -2.10 | 0 | 0.31 | 0.07 | 0.12 | PASS |
| maths/proof | 21 | 213.8 | 478 | 134.2 | -16.30 | -2.20 | 0 | 0.36 | 0.07 | 0.14 | PASS |
| maths/proportion | 21 | 212.0 | 474 | 134.2 | -16.40 | -3.00 | 0 | 0.31 | 0.07 | 0.12 | PASS |
| maths/proportional-graphs | 21 | 152.7 | 341 | 134.0 | -16.40 | -2.90 | 0 | 0.30 | 0.06 | 0.09 | PASS |
| maths/pythagoras | 24 | 231.3 | 517 | 134.1 | -16.30 | -2.60 | 0 | 0.34 | 0.07 | 0.14 | PASS |
| maths/quadratic-graphs | 21 | 189.6 | 424 | 134.2 | -16.30 | -2.90 | 0 | 0.33 | 0.07 | 0.11 | PASS |
| maths/quadratics | 21 | 193.3 | 432 | 134.1 | -16.40 | -1.80 | 0 | 0.34 | 0.00 | 0.12 | PASS |
| maths/ratio | 21 | 199.4 | 446 | 134.2 | -16.40 | -1.90 | 0 | 0.35 | 0.08 | 0.11 | PASS |
| maths/rounding | 21 | 172.2 | 385 | 134.1 | -16.40 | -2.50 | 0 | 0.32 | 0.08 | 0.13 | PASS |
| maths/scatter-correlation | 24 | 243.5 | 544 | 134.1 | -16.40 | -2.30 | 0 | 0.31 | 0.07 | 0.09 | PASS |
| maths/sequences | 21 | 220.1 | 492 | 134.1 | -16.40 | -3.40 | 0 | 0.32 | 0.07 | 0.11 | PASS |
| maths/sets-venn | 21 | 197.8 | 442 | 134.1 | -16.40 | -3.30 | 0 | 0.33 | 0.06 | 0.15 | PASS |
| maths/sim-equations-quad | 23 | 266.3 | 595 | 134.1 | -16.30 | -1.80 | 0 | 0.31 | 0.07 | 0.10 | PASS |
| maths/simultaneous | 22 | 215.8 | 482 | 134.0 | -16.40 | -3.40 | 0 | 0.29 | 0.06 | 0.08 | PASS |
| maths/standard-form | 22 | 231.4 | 517 | 134.1 | -16.30 | -2.50 | 0 | 0.27 | 0.07 | 0.09 | PASS |
| maths/straight-lines | 22 | 187.8 | 420 | 134.2 | -16.40 | -1.90 | 0 | 0.35 | 0.09 | 0.11 | PASS |
| maths/subtraction | 21 | 176.2 | 394 | 134.2 | -16.30 | -2.90 | 0 | 0.32 | 0.07 | 0.09 | PASS |
| maths/surds | 22 | 197.0 | 440 | 134.0 | -16.40 | -1.90 | 0 | 0.26 | 0.06 | 0.11 | PASS |
| maths/transformations | 24 | 243.3 | 544 | 134.2 | -16.30 | -2.90 | 0 | 0.34 | 0.09 | 0.13 | PASS |
| maths/tree-diagrams | 24 | 226.2 | 505 | 134.0 | -16.30 | -2.60 | 0 | 0.29 | 0.07 | 0.13 | PASS |
| maths/trig-identity | 24 | 275.2 | 615 | 134.1 | -16.30 | -2.60 | 0 | 0.32 | 0.07 | 0.09 | PASS |
| maths/trig-ratios | 24 | 231.4 | 517 | 134.1 | -16.30 | -1.80 | 0 | 0.29 | 0.08 | 0.10 | PASS |
| maths/trig-rule | 21 | 210.3 | 470 | 134.1 | -16.30 | -3.00 | 0 | 0.34 | 0.09 | 0.11 | PASS |
| maths/vectors | 24 | 227.8 | 509 | 134.1 | -16.40 | -2.50 | 0 | 0.34 | 0.09 | 0.11 | PASS |
| maths/volume | 24 | 270.3 | 604 | 134.1 | -16.30 | -2.40 | 0 | 0.34 | 0.10 | 0.12 | PASS |
| physics/astrophysics | 21 | 179.3 | 400 | 133.8 | -16.40 | -2.60 | 0 | 0.28 | 0.05 | 0.10 | PASS |
| physics/atoms-nucleus | 21 | 185.7 | 415 | 134.1 | -16.30 | -2.00 | 0 | 0.31 | 0.06 | 0.13 | PASS |
| physics/electricity-circuits | 22 | 163.8 | 366 | 134.0 | -16.40 | -3.30 | 0 | 0.35 | 0.07 | 0.15 | PASS |
| physics/em-induction | 21 | 190.7 | 426 | 134.0 | -16.30 | -2.60 | 0 | 0.30 | 0.08 | 0.11 | PASS |
| physics/energy-conservation | 22 | 217.6 | 486 | 134.0 | -16.30 | -2.80 | 0 | 0.32 | 0.07 | 0.14 | PASS |
| physics/forces-basics | 22 | 239.4 | 535 | 134.1 | -16.30 | -2.10 | 0 | 0.33 | 0.07 | 0.14 | PASS |
| physics/gravity-fields | 21 | 176.0 | 393 | 134.0 | -16.40 | -2.30 | 0 | 0.31 | 0.06 | 0.12 | PASS |
| physics/light-optics | 21 | 205.1 | 458 | 134.0 | -16.30 | -3.30 | 0 | 0.30 | 0.06 | 0.11 | PASS |
| physics/magnetism | 21 | 177.1 | 396 | 134.2 | -16.30 | -2.50 | 0 | 0.34 | 0.09 | 0.12 | PASS |
| physics/momentum | 21 | 207.3 | 463 | 134.0 | -16.30 | -2.70 | 0 | 0.31 | 0.10 | 0.11 | PASS |
| physics/motion-graphs | 22 | 227.3 | 508 | 134.1 | -16.30 | -2.30 | 0 | 0.32 | 0.07 | 0.12 | PASS |
| physics/newton-laws | 21 | 188.4 | 421 | 134.1 | -16.30 | -2.60 | 0 | 0.32 | 0.05 | 0.11 | PASS |
| physics/pressure-fluids | 21 | 176.6 | 395 | 134.2 | -16.40 | -3.70 | 0 | 0.33 | 0.09 | 0.10 | PASS |
| physics/radioactivity | 22 | 191.9 | 429 | 134.1 | -16.30 | -2.80 | 0 | 0.32 | 0.07 | 0.11 | PASS |
| physics/sound-acoustics | 21 | 182.6 | 408 | 134.0 | -16.30 | -2.30 | 0 | 0.32 | 0.00 | 0.11 | PASS |
| physics/thermal-physics | 21 | 195.7 | 437 | 133.9 | -16.40 | -2.40 | 0 | 0.30 | 0.07 | 0.11 | PASS |
| physics/waves-basics | 21 | 186.3 | 416 | 134.0 | -16.40 | -2.10 | 0 | 0.28 | 0.06 | 0.09 | PASS |
| physics/work-power | 21 | 185.7 | 415 | 134.1 | -16.30 | -2.50 | 0 | 0.31 | 0.07 | 0.11 | PASS |

## What changed in this batch

- Re-encoded every lesson frame with the same piper `en_GB-cori-high` voice and EBU R128 `-16 LUFS` normalisation, with a true-peak headroom of -3 dBFS so the decoded AAC stays below -1.5 dBFS; trimmed start/end silence to ≤0.2 s and capped internal silent runs below 0.5 s.
- Re-rendered the frames whose spoken script changed after fixing drift: the electron-charge regex no longer turns "because −7" into "becausan electron7"; project paths are stripped without deleting mathematical slashes (`d/dx`, `opposite/hypotenuse`, `m/s`); subscripts preserve their numbers (`1011₂`, `H₀`); the web-stack contrast no longer reads raw HTML aloud.
- Pace was adjusted per lesson with pitch-preserving time-stretch so every lesson unit is inside 120–145 WPM; no frame script was paraphrased.
- Added visible, no-interaction reading of every audio frame caption on the lesson pages, and the full authored reading is no longer hidden behind `Next` steps.

## Reading path at 320 px

Checked the public /concepts lesson pages at 320 px with audio requests blocked.

Checked 136 pages at 320 px: 136 passed, 0 failed. Each passing page has every spoken frame's words visible in an ordered transcript without pressing Play/Next, and the authored teaching text visible without pressing Next or opening a disclosure.

## Files

- `audit/lesson-audio-audit.json` — every number for all 136 lessons and the 11 supporting clips, plus the drift and reading-check summaries.
- `audit/lesson-audio-lessons.csv` — the 136 lesson rows.
- `audit/lesson-audio-files.json` and `audit/lesson-audio-files.csv` — every one of the 2,977 individual clips' numbers and rule flags.
- `audit/lesson-audio-before.json` — the pre-fix baseline numbers.

## Live cold re-run

Measured against `https://non-profit-bay.vercel.app` at commit `20bca49ae5a0ec82569888cbdedaf4b7dae2374f` (deployment `https://non-profit-57e0epl8j-dat-guy.vercel.app`), with a unique `?cold=...` query and `cache: no-store` on every downloaded audio file and page. No sound was played out loud.

- **136 / 136 lesson audio units pass every rule live.**
- **2,966 / 2,966 lesson frame clips** and **11 / 11 supporting clips** pass per-clip loudness, true peak, clipping, gap and padding.
- Drift: **2,966 / 2,966** frames match; 0 number mismatches; 0 missing words; 0 raw HTML in speech.
- Live worst lesson by each number is the same as local: lowest WPM `physics/astrophysics` 133.85; highest WPM `maths/order-ops` 134.26; lowest LUFS `maths/decimals` -16.50; highest LUFS `maths/fractions` -16.00; highest true peak `chemistry/equations-stoich` -1.70 dBFS; longest internal gap `maths/fractions` 0.425 s; longest start pad `maths/loci-constructions` 0.101 s; longest end pad `computing/recursion` 0.15 s; 0 clipped samples.
- Live reading check at 320 px with audio requests blocked: **136 / 136 pages passed**, 0 failed.
- Live raw results: `audit/lesson-audio-audit-live.json`. **No human has heard this audio yet.**
