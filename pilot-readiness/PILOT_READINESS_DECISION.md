# Pilot readiness decision — 7 December 2026

## Decision

**Retain the deployed public release. Do not open a controlled educational pilot.**

No critical defect was found; the deployed release is retained for public, no-account lessons. The evidence does **not** support placing a supervised pupil cohort on it. The controlled-pilot stage gate is blocked, and no educator or learner validation exists.

This is a decision, not a new feature programme.

> **Engineering findings closed 7 December 2026.** The advanced-science routing, accessibility, offline and `/start` findings recorded below were fixed and verified in `pilot-readiness/ENGINEERING_CLOSURE_2026-12-07.md`. The educational-validation gate is unchanged and still blocked: 0 educator approvals, 0 confirmed mappings, 0 reviews and 0 learner trials. The earlier measurements below are retained as the audit trail, not as current results.

## Release identity

| Check | Result |
|---|---|
| Deployment | `https://non-profit-bay.vercel.app/` |
| Commit reported by `/api/health` and `/api/ready` | `b7cbfcf9da506f328774a6a7ea74dc3ddec16952` |
| Store | Postgres, `durability: "durable"`, `writesPermitted: true` |
| Readiness | `ready: true`, no problems; content loaded; data reachable |
| CI for that commit | 6 workflows completed successfully: `ci` (including `production-check`, `accessibility` and `database` jobs), `gates`, `image`, `deploy-staging`, `classroom-2`, `backup-drill` |
| Transport headers | HSTS `max-age=15552000`; CSP `frame-ancestors 'none'`; `X-Frame-Options: DENY` |

This review performed no production write. The live browser used for read-only checks had **no account session** (`/api/session` returned 401); the dashboard it displayed was a pre-existing local device profile, not live learner data. No server-side fingerprint was taken, so the claim is scoped to this review, not to every other process that may touch the deployment.

## Returning learner

The reported resume defect was tested as two separate journeys, each in an independent browser profile against an isolated scratch store on the same application code as production.

| Journey | Result |
|---|---|
| **CASE B — completed learner** | The auth + cross-device suite passed **61/0 overall**, including both CASE A and CASE B. A completed account skips the wizard, lands on `/dashboard`, and the assertion checks both the path and the dashboard heading. A second and third browser read the same server evidence; the ledger grew 1 → 2 across devices. |
| **CASE A — incomplete learner** | Resumes on the **exact owed step** (the subjects step, with `Start learning`), not step 1 and not Home. The stored Physics choice remains ticked. Signing out and back in performs a real login request. |

The isolated harness is `/tmp/om-final-auth`; the production journey was **not** run by creating a live account, because that would have written real learner data. The application commit under test is the same as production.

## Production verification actually performed

Read-only, against the live deployment:

- Homepage and `/start` render.
- `/concepts/what-is-code` renders the complete Computing lesson at 320 and 1440, including a live Pyodide code lab in the “Ready” state.
- `/concepts/fractions` renders at 320.
- `/onboarding` renders the three-step setup form for a signed-out visitor.
- `/teacher` renders the teacher-account door, not a console, when signed out.
- `/dashboard` renders for the pre-existing local device profile with evidence rows, an unfinished-session notice and one canonical next action.
- `/api/health` and `/api/ready` report the deployed commit and durable store above.

Not performed against production, deliberately:

- Account sign-up, onboarding completion, answer submission or teacher-class creation, because each writes live learner data.
- The public `/try/*` answer flow. It was exercised against the isolated local server instead.

Consequently, live account onboarding, the live account dashboard, live server evidence persistence and the live teacher console are **not** proven on production. They are proven against the isolated local store. The learning-experience and design runs below are local production-equivalent runs, not live-production writes.

## Code-runner isolation

The layer is acceptable as a client-side sandbox, not as a guarantee against a determined attacker.

- Production `/code-runner.html` is inert when opened top-level: it says the runner only executes inside a lesson’s sandboxed code lab.
- The lesson embeds it as `<iframe sandbox="allow-scripts" src="/code-runner.html">`; `allow-same-origin` is deliberately absent.
- Live inspection from the parent page returned `SecurityError` when reading the frame’s `document` and `origin`, confirming an opaque cross-origin frame.
- The runner’s CSP permits script from its own origin and `https://cdn.jsdelivr.net` only; it cannot call the application API.
- The live code-lab walk passed **57 checks** across the Computing lessons: editor focus, real key input, reset, starter failure, repaired pass, observed output, practice-feedback disclosure and sandbox disclosure.
- The walk’s process exited 2 **after** those assertions because a final CDP navigation timed out; it did not fail an isolation assertion. That distinction is recorded rather than reported as a clean pass.

## Learning experience (local production-equivalent)

- A real 320px anonymous question was served (`5/9 of 27`), answered with real keyboard input and marked by the server: one run returned **✓ CORRECT** with a worked explanation and “Independent — no hints, and you got it right. That is proof.”; a later run returned **✗ NOT YET · The answer is 6** with a repair link and “Try another”.
- The public page issues `POST /api/progress` and then reads the record; it does not mark in the browser.
- An answer reveal is not counted as learning. The reveal appears only after the server returns the grade; the evidence disclosure is separate.
- The dashboard shows one canonical next action (“Start this session”) and evidence counts. The unfinished-session notice is a second route back to the same work, not a competing action.
- The cross-device walk proved evidence persists on the server: device A answered, device B saw it, device B answered, device A revalidated and saw both.

## Design review

Seventeen route surfaces were captured at **320 / 768 / 1440** (51 route captures, plus three post-fix `/start` captures), covering home, start, curriculum, onboarding, public lesson, anonymous assessment, teacher door, authenticated teacher console, help, about, access, offline, dashboard, signed-in lesson, evidence, papers and account. All captures were measured; 320 and 1440 were visually inspected across the templates, and 768 was inspected for home, start, lesson, dashboard, onboarding, teacher, access and offline.

- No page had a horizontal document scroll at any width (`scrollWidth === innerWidth`).
- No route had zero or multiple `<h1>` elements.
- The only content wider than its box is the lesson map: at 320 it is a deliberate 440px map inside `overflow-x: auto`, with the full map also carried in its caption. The page itself remains 320px. This is an accepted responsive pattern, not hidden page overflow.
- The apparent 320 header/bottom-bar clipping in one capture was a preview screenshot scaling artefact; direct measurement showed the header at exactly 320px with every control inside it, and the public lesson rendered at a true 320px viewport.
- `verify:a11y` reported **92 passed, 3 failed** in its clean local rerun. The three failures were cold-hydration timing failures on `/access` (Standard size) and the public calculation live status (empty submission, Space activation). A warmed CDP reproduction then measured the real behaviour: Standard set the page back to **16px**, empty submission announced **“Enter a number.”**, and answer `4` announced **“✓ correct”**. An independent audit also verified Space activation as `✓ correct`. The product controls work; the local audit (`/tmp/om-final-a11y2.log`) is not reliable under this dev-server load. The clean run marks **one** surface (phone navigation) as not audited. CI’s `accessibility` job (which runs `verify:ui`, not this sweep) passed for `b7cbfcf`.
- One P2 was fixed in source: `/start` used `page-shell` without the shared `.container`, so its heading, buttons and cards were flush to the left edge at 320 and 768 while every other page had page padding. It now uses `container` as its only layout class. Post-fix captures at 320/768/1440 put the heading 16/16/374px from the edge, with the 1440 measure centered at 980px and no sideways scroll. Production `b7cbfcf` does not contain this fix, because no redeploy was authorized for a P2.
- No reproducible P0/P1 defect was found.

## Release gates

These are the gates that decide whether the deployed release is retained.

| Gate | Result |
|---|---|
| `npm run verify` | **5,135 passed, 0 failed** |
| `npm run typecheck` | **0 errors** |
| `npm run verify:auth-sync` | **61 passed, 0 failed** |
| `npm run verify:permissions` | **87 passed, 0 failed** |
| `npm run verify:auth-boundaries` | **19 passed, 0 failed** |
| `npm run verify:ui:teacher` | **27 passed, 0 failed** |
| `npm run deployment:check -- --stage=pilot-preparation` | **PASS** — Stage 1 only |
| `npm run deployment:check -- --stage=controlled-pilot` | **BLOCKED** |
| `npm run production-check` | **Not run locally** — its footprint is unmeasured on this machine. CI’s `production-check` job passed for the deployed SHA, as did `image`, `deploy-staging`, `accessibility` and `database`. |

The Postgres half of `verify` was skipped locally because `OPENMIND_TEST_DATABASE_URL` was not set; CI’s `database` job covers it. The full WCAG 2.2 AA assistive-technology test, low-end device/network test and complete offline journey are not verified for this deployment.

## Quality sweeps not passing

Both are local sweeps; neither is a CI job. CI’s `accessibility` job runs `verify:ui`, a different suite. They are recorded honestly and contribute to the pilot decision; they are not a public-release critical defect.

| Sweep | Result |
|---|---|
| `npm run verify:routes` | **9 passed, 1 failed** — `radioactivity` and `immune-health` serve an advanced learner at the same depth as a beginner |
| `npm run verify:a11y` | **92 passed, 3 failed** — the three cold-hydration timing failures reproduced as passing above; CI’s `accessibility` job passed for `b7cbfcf` |

## What the content actually is

- **Subjects:** 5 — Mathematics 68 concepts, Physics 18, Chemistry 16, Biology 16, Computing 18. **136 concepts** total.
- **Lesson plans:** 136 plan objects; **24 authored base plans** and 112 supplemental plans. The 24 are the reviewable authored base set; 136 is not a claim of 136 reviewed lessons.
- **Specifications:** **92** specifications across **73 countries**, with **72 national pathways** and 180 offerings without a national route.
- **Mappings:** **0** syllabus mappings reviewed by a qualified person.
- **Pilot candidate:** 12 lessons — 8 mathematics and 4 science — for CBSE Class 10, English medium, with `cells` included as a Class 9 prerequisite. It is a review candidate only.
- **Approvals:** `PILOT_APPROVALS` is empty; **0/12** lessons are educator-approved; **0/12** mappings are reviewer-confirmed; `approvedPilotPath()` is empty, so no learner path is open and the set-work picker is empty.
- **Curriculum fit:** the repository records that four of the eight mathematics lessons are prerequisite foundations, and that `linear-equations` and `coordinates` do not match the full Class 10 mapping statements. That is a teacher decision, not a coverage claim.
- **Source-of-truth note:** `PILOT_SCOPE.md` still says “135-concept genome” and “116 concepts without a complete lesson”; `DEPLOYMENT_READINESS.md` repeats the 116 figure. `npm run status`/`npm run verify` now report 136 plan objects, of which **24 are authored base plans and 112 are supplemental** — these are not 136 complete, reviewed lessons. The pilot decision does not rely on a coverage count; it relies on the 12-lesson pack and its 0 approvals. Reconcile the documents before quoting coverage.

## Teaching languages

- **15 interface languages:** English, Spanish, French, Portuguese, Arabic, Kiswahili, Hindi, Bahasa Indonesia, Filipino, Urdu, Persian, German, Japanese, Chinese and Bengali.
- **The 12-lesson pilot is planned as English-medium**, and the read-aloud voice is English.
- The platform also carries **one complete French `fractions` plan translation** (`LANGUAGE_COVERAGE_MATRIX.json`: `completeTranslatedLessonPairs: 1`), written against the English plan deliberately rather than machine-translated (`lib/lesson-plans-intl.ts`). Its questions, assessment instructions and marking feedback remain English. `fractions` is one of the 12 pilot mathematics lessons.
- **0 human-reviewed translations**; no Hindi, Bengali, Urdu, Nepali, Sinhala or Tamil teaching is claimed.

## Offline functionality

What exists: a service-worker/PWA shell, an offline shelf, device-local reading checkpoints, device-local marking of offline assessment, and a sync queue that sends work when connectivity returns. The public pages say offline lessons are marked on this device.

What is **not** verified: a complete offline learning journey for this deployment. The Stage 3 gate records “complete offline learning journey is not verified” and “low-end device/network test is not verified.” Do not describe the product as fully offline-capable for a pilot.

## Educator review and learner testing

- **Educator review: 0.** 0 qualified reviewers, 0/12 pilot lessons approved, 0/12 mappings confirmed, 0 reviewed assessment blueprints, 0 human-reviewed translations.
- **Learner testing: 0.** No learner trials, no baseline, no post-assessment, no retention measure, no teacher observation. Learner-tested plans: 0.
- The automated checks prove technical behaviour; they do not prove learning, curriculum fit, accessibility conformance or classroom safety.

## Known technical limitations

1. **Depth gaps:** `radioactivity` and `immune-health` serve an advanced learner at the same served difficulty as a beginner (`0.50 → 0.50` and `0.58 → 0.58`). Eight primary arithmetic concepts are ceiling-clamped and reported separately (`place-value`, `addition`, `subtraction`, `rounding`, `multiplication`, `division`, `negatives`, `order-ops`).
2. **Option bias:** 60 of 136 concepts still have an option-length tell above the 35% line; the bank-wide best length strategy is 25.2%.
3. **Papers:** 65 of 70 paper blueprints have a citation on file; 8 countries’ assessment shapes were researched and not found.
4. **Code execution:** sandbox isolation is demonstrated by the iframe’s opaque origin, its one-way CSP and the inert top-level page. It has not been adversarially penetration-tested, and it is not a server-side execution guarantee.
5. **Accessibility:** WCAG 2.2 AA is a target, not a conformance claim. No VoiceOver/NVDA, switch or eye-gaze session was performed. The 320px visual review covered layout, not every interaction state.
6. **Release checklist:** local `npm run production-check` is unproven because its disk footprint is unmeasured here; CI’s `production-check` job passed for the deployed SHA. Durable store, backup/restore, authorisation matrix and complete offline journey are not verified in the pilot evidence file even though production health reports Postgres durable and the local permission suites pass.
7. **Rate limiting:** partial; see `docs/SECURITY.md`.
8. **Support and governance:** no named support contact, no teacher training, no legal/safeguarding review, no confirmed school partner, no data-governance owner.

## Why the pilot decision is “no”

The Stage 3 gate lists the blocking conditions. Several are technical evidence gaps that were not completed here; the rest are external approvals and partnerships:

- 0/12 educator approvals and 0/12 reviewer-confirmed mappings;
- no confirmed school or education partner;
- no legal or safeguarding review;
- no verified durable-store, backup/restore, authorisation-matrix, complete-offline, low-end-device or WCAG 2.2 AA evidence **for the pilot deployment**;
- no teacher onboarding or named support contact;
- no learner evidence.

The deployed release is retained because it is healthy, its public lessons render, its returning-learner and data-boundary behaviour pass, and no critical defect was found. The controlled pilot remains closed until the Stage 3 evidence exists.
