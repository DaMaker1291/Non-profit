# OpenMind engineering closure — 7 December 2026

## Decision

The public release is live. The controlled educational pilot remains **blocked**: there are still 0 educator approvals, 0 reviewer-confirmed curriculum mappings, 0 qualified educator reviews and 0 learner trials. Nothing below changes that gate.

This closes the four engineering findings in `PILOT_READINESS_DECISION.md`. It does not expand curriculum breadth.

## Release identity

| Item | Value |
|---|---|
| Production URL | `https://non-profit-bay.vercel.app/` |
| Final application commit | `0d38a5d` |
| Content release fingerprint | `b4606e2dba313a9c` |
| Store | Postgres, `durability: "durable"`, `writesPermitted: true` |
| Health | `/api/health` reports the commit above; `/api/ready` reports `ready: true`, data reachable, config ok, content loaded |

The application commit is verified from the deployment's own `/api/health` and `/api/ready`, not from a local build. All eight GitHub checks for that commit passed: accessibility, build, classroom-2, database, deploy, gates, production-check and publish. This document is a later evidence-only commit; it does not change the application.

## 1. Advanced science routing

**Defect.** `radioactivity` and `immune-health` served an advanced learner at the same depth as a beginner: 0.50 → 0.50 and 0.58 → 0.58. There was a band-4 content gap, not a reason to lower the route gate.

**Fix.** Added genuine band-4 generators:

- `lib/questions-mid-physics.ts#radioactivity`: background subtraction **then** half-life decay, with a background-corrected count rate. The premise now guarantees at least 20 counts/min of source signal, so a draw cannot make the corrected rate zero and bypass the decay entirely.
- `lib/questions-mid-biology.ts#immune-health`: vaccinated and unvaccinated attack rates from a trial table, then relative efficacy. The explanation names the attack rates that are actually served, not an absent distractor.

**Measured served distributions.** `scripts/learner-routes.mjs` uses 64 fresh states per concept, at the production serve's 40-attempt budget:

| Concept | Beginner served | Advanced served | Advanced bands |
|---|---|---|---|
| `radioactivity` | 0.50–0.50 | **0.65–0.71** | band 4: 64/64 |
| `immune-health` | 0.40–0.58 | **0.64–0.75** | band 4: 64/64 |

`verify:routes` is **14 passed, 0 failed**. The route gate was not lowered. Option bias was measured after adding the questions; the new radioactivity item initially had a 50.8% longest-option tell, so all options were printed to one decimal and three of seven misconceptions are served. It now measures **36.4% best-of-eight** (ceiling 39%); the bank remains **25.11%**, with **59 of 136** concepts above the reporting line and **23 repaired and asserted**.

**Trace (new radioactivity generator, seed `trace-seed:0`, served difficulty 0.693):**

> A detector records 600 counts in 20 minutes from a radioactive source. The background count rate is 10 counts per minute. The source has a half-life of 8 hours.
>
> What is the source's corrected count rate 24 hours later?
>
> A. 2.5 counts/min · B. 10.0 counts/min · C. 1.3 counts/min · D. 3.8 counts/min
>
> **Key: A, 2.5 counts/min.** 600 ÷ 20 = 30 gross; 30 − 10 = 20 from the source; 24 ÷ 8 = 3 half-lives; 20 ÷ 2³ = 2.5.

**Trace (new immune-health generator, served difficulty 0.695):**

> A vaccine trial recorded: vaccinated group 400 people, 8 cases; unvaccinated group 200 people, 50 cases.
>
> What is the vaccine's efficacy?
>
> A. 2% · B. 98% · C. 92% · D. 25%
>
> **Key: C, 92%.** Attack rates are 8/400 = 2% and 50/200 = 25%; relative reduction is (25 − 2) ÷ 25 = 92%.

A 1,000-draw premise sweep of the new radioactivity item found **0 zero keys and 0 malformed items**.

## 2. Accessibility verification

**Defect.** The old local sweep reported 92/3. The three failures were cold-hydration timing, not broken controls: the server renders the default Standard choice, the stored legacy `largeText` preference only arrives in the hydration effect, and the audit was clicking Standard before React had applied that preference.

**Fix.** `scripts/a11y-audit.mjs` now waits for the **stored Large choice to be pressed** before activating Standard, rather than accepting any single pressed button. It selects the exact three-button size group by its labels and invokes the control itself after the pressed state settles. Harness failures now fail the run instead of counting as skipped.

**Evidence.** `npm run verify:a11y` is **97 passed, 0 failed** on four consecutive runs. The new CI job is separate from the UI walk:

- `.github/workflows/ci.yml` runs `verify:ui` and `verify:a11y` as two named steps with `A11Y_BASE=http://127.0.0.1:4180`.
- The accessibility check-run is green for the closure commits; the final commit's run is in the release evidence.

`verify:ui` is not represented as equivalent. It walked **73/0** against its own isolated scratch store and port; the accessibility sweep is a different 97-check measurement.

## 3. Offline learning

**Defect.** The offline test's premise was false. `Network.emulateNetworkConditions` on the page target did **not** cover the service-worker target, so the worker could post an answer while the page reported offline. The walk then saw a queue empty at hand-back and read that as lost evidence. It was a real harness network-boundary defect, not an assertion to relax.

**Fix.** `scripts/browser.mjs#setNetworkOffline` applies the condition to the page **and every service-worker CDP target**, returning how many workers were covered. `scripts/verify-offline-browser.mjs` asserts at least one worker was cut, and re-applies the cut after every navigation because a reload can start a fresh worker. The authored-assessment walk does the same after its cached page loads.

**Evidence, final local production build on isolated scratch data:**

- Offline browser walk: **46 passed, 0 failed**, three consecutive runs; **4–5 service-worker targets** cut alongside the page on every run.
- Authored offline assessment: **24 passed, 0 failed**; gap-fill 5/5 and matching 5/5 marked locally, persisted, queued once, then synced with device provenance.
- Offline sync protocol: **32 passed, 0 failed**; dedupe, refusals, paging, replay, no duplicates.
- On hand-back, one unsynchronised answer remains under A's own scoped key; B cannot adopt or drain it; after A signs in again the server ledger contains exactly one event and the queue is empty only after acceptance.

This demonstrates local lesson access, local question serving, actual marking, persistent offline evidence, reconnection, safe synchronisation and no duplicated or lost evidence. It does not prove every device's storage quota, every browser's service-worker lifecycle or a low-end network profile.

## 4. `/start` padding

`app/start/page.tsx` now uses the shared `container` class as its only layout class. The fix is committed and live.

Measured on the live deployment:

| Width | Heading left | Main width | Padding | Document scrollWidth |
|---:|---:|---:|---:|---:|
| 320 | 16px | 320 | 16px | 320 |
| 768 | 16px | 768 | 16px | 768 |
| 1440 | 374px | 980 (centred at 350) | 24px | 1440 |

Live evidence:

- `screenshots/live-release/start-320.png`
- `screenshots/live-release/start-768.png`
- `screenshots/live-release/start-1440.png`
- Full-page: `start-full-320.png`, `start-full-768.png`, `start-full-1440.png`
- 320 complete-page segments: `start-320-part-1.png`, `-2.png`, `-3.png`

The complete `/start` page was inspected in the 1440, 768 and segmented 320 captures. No page-level horizontal overflow.

## Release checks actually run

| Check | Result |
|---|---|
| `npm run verify` | **5,135 passed, 0 failed** |
| `npm run typecheck` | **0 errors** |
| `npm run verify:routes` | **14 passed, 0 failed** |
| `npm run verify:a11y` | **97 passed, 0 failed**, including the final post-fix run |
| Offline browser | **47 passed, 0 failed**, two consecutive post-fix runs |
| Offline authored assessment | **24 passed, 0 failed** |
| Offline sync protocol | **32 passed, 0 failed** |
| GitHub checks, `0d38a5d` | **8/8 success**, including classroom-2 and accessibility |
| `npm run test:isolated -- --only ui` | **73 passed, 0 failed**, live store unchanged |
| `npm run pilot:check` | **617 passed, 0 failed** |
| `verify:content-release` | **4 passed, 0 failed**, fingerprint `b4606e2dba313a9c` |
| `npm run status:check` | **30 measured numbers current** |
| `npm run build` | **0** |
| `npm run gate:ceiling` | **526 passed, 0 failed** |
| `npm run gate:options` | **36 passed, 0 failed** |

The Postgres half of `verify` is covered in CI, not by the local file-store run. Full WCAG 2.2 AA assistive-technology testing, low-end device profiling and production learner-record writes were not performed; writing live learner records was deliberately excluded.

## 5. Educator review pack

`npm run pilot:pack` regenerated the 12-lesson candidate pack from the current plans:

- `pilot-readiness/PILOT_LESSONS_REVIEW_PACK.md` — 12 lessons, 987 lines, each with objective, intuition, idea, figure, worked example, traps, next use and reviewer questions.
- `pilot-readiness/PILOT_CONTENT_INVENTORY.csv` — 12 rows.
- `pilot-readiness/SOURCE_AND_RIGHTS_REGISTRY.md` — 33 records.

The pack is a candidate for a qualified local educator, not an approval. `pilot:check` is **617/0**; `PILOT_APPROVALS` is empty; **0/12** lessons are educator-approved; **0/12** mappings are reviewer-confirmed; **0** qualified educator reviews; **0** learner trials; `approvedPilotPath()` is empty.

## Residual limitations and gate

The public software release is operational. The controlled educational pilot is **not approved**. It stays blocked until real people produce:

- signed subject-teacher reviews of the 12 candidate lessons;
- reviewer-confirmed curriculum mappings;
- a named school or learning organisation and local education lead;
- legal/safeguarding and data-governance review;
- supervised learner evidence with a baseline and outcome measure.

No educator review, learner trial or approval was fabricated in this work.
