# Resource system — final evidence and usability audit

Generated from the working tree on **2026-12-09**. This report records what was changed, what was opened, what was measured, and what is still missing. It is not a claim that the resources are educationally validated.

The scope freeze is unchanged: **136 concepts, 5 subjects, 92 specifications, 82 pathways, 15 interface languages**. No subject, country, qualification, concept or language was added.

## 1. What changed in this pass

| Change | Where | Why |
| --- | --- | --- |
| Licence and permission are now two separate fields, with a ninth verification step (`licenceIdentified`) | `lib/resource-set.ts` | "A rights record exists" was being read as "the licence is cleared". It no longer is. |
| 88 unknown-licence records are marked `permission-required`, never `verified` for licence identity | `lib/resource-set.ts`, `app/content/page.tsx` | An unknown licence cannot be counted as rights-cleared. |
| Five DOIs recorded from the sources themselves | `lib/learning-research.ts` | The register now records a DOI where the source provides one, and never invents one. |
| One inspected paper recovered from an `http` URL to its working `https` URL | `lib/learning-research.ts` | It was in the register but silently excluded from every lesson set. |
| Official examination entries now declare `finder` or `qualification-paper-page`, and the gate checks the board owns the host | `lib/exam-resources.ts`, `scripts/resource-set-check.mjs` | A global host allowlist could label a Pearson URL as AQA. |
| Complete exam inventory generated | `reports/OFFICIAL_EXAM_SOURCES.md` | Seven entries, all fields, all limitations. |
| Research paper register generated | `reports/RESEARCH_PAPER_REGISTER.md` | One row per unique paper, with depth, DOI, findings and limitations. |
| Count reconciliation added to the generated report and the dashboard | `scripts/resource-set-check.mjs`, `app/content/page.tsx` | The 20-paper / 23-record difference is now arithmetic, not a footnote. |
| Matrix now shows unknown licences and learner testing, and omits three universal columns | `app/content/page.tsx` | 136/136 rows have a lesson, worked example and diagram; the table should show what differs. |
| Matrix has a scroll hint and a sticky concept column | `app/content/page.tsx`, `app/globals.css` | The 15-column table is wider than a phone, and the concept must stay readable. |
| Hardcoded `1,399` and `1,394` references removed | `app/content/page.tsx`, `app/learn/[subject]/[concept]/layout.tsx` | The figure must come from the data. |

No URL was added to a learner-facing set unless its source was opened, read and given a rights record. No video was composed. No review was claimed.

## 2. Exact counts, and how they reconcile

The previous pass reported **1,394** records. The current register holds **1,396**. The difference is two records, and it is a recovery, not a new resource type.

| Quantity | Previous | Current | Derivation |
| --- | ---: | ---: | --- |
| Total records | 1,394 | **1,396** | 281 external + 1,115 internal |
| External records | 279 | **281** | 147 teaching + 56 research + 78 curriculum |
| Internal records | 1,115 | **1,115** | authored, generated and original assessment |
| Learner-use routes | 985 | **985** | `use === "learner"` |
| Teacher-use records | 277 (called teacher-facing) | **355** | `use === "teacher"`, including 78 curriculum citations |
| Teacher-only non-citation records | 277 | **277** | 355 teacher-use − 78 curriculum citations |
| Research references | 56 | **56** | `use === "research"` |
| Citations | 132 | **134** | 78 curriculum + 56 research, `purpose === "cite"` |
| External teaching pages | 147 | **147** | second explanations, link only |
| External records opened, read and rights-recorded | 255 | **257** | + the two recovered paper records |
| External records with no content inspection | 24 | **24** | 21 curriculum portals + 3 metadata-only research |
| External records with unknown licence | 88 | **88** | all external teaching |
| Unique research papers | 20 | **20** | `format === "research-paper"` |
| Research-paper records | 23 | **25** | one paper may inform more than one concept |
| Inspected textbook chapters | 1 | **1** | Pressbooks open textbook |
| Research reads | 24 | **26** | 25 paper records + 1 textbook record |
| Official examination entries | 7 | **7** | 6 unique pages, 5 boards |
| Printable records | 408 | **408** | worksheet, guide and key per concept |
| Saved offline packs | 12 | **12** | pilot concepts only |

### The 20-paper / 23-record discrepancy

The previous report said "23 research-paper records plus one textbook chapter"; this register says "20 research papers". Both statements were true, and together they hid a defect.

- **20** is the number of unique inspected paper sources.
- **23** was the number of composed research-paper records from **19** of those sources. A paper that informs several concepts is several records.
- The twentieth paper, `newstead-murray-1998-fractions`, was in the register but its URL was `http://`. `isSafeExternalUrl` refuses any URL that is not `https`, so the paper produced **zero** records and was silently absent from every lesson.
- The same document answers over `https://` (HTTP 206 on the check date). The URL is corrected. The paper now produces **two** records (`fractions`, `fraction-ops`).
- Therefore: **20 papers → 25 records**, plus **1 textbook → 26 research reads**.
- No paper was removed. No record was reclassified. One inspected source was recovered, and 2 external records, 2 citations, 2 reference-only records and 2 verified-external records were added with it.

This is also why the citations moved from 132 to 134. The `+2` is not a new citation policy; it is the missing paper's two records.

### The 277 beside the 355

The previous report called **277** records "teacher-facing". That count is unchanged, but the label was too broad. The records hold three uses:

- **985 learner**
- **355 teacher**, of which **78 are curriculum citations** and **277 are teacher-only** (guides, keys, plans and other teacher material)
- **56 research**

`985 + 355 + 56 = 1,396`. The **277** is the teacher-only subset, not the whole teacher role. No record changed use in this pass. The gate now reads `byUse` from one function and asserts `355 − 78 = 277`, so the label cannot drift from the data again.

### Teaching coverage behind those totals

| Dimension | Count | Meaning |
| --- | ---: | --- |
| Concepts with a core lesson | **136** | Every frozen concept. 136/136 work without an external site. |
| Concepts with an interactive model | **10** | Recorded only where a real model exists. |
| Concepts with a video | **0** | 131 concepts record "no video"; 5 candidates were watched by nobody and are not composed. |
| Concepts with an inspected research read | **10** | The other 126 have no research read. |
| Concepts with a curriculum heading | **59** | The other 77 have no published mapping. |
| Curriculum headings | **78** | From 2 published sources; 0 have a named reviewer. |
| Original assessment blueprints | **3** | 17 items, 52 marks; 0 teacher-reviewed; not served as a live assessment. |
| Printable records | **408** | Worksheet, guide and key for every concept. Not 408 tested worksheets. |
| Saved offline packs | **12** | The pilot concepts only. |
| Teacher-reviewed records | **0** | No named teacher review. |
| Learner-tested records | **0** | No learner trial or outcome study. |

### What each figure is not

- A **record** is a route or a citation, not a learning object. `1,396` is provenance.
- A **learner-facing route** can be a core lesson, a model, practice or a worksheet. It is not 985 separate lessons.
- A **research read** is a paper or chapter at a stated depth. It is not a claim that the lesson applies the finding successfully.
- A **curriculum heading** is a citation. It is not curriculum coverage.
- **408 printable records** are three routes per concept. They are not 408 tested worksheets.
- **12 saved offline packs** are the pilot concepts. They are not all 136 concepts.

`audit/resource-set.json` holds these totals. `audit/resource-records.json` holds all 1,396 records. `audit/resource-coverage.json` holds the 136-row matrix.

## 3. Official examination resources

Checked **2026-12-09**. Seven entries across **six unique pages** and **five awarding bodies**. Every link is the board's own page. OpenMind does not host, copy, translate or rehost a paper, mark scheme or examiner report.

| Awarding body | Qualification | Subject | Level or tier | Page kind | Year or session | Material | Access and rights |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AQA | GCSE Mathematics | Mathematics | GCSE, Foundation and Higher | Finder | Contents change; no single year | Official past papers, mark schemes, examiner reports | Most papers public for three years; recent series may be held for mocks. Link only. |
| AQA | A-Level Mathematics | Mathematics | A-Level | Finder | Contents change; no single year | Official past papers, mark schemes, examiner reports | Older papers public for a limited period. Link only. |
| Pearson Edexcel | GCSE Mathematics | Mathematics | GCSE, Foundation and Higher | Finder | Contents change; no single year | Official past papers, mark schemes, examiner reports | Recent 12 months for registered centres; some papers padlocked. Link only. |
| OCR | GCSE Mathematics | Mathematics | GCSE, Foundation and Higher | Finder | Contents change; no single year | Official past papers, mark schemes, examiner reports | Board policy controls which sessions are public. Link only. |
| Cambridge International | Cambridge IGCSE Mathematics (0580) | Mathematics | IGCSE, Core and Extended | Qualification paper page | 2024 papers; 2025 specimen | Official papers, mark schemes, examiner reports, specimen papers | A selection is public; schools get more. Link only. |
| Cambridge International | Cambridge IGCSE Computer Science (0478) | Computer Science | IGCSE | Qualification paper page | 2024 papers; 2023 and 2029 specimens | Official papers, mark schemes, examiner reports, specimen papers | A selection is public; schools get more. Link only. |
| CBSE | CBSE Class X | Mathematics | Class X | Finder | 2025-26; earlier years archived | Official **sample** papers and marking schemes | Public PDFs on the CBSE site. These are sample papers, not past board papers. Link only. |

**Direct PDF availability:** none is linked. Every entry is the board's own finder or qualification page. The directory deliberately does not deep-link a PDF, because a direct file is a rehosting risk and its availability changes.

**Mark schemes and examiner reports:** recorded per entry, and not presented as available to every learner. Some are published with the paper; some are for registered centres.

**What this proves:** the learner can find the awarding body's own material, and the page says whether it is a finder or a qualification page. **What it does not prove:** that OpenMind covers the qualification, that a paper's topics match an OpenMind concept, or that every session is public. No entry claims topic-level coverage.

The complete inventory is `reports/OFFICIAL_EXAM_SOURCES.md`. The shared learner panel appears on `/papers` and `/about`; both were checked at 320 and 1440 with 7 links and no page overflow. On `/papers` it is visually separate from the original OpenMind paper picker and says so.

## 4. Research register

**20 unique papers** and **one textbook chapter**. Two papers were read in full, twelve at named-section depth and six at abstract depth. Five papers record a DOI from the source. Eight papers record a method as the source states it; twelve do not, and are marked "not recorded". No paper records a peer-review status; that absence is reported, not filled.

| Paper | Depth | DOI | Concept(s) |
| --- | --- | --- | --- |
| `steinle-stacey-1998-decimals` | section | — | place-value, decimals |
| `widodo-2018-number-line-misconceptions` | abstract | — | place-value, negatives, decimals |
| `young-booth-2015-negative-magnitude` | section | — | negatives |
| `ejceel-2024-fractions-basic7` | full-text | — | fractions, fraction-ops |
| `pmc-2016-fraction-ordering` | section | — | fractions |
| `newstead-murray-1998-fractions` | section | — | fractions, fraction-ops |
| `ejmste-2022-fraction-misconceptions` | abstract | — | fraction-ops |
| `sutarto-2021-hcf-lcm-misconceptions` | section | 10.1155/2021/6581653 | factors-primes |
| `mahmud-2023-factor-tree-obstacles` | section | — | factors-primes |
| `mohyuddin-khalil-2016-primary-misconceptions` | section | — | factors-primes |
| `iop-2021-analogical-simulation` | abstract | 10.1088/1361-6552/ac03fe | electricity-circuits |
| `physrevper-2024-conceptual-resources` | abstract | 10.1103/PhysRevPhysEducRes.20.020128 | electricity-circuits |
| `tused-2007-simple-circuits` | section | — | electricity-circuits |
| `pacificu-2006-electricity-misconceptions` | full-text | — | electricity-circuits |
| `canterbury-2015-atomic-structure` | section | — | atoms-elements |
| `schmidt-2003-isotopes` | abstract | 10.1002/tea.10076 | atoms-elements |
| `acs-2006-nuclear-misconceptions` | abstract | 10.1021/ed083p1712 | atoms-elements |
| `eric-2015-draw-write-cells` | section | — | cells |
| `atlantis-2021-organelle-misconceptions` | section | — | cells |
| `eric-2025-photosynthesis-misconceptions` | section | — | cells |

The register records the title, authors, publication year, publisher or journal, stable URL, DOI, depth, method (where the source states one), what was inspected, findings, limitations, population or context, concept, and the teaching decision the source supports. Eight of 20 have a method; the other 12 say **Not recorded**. A separate research-question field is not recorded: the title and finding carry the focus, and a reviewer must check the exact wording. `reports/RESEARCH_PAPER_REGISTER.md` has the full rows.

**The textbook chapter** is `pressbooks-open-guide-search` (PALNI Pressbooks, Open Guide to Data Structures and Algorithms, chapter "Search"), inspected at section depth for `algorithms-search`. It is a research read, not a paper, and is not counted in the 20.

**What is not established:** no paper is evidence of consensus. No finding is pasted into learner copy. A paper's population and setting differ from this product's learners, and the limitations column says so. A paper tied to a concept is not evidence that the lesson teaches it effectively.

## 5. Licence and permission

A rights record is not a licence. A licence is not a permission. The record now holds both facts separately.

| Licence state | Records | Meaning |
| --- | ---: | --- |
| Licence verified | 1,115 | OpenMind-authored, generated or original assessment content under the repository's own licence. |
| Licence or basis identified, reuse not evaluated | 193 | A licence or official basis is named, but reuse is not claimed. |
| Licence unknown or not recorded | 88 | No licence is established. Still linkable; reuse needs permission. |

| Permission recorded | Records | Meaning |
| --- | ---: | --- |
| Reuse permitted with attribution | 1,115 | OpenMind's own content under CC BY-SA 4.0. |
| Link only | 1 | A permissive licence is identified, but OpenMind still only links. |
| Reference only; not reproduced | 56 | Research papers and reference texts. |
| Citation only | 78 | Official curriculum documents, cited by heading. |
| Permission required; unknown licence | 88 | The 88 unknown-licence teaching pages. |
| Reuse prohibited or restricted | 58 | All rights reserved, or NC/ND terms incompatible with this product's licence. |

- **No external record claims a reuse permission.** `mayEmbed`, `mayDownload`, `mayRedistribute`, `mayAdapt` and `mayTranslate` are false on every external record.
- **An unknown licence is never counted as identified.** The ninth verification step, `licenceIdentified`, is **satisfied for 1,308 records** — 1,115 verified licences and 193 identified bases — and `not-checked` for the 88 unknown-licence records. The step being satisfied is not the same as the licence being verified. `rightsRecorded` remains 1,396 because a rights record exists for every record; that is a different fact.
- **All external pages are linked, not copied.** The permission table records what the licence permits for reuse. "Link only" has one record because it is one licence state, not a count of every linked page; the 58 restricted and 88 unknown-licence pages are also link-only in action.
- **A public page is not a reuse licence.** The 88 unknown-licence records are labelled "licence unknown · reuse needs permission" in the lesson panel. The 58 restricted records are labelled "reuse restricted · link only".
- **No useful external link was removed because of copyright.** All 147 external teaching pages remain linked. Linking and redistribution are different actions.

## 6. Visual, responsive and accessibility evidence

Checked in Chrome against the production build on a scratch store. Six widths where applicable: **320, 375, 430, 768, 1024, 1440**. Every measured route had `document.documentElement.scrollWidth === window.innerWidth`: no page-level sideways scroll.

| Route | Widths checked | Result |
| --- | --- | --- |
| `/papers` | 320, 375, 430, 768, 1440 | Picker renders with 18 Start controls, 7 official exam links, no page overflow. |
| `/about` | 320, 1440 | Renders; public exam panel with 7 links at both widths. |
| `/content` | 320, 375, 768, 1440 | 12 tables; no page overflow. Matrix is a 15-column table, 961 px wide inside a 246 px scroller at 320, and 1,070 px in a 1,070 px wrapper at 1440. |
| `/concepts/fractions` | 320, 1440 | 14 resource cards; panel overflow 0. |
| `/learn/physics/electricity-circuits` | 320, 1440 | 12 cards; panel overflow 0. |
| `/learn/chemistry/atoms-elements` | 320, 1440 | 11 cards; panel overflow 0. |
| `/learn/biology/cells` | 320, 1440 | 11 cards; panel overflow 0. |
| `/learn/computing/algorithms-search` | 320, 1440 | 8 cards; panel overflow 0. |

**Matrix at phone width.** The table is intentionally wider than the phone. It has a visible instruction ("Scroll sideways for every column; the concept name stays in the first column") and the first column is `position: sticky` with an opaque background, measured true. This is a horizontal data table, not a broken layout. The 1440 layout fits exactly.

**200% text.** `/content` at a 390 px viewport with `font-size: 200%`: `scrollWidth` 390, page-overflow elements 0 (descendants clipped by table scrollers excluded). This is text enlargement, not a full WCAG 1.4.10 reflow audit of every route.

**Keyboard, focus and table semantics.** Ten Tab presses on `/content`: every stop had `outline: solid 2px`; the first was the skip link, followed by the brand link and the main navigation. Landmarks in the accessibility tree: 1 `main`, 2 `navigation` with distinct roles, 7 headings. No focus trap was found. The matrix now has `scope="col"` on every header, a `scope="row"` concept header and an `aria-label`; every `/papers` Start button now names its paper, so the 18 controls no longer share the accessible name "Start".

**Reduced motion.** With `prefers-reduced-motion: reduce`, the sampled button and link had transition and animation durations of `0s`.

**Colour contrast.** The shared text tokens on `--paper` measure 5.50:1 for muted text (`#566772`), 12.41:1 for ink (`#183247`) and 11.66:1 for soft body text (`#273640`). The automated suite also checks rendered contrast on `/help`. I did not run a full contrast audit of every node on `/content`, `/papers` or the lesson panel.

**Automated access audit:** `npm run verify:a11y` against the production server — **97 passed, 0 failed**. It checked document language, one h1, accessible names, form labels, image alt attributes, SVG naming, positive tabindex, skip link target, 320 px overflow, reduced motion, contrast on `/help`, focus visibility, maths spans, the calculation activity's keyboard path, diagram alternatives and phone navigation. Its fixed route list does **not** include `/papers` or `/content`; those two screens were covered by a targeted DOM probe instead: 18 Start buttons have 18 unique names (for example "Start: GCSE Mathematics — Foundation Paper 1 (non-calculator)"), the five matrix tables have 15 scoped column headers each, all 136 concept cells are `scope="row"`, and no `th` on `/content` lacks a scope. The probe measured no page overflow at 320 or 1440.

**What this is not:** a screen-reader audit. No VoiceOver or NVDA session was run. No switch, eye-gaze or real old-phone hardware test was run. The automated audit says the mechanical exclusions it can see are absent; it does not say OpenMind conforms to WCAG 2.2 AA.

## 7. Offline browser journey

`npm run verify:offline-browser` against the production build and a scratch store: **47 passed, 0 failed**.

The measured journey was:

1. Sign a pupil in through the normal form.
2. Download the authored Fractions lesson while online.
3. Wait for the production service worker to control the page.
4. Disable the network for the page **and** four worker targets, close Chrome, reopen the same profile.
5. Reopen the saved lesson from the device; the page says "Working offline".
6. Answer a question; the UI says the answer is local only and has not reached the server.
7. Confirm the queue holds exactly one answer and the draft names the same event.
8. Restart the browser offline; the queued answer and offline status survive.
9. Hand the device to a second learner; learner A's pack and queue are not visible to B.
10. Restart offline as B; A's evidence is still held, not drained or adopted.
11. Sign A back in; the queue drains once through `/api/evidence`, the ledger has exactly one event, and replaying the same submission is a duplicate.
12. Sign out; local packs and drafts are gone, and no unsynchronised evidence is deleted.

**Limits:** one concept (`fractions`) and one offline study route were exercised. The offline page offered one practice item; the walk checked its local-only status, not a separate correct/incorrect verdict, and it did not exercise a next-lesson link. The other 11 offline packs were not walked through the same browser journey. No real network loss on a physical device was simulated beyond CDP offline mode.

## 8. Learner experience by subject

| Subject | Representative lesson | Resource cards | What the panel shows | Next action |
| --- | --- | ---: | --- | --- |
| Maths | Fractions | 14 | Interactive model, Maths Genie second explanation (licence unknown, permission needed), 3 research/reading sources, teacher pack. | Model or second explanation; lesson is complete without them. |
| Physics | Circuits | 12 | Physics Classroom tutorial, research reads, teacher pack; no model in this panel's learner set except where the concept has one. | Lesson and practice. |
| Chemistry | Atoms & elements | 11 | BBC Bitesize revision guide (reuse restricted, link only), research reads, teacher pack. | Lesson and practice. |
| Biology | Cells | 11 | Two BBC Bitesize guides (reuse restricted, link only), research reads, teacher pack. | Lesson and practice. |
| Computing | Searching algorithms | 8 | BBC Bitesize guide (reuse restricted, link only), research reads, teacher pack. | Lesson and practice. |

- **I read the teaching text, not only the panel.** For the five lessons in the table I read the objective, the introduction and the first two explanation sections. Each opens with a concrete case (pizza slices, two bulbs, a gold ring, a healing cut, a dictionary), defines the terms before using them, and gives a cause rather than a list. At a KS3–GCSE reading level the main explanation is understandable. I did not measure reading age, and I am not a subject teacher judging accuracy.
- **The second explanation is optional and adds a second voice.** Every panel says the lesson above is complete on its own, and 136/136 core lessons work with no external site. The link is a different publisher's page on the exact concept, not a search page, and it is link-only. I checked the title and target, but I did not re-read all 147 external pages in this pass, so I cannot say each one is useful.
- **The interactive model is relevant where it exists** (10 concepts). Only the fractions model was exercised in this pass; the other nine are recorded as present, not tested. The 126 concepts without a model record that gap rather than a general simulation.
- **Research is separated** in a closed "Where this idea comes from" disclosure and marked reference-only. It is not mixed into the lesson.
- **Official examination links are separate** and appear on `/papers` and `/about`, not inside a concept lesson. They are relevant to a learner sitting that board's qualification, but they are not a topic map.
- **The resources are not too numerous for the teaching.** The learner sees at most a model, one or more second explanations, and closed research/teacher disclosures. The teacher pack is collapsed.
- **The next action is clear.** The resource panel is below the lesson and practice; it does not compete with the objective, worked example or practice door.

**What was not done:** I did not read every paragraph of all five lessons as a subject teacher, and I did not verify the accuracy of every claim. A named subject teacher still has to judge explanation quality, model relevance and age suitability.

## 9. Coverage matrix

The dashboard has **136 rows** and **15 columns**: concept, second explanation, model, video, research, curriculum, practice, printable, offline, guide, reviewed, licence?, tested, uninspected, oldest check. It has **no combined coverage score**.

The matrix separates:

- **Resource exists:** lesson, worked example and diagram are present for all 136 and are stated above the table rather than repeated in three columns.
- **Resource inspected:** research and curriculum counts, and the "Uninsp." column for learner-facing external records.
- **Resource relevant:** second explanations are exact-concept pages, not search pages.
- **Resource accessible:** model and video columns; technical access is in the verification table and link status.
- **Rights status known:** "Licence?" counts external records with an unknown licence.
- **Curriculum mapping established:** the heading count; a tick only where a named reviewer checked it. No tick exists.
- **Curriculum mapping reviewed:** 0. A heading is not coverage.
- **Teacher-reviewed:** "Reviewed" is 0 for every row.
- **Learner-tested:** "Tested" is empty for every row. No trial is recorded.

An empty category is shown as `—`, not filled with a general link. A research citation is not counted as a teaching route. A printable record is not evidence that a learner can use it without the internet; the offline class is separate.

## 10. Checks run

| Check | Result |
| --- | --- |
| `npm run verify` | **exit 0**. 5,148 passed, 0 failed in the main suite; 2,764 passed, 0 failed in the content suite; no failure list. |
| `npm run verify:resources` | **138 passed, 0 failed**. Reports and three audit JSON files written. |
| `npm run verify:links` | **186 ok, 5 blocked, 0 broken, 2 failed across 193 unique URLs**, including 6 official examination pages. |
| `npm run verify:a11y` | **97 passed, 0 failed**. |
| `npm run verify:offline-browser` | **47 passed, 0 failed**. |
| `npm run typecheck` | **exit 0**. |
| `npm run build` | **exit 0**. |
| `git diff --check` | **exit 0**. |
| `npm run gate:options`, `explain:audit`, question audit | Part of `npm run verify`; no failures. |

The live link check details are in `audit/resource-links.json`. The five blocked URLs returned 403 from publishers that refuse automated clients; the two failures were unreachable. All seven are research sources. No learner-facing external page is in a failed state.

Full `npm run production-check` was not run in this pass. It builds twice and writes the static bundle; the checks above are the evidence this audit has. The build, typecheck, resource gate, link check, access audit and isolated offline walk all passed on the current tree.

## 11. Remaining defects, gaps and human dependencies

### Technically known and recorded

- **88 external teaching records have an unknown licence.** They are link-only and labelled "reuse needs permission". A rights reviewer must identify the licence or confirm link-only use before any reuse, translation or offline copy.
- **5 blocked and 2 unreachable research links.** They are labelled on the record; their content may still open in a browser or through an institution. They are not reported as verified.

| Source | URL | Last check | State |
| --- | --- | --- | --- |
| `ejceel-2024-fractions-basic7` | `https://ejceel.com/index.php/journal/article/download/165/126` | 2026-12-09 | 403, publisher refused automated request. The article may open in a browser. |
| `canterbury-2015-atomic-structure` | `https://ir.canterbury.ac.nz/server/api/core/bitstreams/b45fa563-2f01-40a4-8673-289cdd61f519/content` | 2026-12-09 | 403, repository refused automated request. |
| `schmidt-2003-isotopes` | `https://onlinelibrary.wiley.com/doi/abs/10.1002/tea.10076` | 2026-12-09 | 403; the abstract was read earlier, the full text is paywalled. |
| `sutarto-2021-hcf-lcm-misconceptions` | `https://onlinelibrary.wiley.com/doi/full/10.1155/2021/6581653` | 2026-12-09 | 403; the paper was read earlier at section depth. |
| `acs-2006-nuclear-misconceptions` | `https://pubs.acs.org/doi/10.1021/ed083p1712` | 2026-12-09 | 403; the abstract was read earlier, the full text is paywalled. |
| `pacificu-2006-electricity-misconceptions` | `https://fg.ed.pacificu.edu/wainwright/Publications/MisconceptionsArticle.06.pdf` | 2026-12-09 | Unreachable at the last automated check. The paper was read earlier at full-text depth. |
| `apfslt-2009-cell-teaching` | `https://www.eduhk.hk/apfslt/download/v9_issue2_files/muammer.pdf` | 2026-12-09 | Unreachable at the last automated check. The paper was read earlier at section depth. |

These seven URLs produce eight resource records: the EJCEEL paper supports two concepts. A failed re-check does not erase an earlier read, and it does not turn the link into a verified one. The record says both facts.

- **24 citations have no content inspection:** 21 curriculum portal entries and 3 metadata-only research references. None is learner-facing. A curriculum reviewer must check the heading text.
- **77 concepts have no published curriculum mapping; 126 have no research read; 126 have no model; 131 have no video; 0 videos are verified.** These are recorded gaps, not filled with general pages.
- **6 papers are abstract-only and 12 are section-only.** Their findings may not transfer. No paper records a peer-review status. Eight record a method; 12 do not. No research question is recorded as a separate field, so the title and finding are the only statement of focus.
- **The matrix requires horizontal scrolling on a phone.** It has a visible instruction and a sticky concept column; a card-per-concept layout was not built.
- **0 learner-tested resources; 0 outcome studies.** No claim of learning gains is made.

### Human review that software cannot replace

| Review | Current state | What it must establish |
| --- | --- | --- |
| Subject-teacher review of lessons | 0 named reviews | Accuracy, age suitability, clarity, model relevance, and whether the second explanation is appropriate. |
| Curriculum specialist review | 0 of 78 headings reviewed | Whether each heading really maps to the concept, and whether a qualification is covered. |
| Assessment review | 3 blueprints, 17 items, 0 teacher-reviewed | Whether the items are fair, demand-appropriate and markable as recorded. |
| Rights review | 0 of 88 unknown licences resolved | Licence identity, permission to link, and whether any reuse is possible. |
| Accessibility review | Automated only | A real screen-reader, switch and low-vision audit, including 200% text on every route. |
| Learner trial | 0 | Whether a learner can complete the lesson and use the resources without help. |
| Outcome validation | 0 | Whether the resources improve learning. No test can substitute. |
| Examination-board confirmation | Not sought | Whether the finder pages and access rules are current for each board and series. |

### Claims that must not be made yet

- "Educator-reviewed", "teacher-approved", "curriculum-approved" or "learner-validated".
- "Comprehensive GCSE, IGCSE or CBSE coverage". The directory has finders, not topic-level coverage.
- "All resources verified". 88 licences are unknown and 24 citations are uninspected.
- "Videos verified". Zero videos are composed.
- "Research-proven". The papers are inspected references, not proof for this product.
- "Official past papers hosted". OpenMind hosts none.
- "Accessibility audit passed" or "WCAG 2.2 AA conformant". The automated audit is not a conformance claim.
- "The full offline journey works for every pack". One concept was walked.

## 12. Decision

**Ready for:** use as an internal, honestly labelled resource directory and lesson panel across the 136 frozen concepts; a link-only official examination finder; a research inspection register; and a pilot offline pack for the 12 pilot concepts, with the measured offline journey above.

**Not ready for:** a real school pilot presented as validated; any claim of curriculum coverage, educator review, rights clearance, accessibility conformance or learning impact; or reuse of the 88 unknown-licence pages.

**What prevents the remaining work:** named subject teachers, a curriculum specialist, an assessment reviewer, a rights reviewer, an accessibility auditor, learner trials and an outcome study. Those are human evidence requirements. The software checks cannot stand in for them, and this pass does not claim they do.

No commit, push or deploy was made.
