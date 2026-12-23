# Translation progress — last saved 2026-12-23 09:15 GMT (round 7)

## Round 7 so far

### Stage 1 — standard-form, all 11 languages: DONE (commit `18c54b30`)

- Added the five missing languages (`am`, `bn`, `ha`, `id`, `vi`) and restored
  the six staged files (`ar`, `es`, `fr`, `hi`, `pt`, `sw`). All 11 validate
  with `LESSON_OK fig-ok`.
- Fixed see-it card wording/gate for `am`, `ha`, `vi` standard-form and
  shortened `vi`/`hi` audio-frame bodies to 40 words or fewer.
- `sw`/`ar` standard-form: translated the provenance attribution/note strings.

### Stage 2 — batch 3 (2 of 4 lessons wired): DONE

- `inequalities` and `simultaneous` are translated in all 11 languages and
  wired (36 translated pairs per language, 396 total).
- `sim-equations-quad` and `sequences`: all 44 lesson files were generated and
  validate with `LESSON_OK fig-ok`, but they are NOT wired and NOT committed
  because their see-it cards still fail on word count / power-word wording in
  several languages. The files are in `lib/lessons/authored/<code>/` and the
  chunks are in `/tmp/om-r10/chunks/`; re-wire them after the see-it fixes.
- See-it gate additions in this batch: more local meaning verbs and unit words
  used by the machine drafts (es/fr/pt/sw/ar/hi/bn/ha/am/vi), e.g.
  `resulta`, `donne`, `maintient`, `unaonyesha`, `kunatoa`, `vipimo`,
  `na'ura`, `መለኪያ`, `መለኪያዎች`, `देख`, `थाते`, `दर्शाता`, `জায়গা`, `ফলে`,
  `ta được`, `cho ta`, `biểu diễn`. The gate still requires a meaning verb,
  a unit or no-unit phrase, and an explained power word on every card.
- Fixed the remaining English notation line in `am/simultaneous.ts`
  (`if A = B and C = D...` → Amharic).
- Gates after batch 3:
  - `multilingual-check.mjs`: 368 assertions, 0 failures; 396 pairs.
  - `print-english-check.mjs`: 1212 pages, 163877 segments, 0 leaks.
  - `answer-key-check.mjs`: 19947 passed, 0 failed.
  - `lesson-audio-check.mjs`: 107097 passed, 0 failed (count 36).
  - `see-it-card-check.mjs --isolated --lang=<code>`: 126 cards, 0 failures
    for all 11 languages.
  - `npx tsc --noEmit`: pass.

### Blocked: model quota exhausted (2026-12-23 09:07 GMT)

- `opencode/deepseek-v4.1-flash-free`: "Free usage limit reached".
- `google/gemini-3.1-flash-lite`: 500 requests/day on Free Tier; retry in
  about 22h52m (reset about 08:00 GMT on 2026-12-24).
- `google/gemini-3.5-flash-lite`: same daily limit and reset.
- `opencode/subq-savant-1.4-free`: "Free usage limit reached".

Batch 4 was started with 16 workers and stopped cleanly when all four models
were limited. Some `chunks/` files for `functions`/`trig-ratios` from that
attempt exist; remove them before requeueing so a partial chunk is not trusted
(`rm -f /tmp/om-r10/chunks/*-functions-*.json /tmp/om-r10/chunks/*-trig-ratios-*.json`).

The prompt generator `/tmp/om-r10/mkchunk2.js` now includes rule 3c (all
representation bodies ≤40 words / ≤2 sentences and stating the meaning), added
after batch 3's chunks were generated, so later batches should fail the see-it
gate less often.

## Unfinished

- 100 lessons per language are still English only.
- `sim-equations-quad`, `sequences` generated but not wired (see-it fixes).
- `functions`, `trig-ratios`, `trig-identity`, `circle-theorems` and the rest
  of `queue-b04.txt` … `queue-b28.txt` are not started or incomplete.
- Stage 3 (criteria 38/39 in `MULTILINGUAL_ACCEPTANCE.md`) and stage 4
  (rebuild, full suite, live check) were not done this turn because translation
  coverage is incomplete and the model quota ran out.
- Standard-form, inequalities and simultaneous have no translated recorded
  audio; the player is hidden by the audio roster. All translated audio remains
  machine-generated and unreviewed.
- Native-speaker review of every machine draft is still open.
