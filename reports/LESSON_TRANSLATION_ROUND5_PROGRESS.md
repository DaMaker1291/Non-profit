# Round 5 translation progress — saved 2026-12-22 09:40 IST

All four models in the required chain hit their limit at ~09:38 IST. Work
stopped cleanly. Resume from this file when quota resets.

## Done and committed

- Division: all 11 languages (commit 326819c5, pushed to main).
- Batch 1 complete: ratio, proportion, rounding — all 11 languages
  (33 lessons per language, 363 pairs). Committed and pushed in the
  batch 1 commit.
- Gates after batch 1: answer-key 18814/0/499; multilingual 368/0,
  33 lessons per language; print-english 11 langs, 363 pairs, 1113 pages,
  150204 segments, 0 leaks; tsc pass; build pass.

## Unfinished in batch 1

- `standard-form`: es, fr, pt, sw, ar, hi are validated and their assembled
  files are staged at `/tmp/om-r10/staged-sofar/<code>-standard-form.ts`.
  These six are NOT wired and NOT committed (parity gate needs all 11).
- Missing chunk jobs (27): am: b, c, f; bn: c, f; ha: e3t, b, c, f;
  id: e1t, e2p, e2t, e3p, e3t, b, c, f; vi: e1t, e2p, e2t, e3p, e3t, b, c, f.
- Valid chunks are saved in `/tmp/om-r10/chunks/`; the queue list is
  `/tmp/om-r10/queue-batch1.txt`. `/tmp` must survive on this Mac.

## Resume steps

1. Copy staged files back: for c in ar es fr hi pt sw; do cp
   `/tmp/om-r10/staged-sofar/$c-standard-form.ts`
   `lib/lessons/authored/$c/standard-form.ts`; done
2. Write a queue of the 5 remaining pairs (am, bn, ha, id, vi standard-form)
   and run:
   `bash /tmp/om-r10/run-queue3.sh <queue-file> 6`
   (uses `/tmp/om-r10/job6.sh`, which calls the 4-model chain in the
   required order, waits on cooldowns, and retries).
3. When all 11 standard-form jobs finish: `node /tmp/om-r10/wire-lesson.js
   standard-form`, then validate with `validate-one.js <code> standard-form`
   and `scan-en.js`.
4. Run gates: `node scripts/answer-key-check.mjs --write`,
   `node scripts/multilingual-check.mjs`,
   `node scripts/print-english-check.mjs`, `npx tsc --noEmit`,
   `npm run build`.
5. Update this report, commit the four-lesson batch 1, push
   `git push origin HEAD:main`, check `/api/health` for the commit, and run
   `node /tmp/om-r5-live.mjs <concept> maths` at 360 and 1440 px.

## Model state at stop (2026-12-22 ~09:38 IST)

| Model | State | Notes |
| --- | --- | --- |
| opencode/deepseek-v4.1-flash-free | limited | "Free usage limit reached" |
| google/gemini-3.1-flash-lite | limited | 500 requests per day on Free Tier |
| google/gemini-3.5-flash-lite | limited | 500 requests per day, retry ~22h46m |
| opencode/subq-savant-1.4-free | limited | "Free usage limit reached" |

Cooldowns are in `/tmp/om-r10/cooldown2.tsv`; clear that file when resuming.

## Next batches after standard-form (Maths first, 4 lessons per language)

From `/tmp/om-r10/jobs.tsv` (ordered lessons after batch 1):
inequalities, simultaneous, sim-equations-quad, sequences, then the rest of
Maths and sciences. Task 6 (hardcoded pages /about, /concepts, /catalogue,
/for-teachers, /subjects) was not started.

## Still blocked

- Native-speaker review of every machine draft (363 lessons per language
  set, all 11 languages).
- 103 lessons per language untranslated after batch 1 (102 after
  standard-form completes).
- Hardcoded English pages (task 6) not started.
