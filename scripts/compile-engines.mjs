// ONE compile mirror for the verification pipeline.
//
// `npm run verify` and `npm run content-check` are two entry points onto the
// same compiled engines, and this module owns the source list and the output
// directory so there is exactly one mirror (`.verify`) to build and reason
// about. The content graph is compiled WITH the engines rather than beside
// them: it is a gate on `npm run verify`, and a gate that compiles its own
// private copy can silently disagree with the code it is judging.
//
// `lib/content-graph.ts` imports only these engines, so the list below is also
// the graph's own dependency set — a new import in the graph that is not
// compiled here fails the build loudly rather than at runtime.
import { execSync } from "node:child_process";

export const ENGINE_SOURCES = [
  "lib/genome.ts",
  // THE INTERACTIVE MODELS AND THE RESEARCH REGISTER. Both are pure data/logic and
  // both are ASSERTED (a model that draws a claim its arithmetic does not support,
  // and a register that claims an inspection that did not happen). A module the
  // suite requires must be compiled here, or the mirror on disk is stale.
  "lib/interactive-models.ts",
  "lib/learning-research.ts",
  "lib/pilot-models.ts",
  // THE FRACTION PAIR. Compiled with the models because their sentences — the
  // half-benchmark, the common denominator, and the claim that the wrong sum is
  // smaller than one of its parts — are arithmetic, and a bar that shades the sum
  // can disagree with the paragraph beside it.
  "lib/fraction-models.ts",
  "lib/model-coverage.ts",
  "lib/model-evidence.ts",
  // WHAT EACH MODEL IS NOT. The assumptions an educator pack must print are data,
  // compiled with the models so the pack cannot describe a model the product no
  // longer ships and the gate can require every model to state its limits.
  "lib/model-assumptions.ts",
  // WHAT EACH MODEL IS FOR, per concept: the objective, the prediction the learner
  // commits to first, and the teacher notes a review pack is built from. Compiled
  // with the models because the suite asserts every modelled concept has one and
  // that its prediction has exactly one right option.
  "lib/model-teaching.ts",
  "lib/misconceptions.ts",
  // The demand ladder, on its own so the question SERVE and the diagnostic
  // REPORT read one definition rather than two that agree by luck.
  "lib/skills.ts",
  // THE GUIDED-PRACTICE COMPARISON. Pure, and compiled with the engines so the
  // suite can pin the line between a safe verdict and an honest conditional.
  "lib/attempt-feedback.ts",
  "lib/questions.ts",
  "lib/questions-deep.ts",
  // The per-SUBJECT depth layers: a subject with no depth family of its own
  // declared an advanced difficulty it could not serve, so its families are
  // compiled with the bank that composes them — a mirror that omitted one of
  // these files would measure a bank the product does not run.
  "lib/questions-computing.ts",
  "lib/questions-chemistry.ts",
  "lib/questions-physics.ts",
  "lib/questions-biology.ts",
  // THE MISSING MIDDLE — the band-3/4 families the audit measured as
  // unreachable for 50 of the 135 concepts. Compiled with the bank that
  // composes them, so the ceiling gate and the content audit measure the REAL
  // composed generator rather than a parallel list.
  "lib/questions-mid-maths.ts",
  "lib/questions-mid-computing.ts",
  "lib/questions-mid-physics.ts",
  "lib/questions-mid-chemistry.ts",
  "lib/questions-mid-biology.ts",
  // The numeric-item families (§6): the concepts whose questions could only
  // ever be four printed options, given an answer box. Compiled with the bank
  // because the bank composes them, so the gate asserts the coverage on the
  // REAL composed generator rather than a parallel list.
  "lib/numeric-items.ts",
  "lib/numeric-items-core.ts",
  // The ONE answer-identity and grading rule. Pure, and shared by the server
  // grade, the static twin and the serve search — a typed answer and its
  // equivalent option must be the same answer everywhere, so it is compiled
  // with the rest rather than left to each caller to re-derive.
  "lib/answer.ts",
  // THE SOURCE RIGHTS REGISTRY and the content-platform resource layer. The
  // lesson validator checks a source's recorded use against `decideUse`, so the
  // registry must be in the same mirror as the document it judges.
  "lib/source-registry.ts",
  // Mathematical equivalence for expression/equation responses. A formula box
  // that compares strings marks `2(x+3)` wrong; this module is the one rule.
  "lib/math-expression.ts",
  "lib/content-platform/types.ts",
  // The review contract is compiled with the documents it judges: a gate that
  // only checks the draft's shape cannot tell an approval from an approval of
  // the previous version.
  "lib/content-platform/review.ts",
  "lib/content-platform/resources.ts",
  "lib/content-platform/validate.ts",
  "lib/content-platform/flagships.ts",
  "lib/content-platform/capability.ts",
  // The equivalence marker for algebraic responses. It must be compiled with
  // the structured items that call it, or the mirror cannot even load them.
  "lib/algebra.ts",
  "lib/plot-geometry.ts",
  "lib/structured-items.ts",
  // The re-framer, and its own question — can this concept's questions be put
  // on a second surface at all? The decision engine asks it (a TRANSFER
  // recommendation the serve cannot honour is a promise the product cannot
  // keep), so the mirror has to carry it for the engine to be judged whole.
  "lib/transfer.ts",
  "lib/diagnostic.ts",
  // The proof vocabulary and the retention rule: what one answer ESTABLISHED,
  // in one place, asked by the live model, the assignment monitor, the grade a
  // learner is shown and the surfaces that name a verdict. Pure, so the server
  // modules in this list can share it without dragging a graph behind it.
  "lib/proof.ts",
  "lib/progress.ts",
  "lib/progress-types.ts",
  "lib/socratic.ts",
  "lib/i18n.ts",
  // The learning-language vocabulary is merged into the one dictionary, and the
  // language context is what turns profile fields into teaching instructions.
  "lib/i18n-learning.ts",
  "lib/language-profile.ts",
  "lib/matcher.ts",
  "lib/retention.ts",
  "lib/hints.ts",
  "lib/teacher-plan.ts",
  "lib/microdiag.ts",
  "lib/starter.ts",
  // THE LESSON FORMAT. Compiled with the engines because the read stage renders
  // it and the suite MEASURES it: every plan must name a real concept, carry a
  // real sequence, and be longer than the prose paragraph it replaces. A plan
  // table that no test compiles is a table nobody has checked.
  "lib/lesson-plans.ts",
  // THE SECOND EXPLANATION. Compiled with the plans because the public lesson
  // page and the source gate must read the same URL table: a source the page
  // shows and a source the gate checks cannot be two different lists.
  "lib/teaching-sources.ts",
  "lib/lesson-plans-intl.ts",
  "lib/lesson-plans-lens.ts",
  "lib/lesson-plans-maths.ts",
  "lib/lesson-plans-science.ts",
  "lib/lesson-plans-computing.ts",
  "lib/lesson-plans-supplemental.ts",
  "lib/lesson-map.ts",
  "lib/theory-map.ts",
  // The public door's one owner. It is compiled here so `verify` can compare it
  // with the authored registry rather than trusting a hand-picked list in a page.
  "lib/public-lessons.ts",
  // THE LESSON RESOURCE SET. Composed from the authored lesson, the verified
  // second explanations, the inspected research, the published curriculum
  // mappings and the printables. Compiled because the gate must judge the REAL
  // set a lesson renders, including its rights gate and its recorded gaps — not
  // a parallel list maintained in the test.
  "lib/resource-set.ts",
  // THE OFFICIAL EXAMINATION DIRECTORY. Compiled with the resource set because
  // the gate must check every awarding-body URL, rights note and access claim,
  // and the coverage screen renders the same records rather than a second list.
  "lib/exam-resources.ts",
  // THE LAST LIVE LINK CHECK. Compiled with the resource set because a card must
  // be able to say a source was blocked or unreachable at the last check, rather
  // than presenting a dead link as if it worked.
  "lib/resource-link-status.ts",
  // The beginner route and its device-local reading checkpoints. Compiled with
  // the public door because `scripts/public-learning-check.mjs` checks the
  // sequence against the authored registry, and drives corrupt-storage handling
  // on the REAL storage module rather than a second copy in the test.
  "lib/beginner-pathway.ts",
  "lib/start-level.ts",
  "lib/start-level-routes.ts",
  "lib/public-progress.ts",
  "lib/lesson-media.ts",
  // EXACT-CONCEPT RESOURCES. The recommender and the pilot eligibility list are
  // compiled with the lessons because the multilingual gate asserts the served
  // decision (language match, text-only suppression, offline eligibility) rather
  // than reading the page for a conditional string.
  "lib/pilot.ts",
  "lib/exact-resources.ts",
  "lib/i18n-lessons.ts",
  "lib/subject-atlas.ts",
  // FIGURE GEOMETRY. Compiled with the engines because the claims a diagram
  // makes are arithmetic: a number line's arrow must travel the way the sign
  // says, a balance's pans must hold what the equation says, an area model's
  // cells must be labelled with the PRODUCT of their bands. The renderer maps
  // these numbers to SVG, so this is the only place they can be checked without
  // looking at a picture.
  "lib/figures.ts",
  // THE TARGETED REPAIR. Compiled with the engines because the suite checks the
  // claims it makes AGAINST the bank: every authored repair must be attached to
  // a misconception that really lists its concept, and that concept's items must
  // really carry the tag — a repair for a slip no item can reveal is a card that
  // never renders, which is indistinguishable from a broken feature.
  "lib/repair.ts",
  "lib/access.ts",
  "lib/mastery.ts",
  // The curriculum REGISTRY (§7): the country → education-system → years →
  // qualifications data model, which lib/curriculum.ts now derives its routes
  // from. Compiled with the rest because the suite asserts the pathway rules
  // BEHAVIOURALLY (Cameroon's two systems offer two disjoint course sets; an
  // unmapped country is never handed a national course of another country)
  // rather than reading the data file for a string.
  "lib/curricula/registry.ts",
  // WHAT A COUNTRY CHOICE MEANS (lib/curricula/availability.ts). Compiled
  // because its six facts are the ones the product used to collapse into one
  // number, and the gate has to assert them apart.
  "lib/curricula/availability.ts",
  // WHICH PART OF A COUNTRY DECIDES THE LANGUAGE (lib/regions.ts). Compiled
  // because the suite asserts the table against the fifteen languages
  // lib/i18n.ts actually ships — a region pointing at a language this build
  // does not have is a silent fallback, not an error, and it is data a person
  // edits by hand.
  "lib/regions.ts",
  // THE EXPLANATION CHECKER, ungraded (lib/peer-review.ts). Compiled because the
  // suite asserts the thing that cannot be seen in the UI: that its return value
  // carries no verdict, percentage or score — and, measured, that a correct
  // explanation in different words matches nothing, which is why it may not be
  // turned back into a mark.
  "lib/peer-review.ts",
  // The syllabus mappings: the data a ministry can audit, compiled with the
  // registry that reports on it so the gate compares the two in one place.
  "lib/curricula/mappings.ts",
  "lib/curriculum.ts",
  "lib/deadline.ts",
  "lib/specifications.ts",
  // THE SUBJECT PAGE'S START RULE. Pure, and compiled because the suite asserts
  // the boundary that caused the P0 defect: a decision hint from another
  // subject, or a concept outside the chosen course, may never become the
  // button a learner presses on this page.
  "lib/subject-start.ts",
  // What a course can ACTUALLY serve, measured from its generators. Imported
  // by no engine module — it exists so a surface can state the gap honestly,
  // and it imports both questions.ts and specifications.ts, so it must stay
  // a leaf or the module graph closes a cycle.
  "lib/content-ceiling.ts",
  "lib/questions-senior.ts",
  // The target environment, its derived answers, and the deployment's own
  // configuration report. Pure (an env object in, a report out, no disk), so the
  // suite can pin the rules that /api/ready and `npm run production-check` both
  // act on — one definition, two callers, no second opinion about what
  // "configured" means.
  "lib/deployment.ts",
  "lib/version.ts",
  "lib/env.ts",
  // The profile's own shape (a new learner state, and the wire-stripping rule)
  // is pure, so it lives outside the fs-bound store and both builds share it.
  "lib/learner-profile.ts",
  "lib/learner-work.ts",
  "lib/learner-model.ts",
  "lib/foundations.ts",
  // The append-and-project path, with its storage injected: the server uses the
  // JSONL store, the static build uses localStorage, and one module decides
  // the order of operations for both.
  "lib/ledger.ts",
  // ── THE SHARED CLIENT LAYER, COMPILED WITH THE ENGINES ──────────────────
  // Every page asks for an OPERATION (lib/api/client.ts) and never for a URL,
  // and lib/api/transport.ts is the one module that knows how an operation
  // travels. Compiled here because the published static build has to reach the
  // SAME operations with no server at all — which is the whole point of the
  // seam — and because the gate suite can then hold the seam still: installing
  // a wire must move every call, INCLUDING the answer (lib/sync-queue.ts
  // reached `fetch` itself until `setAnswerWire` closed that hole).
  "lib/api/identity.ts",
  // The shared-device roster is pure ordering over an injected key-value store,
  // which is what lets `npm run verify` drive the cap and the dedupe on a Map
  // instead of trusting a localStorage it cannot reach from node.
  "lib/device-roster.ts",
  "lib/api/transport.ts",
  "lib/api/client.ts",
  // ── THE SERVE, WITHOUT A TRANSPORT ──────────────────────────────────────
  // A serve is answered in two places — the Next route handler and the
  // published static build — and both must make the SAME educational decision:
  // which band, whether the recall is due, which draw, which served keys are
  // excluded, what gets staged. It used to live in the route with a copy in
  // docs/app.js, and the copy had already drifted (the page read the concept's
  // own subject's course, the route the profile's first one). Compiled here so
  // the static build can reach the ONE decision, and asserted by
  // scripts/verify-engines.mjs so neither caller can quietly re-derive it.
  "lib/operations.ts",
  "lib/next-engine.ts",
  // THE ONE CANONICAL NEXT ACTION. Home and My Evidence render this module's
  // answer; compiling it here is what lets the usability-test regression assert
  // that an unplaced learner is offered a starting-point check rather than a
  // concept nobody's evidence supports.
  "lib/next-action.ts",
  // How long a lesson is likely to take, measured from its own text. Pure, and
  // asserted so an "about N minutes" label cannot drift into invented precision.
  "lib/lesson-timing.ts",
  // The studio's words in the lesson's language. The storyboard imports it, and
  // the suite asserts that a Spanish studio never falls back to English chrome.
  "lib/lesson-studio-i18n.ts",
  "lib/lesson-storyboard.ts",
  // THE AUDIO-FIRST LESSON. The renderer and the gate must measure the SAME
  // frames a learner hears, and the voice normaliser is asserted on the real
  // authored chemistry text — so both compile with the lessons they describe.
  "lib/lesson-audio-config.ts",
  "lib/lesson-audio-coverage.ts",
  "lib/lesson-audio.ts",
  "lib/lesson-audio-frames.ts",
  "lib/chemistry-placement.ts",
  "lib/session.ts",
  // THE MOTIVATIONAL FOLD (lib/momentum.ts). Compiled with the engines because
  // what it claims is a FACT ABOUT THE RECORD — which days hold an answer, and
  // which answer crossed a milestone — and neither is visible in a rendered
  // page. A streak that counted a login, or a milestone dated the day the panel
  // was opened, would look identical on screen; only drawing events with a known
  // clock can tell them apart.
  "lib/momentum.ts",
  // THE MISTAKES FOLD (lib/mistakes.ts). It decides what a wrong answer is
  // worth telling a learner, and the rule that matters — a miss with no named
  // belief still counts — is invisible in a rendered page: an empty list and a
  // list of unnamed rows look equally "worked" until you draw the record.
  "lib/mistakes.ts",
  "lib/papers.ts",
  "lib/paper-analysis.ts",
  "lib/content-i18n.ts",
  "lib/subjects.ts",
  // ONE LESSON SEARCH, TWO SURFACES. The hub and the topbar must agree on what
  // counts as a match, and the bar must not be able to find less than the hub.
  // Compiled here so the contract is asserted without a browser: subject ids
  // (`maths`), displayed labels, translated titles and accent folding.
  "lib/lesson-search.ts",
  // Every number the product publishes about itself, derived from the code that
  // makes it true. Compiled with the rest because the suite must hold the
  // CLAIMS and the FACTS together: the copy in all fifteen dictionaries carries
  // placeholders, and this module is the only thing that can fill them. While it
  // sat outside the mirror the dictionary could say 43 about a catalogue of 53
  // and no assertion in the repository could tell.
  "lib/claims.ts",
  "lib/question-bank.ts",
  "lib/content-rights.ts",
  "lib/personal-paper.ts",
  "lib/app-state.ts",
  "lib/local-ai.ts",
  "lib/local-model.ts",
  "lib/evidence.ts",
  "lib/replay.ts",
  "lib/decision.ts",
  // The storage port and the file backend behind it (docs/STORAGE_SPEC.md).
  // Compiled — and required from .verify/ — so the suite can assert that the file
  // backend really implements every method the port declares, and that a
  // deployment asking for a backend this build cannot serve is REFUSED rather
  // than quietly given a file store.
  "lib/server/storage.ts",
  "lib/server/storage-file.ts",
  // The DATABASE backend. Compiled and required with the rest because the port's
  // completeness claim is about BOTH backends: a method declared in the interface
  // and answered `undefined` by this object is the failure the port exists to
  // prevent, and it is only visible if the object is loaded.
  "lib/server/storage-postgres.ts",
  // THE DATABASE CONNECTION (docs/STORAGE_SPEC.md slice 4). Compiled with the rest
  // even though nothing serves from it yet, because the two claims it makes are
  // checkable NOW and are the ones a database deployment gets wrong quietly: a
  // deployment that asks for Postgres and has no connection string must be REFUSED
  // rather than served a file store, and a database that cannot be reached must be
  // reportable as unreachable without being confused with an empty one. The suite
  // drives both against a real server when one is configured, and skips with the
  // reason stated when none is — never a pass it did not earn.
  "lib/server/pg.ts",
  "lib/server/store.ts",
  // The erasure log. An erase records the INTENT as well as removing the data,
  // because a backup taken earlier still holds the learner and restoring it is
  // the one thing a backup is for. The suite drives the real applier over temp
  // directories — including the archive-taken-before-the-erase case — so it is
  // compiled with the rest rather than described in prose.
  "lib/server/erasures.ts",
  // ONE ERASURE, TWO CALLERS, ONE ORDER (docs/STORAGE_SPEC.md §14 decision 2):
  // the workflow the live route and a restore both run. Compiled and required by
  // the suite so the two targets are driven against the SAME assertions — the
  // live port and a restored directory — which is the only way to catch the F-2
  // class of defect (one path removing a learner's personal papers and the other
  // leaving them) rather than describing it.
  "lib/server/erasure.ts",
  // Real accounts: scrypt hashing, the signed session token, and the cookie
  // attributes. Compiled with the rest so the suite can assert the SESSION
  // FLAGS BEHAVIOURALLY (Secure follows the scheme, never blanket-on or
  // blanket-off) rather than reading the source for a string.
  "lib/server/auth.ts",
  // The mail door and the email proof. Compiled with authentication because
  // they are the same lifecycle: a token is minted by the sign-up path, hashed
  // by the store and consumed by a route, and a mirror that omitted them would
  // measure a sign-up that cannot prove an address.
  "lib/server/seo.ts",
  "lib/server/mail.ts",
  "lib/server/verification.ts",
  // THE WAY BACK IN (lib/recovery-code.ts). Compiled because its claims are the
  // ones a credential must not get wrong quietly: the printed length has to buy
  // the entropy the header claims, the alphabet has to exclude the characters a
  // human misreads, and minting must come from the platform CSPRNG rather than
  // `Math.random`. None of those is visible in a screenshot of the screen.
  "lib/recovery-code.ts",
  // INTEROPERABILITY (lib/export/*): a QTI package a Moodle can import, a OneRoster
  // roster bundle, and a CASE framework. Compiled and required so the suite can
  // read the BYTES it produces — the ZIP's own structure, XML escaping of a prompt
  // containing `&` or `<`, and the privacy rule that a roster export carries
  // handles rather than addresses — instead of trusting a route that returned 200.
  "lib/export/zip.ts",
  "lib/export/qti.ts",
  "lib/export/oneroster.ts",
  "lib/export/case.ts",
  // THE ATTEMPT COUNT on the sign-in door (docs/SECURITY.md §9 blocker 1).
  // Compiled and required by the suite because the two claims worth making
  // about it are BEHAVIOURAL and neither is visible in a code read: a refused
  // attempt must not extend the window (otherwise an attacker holds a lockout
  // open forever), and a window must close on its own with no request at all.
  // Both need an injected clock, which is why the module takes one.
  "lib/server/rate-limit.ts",
  // WHO IS THIS REQUEST FROM: the ingress contract behind every SOURCE-keyed
  // bound. Compiled because its claims are all about adversarial input — a
  // forged first entry, a duplicated header, a chain shorter than the declared
  // topology, an address that is really a string — and none of those is visible
  // in a code read, while getting one wrong is a bypass an attacker drives.
  "lib/server/client-address.ts",
  // THE LEDGER, and the pair matters: `evidence.ts` is the FACADE the application
  // calls (it holds the port and no storage), `evidence-file.ts` is the file
  // backend's own JSONL implementation behind it. Both are compiled because
  // `storage-file.ts` requires the second and the suite requires the first — and
  // because the suite asserts the split architecturally: the facade must contain
  // no file plumbing, and the file ledger must have exactly ONE importer.
  "lib/server/evidence.ts",
  "lib/server/evidence-file.ts",
  "lib/server/projection.ts",
  // THE LEARNER TRANSACTION, AS THE APPLICATION REACHES IT (docs/STORAGE_SPEC.md
  // §14, phase C). Compiled with the rest because the suite holds two claims about
  // it: the routes reach a transaction through this door rather than through the
  // store's own file-backend function, and a transaction cannot reach the PORT for
  // its ledger — the second is asserted by driving one with the port replaced by a
  // backend that refuses, which is the boundary §14.1's deadlock lives at.
  "lib/server/transaction.ts",
  "lib/server/decision.ts",
  "lib/content-graph.ts",
  // The read half of the loop (evidence → what the learner is told). It is a
  // client module, and it belongs here because the suite asserts its behaviour
  // (dimension rows, "unmeasured" honesty) IN the same compiled mirror the rest
  // of the pipeline runs from — no block may depend on another block's private
  // compile step to load it.
  "lib/evidence-view.ts",
  // Prompt formatting (prose vs code). Pure and shared with the static build,
  // so the suite can assert the split on the REAL questions rather than reading
  // a regex over a renderer's source.
  "lib/prompt.ts",
  // Maths formatting (`5/6`, `10^4`, `sqrt(18)`, `x_{n+1}` → what a textbook
  // prints). Compiled with the rest for the same reason: the suite draws EVERY
  // generator and asserts no served prompt, option or explanation still prints
  // the notation an author typed, which is a claim about the real bank.
  "lib/math-text.ts",
  // The AI layer's grounding. It belongs in the same mirror for the same
  // reason: the suite asserts that the tutor's input IS the decision the
  // surfaces display, and that nothing on the AI path can write. Both claims
  // are about these three modules, so they must be compiled with the rest
  // rather than loaded from a private copy.
  "lib/tutor-context.ts",
  "lib/llm.ts",
  "lib/server/tutor.ts",
  // The room's tutor turn. Same reason again: the suite asserts that a shared
  // room resolves an HONEST focus (never a default from another subject) and
  // that its disclosure is the source that actually answered — claims about
  // this module, so it is compiled with the rest.
  "lib/server/room-tutor.ts",
  // The assignment derivation. The suite asserts the monitor's numbers come
  // from the ledger over the assignment's own window (and that a device's
  // claimed clock cannot move them), so this module is compiled with the rest
  // rather than described in prose.
  "lib/server/assignment-view.ts",
  // Who is in a class, and who is one of its STUDENTS. The two modules that
  // answer those questions for the roster, the monitor and the printed plan are
  // compiled too, so the suite can assert the rules BEHAVIOURALLY (the class's
  // teacher is a member but not a student) instead of reading their source for
  // a string — which is what it had to do while they lived outside the mirror.
  "lib/server/class-membership.ts",
  "lib/server/class-view.ts",
  // §8 · The evidence-to-intervention loop's two server modules: the PURE
  // findings derivation (needs.ts — the suite asserts its population rules
  // behaviourally: unmeasured members counted, never excluded; thin findings
  // marked, never inflated) and the record store (interventions.ts), so the
  // suite can drive propose→assign→read→decide against the REAL modules
  // rather than reading their source for a string.
  "lib/server/needs.ts",
  "lib/server/interventions.ts",
  // The offline answer queue. It is a client module too, and it belongs here for
  // the same reason as the two above: the suite drives its dedupe, ordering and
  // retry behaviour directly, on the REAL module the browser loads, rather than
  // describing it in prose and hoping.
  "lib/sync-queue.ts",
  // ── ADAPTIVE INSTRUCTION ────────────────────────────────────────────────
  // The nine-strategy engine and its authored modular-arithmetic slice. It
  // compiles with the learner model it consumes, so the suite can test the
  // decisions against real ConceptEvidence rather than a parallel simulation.
  "lib/adaptive-instruction/types.ts",
  "lib/adaptive-instruction/abilities.ts",
  "lib/adaptive-instruction/misconception-detection.ts",
  "lib/adaptive-instruction/student-state.ts",
  "lib/adaptive-instruction/instructional-content.ts",
  "lib/adaptive-instruction/scaffolding-controller.ts",
  "lib/adaptive-instruction/progress-evaluator.ts",
  "lib/adaptive-instruction/adaptation-policy.ts",
  "lib/adaptive-instruction/strategy-selector.ts",
  "lib/adaptive-instruction/adaptive-instruction-engine.ts",
  "lib/adaptive-instruction/index.ts",
  // ── AUTHORED TEACHING ───────────────────────────────────────────────────
  // The lesson contract, the five subject frameworks, the gate's pure rules and
  // the authored set itself. Compiled with the engines because `npm run verify`
  // must judge the REAL lessons against the REAL standard — a gate that reads a
  // parallel copy of either cannot tell an authored lesson from a plan.
  "lib/lesson-contract.ts",
  // THE ASSESSMENT-INTELLIGENCE RECORD. Compiled with the engines because the
  // blueprint is data a gate must judge: source permission, independent marking
  // points, originality and the absence of a review claim are all assertions,
  // not prose. The blueprint is a LEAF so it cannot drag the question bank in.
  "lib/assessment-intelligence.ts",
  "lib/assessment-blueprints/diet-digestion.ts",
  "lib/assessment-blueprints/physics-energy.ts",
  // The THIRD response format. Compiled so the blueprint gate, the marking gate
  // and the table branch are measured through the same mirror the app uses.
  "lib/assessment-blueprints/maths-tables.ts",
  // THE COMPILER INTO THE REAL MARKER. It imports structured-items rather than
  // re-implementing marking, and the review gate in front of serving is the
  // reason this module can exist without putting an unreviewed item live.
  "lib/assessment-serving.ts",
  // The durable human-review contract. Compiled with the lessons because the
  // catalogue and the validation pack must judge a review against the SAME
  // content hash the intake route used; a second hash would let an edited
  // lesson inherit an old approval.
  "lib/validation/types.ts",
  "lib/validation/review.ts",
  "lib/lesson-figure.ts",
  "lib/lesson-frameworks.ts",
  "lib/lesson-verify.ts",
  "lib/lesson-assessment.ts",
  "lib/lesson-interactions.ts",
  "lib/offline-assessment.ts",
  "lib/lesson-translate.ts",
  // The printables and the teacher-led run of show. Compiled with the authored
  // set because the low-resource gate must prove EVERY authored lesson can be
  // printed, keyed and presented, and that the worksheet contains no answers.
  "lib/lesson-print.ts",
  "lib/classroom-session.ts",
  "lib/classroom-context.ts",
  // THE STEP BEFORE EVERY LESSON. The placement staircase, the class bands and
  // the move-up rule are decisions, not copy: the gate has to drive them on the
  // real module to prove an unmeasured pupil is never handed a level and a
  // group answer never promotes a child.
  "lib/right-level.ts",
  // The band's paper check. Compiled because the sheet's two promises are
  // checkable and neither is visible on a printed page: the pupil sheet must
  // carry no answer, and the same rung on the same date must draw the same
  // six items or two classes are not sitting the same test.
  "lib/right-level-sheet.ts",
  // THE RUNG, APPLIED TO THE SERVE. Compiled because its claim is a behaviour,
  // not a shape: a pupil placed at rung 2 must not be served a stage-3 concept,
  // and the gate drives that on the real resolver.
  "lib/right-level-serve.ts",
  "lib/teacher-guide.ts",
  // The Number checkpoint's own item bank. Compiled because its public view is
  // a security boundary: the page is allowed to show prompts and marks, and is
  // never allowed to serialise the authored answer, accepted list or marking
  // criteria into the browser payload. The gate walks that view and also checks
  // that no item is an authored lesson's assessment item.
  "lib/number-checkpoint.ts",
  "lib/probability-simulation.ts",
  "lib/probability-activities.ts",
  "lib/lessons/authored/sw/index.ts",
  "lib/lessons/authored/fr/index.ts",
  "lib/lessons/authored/pt/index.ts",
  "lib/lessons/authored/es/index.ts",
  "lib/lessons/authored/ar/index.ts",
  "lib/lessons/authored/hi/index.ts",
  "lib/lesson-plan-figures-hi.ts",
  "lib/lesson-plan-figures-bn.ts",
  "lib/lesson-frame-figures-bn.ts",
  "lib/lesson-plan-figures-ha.ts",
  "lib/lesson-frame-figures-ha.ts",
  "lib/lesson-plan-figures-am.ts",
  "lib/lesson-frame-figures-am.ts",
  "lib/lesson-plan-figures-id.ts",
  "lib/lesson-frame-figures-id.ts",
  "lib/lesson-plan-figures-vi.ts",
  "lib/lesson-frame-figures-vi.ts",
  "lib/lesson-plan-figures-es.ts",
  "lib/lesson-frame-figures-es.ts",
  "lib/lesson-plan-figures-fr.ts",
  "lib/lesson-frame-figures-fr.ts",
  "lib/lesson-plan-figures-pt.ts",
  "lib/lesson-frame-figures-pt.ts",
  "lib/lessons/authored/bn/index.ts",
  "lib/lessons/authored/ha/index.ts",
  "lib/lessons/authored/am/index.ts",
  "lib/lessons/authored/id/index.ts",
  "lib/lessons/authored/vi/index.ts",
  "lib/lessons/authored/maths-fractions.ts",
  "lib/lessons/authored/physics-circuits.ts",
  "lib/lessons/authored/chemistry-equations.ts",
  "lib/lessons/authored/biology-photosynthesis.ts",
  "lib/lessons/authored/computing-what-is-code.ts",
  "lib/lessons/authored/place-value.ts",
  "lib/lessons/authored/decimals.ts",
  "lib/lessons/authored/addition.ts",
  "lib/lessons/authored/subtraction.ts",
  "lib/lessons/authored/rounding.ts",
  "lib/lessons/authored/multiplication.ts",
  "lib/lessons/authored/division.ts",
  "lib/lessons/authored/negatives.ts",
  "lib/lessons/authored/order-ops.ts",
  "lib/lessons/authored/fraction-ops.ts",
  "lib/lessons/authored/percentages.ts",
  "lib/lessons/authored/maths-quadratics.ts",
  "lib/lessons/authored/maths-completing-square.ts",
  "lib/lessons/authored/biology-cells.ts",
  "lib/lessons/authored/physics-forces.ts",
  "lib/lessons/authored/chemistry-periodic-table.ts",
  "lib/lessons/authored/chemistry-compounds-mixtures.ts",
  "lib/lessons/authored/computing-searching.ts",
  "lib/lessons/authored/biology-enzymes.ts",
  "lib/lessons/authored/chemistry-atoms-elements.ts",
  "lib/lessons/authored/computing-variables.ts",
  "lib/lessons/authored/biology-diffusion.ts",
  "lib/lessons/authored/chemistry-electron-shells.ts",
  "lib/lessons/authored/computing-loops.ts",
  "lib/lessons/authored/biology-respiration.ts",
  "lib/lessons/authored/biology-breathing-gas.ts",
  "lib/lessons/authored/biology-digestion.ts",
  "lib/lessons/authored/biology-microscopy.ts",
  "lib/lessons/authored/computing-conditionals.ts",
  "lib/lessons/authored/computing-binary.ts",
  "lib/lessons/authored/computing-lists.ts",
  "lib/lessons/authored/computing-functions.ts",
  "lib/lessons/authored/computing-dictionaries.ts",
  "lib/lessons/authored/maths-algebra-expressions.ts",
  "lib/lessons/authored/maths-angles-lines.ts",
  "lib/lessons/authored/maths-area-perimeter.ts",
  "lib/lessons/authored/maths-averages.ts",
  "lib/lessons/authored/maths-coordinates.ts",
  "lib/lessons/authored/maths-data-charts.ts",
  "lib/lessons/authored/maths-indices-intro.ts",
  "lib/lessons/authored/maths-probability-basics.ts",
  "lib/lessons/authored/maths-ratio.ts",
  "lib/lessons/authored/maths-proportion.ts",
  "lib/lessons/authored/maths-sequences.ts",
  "lib/lessons/authored/maths-linear-equations.ts",
  "lib/lessons/authored/translations.ts",
  "lib/lessons/authored/computing-gaps.ts",
  "lib/lessons/authored/maths-gaps-1.ts",
  "lib/lessons/authored/maths-gaps-2.ts",
  "lib/lessons/authored/maths-gaps-3.ts",
  "lib/lessons/authored/maths-gaps-4.ts",
  "lib/lessons/authored/maths-gaps-5.ts",
  "lib/lessons/authored/maths-gaps-6.ts",
  "lib/lessons/authored/maths-gaps-7.ts",
  "lib/lessons/authored/physics-gaps-1.ts",
  "lib/lessons/authored/physics-gaps-2.ts",
  "lib/lessons/authored/physics-gaps-3.ts",
  "lib/lessons/authored/physics-gaps-4.ts",
  "lib/lessons/authored/index.ts",
  // THE HONEST CATALOGUE. Compiled so scripts/catalogue-check.mjs can assert
  // every count the public /catalogue page prints against the real engines.
  "lib/catalogue.ts",
  // THE CLASS TEST PACK. Compiled so scripts/class-test-check.mjs can assert
  // the page, the PDF and the printable pack all come from one content source.
  "lib/class-test.ts",
];

export const MIRROR_DIR = ".verify";

/** Compile the engine sources into the one mirror, or throw on a type error. */
// ONCE PER PROCESS, however many modules ask. Two entry points now share these
// compiled engines (the benchmark and the north-star report), and each one
// importing the mirror meant `tsc` ran twice for one run. The mirror is a
// function of the sources, so a second compile in the same process cannot
// produce anything the first did not.
let compiled = false;

export function compileEngines() {
  if (compiled) return;
  compiled = true;
  execSync(
    `npx tsc ${ENGINE_SOURCES.join(" ")} --outDir ${MIRROR_DIR} --module commonjs --target es2020 ` +
    "--skipLibCheck --esModuleInterop --strict",
    { stdio: "inherit" },
  );
}
