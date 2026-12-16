# Fix plan — what the evidence says, and what to fix first

13 December 2026. Research only: no product code changed, nothing deployed.

This file answers one question: for a learner in a developing country, on a
low-cost Android phone, with little data, unreliable power and weak English,
what does published evidence say matters, and what should OpenMind fix first?

Three rules held throughout:

- Every source below was opened and read on 13 December 2026. No study, number
  or link here is invented. Where I could not check something, it says so.
- Nothing in this file is built. A fix listed here is a plan, not a result.
- No learning gain is claimed for OpenMind. That is a separate problem, and it
  is section 4.

**Effect size** is used below. It is a standard way to say how big a difference
is: about 0.2 is small, 0.5 is medium, 0.8 is large.

---

## 1. What the evidence says

### 1.1 What limits a learner on a low-cost phone

**Device.** The World Bank's costing model for an entry-level Android phone in a
low-income market is **2 GB of memory, 16 GB of storage, a 5.0-inch screen**, and
a device cost of US$50–85.
[World Bank, *Affordable Devices for All* (2023), Table 1.1](https://documents1.worldbank.org/curated/en/099080723143031193/pdf/P1737510ac79240b90aaa10618d282c1780.pdf)

**Data cost.** Mobile broadband costs a subscriber in a low-income economy about
**19 times as much of their income** as it costs a subscriber in a high-income
economy. Mobile data prices in Africa were **12 times** those in Europe in 2023,
and **14 times** in 2024.
[ITU, *Facts and Figures 2024*](https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ICT_MDD-2024-4-PDF-E.pdf)

**How much data people actually use.** Monthly mobile broadband traffic per
subscription is **2 GB in low-income countries against 16.2 GB in high-income
countries**; **3.1 GB in Africa**. In low-income countries, **28% of people rely
only on 3G** and 5G covers **4%**.
[ITU, *Facts and Figures 2024*](https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ICT_MDD-2024-4-PDF-E.pdf)

**Device affordability.** An entry-level internet device costs **18% of average
monthly income** in low- and middle-income countries, **51%** for the poorest
20%, and **99%** for the poorest 20% in Sub-Saharan Africa. **3.45 billion
people** still do not use mobile internet.
[GSMA, *State of Mobile Internet Connectivity 2024*](https://www.gsma.com/newsroom/press-release/new-gsma-report-shows-mobile-internet-connectivity-continues-to-grow-globally-but-barriers-for-3-45-billion-unconnected-people-remain)

**Power.** **666 million people** had no electricity in 2023; **565 million** of
them live in Sub-Saharan Africa, which now holds **85%** of the world's people
without electricity, and **84%** of those without it are rural.
[World Bank et al., *Tracking SDG 7: The Energy Progress Report 2025*](https://www.worldbank.org/en/topic/energy/publication/tracking-sdg-7-the-energy-progress-report-2025)

**Shared phones.** I looked for a study that measures learning loss when a phone
is shared, and found none I can cite with confidence. The evidence I could find
is about who borrows a phone and what borrowing blocks — not about scores. Treat
"shared phone" as a real constraint with **no measured learning effect** in the
literature I read.

**What this means for OpenMind.** Data is not the binding limit. One lesson
costs **651 KB**, which is about **0.03% of the 2 GB** a low-income subscriber
uses in a month. A learner could save 136 lessons and still be under half a
month's traffic. The size work is done; the limits that remain are reading level,
language, and how much of the phone's 16 GB the browser tab can hold.

### 1.2 What works for a learner with weak reading and weak English

**Teach in a language the learner understands.** **37% of students in low- and
middle-income countries are not taught in the language they speak and understand
best** — about 370 million learners.
[World Bank, *Loud and Clear* (2021), Executive Summary](https://documents1.worldbank.org/curated/en/517851626203470278/pdf/Loud-and-Clear-Effective-Language-of-Instruction-Policies-For-Learning.pdf)

The best synthesis of trials in low- and middle-income countries is a
meta-analysis of 45 studies (11 randomised). Mother-tongue instruction raised
**reading comprehension in the mother tongue by 0.29**, sentence reading by
**0.19**, writing by **0.69**, and reading comprehension in the national language
by **0.32**. Word reading was **null, 0.02**. The authors warn of high
heterogeneity and say they cannot make "conclusive claims about the impact of
transition".
[Nakamura et al., *Campbell Systematic Reviews* (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10546270/)

Read this honestly: 0.2–0.3 is a real but modest gain, it comes from *years* of
schooling in the first language, and it fails when materials, teacher fluency or
the switch to the second language are handled badly. It is the strongest
language finding available, and it is not a magic switch.

**Read-aloud helps comprehension, not decoding.** A meta-analysis of text-to-
speech and read-aloud tools for students with reading difficulties found an
average **effect size of 0.35** (95% CI 0.14–0.56).
[Wood et al., *Journal of Learning Disabilities* (2018)](https://journals.sagepub.com/doi/10.1177/0022219416688170)

**Read-along (words and voice at once) is promising and thin.** The best
controlled test of karaoke-style same-language subtitles is **one school in
Hawaii with 149 students analysed**. The What Works Clearinghouse calculated a
significant gain, and said in its own review that "the findings from this review
do not reflect the full body of research evidence". One school is not a body of
evidence.
[WWC single-study review (2013)](https://ies.ed.gov/ncee/wwc/Docs/SingleStudyReviews/wwc_sls_010813.pdf)

**Short, learner-paced segments work.** A meta-analysis of **56 investigations
and 88 comparisons** found a small-to-medium gain for segmented instruction over
one continuous block, for both retention and transfer, with lower cognitive load
and more time spent.
[Rey et al., *Educational Psychology Review* (2019)](https://link.springer.com/article/10.1007/s10648-018-9456-4)

There is **no established best segment length in minutes**. Nine steps is inside
the range the evidence supports; "nine" itself is not a finding.

**Worked examples work.** A meta-analysis of 55 studies and 181 effect sizes in
mathematics found **g = 0.48** for worked examples over unsupported problem
solving.
[Barbieri et al., *Educational Psychology Review* (2023)](https://link.springer.com/article/10.1007/s10648-023-09745-1)

**Retrieval practice works.** Practice testing and distributed practice are two
of only two techniques rated **high utility** across the whole review of learning
techniques; rereading and highlighting were rated **low**.
[Dunlosky et al., *Psychological Science in the Public Interest* (2013)](https://journals.sagepub.com/doi/full/10.1177/1529100612453266)

**The gap that matters:** every finding in this section except the language one
comes from school or university students in high-income countries, mostly fluent
readers, on short lessons. **I found no trial of segmenting, worked examples or
retrieval practice with weak adult readers in a low-income country.** The
principles are sound; the population is untested.

### 1.3 Do offline or low-bandwidth apps improve measured outcomes?

Yes — for some products, and not because they are offline.

- The Global Education Evidence Advisory Panel reviewed over 550 evaluations and
  classifies **buying hardware alone as a "Bad Buy"**. It calls adaptive,
  self-paced software, used where hardware already exists, promising.
  [GEEAP, *Cost-effective Approaches to Improve Global Learning* (2023)](https://documents1.worldbank.org/curated/en/099420106132331608/pdf/IDU-977f73d7-22b1-4777-980c-c5a14598eef8.pdf)
- The strongest randomised trial of a tablet learning app in a low-income school
  is in Malawi: eight weeks, a maths app against both normal teaching **and a
  non-maths tablet placebo**. The app group gained **0.63** on core maths concepts
  in Standard 2. The placebo arm guards against "tablets are new and exciting".
  [Pitchford, *Frontiers in Psychology* (2015)](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.00485/full)

**I found no study that isolates offline access from content, teaching support and
time on task.** Nobody has randomly given one group the same lessons online and
another offline. So: offline is a delivery condition, not an intervention. Any
claim that "offline learning works" is a claim about the content, not the
connectivity.

### 1.4 Machine translation versus human translation

**Automatic scores overstate quality for African languages.** In the Masakhane
project, automatic benchmark scores were **misleading and overestimated model
quality** once human post-editing was measured; the authors warn against chasing
a single benchmark.
[Masakhane, *Findings of EMNLP 2020*](https://aclanthology.org/2020.findings-emnlp.195.pdf)

**The best current system improved a lot and is still not parity.** NLLB-200
covers 200 languages and reports an average **44% improvement in BLEU over the
previous best systems** — a relative gain against other machines, not a claim of
equivalence to a human translation.
[NLLB-200, *Nature* (2024)](https://www.nature.com/articles/s41586-024-07335-x)

**What I could not find:** a study of low-literacy adult learners reading
machine-translated *lesson* content against human translation. That study does
not exist as far as I can tell. So there is no evidence that machine translation
is safe for teaching text, and no trial showing it is harmful either. Absence of
evidence is not permission.

---

## 2. The evidence against what OpenMind does today

| What OpenMind does | Verdict | Why |
|---|---|---|
| Lesson text and audio in English only, buttons in 15 languages | **Contradicted** | The product's own audience is the 37% who are not taught in their best language. Translated buttons over English paragraphs raise the cost of the lesson without lowering the reading demand. `lib/content-i18n.ts` already states that no dictionary carries a sentence of teaching text, and the lesson page prints a note — keep that note. |
| Synthetic voice (en-GB "Samantha", 165 words per minute, pre-rendered) | **Partly supported, partly silent** | Audio for comprehension has support (0.35). There is **no evidence** on synthetic versus human voice for weak English listeners, and none on whether a British synthetic accent is harder than a local one. This is a guess with a plausible mechanism, not a finding. |
| Nine short steps, then a check | **Supported** | Segmenting (small-to-medium, 56 studies), retrieval practice (high utility), worked examples (0.48). The number nine is not itself evidenced, but it is not contradicted. |
| Save one lesson offline, 651 KB, marked on the device | **Size supported, offline silent, one-lesson limit untested** | 651 KB is trivial against a 2 GB month. No study shows offline access raises scores. Nothing says one lesson is enough or too few — it is a usability judgement. |
| No account required | **Supported, or at least harmless** | No study requires accounts for learning. On a shared handset, less stored identity is easier to defend. Packs are already scoped per profile. |
| 24 full lessons presented beside 136 claimed | **Contradicted as a description** | This is not a learning-science question. 112 pages are generated coverage, and a learner or a teacher who reads "136 lessons" and finds 24 is being misled. |
| 92 exam or course mappings | **Silent, and currently unearned** | No evidence that a mapping improves outcomes. A mapping shows a topic appears in a syllabus; it is not a board endorsement, and 0 of these have been seen by a teacher. |

One more honest point: the **2,544 usage rows** in the database are lesson
**opens**. An open is not a completed lesson, and a completed lesson is not
learning. Nothing in this product can currently distinguish a learner who read
nine steps from one who closed the tab after two seconds.

---

## 3. Ranked fixes

Ranked by expected benefit to a real learner for each unit of work. Costs are
rough estimates in person-weeks for one experienced person, and they are
estimates, not quotes.

### 1. Rewrite the 24 full lessons for a weak reader (English first)

**Problem.** The teaching text is written for a fluent reader. The learners we
name are not fluent readers of English. Long sentences and rare words cost
comprehension before any maths or physics is reached.

**Evidence.** Read-aloud and comprehension support help this population
(0.35, Wood). Plain, short text is what makes any of the other principles
(segmenting, worked examples) usable, because all of them assume the learner can
read the prompt. Nothing in the literature supports long, dense prose for weak
readers.

**Fix.** Take the 24 authored plans only. Cut every sentence to one idea. Replace
rare words. Keep the numbers and the physics exactly as they are. Then read each
lesson aloud, sentence by sentence, beside the audio frame it belongs to, and fix
the places where the voice and the text drift apart. Add a reading-level check to
the content gate so the text cannot quietly grow back.

**Cost.** 3–4 weeks of writing plus review. No engine work; the audio renderer
already exists.

**How we would know it worked.** A reading-level score computed on every lesson
before and after (target: a grade level a 12-year-old can read), the count of
sentences over 20 words (target: zero in the first three steps), and a
comprehension check with items **the lesson does not contain**, given to two
small groups in one class — new text versus old text, marked blind. If the
difference is too small to see with 30 learners per arm, say that, and do not
claim a gain.

### 2. Translate the 24 lessons into one learner language, by a human, with audio

**Problem.** A learner who picks Swahili gets Swahili buttons and English
teaching. The single strongest finding in this whole review is that learners do
better when taught in a language they understand.

**Evidence.** Mother-tongue instruction: comprehension 0.29, writing 0.69,
national-language comprehension 0.32 (Nakamura); 37% of learners affected (World
Bank). Machine translation is not a substitute: automatic scores overstate
quality (Masakhane), and the best system is 44% better than other machines, not
equal to a person.

**Fix.** Pick **one** language — Swahili, because the product already ships a
Swahili dictionary and the mapped exams include Kenya and Uganda, where Swahili
is widely spoken. Have a native-speaking teacher
translate the 24 rewritten lessons and their checks. Have a second native
speaker review every lesson. Render audio in that language with the same frame
contract. Do not translate the 112 generated pages; mark them as English-only.

**Cost.** 6–10 weeks for one language, most of it translator and reviewer time.
This is the biggest item on the list and must come after fix 1, so the text is
translated once and translated well.

**How we would know it worked.** Two things, both cheap: a teacher confirms in
writing that the translation is correct and natural, and a comprehension check in
that language is compared with the same check on the English lesson. Report the
result whether it favours the new version or not.

**Do not** run this for 15 languages at once. Fifteen half-good translations are
worse than one good one.

### 3. Tell the truth in the catalogue and the exam mappings

**Problem.** 136 "lessons" where 24 are full and 112 are generated. 92 mappings
from 0 reviewed lessons. This is what a ministry, a school or a parent will read
before they trust anything else.

**Evidence.** None needed, and none exists in the other direction: no study shows
that a precise count improves learning. But every EdTech failure in this
literature is a gap between the claim and what the product does, and GEEAP's
central finding is that *how* technology is used matters, not what it is called.

**Fix.** Split the catalogue into **24 full lessons** and **112 coverage pages**,
and say so in navigation and search. On each mapping, add the source it rests on
(syllabus document and section) and delete any mapping without one. State plainly
that a mapping is topic coverage, not endorsement.

**Cost.** 1–2 weeks, mostly editorial. One small UI change.

**How we would know it worked.** Every mapping has a cited source or is gone.
The front page shows 24 full lessons. A teacher reading the site cannot come away
believing 136 lessons have been reviewed.

### 4. Show the sentence that is being spoken (read-along)

**Problem.** Audio plays and the eye has no anchor. The learner who loses the
voice has to find their place in a paragraph.

**Evidence.** Thin. One school, 149 students (WWC), plus a plausible mechanism
from the modality and segmenting work. This is worth doing because it is cheap,
not because it is proven.

**Fix.** While a frame plays, highlight its sentence. The frames already hold at
most two sentences.

**Cost.** 2–4 days.

**How we would know it worked.** Time to finish a lesson, and how often a learner
presses replay. Both are proxies. Neither is learning.

### 5. Let a learner save a whole subject, not one lesson

**Problem.** One saved lesson covers one sitting. A learner with no signal for a
week has nothing after the first lesson.

**Evidence.** Silent. No study says more saved lessons help; no study says they
hurt. The data cost is small (a subject is a few MB), and the 16 GB storage on an
entry phone is the real ceiling.

**Fix.** Offer "save this subject" with a size shown before the download, and a
delete control that is easy to find.

**Cost.** 1–2 weeks.

**How we would know it worked.** The number of learners who return on a second
day with no connection, and the median storage used. If learners fill the phone
and the browser starts failing, stop.

---

### Not worth fixing now

- **More interface languages.** Fifteen button sets over English teaching does
  not help a weak English reader. Finish one translated lesson first.
- **Accounts, sign-in, cloud sync.** No evidence they raise learning, and they
  make a shared handset harder to defend.
- **Video, games, streaks, badges.** No evidence per unit of work, and they raise
  size, data and battery cost — the three constraints we are trying to respect.
- **An AI tutor or chat.** Nothing here is tested with this population, and it
  needs a connection the learner does not have.
- **Growing from 136 to 500 pages.** More generated pages do not fix a reading
  problem. Twenty-four good lessons beat five hundred thin ones.
- **Reducing the 651 KB.** It is already 0.03% of a month's data. This is
  optimisation with no learner on the other end of it.
- **Polishing the offline check.** It works, it marks on the device, and it
  syncs. Leave it alone.

---

## 4. What no amount of code can prove

- **That any learner learns more.** Nothing in the codebase can show that. Only a
  comparison with a control group and a test the lesson does not contain can do
  that, and OpenMind has run neither. 0 lessons teacher-reviewed, 0 learners
  tested.
- **That these effect sizes transfer.** The language evidence is from
  low- and middle-income schools and is the closest fit. The rest — segmenting,
  worked examples, retrieval — is from high-income classrooms with fluent
  readers. Applying a 0.48 to this population is an assumption, not a result.
- **That the offline save improves outcomes.** No study isolates offline access.
  Offline is what makes the lesson reachable, not what makes it teach.
- **That a synthetic British voice is acceptable.** Nobody has tested it with
  weak English listeners. The 165 words per minute setting is a design choice
  with no trial behind it.
- **That the exam mappings are correct.** Zero teachers have checked them. A
  mapping is a claim about a syllabus, and claims about syllabi need a citation
  and a reviewer.
- **That a fix "works" because the build is green.** Tests show a build behaves
  as written. They say nothing about a learner.

The honest position today: OpenMind is a well-built delivery system for content
that has not been tested with the people it is for, in a language most of them
read slowly. The size, the offline path and the marking are already past the
constraints the evidence describes. The reading level and the language are not.

---

## Sources

1. World Bank, *Affordable Devices for All* (2023) — https://documents1.worldbank.org/curated/en/099080723143031193/pdf/P1737510ac79240b90aaa10618d282c1780.pdf
2. ITU, *Measuring Digital Development: Facts and Figures 2024* — https://www.itu.int/dms_pub/itu-d/opb/ind/D-IND-ICT_MDD-2024-4-PDF-E.pdf
3. GSMA, *State of Mobile Internet Connectivity 2024* (press release) — https://www.gsma.com/newsroom/press-release/new-gsma-report-shows-mobile-internet-connectivity-continues-to-grow-globally-but-barriers-for-3-45-billion-unconnected-people-remain
4. World Bank et al., *Tracking SDG 7: The Energy Progress Report 2025* — https://www.worldbank.org/en/topic/energy/publication/tracking-sdg-7-the-energy-progress-report-2025
5. World Bank, *Loud and Clear: Effective Language of Instruction Policies for Learning* (2021) — https://documents1.worldbank.org/curated/en/517851626203470278/pdf/Loud-and-Clear-Effective-Language-of-Instruction-Policies-For-Learning.pdf
6. Nakamura et al., "Language of instruction in schools in low- and middle-income countries: A systematic review", *Campbell Systematic Reviews* (2023) — https://pmc.ncbi.nlm.nih.gov/articles/PMC10546270/
7. Wood et al., "Does Use of Text-to-Speech and Related Read-Aloud Tools Improve Reading Comprehension for Students With Reading Disabilities? A Meta-Analysis", *Journal of Learning Disabilities* (2018) — https://journals.sagepub.com/doi/10.1177/0022219416688170
8. What Works Clearinghouse, single-study review of Same-Language-Subtitling (2013) — https://ies.ed.gov/ncee/wwc/Docs/SingleStudyReviews/wwc_sls_010813.pdf
9. Rey et al., "A Meta-analysis of the Segmenting Effect", *Educational Psychology Review* (2019) — https://link.springer.com/article/10.1007/s10648-018-9456-4
10. Barbieri et al., "A Meta-analysis of the Worked Examples Effect on Mathematics Performance", *Educational Psychology Review* (2023) — https://link.springer.com/article/10.1007/s10648-023-09745-1
11. Dunlosky et al., "Improving Students' Learning With Effective Learning Techniques", *Psychological Science in the Public Interest* (2013) — https://journals.sagepub.com/doi/full/10.1177/1529100612453266
12. Global Education Evidence Advisory Panel, *2023 Cost-effective Approaches to Improve Global Learning* — https://documents1.worldbank.org/curated/en/099420106132331608/pdf/IDU-977f73d7-22b1-4777-980c-c5a14598eef8.pdf
13. Pitchford, "Development of early mathematical skills with a tablet intervention: a randomized control trial in Malawi", *Frontiers in Psychology* (2015) — https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.00485/full
14. Masakhane, "Participatory Research for Low-resourced Machine Translation: A Case Study in African Languages", *Findings of EMNLP* (2020) — https://aclanthology.org/2020.findings-emnlp.195.pdf
15. NLLB Team, "Scaling neural machine translation to 200 languages", *Nature* (2024) — https://www.nature.com/articles/s41586-024-07335-x

---

15 December 2026 — Batch 38: dictionaries split per language (English in the first view, another language loaded on pick and cached on device, English fallback if its chunk fails); offline second learner on a shared phone now gets the chooser with their own saved lessons. Audited 136/136 lesson pages: average first-view weight 1002.9 KB → 462.4 KB, heaviest `ecosystems` 1020.5 KB → 480.0 KB; the 150 KB target is not met on any page (0 of 136).

15 December 2026 — Batch 39: lesson pages now ship plain server HTML from `app/lesson-html/[concept]/route.ts` (via `proxy.ts`) with no client framework and one deferred vanilla script. All 136 pages measured at or under 150 KB first view English only: average 462.4 KB → 65.1 KB (original pre-batch-38 baseline 1002.9 KB), heaviest `probability-basics` 74.2 KB, lightest `circle-area-arc` 59.9 KB; `fractions` 471.8 KB → 70.2 KB per-file cold capture (42 requests → 6; audit line 470.9 → 69.3 KB), `ecosystems` 480.0 KB → 72.6 KB (41 requests → 5); 45/45 language checks pass; 37 obsolete one-shot `scripts/i18n-*.mjs` editors deleted (they patched the old monolithic `lib/i18n.ts` and no longer ran). Live cold-cache measurement on `https://non-profit-bay.vercel.app` (commit `f63b96be14cead387b5ea17f8c016c0e7f432cb7`, `/api/health` 200): all 136 pages 136/136 ≤150 KB, average 65.3 KB, heaviest `probability-basics` 72.1 KB, lightest `number-bases` 61.6 KB; `fractions` 68.5 KB in 4 requests, `ecosystems` 70.7 KB in 5 requests; 45/45 language checks, 0 failures.

15 December 2026 — Batch 40: added `scripts/learner-trial.mjs`, a browser learner trial that answers each lesson's first server-marked check from visible page material only (plus 10-lesson accessibility-tree screen-reader pass and 200% zoom pass at 320 px wide). Local production build: **136/136 lessons passed** (correct answer, reason taught before the check, no overflow at 320×640 or 1280×800, drawing text alternatives, 200% zoom), **10/10 screen-reader lessons passed**, **136/136 at 200% zoom** with nothing cut off; `npm run verify` 0 failures, weight audit 136/136 pages at or under 150 KB (average 65.3 KB, heaviest `probability-basics` 74.5 KB, lightest `circle-area-arc` 60.1 KB), offline browser test 47/47 passed. Fixes: diagram captions now map each numbered position in `fractions`, `electricity-circuits` and `forces-basics`; `metallic-bonding` accepts the two full-sentence answers the page itself teaches; a `@media (max-width: 200px)` rule lets lessons reflow at 160 CSS px (200% zoom on a 320 px screen); the trial enters line-break answers as spaces in single-line boxes. Live cold trial on `https://non-profit-bay.vercel.app` (commit `cebef07acb041ddb1456eb63a563ef6433b2c62b`, `/api/health` 200, durable Postgres store): **136/136 lessons passed, 10/10 screen-reader lessons passed, 136/136 at 200% zoom**, 0 failures; deployment `https://non-profit-m3paxln4b-dat-guy.vercel.app` aliased to production.

15 December 2026 — Batch 41: measured all 2,977 lesson audio files with ffmpeg only (no sound played out loud): 136 lesson audio units, 2,966 lesson frame clips, 6 chemistry placement clips and 5 marked-check clips. Local production audit: **136/136 lesson audio units pass every rule** (0/136 before), **2,966/2,966 lesson frame clips** and **11/11 supporting clips** pass per-clip loudness, true peak, clipping, gap and padding; WPM 133.85–134.26; LUFS -16.50 to -16.00; worst true peak -1.70 dBFS; longest internal gap 0.42 s; longest start pad 0.10 s; longest end pad 0.15 s; 0 clipped samples. Worst lesson by each number: lowest WPM `physics/astrophysics` 133.85; highest WPM `maths/order-ops` 134.26; lowest LUFS `maths/decimals` -16.50; highest LUFS `maths/fractions` -16.00; highest true peak `chemistry/equations-stoich` -1.70 dBFS; longest internal gap `maths/fractions` 0.42 s; longest start pad `maths/loci-constructions` 0.10 s; longest end pad `computing/recursion` 0.15 s; worst clip `maths/simultaneous/trap-fix` -17.00 LUFS / `maths/fraction-ops/idea-4` -15.30 LUFS / `chemistry/equations-stoich/see-3` -1.70 dBFS / `computing/instructions/marked-check` 0.43 s gap and 0.12 s start pad / `maths/fractions/example-2-2` 0.17 s end pad / 0 clipped samples. Drift check: 2,966/2,966 frames match page numbers and words in order, 0 number mismatches, 0 missing words, 0 raw HTML read aloud. Fixed drift in `lib/lesson-audio.ts` (`e⁻` after a word, mathematical slashes, subscript/superscript numbers) and `computing-gaps-3.ts` (no HTML read aloud); re-rendered 146 changed-script frames with piper `en_GB-cori-high`; re-encoded all 2,977 files with EBU R128 -16 LUFS normalisation, edge trimming and gap capping, per-lesson pitch-preserving tempo to 134 WPM. Reading path: visible transcript of every spoken frame plus full authored reading on all 136 public `/concepts` pages; browser check at 320 px with audio requests blocked **136/136 passed**, 0 clipped text, no sideways overflow. Honest note: **no human has heard this audio yet**; numbers only. One-command lesson recheck: `npm run audio:recheck -- --concept=<concept-id>` (tested on `fractions`: 22/22 clips pass, before 134.1 WPM / -16.20 LUFS / -2.20 dBFS TP, after 134.2 WPM / -16.00 LUFS / -1.80 dBFS TP). Report: `reports/LESSON_AUDIO_AUDIT.md`; per-file data: `audit/lesson-audio-files.csv` and `.json`; audits: `audit/lesson-audio-audit.json`, `audit/reading-check.json`. `npm run verify` passed with 0 failures; `npx tsc --noEmit` passed. Live cold re-run on `https://non-profit-bay.vercel.app` (commit `20bca49ae5a0ec82569888cbdedaf4b7dae2374f`, deployment `https://non-profit-57e0epl8j-dat-guy.vercel.app`, `/api/health` 200, durable Postgres store): **136/136 lesson audio units passed every rule**, 2,966/2,966 lesson frame clips and 11/11 supporting clips passed per-clip checks, drift 2,966/2,966 (0 number mismatches, 0 missing words); live 320 px reading check **136/136 pages passed** with audio blocked; live raw results `audit/lesson-audio-audit-live.json`. No human has heard this audio yet.

16 December 2026 — Batch 48: added 24 draft Bengali lessons in `lib/lessons/authored/bn/` (12,094 lines), Bengali UI, lesson-studio, transcript and assessment labels, `/api/bengali-lesson/[concept]`, `?lang=bn` on `/concepts` and `/lesson-html`, lazy loading on `/learn` only when the profile's teaching language is Bengali, Bengali digit folding (০-৯) in marked numeric, fraction and pair checks with Western digits also accepted, `lang="bn"` with `dir="ltr"`, LTR-isolated maths and chemical notation, and Bengali line-height rules at 320 px. Reports: `reports/BENGALI_SOURCES.md` (per-term sources, register, disputed terms) and `reports/BENGALI_REVIEW.md` (24-row native-teacher checklist). Audio: 530 piper `bn_BD-google-medium` `.m4a` files (525 lesson frames plus 5 marked-check instruction clips) under `public/audio/bn/`, catalogued in `audit/bengali-audio.json`; no sound was played. Local production build: typecheck passed, `npm run build` passed, `npm run verify` passed with 0 failures; Bengali 320 px browser walk with audio blocked **48/48 pages passed, 582 checks, 1,050 transcript frames, 1,118 Bengali assessment label matches**; assessment label check **48/48 pages, 0 English label leaks**; English walk **136/136 pages passed**; English language-switch check (en→bn→en) **2/2 pages unchanged**. Bengali stays a draft with both Bengali and English draft notices visible, no reviewer is named, no human has heard the audio, and no learning gain is claimed. Live deployment verified after the commit.

16 December 2026 — Batch 49: added 24 draft Hausa lessons in `lib/lessons/authored/ha/` (12,121 lines), Hausa UI, lesson-studio, transcript and assessment labels, `/api/hausa-lesson/[concept]`, `?lang=ha` on `/concepts` and `/lesson-html`, a lesson-only Hausa option in the plain lesson language menu, lazy loading on `/learn` only when the profile's teaching language is Hausa, `lang="ha"` with `dir="ltr"`, LTR-isolated maths and chemical notation, and Hausa line-height and long-word wrapping rules at 320 px. Reports: `reports/HAUSA_SOURCES.md` (per-term sources, register, disputed terms) and `reports/HAUSA_REVIEW.md` (24-row native-teacher checklist). Audio: 530 piper `adab-tech/murya-piper-hausa-tts` (CC BY-NC-SA 4.0, attributed in the sources report) `.m4a` files (525 lesson frames plus 5 marked-check instruction clips) under `public/audio/ha/`, catalogued in `audit/hausa-audio.json`; no sound was played. Local production build: typecheck passed, `npm run build` passed, `npm run verify` passed with 0 failures (verify-engines 5,233 passed, 0 failed); Hausa 320 px browser walk with audio blocked **48/48 pages passed, 582 checks, 1,050 transcript frames, 1,118 Hausa assessment label matches**; assessment label check **48/48 pages, 0 English label leaks**; English walk **136/136 pages passed**; English language-switch check (en→ha→en) **2/2 pages unchanged**. Hausa stays a draft with both Hausa and English draft notices visible, no reviewer is named, no human has heard the audio, and no learning gain is claimed. Live deployment verified after the commit.

16 December 2026 — Batch 50: added 24 draft Amharic lessons in `lib/lessons/authored/am/` (11,261 lines), Amharic UI, lesson-studio, transcript and assessment labels, `/api/amharic-lesson/[concept]`, `?lang=am` on `/concepts` and `/lesson-html`, a lesson-only Amharic option in the plain lesson language menu, lazy loading on `/learn` only when the profile's teaching language is Amharic, `lang="am"` with `dir="ltr"`, LTR-isolated maths and chemical notation, a drawn figure in each lesson, and Ethiopic line-height and long-word wrapping rules at 320 px. Reports: `reports/AMHARIC_SOURCES.md` (sources, term choices, register, disputed terms) and `reports/AMHARIC_REVIEW.md` (24-row native-teacher checklist), both marking the set as a machine draft with no reviewer. Audio: 530 `.m4a` clips (525 lesson frames plus 5 marked-check instruction clips) under `public/audio/am/`, rendered with Meta MMS-TTS `facebook/mms-tts-amh` (CC-BY-NC 4.0, attributed in the sources report; one notation-only frame read by spelling its symbols in Amharic words), catalogued in `audit/amharic-audio.json`; all 530 files decode, 35,586,092 bytes, 8,503.9 seconds, mono AAC 32 kbps at 22.05 kHz; no sound was played and no human has heard the clips. Local production build: typecheck passed, `npm run build` passed, `npm run verify` passed with 0 failures (verify-engines 5,255 passed, 0 failed); Amharic 320 px browser walk with audio blocked **48/48 pages passed, 582 checks, 1,050 transcript frames, 950 Amharic assessment label matches, 0 English label leaks**; English local walk **136/136 pages passed**; English language-switch check (en→am→en) **2/2 pages unchanged**. Amharic stays a draft with both Amharic and English draft notices visible, no reviewer is named, the audio tokenizer limitation (Western digits and symbols are dropped unless spelled out) is recorded for the reviewer, and no learning gain is claimed. Live deployment verified after the commit.

16 December 2026 — Batch 51: added 24 draft Indonesian lessons in `lib/lessons/authored/id/` (index plus 24 lesson files), Indonesian UI, lesson-studio, transcript and assessment labels, `/api/indonesian-lesson/[concept]`, `?lang=id` on `/concepts/[concept]` and `/lesson-html/[concept]`, a lesson-only Indonesian option in the plain lesson language menu, lazy loading on `/learn` only when the profile's teaching language is Indonesian, `lang="id"` with `dir="ltr"`, LTR-isolated maths and chemical notation, a drawn figure in each lesson, and Latin line-height (1.75, 1.85 at 360 px and below) and long-word wrapping rules at 320 px. The Indonesian text is a machine draft from Meta NLLB-200 distilled (600M) with a protected second pass for formula tokens and a formula-restoration pass; the 15 existing interface dictionaries and all other lesson languages are unchanged. Reports: `reports/INDONESIAN_SOURCES.md` (sources, term choices, register, disputed terms) and `reports/INDONESIAN_REVIEW.md` (24-row native-teacher checklist), both marking the set as a machine draft with no reviewer. Audio: 530 `.m4a` clips (525 lesson frames plus 5 marked-check instruction clips) under `public/audio/id/`, rendered with the verified piper Indonesian voice `rhasspy/piper-voices` `id_ID/news_tts/medium` (espeak-ng `id` phonemes; **CC BY-NC-SA 4.0**, dataset `s-sakti/data_indsp_news_tts`; model card notes a US English `hifi_tts_92` base used only for Indonesian text), catalogued in `audit/indonesian-audio.json`; all 530 files measure and decode, 20,704,369 bytes, 4,904.3 seconds, average 9.25 seconds per clip, mono AAC 32 kbps at 22.05 kHz. Before synthesis, digits, decimals, fractions, percentages, superscripts and symbols are written as Indonesian words; the only characters dropped from caption speech are parentheses (`(` 142, `)` 141), counted in `droppedCharacters`, and no digit is dropped. No sound was played and no human has heard the clips. Local production build: typecheck passed, `npm run build` passed, `npm run verify` passed with 0 failures (verify-engines 5,278 passed, 0 failed); Indonesian 320 px browser walk with audio blocked **48/48 pages passed, 582 checks, 1,050 transcript frames, 1,154 Indonesian assessment label matches, 0 English label leaks**; English local walk **136/136 pages passed**; English language-switch check (en→id→en) **2/2 pages unchanged**. Indonesian stays a draft with both Indonesian and English draft notices visible, no reviewer is named, and no learning gain is claimed. Live deployment verified after the commit.

16 December 2026 — Batch 52: added 24 draft Vietnamese lessons in `lib/lessons/authored/vi/` (index plus 24 lesson files), Vietnamese UI, lesson-studio, transcript and assessment labels, `/api/vietnamese-lesson/[concept]`, `?lang=vi` on `/concepts/[concept]` and `/lesson-html/[concept]`, a lesson-only Vietnamese option in the plain lesson language menu, lazy loading on `/learn` only when the profile's teaching language is Vietnamese, `lang="vi"` with `dir="ltr"`, LTR-isolated maths and chemical notation, a drawn figure in each lesson with values named in its caption, and Latin line-height (1.75, 1.85 at 360 px and below) and long-word wrapping rules at 320 px. The Vietnamese text is a machine draft from the Google Translate web endpoint (en→vi) with protected placeholders for formulae, variables, units and symbols, restored placeholders, and a hand terminology pass. After the external audit, a second manual repair pass (no new machine translation) corrected wrong terms (e.g. ước, hợp số, lũy thừa, số mũ, nghiệm, biệt thức, hiệu điện thế, enthalpy, thừa số, nhân tử), rewrote leaked ZQX placeholders, translated English table labels, captions and aria labels, localized the page title and the Vietnamese frame figure handling, and made Vietnamese reachable as a teaching language on `/access` and `/learn`; the 15 existing interface dictionaries and all other lesson languages are unchanged. Reports: `reports/VIETNAMESE_SOURCES.md` (sources, term choices, register, disputed terms) and `reports/VIETNAMESE_REVIEW.md` (24-row native-teacher checklist), both marking the set as a machine draft with no reviewer. Audio: 530 `.m4a` clips (525 lesson frames plus 5 marked-check instruction clips) under `public/audio/vi/`, rendered with the verified piper Vietnamese voice `rhasspy/piper-voices` `vi_VN/vais1000/medium` (espeak-ng `vi` phonemes; **CC BY 4.0**, dataset VAIS-1000, rendered offline with piper-tts 1.9.2; the card notes a US English `hifi_tts_92` base used only for Vietnamese text), catalogued in `audit/vietnamese-audio.json`; 49 frames whose text changed were rendered again; all 530 files measure and decode, 13,164,893 bytes, 3,061.295 seconds, average 5.78 seconds per clip, mono AAC 32 kbps at 22.05 kHz. Before synthesis, digits, decimals, fractions, percentages, superscripts and symbols are written as Vietnamese words; the only characters dropped from caption speech are parentheses (`(` 136, `)` 138), counted in `droppedCharacters`, and no digit is dropped. No sound was played and no human has heard the clips. Local production build: typecheck passed, `npm run build` passed, `npm run verify` passed with 0 failures (verify-engines 5,308 passed, 0 failed; learner experience 181 passed, 0 failed); Vietnamese 320 px browser walk with audio blocked **48/48 pages passed, 0 English label leaks, minimum prose line-height 1.85**; English local walk **136/136 pages passed**; picker/`/learn`/switch flow check **11/11 passed** (exactly one select offers Vietnamese, on teaching only; `/learn` lazy-loads `/api/vietnamese-lesson/fractions` and shows the Vietnamese draft notice; en→vi→en returns to English without loading Vietnamese). Vietnamese stays a draft with both Vietnamese and English draft notices visible, no reviewer is named, and no learning gain is claimed. Live deployment verified after the commit.

16 December 2026 — Batch 53: added the honest catalogue at `/catalogue`, a static server-rendered public page (no client JavaScript, no images) whose counts are measured in `lib/catalogue.ts` from the real registries and from the language reports via `lib/catalogue-terms.ts`. The page lists all 136 lesson pages grouped by subject (maths 68, chemistry 16, physics 18, biology 16, computing 18), each with a link and an honest one-line type: **135 are full lessons** (authored text, drawn figure, piper audio, three or more marked checks), **0 are coverage pages**, and one page falls short — Chemical equations (`equations-stoich`) has 2 marked checks, not 3 (authored text, drawn figure and piper audio are present). No lesson content or audio was changed. It reports 604 marked-check items (300 server-marked, 304 written answers checked against criteria; every page has at least one server-marked item), 2,966 English piper clips (voice `en_GB-cori-high`) and the overlapping figure counts (129 plan figures, 28 lesson figure blocks, 136 frame figures). It lists all 92 exam mappings: 2 have a recorded real source and citation (GCSE · AQA: Department for Education, *GCSE mathematics: subject content and assessment objectives*, 2013-11-01, 57 concepts; CBSE: Central Board of Secondary Education (India), Academic Unit, *Mathematics (Subject Code 041 & 241), Classes IX–X — syllabus*, 2025-26 session, 21 concepts, with the recorded document/portal verification note), and 90 say **Not sourced**; 0 mappings have been reviewed by a person. It lists English (136 lessons) plus the 11 translated languages (Swahili, French, Portuguese, Spanish, Arabic, Hindi, Bengali, Hausa, Amharic, Indonesian, Vietnamese), each 24 machine-draft lessons awaiting review by a native-speaking teacher, no reviewer named, with 274 terms still marked for confirmation (46 Swahili, 24 French, 18 Portuguese, 19 Spanish, 19 Arabic regional/Jordan-baseline rows from `ARABIC_SOURCES.md` with per-lesson wording in `ARABIC_REVIEW.md`, 24 Hindi, 24 Bengali, 24 Hausa, 24 Amharic, 24 Indonesian, 28 Vietnamese). One plain block states what is not proven (no teacher review, no learner trial, no human has listened to the audio, no learning gain claimed until one teacher and one class are tested before and after); the page has a short "What this is for" line and the free `/concepts` link. Added links to `/catalogue` from the home page validation section and `/for-teachers`, corrected the teacher page line that said lessons and audio are English only, and added `/catalogue` to the public access contract in `lib/app-state.ts` and to `audit/design-inventory.json` (`grandfathered: false`, reviewed at 320/375/430/768/1024/1440 with six screenshots under `screenshots/design/catalogue-*.png`; states default/focus/hover/expanded; keyboard/focus-visible/contrast/labels/reflow/touch-targets recorded; the `/for-teachers` six screenshots were refreshed and its review date updated; `npm run verify:design -- --tighten` left the unreviewed ceiling at 55 because 58 routes − 3 reviewed = 55 unreviewed). Added `scripts/catalogue-check.mjs` (55 checks) to `npm run verify` and compiled `lib/catalogue.ts` into the verification mirror. Local production checks: `npx tsc --noEmit` passed; `npm run build` passed; `npm run verify` passed with 0 failures (verify-engines 5,308 passed, 0 failed; catalogue-check 55 passed, 0 failed); browser review at six widths showed no sideways scroll, the 320 px state walk passed (2 px Tab focus ring, Enter opens and mouse toggles the Swahili terms, hover changes link colour, 44 px targets, sampled text contrast ≥ 5.5:1), the home and teacher links work, and all 2,966 audio frame files exist and are non-empty. Live deployment verified after the commit.

16 December 2026 — Batch 54: Part 1, `equations-stoich` now has a third marked check (a3: 32 g of methane burns completely; relative formula masses 16 and 44; answer 88 g; server-marked short answer accepting 88 g, 88g, 88.0 g, 88.0g, 88 and its own model answer). The same a3 was added to the six drafts that lacked it (Swahili, French, Portuguese, Spanish, Arabic, Hindi) with the same accepted forms, the existing Bengali, Hausa, Amharic, Indonesian and Vietnamese a3 keys were brought to the same accepted set (including the full model answer, as a2 already does), and five stale `equations-stoich` assessment-parity filters were removed from `scripts/verify-engines.mjs`; no audio or other lesson content changed. The catalogue now reports **136 of 136 lesson pages full, 0 not full, 0 coverage pages**, **605 marked-check items** (301 server-marked, 304 written answers checked against criteria), and every page has at least three checks: `equations-stoich` shows 3 marked checks, 2 marked by the server, with 22 audio clips unchanged. Part 2, added the class test pack: `lib/class-test.ts` is the single source for a 10-question pre-test and post-test (same questions, same order, same wording; 2 each on fractions, decimals, percentages, negatives and ratio; 1 mark each, 10 marks), a mark scheme with the correct answer and accepted forms, a one-page plain-English teacher sheet (about 20 minutes before and after, free lessons at https://non-profit-bay.vercel.app/concepts, phone or computer, the four steps, no names needed, two totals or a list of scores per pupil, neither sb nor OpenMind keeps any pupil data), and the exact short polite email wording from sb with no dashes, no deadline, no demand, a line that the teacher can say no, and signed sb. `app/class-test/page.tsx` (server component, no form, no account, no API call, no storage, no images) renders the pack with print CSS and a PDF download; `public/class-test/class-test-pack.pdf` is generated from the same page by `scripts/build-class-test-pdf.mjs` (Chrome print-to-PDF) and is **5 A4 pages**: pre-test, post-test, mark scheme, the teacher sheet on exactly one page, and the email. Every sheet and the page say plainly "Not yet tested with a class." / "The test is ready and not yet run anywhere." / "No learning gain is claimed."; no classroom use, teacher review or learning gain is claimed. Linked the pack from `/catalogue` (callout plus nav link) and `/for-teachers`, added `/class-test` as public in `lib/app-state.ts`, added the route to `audit/design-inventory.json` (`grandfathered: false`, reviewed at 320/375/430/768/1024/1440 with six screenshots under `screenshots/design/class-test-*.png`; states default/focus/hover; keyboard/focus-visible/contrast/labels/reflow/touch-targets recorded; the `/catalogue` and `/for-teachers` six-width screenshots were refreshed), and narrowed the catalogue's blanket "ready" prohibition to the languages section so the new class-test callout can use the required line. Added `scripts/class-test-check.mjs` (106 checks) to `npm run verify` and compiled `lib/class-test.ts` into the verification mirror. Local checks before commit: `npx tsc --noEmit` passed; `npm run build` passed; `npm run verify` exited 0 (design gate: 59 routes, 4 reviewed, 55 unreviewed, ceiling 55; catalogue-check 58 passed, 0 failed; class-test-check 106 passed, 0 failed; verify-engines 5,308 passed, 0 failed); PDF verified with `pdfinfo`/`pdftotext` (5 A4 pages, teacher sheet on page 4 only, email on page 5 only) and rendered pages inspected; local production browser review passed 68 assertions across six widths (no sideways scroll; 320 px keyboard focus, hover, jump link, 44 px targets and contrast at least 5.5:1; mark scheme rows switch to readable cards below 600 px; pre-test and post-test questions identical in the DOM).

16 December 2026 — Batch 54 follow-up after audit: swapped class-test Q6 from the £50 to £65 percentage-increase item to "A price rises by 20%. What multiplier do you use to find the new price?" (answer 1.2), because the live `/concepts/percentages` page teaches the multiplier for a 20% rise directly but does not work a percentage increase from two prices. Added a `taughtBy` phrase to every question and a gate check that each phrase appears in that lesson's learner-visible text. Added "Not yet tested with a class." to `/for-teachers`. Kept the mark-scheme column headers in the accessibility tree on narrow screens (visually hidden `thead`, explicit table roles) instead of `display:none`. Fixed the indentation of the a3 accepted arrays in nine lesson files, removed unused class-test fields and an unused import, and regenerated the 5-page PDF from the updated page. Local checks: `npx tsc --noEmit`, `npm run build`, `npm run verify` (exit 0), `catalogue-check` 58 passed, `class-test-check` 108 passed, design gate 59 routes / 4 reviewed / 55 unreviewed / ceiling 55, local browser review 68 assertions passed.
