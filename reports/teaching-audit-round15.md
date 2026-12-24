# Teaching audit — Round 15: the lesson teaches from the first screen

Date: 2026-12-24
Live URL: https://non-profit-bay.vercel.app
Code commits: `f1cd2144` (round 15) + `4d766bcf` (build fix: the author-method label export the lesson footer already called)
Live commit confirmed by `/api/health`: `4d766bcf6eec0928156974c6c83d6d3ba93b4371`

## What changed

1. **The first screen is the lesson.** Under the H1 the public lesson page now has one facts line (`Free. No account needed. Draft: no subject teacher has checked this lesson yet.` — the draft wording stays only for drafts), then the guided walkthrough's step counter, first teaching title, and first teaching frame. The lede blurb, second draft disclosure, "How to use this lesson" box, READ OR LISTEN voice/frame paragraphs and "LEARN IT YOUR WAY" intro text are no longer in the first view. The honesty lines are kept as single short lines next to what they describe: the draft line in the facts line, and "Computer voice. No person has listened to this recording yet." above the listen player.
2. **One main path.** Guided walkthrough first (its picture stays on the frame), and the marked check is now the section directly after the walkthrough. The walkthrough ends with one visible tap target, `Now try the marked check →` (`href="#lesson-assessment"`). The alternatives are folded under `section.lesson-more` lower down, nothing deleted: `Study another way` → `Flashcards`, `Quick check`, `Full read` (taught/author reading with its own assessment suppressed), `Listen` (subject lesson without the long intro, plus the single voice-honesty line and the transcript), and the old how-this-page-works content as its own disclosure.
3. **Plain-page client.** `/concepts/<id>` is served by the plain-HTML route, so `public/lesson-client.js` now keeps the server-rendered walk host (`#lesson-studio`) intact and initialises the optional hosts (`#lesson-study-cards`, `#lesson-study-check`) separately instead of replacing the walk with the old tabbed studio.
4. **Weight.** The first-frame audio no longer preloads on first view (`preload="none"` in `LessonAudioPlayer`); it still fetches and plays on the first Play/sound tap. Cold first-view weight on the production build fell from 123–174 KB to 96–116 KB (all 136 pages <= 150 KB).

Files changed: `app/concepts/[concept]/page.tsx`, `app/globals.css`, `components/lesson-studio.tsx`, `components/taught-lesson.tsx`, `components/authored-lesson.tsx`, `components/subject-lesson.tsx`, `components/lesson-audio-player.tsx`, `public/lesson-client.js`, `lib/lesson-ui-i18n.ts`, `scripts/learner-experience-check.mjs`, `scripts/lesson-access-weight-audit.mjs`, and `screenshots/round15/`.

## Measured at 360 × 740, all 136 English lessons

Before commit for this round: `be142a9b` on the local dev server, fresh page load per lesson. After: this change, same method.

| Measure | Before | After |
|---|---|---|
| Height above first teaching step (first `.lesson-frame-title` top, px) — min / median / max | 2217 / 2407.5 / 2585 | **333 / 333 / 365** |
| First frame top (px) — min / median / max | 2172 / 2363.5 / 2540 | **288 / 288 / 320** |
| Marked check top (`#lesson-assessment`, px) — min / median / max | 12866 / 16693 / 28946 | **880 / 1088 / 1336** |
| First teaching step in the first 740 px screen | **0 / 136** | **136 / 136** |
| Lessons with a visible `#lesson-assessment` link inside the walkthrough | **0 / 136** | **136 / 136** |
| Horizontal overflow at 360 px | 0 | 0 |

Every lesson after: the frame title is at most 365 px from the top, the marked check is at most 1336 px from the top and sits next to the walkthrough, and the one-tap link is in the walkthrough on all 136. The marked check moved up by a median of 15,646 px (least 11,852 px on one lesson, most 27,812 px).

Screenshots at 360 px: `screenshots/round15/before-{fractions,light-optics,respiration}-360.png` and `-360-top1200.png`, plus `after-*` for the same three lessons (first screen and top 1200 px). The after screenshots show the title/facts line/first frame in the first screen; the top-1200 shot shows the walkthrough controls and the marked check directly below them.

### Every lesson

| Lesson | Above first step: title top (px) before → after | First frame top (px) before → after | Marked check top (px) before → after | Marked check one tap from walkthrough (after) |
|---|---:|---:|---:|:---:|
| `/concepts/percentages` | 2248 → 333 | 2203 → 288 | 14002 → 1078 | yes |
| `/concepts/algebra-expressions` | 2310 → 333 | 2265 → 288 | 15211 → 1058 | yes |
| `/concepts/sound-acoustics` | 2357 → 333 | 2312 → 288 | 13283 → 1012 | yes |
| `/concepts/gravity-fields` | 2406 → 333 | 2361 → 288 | 13807 → 1075 | yes |
| `/concepts/astrophysics` | 2439 → 333 | 2394 → 288 | 13771 → 951 | yes |
| `/concepts/momentum` | 2418 → 333 | 2373 → 288 | 13952 → 927 | yes |
| `/concepts/photosynthesis` | 2391 → 333 | 2346 → 288 | 16085 → 1064 | yes |
| `/concepts/enzymes` | 2464 → 333 | 2419 → 288 | 16030 → 1252 | yes |
| `/concepts/diffusion` | 2414 → 365 | 2369 → 320 | 16628 → 1162 | yes |
| `/concepts/respiration` | 2423 → 333 | 2379 → 288 | 16827 → 1019 | yes |
| `/concepts/circle-geometry-adv` | 2383 → 333 | 2338 → 288 | 17538 → 1087 | yes |
| `/concepts/proportional-graphs` | 2472 → 333 | 2427 → 288 | 14469 → 1094 | yes |
| `/concepts/mixture-problems` | 2394 → 365 | 2349 → 320 | 15137 → 1168 | yes |
| `/concepts/circle-area-arc` | 2433 → 333 | 2388 → 288 | 13986 → 1069 | yes |
| `/concepts/equations-stoich` | 2339 → 333 | 2294 → 288 | 16521 → 1136 | yes |
| `/concepts/algorithms-sort` | 2438 → 333 | 2393 → 288 | 16221 → 1100 | yes |
| `/concepts/statistics-data` | 2332 → 333 | 2287 → 288 | 15403 → 1095 | yes |
| `/concepts/magnetism` | 2406 → 333 | 2361 → 288 | 14120 → 1077 | yes |
| `/concepts/thermal-physics` | 2391 → 333 | 2346 → 288 | 14530 → 1075 | yes |
| `/concepts/pressure-fluids` | 2418 → 333 | 2373 → 288 | 13850 → 1101 | yes |
| `/concepts/work-power` | 2473 → 333 | 2428 → 288 | 14176 → 1162 | yes |
| `/concepts/light-optics` | 2433 → 333 | 2388 → 288 | 15180 → 1125 | yes |
| `/concepts/newton-laws` | 2418 → 333 | 2373 → 288 | 14262 → 1124 | yes |
| `/concepts/energy-conservation` | 2466 → 333 | 2421 → 288 | 16699 → 1050 | yes |
| `/concepts/waves-basics` | 2277 → 333 | 2232 → 288 | 16586 → 1123 | yes |
| `/concepts/atoms-nucleus` | 2299 → 333 | 2254 → 288 | 14224 → 1120 | yes |
| `/concepts/em-induction` | 2409 → 333 | 2364 → 288 | 14215 → 1100 | yes |
| `/concepts/cybersecurity` | 2466 → 333 | 2421 → 288 | 17021 → 1072 | yes |
| `/concepts/what-is-code` | 2466 → 333 | 2421 → 288 | 16349 → 1082 | yes |
| `/concepts/recursion` | 2466 → 333 | 2421 → 288 | 15921 → 1069 | yes |
| `/concepts/databases-sql` | 2465 → 333 | 2420 → 288 | 15921 → 1118 | yes |
| `/concepts/ai-basics` | 2384 → 333 | 2340 → 288 | 16730 → 1214 | yes |
| `/concepts/networks` | 2411 → 333 | 2366 → 288 | 17205 → 1156 | yes |
| `/concepts/loops` | 2466 → 333 | 2421 → 288 | 17177 → 1024 | yes |
| `/concepts/web-stack` | 2493 → 333 | 2448 → 288 | 17169 → 1109 | yes |
| `/concepts/functions-code` | 2412 → 333 | 2368 → 288 | 18245 → 1044 | yes |
| `/concepts/variables` | 2466 → 333 | 2421 → 288 | 16840 → 1152 | yes |
| `/concepts/place-value` | 2274 → 333 | 2230 → 288 | 12866 → 1014 | yes |
| `/concepts/multiplication` | 2408 → 333 | 2364 → 288 | 14847 → 1001 | yes |
| `/concepts/rounding` | 2217 → 333 | 2172 → 288 | 13494 → 1094 | yes |
| `/concepts/subtraction` | 2245 → 333 | 2200 → 288 | 13697 → 1185 | yes |
| `/concepts/division` | 2461 → 333 | 2416 → 288 | 14882 → 1138 | yes |
| `/concepts/addition` | 2270 → 333 | 2226 → 288 | 13521 → 1120 | yes |
| `/concepts/quadratic-graphs` | 2473 → 333 | 2428 → 288 | 14629 → 1066 | yes |
| `/concepts/bearings` | 2433 → 333 | 2388 → 288 | 15005 → 1019 | yes |
| `/concepts/loci-constructions` | 2383 → 333 | 2338 → 288 | 15382 → 1024 | yes |
| `/concepts/iteration` | 2363 → 333 | 2318 → 288 | 13954 → 1060 | yes |
| `/concepts/proof` | 2450 → 333 | 2405 → 288 | 14371 → 1112 | yes |
| `/concepts/growth-decay` | 2449 → 365 | 2405 → 320 | 14622 → 1052 | yes |
| `/concepts/trig-rule` | 2433 → 333 | 2388 → 288 | 14395 → 1048 | yes |
| `/concepts/binomial` | 2359 → 333 | 2314 → 288 | 13886 → 1025 | yes |
| `/concepts/proportion` | 2348 → 333 | 2303 → 288 | 16131 → 1093 | yes |
| `/concepts/bounds` | 2476 → 365 | 2431 → 320 | 15203 → 1079 | yes |
| `/concepts/algebraic-fractions` | 2327 → 333 | 2282 → 288 | 14233 → 1077 | yes |
| `/concepts/ratio` | 2488 → 333 | 2443 → 288 | 15690 → 1066 | yes |
| `/concepts/matrices-intro` | 2414 → 333 | 2369 → 288 | 16617 → 1044 | yes |
| `/concepts/calculus-diff` | 2391 → 333 | 2346 → 288 | 15101 → 1069 | yes |
| `/concepts/logs` | 2446 → 333 | 2401 → 288 | 13805 → 1025 | yes |
| `/concepts/financial-maths` | 2382 → 333 | 2337 → 288 | 14872 → 1112 | yes |
| `/concepts/calculus-int` | 2445 → 333 | 2400 → 288 | 14751 → 1072 | yes |
| `/concepts/logic-maths` | 2387 → 333 | 2342 → 288 | 15258 → 1094 | yes |
| `/concepts/fractions` | 2434 → 333 | 2389 → 288 | 16841 → 979 | yes |
| `/concepts/kinematics` | 2446 → 333 | 2401 → 288 | 15029 → 1066 | yes |
| `/concepts/number-bases` | 2297 → 333 | 2253 → 288 | 14161 → 1002 | yes |
| `/concepts/sets-venn` | 2322 → 333 | 2277 → 288 | 14959 → 1177 | yes |
| `/concepts/cells` | 2307 → 333 | 2262 → 288 | 15720 → 1029 | yes |
| `/concepts/energy-changes` | 2324 → 333 | 2279 → 288 | 16524 → 880 | yes |
| `/concepts/coordinates` | 2407 → 333 | 2363 → 288 | 17611 → 1020 | yes |
| `/concepts/linear-equations` | 2357 → 333 | 2312 → 288 | 15407 → 1087 | yes |
| `/concepts/quadratics` | 2433 → 333 | 2388 → 288 | 16073 → 1081 | yes |
| `/concepts/straight-lines` | 2406 → 333 | 2361 → 288 | 17860 → 1064 | yes |
| `/concepts/surds` | 2379 → 333 | 2335 → 288 | 16715 → 972 | yes |
| `/concepts/electricity-circuits` | 2353 → 333 | 2308 → 288 | 16320 → 981 | yes |
| `/concepts/angles-lines` | 2434 → 333 | 2389 → 288 | 17522 → 1036 | yes |
| `/concepts/circle-theorems` | 2355 → 333 | 2310 → 288 | 23505 → 1203 | yes |
| `/concepts/transformations` | 2433 → 333 | 2388 → 288 | 28946 → 1134 | yes |
| `/concepts/vectors` | 2406 → 333 | 2361 → 288 | 25890 → 1137 | yes |
| `/concepts/volume` | 2433 → 333 | 2388 → 288 | 24751 → 1185 | yes |
| `/concepts/pythagoras` | 2329 → 333 | 2285 → 288 | 23547 → 1149 | yes |
| `/concepts/trig-ratios` | 2357 → 333 | 2313 → 288 | 24086 → 1069 | yes |
| `/concepts/area-perimeter` | 2282 → 333 | 2237 → 288 | 17265 → 1069 | yes |
| `/concepts/completing-square` | 2387 → 333 | 2342 → 288 | 17058 → 1084 | yes |
| `/concepts/algebra-expand` | 2436 → 333 | 2392 → 288 | 16823 → 994 | yes |
| `/concepts/simultaneous` | 2473 → 333 | 2428 → 288 | 17651 → 1109 | yes |
| `/concepts/indices-intro` | 2360 → 333 | 2316 → 288 | 17253 → 995 | yes |
| `/concepts/biodiversity` | 2362 → 365 | 2318 → 320 | 18376 → 1297 | yes |
| `/concepts/breathing-gas` | 2496 → 333 | 2452 → 288 | 18032 → 1066 | yes |
| `/concepts/circulation` | 2445 → 333 | 2400 → 288 | 20777 → 1229 | yes |
| `/concepts/digestion` | 2472 → 333 | 2427 → 288 | 21253 → 1110 | yes |
| `/concepts/ecosystems` | 2472 → 333 | 2427 → 288 | 19472 → 1274 | yes |
| `/concepts/evolution` | 2524 → 333 | 2480 → 288 | 23318 → 1223 | yes |
| `/concepts/genetics` | 2525 → 333 | 2481 → 288 | 21696 → 1214 | yes |
| `/concepts/hormones` | 2551 → 333 | 2506 → 288 | 19117 → 1236 | yes |
| `/concepts/immune-health` | 2430 → 333 | 2386 → 288 | 21418 → 1183 | yes |
| `/concepts/microscopy` | 2450 → 333 | 2405 → 288 | 17467 → 1143 | yes |
| `/concepts/nervous-system` | 2585 → 333 | 2540 → 288 | 19594 → 1045 | yes |
| `/concepts/binary-data` | 2302 → 365 | 2257 → 320 | 17657 → 1177 | yes |
| `/concepts/conditionals` | 2465 → 333 | 2420 → 288 | 18108 → 1087 | yes |
| `/concepts/dictionaries` | 2411 → 333 | 2366 → 288 | 18770 → 1112 | yes |
| `/concepts/complexity` | 2449 → 365 | 2405 → 320 | 18171 → 1131 | yes |
| `/concepts/lists-arrays` | 2411 → 333 | 2366 → 288 | 17280 → 1148 | yes |
| `/concepts/algorithms-search` | 2438 → 333 | 2393 → 288 | 18040 → 1120 | yes |
| `/concepts/electron-shells` | 2379 → 333 | 2334 → 288 | 15412 → 1336 | yes |
| `/concepts/moles-calcs` | 2321 → 333 | 2277 → 288 | 19328 → 905 | yes |
| `/concepts/rates-reaction` | 2295 → 333 | 2250 → 288 | 20179 → 1135 | yes |
| `/concepts/acids-bases` | 2347 → 333 | 2302 → 288 | 16571 → 1180 | yes |
| `/concepts/organic-intro` | 2293 → 333 | 2249 → 288 | 20147 → 1084 | yes |
| `/concepts/atoms-elements` | 2379 → 333 | 2334 → 288 | 16302 → 1153 | yes |
| `/concepts/covalent-bonding` | 2267 → 333 | 2222 → 288 | 21859 → 1190 | yes |
| `/concepts/periodic-table` | 2402 → 333 | 2357 → 288 | 16095 → 1178 | yes |
| `/concepts/analysis-tests` | 2347 → 333 | 2302 → 288 | 21975 → 1156 | yes |
| `/concepts/compounds-mixtures` | 2347 → 333 | 2302 → 288 | 17596 → 1099 | yes |
| `/concepts/electrolysis` | 2267 → 333 | 2222 → 288 | 21026 → 1203 | yes |
| `/concepts/equilibria` | 2379 → 365 | 2335 → 320 | 17497 → 1263 | yes |
| `/concepts/ionic-bonding` | 2293 → 333 | 2249 → 288 | 18400 → 1279 | yes |
| `/concepts/metallic-bonding` | 2320 → 333 | 2275 → 288 | 19844 → 1065 | yes |
| `/concepts/decimals` | 2248 → 333 | 2203 → 288 | 20738 → 976 | yes |
| `/concepts/fraction-ops` | 2407 → 333 | 2363 → 288 | 19350 → 1038 | yes |
| `/concepts/factors-primes` | 2360 → 333 | 2316 → 288 | 17924 → 1069 | yes |
| `/concepts/negatives` | 2272 → 333 | 2227 → 288 | 19671 → 1048 | yes |
| `/concepts/order-ops` | 2425 → 333 | 2380 → 288 | 13800 → 1048 | yes |
| `/concepts/averages` | 2359 → 333 | 2314 → 288 | 18250 → 1067 | yes |
| `/concepts/probability-basics` | 2322 → 333 | 2277 → 288 | 27929 → 1064 | yes |
| `/concepts/tree-diagrams` | 2367 → 365 | 2322 → 320 | 28867 → 1163 | yes |
| `/concepts/scatter-correlation` | 2519 → 365 | 2474 → 320 | 28774 → 1210 | yes |
| `/concepts/data-charts` | 2331 → 333 | 2286 → 288 | 19679 → 1089 | yes |
| `/concepts/sequences` | 2406 → 333 | 2361 → 288 | 15335 → 1142 | yes |
| `/concepts/inequalities` | 2418 → 333 | 2373 → 288 | 17173 → 1064 | yes |
| `/concepts/functions` | 2418 → 333 | 2373 → 288 | 19723 → 1118 | yes |
| `/concepts/polynomials` | 2449 → 365 | 2405 → 320 | 16197 → 1079 | yes |
| `/concepts/sim-equations-quad` | 2449 → 365 | 2405 → 320 | 19383 → 1071 | yes |
| `/concepts/standard-form` | 2335 → 333 | 2290 → 288 | 17802 → 1089 | yes |
| `/concepts/trig-identity` | 2446 → 333 | 2401 → 288 | 24523 → 1197 | yes |
| `/concepts/forces-basics` | 2434 → 333 | 2389 → 288 | 16687 → 1039 | yes |
| `/concepts/radioactivity` | 2418 → 333 | 2373 → 288 | 14618 → 1097 | yes |
| `/concepts/motion-graphs` | 2472 → 333 | 2427 → 288 | 17752 → 1322 | yes |

## Learner run on the live deployment (360 px, from zero, using only the page)

Method: headless Chrome at 360×740, fresh profile (`localStorage` empty), live URLs at commit `4d766bcf`, real taps at control centres, typed answers via keyboard input. The learner opened `/concepts/<id>`, answered the walkthrough's try-first frames, tapped `Now try the marked check →`, then answered every question in the marked check. It did not open any optional section to answer a check.

- **fractions** — first screen: facts line at 215–257 px, `1 / 12` at 303 px, teaching title at 333 px. Walk try frames: 3/8 ✓, 4/6 ✓, 1 3/4 ✓, 0.75 and 75% ✓ (all four gave correct feedback). One-tap check link at 821 px; after tap the marked check sat at the top of the viewport. Marked check: Q1 bar matching — 4/4 labels correct; Q2 `8/12` — **Answered Correct**. Written Q3 (one eighth vs one quarter), Q4 (Sam's addition error), Q5 (five eighths) were all answered and self-assessed 3 of 3 criteria, with the model answer shown.
- **light-optics** — first screen: facts line, `1 / 11` at 303 px, teaching title at 333 px. Walk try frames: 30° to the normal ✓, slows and bends towards the normal ✓, reflects back inside the water ✓. One-tap link at 731 px; marked check at top of viewport after tap. Marked check: Q1 critical angle `41.8` — **Answered Correct** (justification shown: 41.8°); Q2 lens `30 cm` — **Answered Correct**. Written Q3 (reflection/refraction) and Q4 (why light bends / TIR from air) were answered; Q3 ticked 3 of 4 criteria (my sentence did not explicitly say both angles are measured from the normal), Q4 ticked 3 of 3; model answers shown.
- **respiration** — first screen: facts line, `1 / 13` at 303 px, teaching title at 333 px. Walk try frames: breathing vs respiration ✓, mitochondria ✓, lactic acid ✓, oxygen processes lactic acid ✓. One-tap link at 697 px; marked check at top of viewport after tap. Marked check: Q1 word equation — **Answered Correct**; Q2 organelle `mitochondria` — **Answered Correct**; Q3 yeast product `ethanol` — **Answered Correct**. Written Q4 (sprint/anaerobic) and Q5 (plant/breathing) were answered and self-assessed 4 of 4 criteria each, with model answers shown.

**Wrong marked answers: none (0 of 7 machine-marked questions wrong; fractions match 4/4 labels).** The first live attempt briefly read "Checking…" on fractions while the answer was being recorded, so the script's first read looked empty; waiting for the check to finish showed both answers correct. No page-caused wrong answer was found, so no content fix was needed from the learner run.

## Gates (all on the final tree unless noted)

- `npx tsc --noEmit` — exit 0.
- `npm run build` — exit 0. (A clean-tree `tsc --noEmit` on the pushed HEAD also passed.)
- `npm run verify` — exit 0 (after the preload change).
- `node scripts/verify-engines.mjs` — exit 0 (5358 passed, 0 failed).
- `node scripts/see-it-card-check.mjs` — exit 0 (2174 cards, 0 failures).
- `node scripts/print-english-check.mjs` — exit 0.
- `node scripts/answer-key-check.mjs` — exit 0 (22488 passed, 0 failed).
- `node scripts/lesson-audio-check.mjs` — exit 0 (107174 passed, 0 failed).
- `node scripts/catalogue-check.mjs` — exit 0 (58 passed, 0 failed).
- Accessibility audit (`scripts/a11y-audit.mjs` against the running dev server) — 97 passed, 0 failed.
- Lesson accessibility/keyboard/weight audit (`scripts/lesson-access-weight-audit.mjs` against the local production build) — **136/136 PASS**, 0 contrast failures, 0 tap-target failures, keyboard walk + one-tap check verified, weight avg 102.1 KB, heaviest 115.8 KB, **0 over 150 KB**. The same audit was also run against the live deployment at commit `4d766bcf` (136 pages, 54 language checks): **136/136 PASS, 54/54 language checks, weight avg 101.9 KB, heaviest 112.9 KB (tree-diagrams), lightest 97.1 KB (atoms-nucleus), 0 pages over 150 KB.**
- No sound was played; no new lessons or content translations were added.

## What Shaurjesh should check himself

1. Open `https://non-profit-bay.vercel.app/concepts/fractions` on a phone (or 360 px width): the first screen should show the title, the one facts line, and the "Decide which of two fractions is larger." frame with its step counter; then Next through the walk and tap "Now try the marked check →" — the marked check should appear at once, directly below the walkthrough.
2. Check the folded section lower down: `Study another way` → Flashcards / Quick check, `Listen` (with the single "Computer voice. No person has listened to this recording yet." line), `Full read`, and the page-works disclosure. Nothing should be missing compared with before.
3. Tap Play in the walk/lisen after loading: sound should start on that tap; first view no longer downloads the audio file.
4. Try one lesson in a translated language (e.g. Spanish): the draft/voice honesty lines and the study-more headings should be in that language, and the facts line should be one short line.
5. Try light-optics and respiration checks at 360 px, including the written "Show model answer" flow.
