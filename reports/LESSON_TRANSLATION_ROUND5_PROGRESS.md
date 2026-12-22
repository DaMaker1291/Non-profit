# Translation progress — last saved 2026-12-22 22:32 IST (round 6 attempt)

Round 6 tried to resume at 22:23–22:32 IST on 2026-12-22. All four models
in the required chain are still limited, so the run stopped cleanly with
no new lessons. The worktree is at commit `5484c97b` with no changes under
`lib/lessons/authored/`.

## What happened in round 6

- Copied the six staged `standard-form` files back into the tree
  (`ar es fr hi pt sw`) and re-validated them: all six gave
  `LESSON_OK fig-ok`. Then removed them from the tree again so the parity
  gate stays clean (they are still in `/tmp/om-r10/staged-sofar/`).
- Cleared the old cooldowns and stale `.claimed` markers and queued the
  five remaining `standard-form` pairs (`am bn ha id vi`) with
  `run-queue3.sh`. Every attempt failed:
  - `opencode/deepseek-v4.1-flash-free` — "Free usage limit reached".
  - `google/gemini-3.1-flash-lite` — 500 requests per day on Free Tier,
    retry in about 15h6m (reset about 13:33 IST on 2026-12-23 / 08:03 GMT).
  - `google/gemini-3.5-flash-lite` — same daily limit, same reset time.
  - `opencode/subq-savant-1.4-free` — "Free usage limit reached".
- No chunks were added; the missing chunk list is unchanged (27 chunks).
- No audio, no passwords, no emails, no sound played.

## Done and committed (before round 6)

- Division: all 11 languages (commit 326819c5, pushed to main).
- Batch 1 complete: ratio, proportion, rounding — all 11 languages
  (33 lessons per language, 363 pairs). Committed and pushed in the
  batch 1 commit `0ed10a15`, then `df810891`, `779a5312`, `5484c97b`.
- Gates after batch 1: answer-key 18814/0/499; multilingual 368/0,
  33 lessons per language; print-english 11 langs, 363 pairs, 1113 pages,
  150204 segments, 0 leaks; tsc pass; build pass.

## Unfinished in batch 1

- `standard-form`: es, fr, pt, sw, ar, hi are validated and their assembled
  files are staged at `/tmp/om-r10/staged-sofar/<code>-standard-form.ts`.
  These six are NOT wired and NOT committed (parity gate needs all 11).
- Missing chunk jobs (27): am: b, c, f; bn: c, f; ha: e3t, b, c, f;
  id: e1t, e2p, e2t, e3p, e3t, b, c, f; vi: e1t, e2p, e2t, e3p, e3t, b, c, f.
- Valid chunks are saved in `/tmp/om-r10/chunks/`.
- `/tmp/om-r10/claimed/` has stale `.claimed` files for the five
  `standard-form` jobs. Delete them before requeueing:
  `rm -f /tmp/om-r10/claimed/*standard-form.claimed`.
- `/tmp/om-r10/queue-batch1-rest.txt` (the 5 standard-form pairs) and
  `/tmp/om-r10/queue-batch2.txt` (44 pairs: inequalities, simultaneous,
  sim-equations-quad, sequences × 11 languages) are ready.

## Resume steps (next time quota is open)

1. Copy staged files back: for c in ar es fr hi pt sw; do cp
   `/tmp/om-r10/staged-sofar/$c-standard-form.ts`
   `lib/lessons/authored/$c/standard-form.ts`; done
2. Clear cooldowns and stale claims: `: > /tmp/om-r10/cooldown2.tsv`;
   `rm -f /tmp/om-r10/claimed/*standard-form.claimed
   /tmp/om-r10/slot-*`.
3. Run: `bash /tmp/om-r10/run-queue3.sh /tmp/om-r10/queue-batch1-rest.txt 6`
   (uses `/tmp/om-r10/job6.sh`, which calls the 4-model chain in the
   required order, waits on cooldowns, and retries).
4. When all 11 standard-form jobs finish: `node /tmp/om-r10/wire-lesson.js
   standard-form`, then validate with `validate-one.js <code> standard-form`
   and `scan-en.js`.
5. Run gates: `node scripts/answer-key-check.mjs --write`,
   `node scripts/multilingual-check.mjs`,
   `node scripts/print-english-check.mjs`, `npx tsc --noEmit`,
   `npm run build`.
6. Update the round report, commit, push `git push origin HEAD:main`, check
   `/api/health` for the commit, and run
   `node /tmp/om-r5-live.mjs standard-form maths` (and the new lessons) at
   360 and 1440 px.
7. Then run batch 2: `bash /tmp/om-r10/run-queue3.sh
   /tmp/om-r10/queue-batch2.txt 6`.

## Model state at stop (2026-12-22 22:32 IST)

| Model | State | Notes |
| --- | --- | --- |
| opencode/deepseek-v4.1-flash-free | limited | "Free usage limit reached" |
| google/gemini-3.1-flash-lite | limited | 500 requests per day; retry ~15h; reset ~13:33 IST 2026-12-23 |
| google/gemini-3.5-flash-lite | limited | 500 requests per day; same reset |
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
