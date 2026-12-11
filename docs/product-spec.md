# OpenMind school product spec

**Status:** draft for decision, 11 December 2026.
**This turn:** audit and spec only. No feature was built. No lesson was deleted.
**What this document is for:** to choose one school market, one level, one
teaching design and one measurement design, and to say honestly what the
repository already has and what it does not.

> **The assumption the owner may change.** The first release serves **India,
> CBSE Class 10 Mathematics (041), English medium**, in **government or
> government-aided schools that serve low-income families**. This is a chosen
> assumption, not a partnership. No school has been contacted. If the owner
> changes the country or level, the teaching design and the measurement design
> stay; the curriculum mapping, the school profile and the outcome papers change.

---

## 0. The short version

OpenMind is already a large, working learning application. It has 136 concepts,
136 lesson plans, 469 assessment items, a real diagnostic, server-side marking,
an append-only evidence record, spaced review, misconception repair, printable
lessons and a service worker that keeps visited pages readable offline.

It is **not yet** the product this brief describes. The first lesson download is
about 2 MB. A lesson pack is stored per learner in the browser's small local
storage. There is no "save the whole course" action. A learner who is fully
offline needs a profile and a secret, and the shared-phone mode needs a class
code and a PIN. There is no hard mastery gate. No lesson has been read by a
teacher. No learner has been tested. No learning gain has been measured.

This spec keeps the parts that are real, removes the parts that are weight for
this goal, and defines the smallest release that can be tested with a real class.

---

## 1. The target

### 1.1 Country, level and language

| Item | Decision |
|---|---|
| Country | **India** |
| Board | **CBSE** |
| Level | **Class 10** |
| Subject | **Mathematics (041)** |
| Medium | **English** |
| School type | Government or government-aided CBSE school serving low-income families |
| First unit | Number and algebra foundations: 8 topics, 8 teaching lessons |
| Outcome paper | Two parallel CBSE Class 10 mathematics papers, or CBSE sample papers from two sessions, used on paper |

**School selection.** The first school must meet four criteria: it follows CBSE
Class 10; a majority of its learners come from low-income households, confirmed
by the school's own records (for example, a government school or a majority on
fee waivers); there is no device per learner; and the classroom has no reliable
internet. A school that does not meet all four is not the target school. A pilot
there would not test this spec.

### 1.2 Why this one

1. **The repository can already support it.** `lib/specifications.ts` has the
   `in-cbse` route. `lib/curricula/mappings.ts` has 21 CBSE Class 10 mathematics
   concepts mapped to the published syllabus. `lib/pilot.ts` already names a
   12-lesson CBSE Class 10 candidate pack, of which 8 are mathematics. Choosing
   this route adds no new country, specification, concept, subject or language.
   That keeps the current scope freeze intact.
2. **The syllabus is published.** CBSE publishes *Mathematics (Subject Code 041
   & 241), Classes IX–X* for the 2025–26 session. The repository cites it at
   `https://cbseacademic.nic.in/web_material/CurriculumMain26/Sec/Maths_Sec_2025-26.pdf`.
3. **The examination is public and stable.** CBSE publishes sample question
   papers and marking schemes each session. The Class 10 paper is 80 marks,
   3 hours, no calculator, with sections A–E and 38 questions. The repository
   already models that shape in `lib/papers.ts`.
4. **English is the medium.** The existing lessons are written in English. A
   first release does not need a reviewed translation, which the repository does
   not have.
5. **The shared-phone condition is real and documented.** The India country
   profile records that about 90% of rural 14–16-year-olds report a smartphone at
   home, but only 26.9% of girls and 36.2% of boys own one. A class of 60 with
   one phone is a real case, not a thought experiment.
6. **The outcome matters to the learner.** Class 10 is a board year. A gain on a
   Class 10 paper is a result a school, a parent and a funder can understand.
7. **The content fits.** The 8 mathematics lessons cover number and algebra
   foundations that a Class 10 learner who is behind actually needs. They are
   also the concepts with the strongest existing bank: fractions, decimals,
   negatives, order of operations, expanding, linear equations, coordinates and
   quadratics.

### 1.3 Why not the repository's current three-pilot recommendation

`docs/country-research/PILOT_COUNTRY_RECOMMENDATION.md` recommends Bangladesh,
Malawi and Nigeria as three deliberately different stress tests. That is a
research recommendation, not a build order. This brief asks for **one** country
and a release that can be built and measured.

- **Bangladesh** is Bangla-medium. The app has no reviewed Bangla lesson. A first
  release in English would not serve the learners the brief describes.
- **Malawi** is the hardest material context: 90+ learners, 86% of schools worse
  than 3:1 textbooks, 19% foundational reading. It is the right stress test after
  the model works, not the first place to prove a phone-led lesson.
- **Nigeria** is not one system. A first release needs a state, a board and a
  language decision that the owner has not made.

India CBSE is the one route where a mapped pack, the English medium and a stable
public examination already meet. That is the practical reason to start there,
not a claim that Indian learners are the poorest or the most representative.
This choice is made for **buildability and a stable public exam**, not because
India has the poorest learners or because CBSE is the only system worth serving.
It is a first test of the teaching and measurement model. If the model works,
adapting it to a state board or a low-income country is the next job, and it must
be re-tested there.

### 1.4 What would make the owner change this choice

Change the country if one of these is true:

- the first partner school is in a country whose exam is not CBSE;
- a ministry or NGO offers a named school and a named local education lead in
  another country;
- a teacher review shows the CBSE mapping is wrong for the chosen school;
- the school cannot supply a phone, a charged battery or 45 minutes per lesson.

If the owner changes to Kenya, the first job is a CBC Junior Secondary Grade 9
route. The repository's Kenya route is the legacy 8-4-4 KCSE route, which is
being taught out. If the owner changes to Ghana, the first job is a BECE JHS 3
mathematics mapping. Neither change alters the lesson steps or the pre/post
design.

---

## 2. The learner and the classroom

| Question | Assumption | Why it matters |
|---|---|---|
| Age | 14–16 | Class 10 |
| Reading level | Grade 4–5 (about 9–11 years old) | Many learners read below their class. The lesson must not use Class 10 English. |
| Class size | 60 | One teacher, mixed ability, limited individual attention |
| Devices | One Android phone, shared | The teacher holds it, or a group passes it. Not one device per learner. |
| Phone | 2018 Android, 1 GB RAM, 16 GB storage | Low memory, slow CPU, small storage |
| Power | No mains during class; charged at home or by solar | A 45-minute lesson must not need a socket |
| Connectivity | None during class for weeks; a signal appears occasionally | Install and download happen before the class; sync and export happen later |
| Language | English | English is the medium and the exam language. Code-switching is allowed to explain; the assessed term stays in English. |
| Teacher | One teacher, may teach more than one subject, may not be a maths specialist | The teacher needs a run sheet, not a dashboard |
| Time | 45-minute periods, 2 per week, 6 weeks | 12 sessions, including assessment |
| Materials | Blackboard, exercise books, one phone, maybe a printed sheet | No projector, no laboratory, no textbook for every learner |
| Prior learning | Mixed; some learners are 3–6 years behind | Diagnosis must find the prerequisite, not assume the year group |

**One phone, 60 learners.** The phone is a teaching tool first and a learner
device second. The teacher can run a whole-class lesson from it, pass it to a
group for one activity, or let a few learners take a turn. Most learner work is
on paper. The app must be useful when only the teacher touches it.

**No account. One tap (target for this release).** In this release, a learner
can start without an email, phone number, password or class code. The first tap
creates a local learner record on the phone. A name is optional; a number is
enough. The teacher can add a class list later. The current app does not yet do
this offline; see §3.6.

**What "good" looks like in this room.** The teacher opens the phone, sees
today's lesson and the three learners who need help, teaches from a one-page run
sheet, and ends with one exit question. The phone does not need a projector. The
lesson does not stop when the battery or the signal does.

---

## 3. What the repository has now

This is an audit of the working tree on 11 December 2026. Numbers come from the
repository's own generated reports, not from the README. The catalogue,
curriculum and status reports are dated 5 December 2026; the low-resource
register is dated 13 November 2026. A fresh full `npm run verify` was not run:
free disk was 4.9 GB, below the project's 5 GB guard. The reports are the source;
this spec does not present them as a fresh run.

### 3.1 The application

| Area | What is there | What it means for this goal |
|---|---|---|
| Stack | Next.js 16.4.6, React 19.3.1, TypeScript 5.9, Node 22 | A modern server-rendered web app. It can be installed as a PWA, but it is not a small offline app. |
| Size | 55 page routes, 100 React components, 348 library modules, 223 scripts | A large product surface. Most of it is not needed in a school release. |
| Data | One JSON directory (`.openmind-data`), optional PostgreSQL | The server store is real. A phone cannot run the full server. |
| Build | Standalone Next output, Docker, Fly, Vercel, a static twin in `docs/` | Several deployment shapes. The static twin is the closest to an offline build, but it is a separate artefact. |
| Accounts | Optional email/password accounts; anonymous profiles created lazily | "No account" exists, but the offline pack and kiosk paths still need a profile or a PIN. |
| Tests | 28 `verify:*` scripts, an API e2e suite, browser walks, content gates | Strong software evidence. It is not evidence that a learner learned. |

### 3.2 The content

| Measure | Current value | Source |
|---|---:|---|
| Concepts | **136** | `audit/lesson-catalogue.json` |
| Mathematics / physics / chemistry / biology / computing | 68 / 18 / 16 / 16 / 18 | `audit/lesson-catalogue.json` |
| Lesson plans | **136** | `audit/curriculum-coverage.json` |
| Authored base lessons | **24** | `audit/curriculum-coverage.json` |
| Supplemental (generated) plans | **112** | `audit/curriculum-coverage.json` |
| Assessment items | **469** | `audit/lesson-catalogue.json` (sum of `lesson.assessments`) |
| Concepts with a named misconception | **71** | `audit/status.json` |
| Concepts independently re-derived from the prompt | **5** | `audit/status.json` |
| Educator-reviewed lessons | **0** | `audit/lesson-catalogue.json` |
| Learner-tested lessons | **0** | `audit/lesson-catalogue.json` |
| Complete human-reviewed lesson translations | **0** | `audit/lesson-catalogue.json` |
| Machine-translated lessons | 2 (`es`, `fr`), unreviewed | `audit/lesson-catalogue.json` |

The older `docs/LOW_RESOURCE_ACCEPTANCE.md` and
`docs/FINAL_QUALITY_REGISTER.md` say 451 assessment items. The current catalogue
sums to 469. This spec uses 469; the older documents are stale.

The repository has **136 authored lesson contracts**. Of those, **24 have an
authored base plan** and the other **112 plans are supplemental**. A supplemental
plan is built from the concept's short genome note and a subject lens. It is
marked `supplemental` and `unreviewed`. It is useful as a fallback. It is not the
content a first release should put in front of a learner as a complete lesson.

The content lives in these files: `lib/genome.ts` (concepts and prerequisites);
`lib/lessons/authored/*` (the authored lesson files; the catalogue counts 136
lessons); `lib/lesson-plans.ts`
(the 24 authored base plans and the registry); `lib/lesson-plans-supplemental.ts`
(the 112 supplemental plans); `lib/questions.ts`, `lib/questions-*.ts` and
`lib/numeric-items*.ts` (generators); `lib/figures.ts` (diagrams);
`lib/misconceptions.ts` (belief names and coaching); `lib/i18n.ts` (UI
dictionaries); `lib/specifications.ts` and `lib/curricula/*` (courses and
mappings); `audit/*.json` (generated reports).

### 3.3 The lessons

The authored lesson format follows the order a classroom uses:

1. objective — what the learner can do by the end;
2. intuition — a concrete situation before terminology;
3. idea — several paragraphs, one idea per paragraph;
4. figure — an authored diagram where one is needed;
5. worked example — a live item from the same bank, solved;
6. faded example — the first step shown, the rest supplied by the learner;
7. traps — the wrong move and why it fails;
8. practice — real questions, with hints and feedback.

The 8 mathematics lessons chosen for this release exist in that format. They are
`unreviewed`. Their measured text is long for the reading level this brief
requires:

| Lesson | Plan prose words | Average sentence length | Sentences over 20 words |
|---|---:|---:|---:|
| Fractions | 687 | 20.8 | 19 |
| Decimals | 958 | 17.1 | 28 |
| Negative numbers | 600 | 12.5 | 11 |
| Order of operations | 299 | 12.0 | 8 |
| Expanding and factorising | 547 | 16.1 | 18 |
| Linear equations | 474 | 15.8 | 11 |
| Quadratic equations | 611 | 18.5 | 13 |
| Coordinates and graphs | 390 | 14.4 | 6 |
| **Total** | **4,566** | — | — |

These are the lesson-plan words. The authored lesson contracts for the same 8
concepts report 5,202 teaching words in the catalogue. That is a separate measure
from the plan prose above. The sentence length is a proxy, not a reading-age
test. It is enough to show the
problem: 12–21 words per sentence is not Grade 4–5 English. The content needs a
rewrite for this release, not a font change.

### 3.4 The learning engine

These parts are real and should be reused:

- **Diagnosis.** `lib/diagnostic.ts` runs a staircase: two correct answers climb
  a difficulty band; one miss stops the climb. It reports what was measured, not
  a percentage without a denominator.
- **Marking.** The server grades answers. Served questions carry no answer key.
  The client never decides whether an answer is correct.
- **Feedback.** A wrong answer can carry the misconception it reveals, the
  explanation for the correct method, and, for some concepts, a note about what
  the chosen wrong option meant.
- **Evidence.** `lib/evidence.ts` and `lib/server/projection.ts` keep an
  append-only event log per learner. The learner model is a projection of that
  log. Replaying the log rebuilds the model.
- **Spaced review.** `lib/retention.ts` schedules review at 1, 2, 7 or 30 days
  from mastery. A review that needed help does not count as retention.
- **Repair.** `lib/repair.ts` and the next-step engine route a learner back to
  the idea behind a recurring slip.
- **Next step.** `lib/decision.ts` chooses the next action from the evidence and
  the model. It can say why, and it can cite the answers that caused it.

### 3.5 The teacher surfaces

- `/teacher` — class roster, weekly plan, misconceptions, assignments.
- `/teacher/setup` — four quick answers about the room; the plan changes with
  devices, connectivity, power, materials, class size and languages.
- `/teach/[subject]/[concept]` — presenter for a teacher-led lesson.
- `/print/[subject]/[concept]` — pupil worksheet, teacher guide and a separate
  answer key; the guide has a board plan, groups and no assessment answers.
- `/kiosk` — shared handset: class code, learner name, PIN, 90-minute session,
  server-side hand-back.
- `/classroom` — live class with activity states and teacher review.

These are useful. Two limits matter for this release:

1. The kiosk is a **login** (class code + name + PIN) and it needs a server. The
   brief asks for **no login** to learn. The release needs a local, one-tap
   learner path, not the kiosk as the front door.
2. The teacher view reads the **server's** class projection. On a phone with no
   signal, the teacher needs a local view built from the phone's own event log.

### 3.6 The offline path

What exists:

- a PWA manifest and a service worker (`public/sw.js`);
- a network-first cache for visited pages and their same-origin assets;
- a never-cache list for API, answer keys, teacher pages and learner records;
- fallback pages `/offline` and `/offline/study`;
- a per-learner, per-lesson offline pack in `localStorage`, including the
  lesson plan, three generated questions, the authored assessment and its key;
- local marking with the same grading functions as the server;
- a sync queue (`lib/sync-queue.ts`) with one id per submission, oldest-first
  replay, a 200-answer cap, and a refusal record;
- a printable weekly pack and lesson sheets.

What it does not have:

- a **bulk course download** (12 lessons in one action);
- a **shared content store**: the same lesson is duplicated for every learner;
- **IndexedDB**: the pack and the queue use `localStorage`, which is small;
- a **local teacher projection**: the class view needs the server;
- a **one-tap anonymous offline learner**: the pack route needs a profile and a
  secret;
- a measured real-device test: no 1 GB Android, no real 3G carrier, no battery
  measurement.

### 3.7 Measured weight and speed

From `docs/LOW_RESOURCE_ACCEPTANCE.md`:

| Route | First download (compressed) | Largest chunk |
|---|---:|---:|
| `/` | 802 KiB | 553 KiB |
| `/onboarding` | 807 KiB | 553 KiB |
| `/learn/maths/fractions` | **2,093 KiB** | 780 KiB |
| Worksheet `/print/maths/fractions` | 54.1 KiB | — |

A 553 KiB chunk of authored lesson prose is in the shell on every route. One
lesson downloads about 2 MB. That is a heavy first download for a 3G connection
and far above the release target. The 1 GB phone's memory and CPU are not
measured. It is also the wrong shape for an install-once school app. The measured
worksheet is much lighter (54 KiB, 17 seconds at 50 kbps), which is why print is
a real fallback.

### 3.8 Curriculum and validation

- 251 country choices, 71 countries with a national route (72 national pathways;
  Cameroon runs two), 92 specifications.
- 2 syllabus mappings on file: UK GCSE (57 concepts, read from the document) and
  CBSE Class 10 (21 concepts, headings recorded but the PDF was not read here).
- **0 mappings reviewed** by a subject specialist.
- A pilot protocol exists (`docs/PILOT_PROTOCOL.md`): pre/post, two arms,
  cluster randomisation, blind marking, 18–26 classes per arm for a 0.25 SD
  effect.
- **0 teacher reviews, 0 learner tests, 0 measured gains.**

### 3.9 What is reusable, what is weight, what is missing

**Reuse in the first release**

- the genome and prerequisite graph (only the 8 chosen concepts are in the
  measured path);
- the 8 authored lesson plans, their figures and worked examples;
- the question generators, the server/local grader, the misconception notes and
  the hint ladder;
- the diagnostic, the retention scheduler and the evidence/projection model;
- the offline assessment marker and the idempotent sync queue;
- the PWA manifest, the service worker's private-page rules and the print
  routes;
- the teacher plan and the printable worksheet/key/guide;
- the design system, the 320/375/430/768/1024/1440 width checks and the
  accessibility checks.

**Keep, but outside the first release**

- the other 128 concepts and 112 supplemental plans;
- the other 4 science lessons in the CBSE candidate pack;
- the other 91 specifications and 250 country choices;
- the 15 interface languages (English only in this release);
- accounts, email confirmation, papers, rooms, projects, the live classroom,
  the AI tutor and the impact dashboard;
- PostgreSQL, Docker, Fly and Vercel deployment paths.

**Dead weight for this goal (do not delete; exclude)**

- the 553 KiB lesson corpus that loads on every route;
- `mathjs` on the client path (`components/content-platform/lesson-view.tsx`
  imports it); it is a large library for a 1 GB phone;
- per-learner copies of the same lesson pack;
- the 49 routes that are not one of the six school screens;
- the 15 interface dictionaries and untested machine translations;
- the static `docs/` twin and the `.next`/`.next-dev` build caches (evidence and
  build output, not the app);
- the AI layer and every feature that needs a live model or a network call.

**Missing, and required by this spec**

- a one-tap local learner with no account, secret or server;
- a single content cache shared by all learners;
- a bulk "save this course" download with a version and a hash;
- a local teacher view and a local "who is stuck" projection;
- a hard mastery gate;
- plain-English lesson text at the target reading level;
- export and import that work on a phone with no signal;
- a real 1 GB / 3G / battery test;
- a teacher review of the 8 lessons and the CBSE mapping.

---

## 4. The pedagogy

The design is not a new theory. It is the sequence the repository already uses,
made stricter and readable. Each lesson teaches before it tests. Each answer gets
a response. Each idea comes back later. A learner does not move on because the
period ended; they move on when the evidence says they are ready.

### 4.1 The lesson in eight steps

| Step | Time | What happens | Who acts |
|---|---:|---|---|
| 1. Objective | 1 min | One sentence: "By the end you can …" The learner says it back. | Teacher |
| 2. Recall | 4 min | Two questions from earlier ideas. No hints. Wrong answers go to repair, not forward. | Learner |
| 3. Intuition | 4 min | A concrete situation before the words: sharing chapattis, a lift below ground, a bus fare. | Teacher + phone |
| 4. Worked example | 6 min | One real item, solved step by step. The teacher shows it; the learner watches and says why each step is allowed. | Teacher |
| 5. Faded example | 5 min | The same kind of item, first step shown. The learner does the rest in an exercise book, then checks. | Learner |
| 6. Practice | 12 min | 4–6 items. One at a time. Feedback after each. A wrong answer gets the repair, not the next item. | Learner |
| 7. Exit ticket | 3 min | One item, no hints. It decides whether the concept is ready for the gate. | Learner |
| 8. Close | 2 min | The learner says the idea in one sentence. The teacher names the next lesson. | Both |

The phone is used for the objective, the worked example, the practice and the
exit ticket. The exercise book is used for working. Paper is not a failure mode;
it is the default for a 60-learner class.

### 4.2 Diagnosis: what the learner already knows

Before lesson 1, the learner sits a **12–15 minute adaptive baseline** on the 8
concepts and their prerequisites. It uses the existing staircase:

- start at the learner's course level, not at the easiest item;
- two correct in a row: climb one band;
- one wrong: re-test the same band once;
- a second wrong: stop that concept and record the prerequisite that is missing;
- no hints; no teaching during the baseline.

The result is a **placement**, not a score:

- "ready for this lesson";
- "needs this prerequisite first" (with the prerequisite named);
- "not measured yet" (the learner did not reach it).

A reading check sits beside the baseline. The learner reads three short
instructions and answers one question about them. If they cannot, the teacher
reads aloud and pairs the learner with a stronger reader. The app does not label
the learner as weak. It records "read with support" for the teacher.

### 4.3 Worked examples before practice

Every lesson has at least one fully worked example before the learner answers
anything. The example is a real item from the same generator as the practice, so
it cannot drift from what is asked. The steps say **why**, not only what to
write. After the worked example, the learner does a **faded example**: the first
step is shown, the rest is theirs. Only then does independent practice start.

The repository already does this in `components/lesson-worked-example.tsx` and
`lib/lesson-plans.ts#firstMoveOf`. The release keeps it and adds a rule: no
practice item may appear before the worked example in the same lesson.

### 4.4 Immediate feedback on every answer

Every answer is marked at once, on the phone, with no network.

**If the answer is correct:**

1. say "correct";
2. say **why** it is correct, in one or two sentences;
3. record the evidence: concept, item, hints used, mode (guided, independent,
   transfer or retrieval), time;
4. move to the next item.

The explanation is not optional. "Correct" alone teaches nothing.

**If the answer is wrong:**

1. say "not yet", not "wrong";
2. show the correct answer;
3. show the full working, in the same steps as the worked example;
4. if the item has a note for the chosen option, show it: "you added the
   denominators; the denominators name the size of the parts, so they must
   match before you add";
5. give a **parallel item** with the same idea and different numbers. The
   learner tries again. This is the repair;
6. if the parallel item is correct, record a repair. It does not count as
   mastery; it counts as evidence that the slip is being fixed;
7. if the parallel item is wrong, show the worked example again and stop the
   item loop. Tell the learner to ask the teacher. The teacher's screen marks
   "stuck on this idea" with the misconception;
8. put the idea into the next day's recall. Do not punish, shame or label the
   learner.

**After two failures on one idea**, the learner does not get a third question.
They get teaching: the worked example, a simpler prerequisite item, or the
teacher. The app must not trap a learner in a loop of wrong answers.

### 4.5 The mastery gate

A concept is **ready to move on** when one of these is true:

- **3 of the last 4 items correct**, including at least **1 transfer item**
  (a new context or a new form of the same idea), with **0 hints**; or
- **2 correct answers on a delayed review**, at least 1 day after the lesson,
  with 0 hints.

The gate is per concept. It is not a percentage of the whole lesson. A learner
who is good at fractions but slow at negatives passes fractions and stays on
negatives.

Until the gate is passed:

- the next lesson is **locked** in the learner's path;
- the learner sees two choices: "Review this idea" and "Ask the teacher";
- the teacher can override the lock, with a recorded reason ("absent for the
  lesson", "needs to move with the class"). The override is visible in the
  record. It is not a silent pass.

The gate never says "you failed". It says "not ready yet" and names the idea to
review. A learner who is absent is not marked as failed; the gate waits.

The repository currently records mastery and sequences read → practise → prove →
transfer, but it does **not** lock the next lesson on a mastery rule. The gate is
new work in this release.

### 4.6 Spaced review

The engine already schedules review at 1, 2, 7 or 30 days from the learner's
mastery. The release uses that schedule and adds a class routine:

- every lesson starts with **two retrieval items** from earlier concepts;
- a retrieval item is answered with no hints and no notes;
- a wrong retrieval item goes to repair and is scheduled sooner;
- the teacher sees the class's due reviews each day;
- a 14-day mixed review is added to the class plan, so the whole class revisits
  the term's ideas together.

A review that needed a hint is recorded as "asked, not retained". It does not
count as retention. The existing model already makes that distinction; the
release must keep it.

### 4.7 The teacher loop

After each lesson, the phone shows a **one-screen summary**:

1. **Who is stuck.** Learners with two wrong attempts on the same idea, or a
   failed gate, or a due review that was missed. Names or numbers, not scores.
2. **What to reteach tomorrow.** The three concepts with the most need, in
   order, with the misconception that is most common.
3. **What to do for 10 minutes.** One board example, one pair activity and one
   exit question, taken from the lesson the class just did.

The teacher can print this summary, or copy it to a paper sheet. The summary is
built from the phone's own event log. It does not need the server.

### 4.8 Reading and language rules

These are content rules, not style preferences. They apply to every lesson in
the release.

- Average sentence length: **10 words or fewer**. No sentence over **15 words**.
- Lesson length: **300–450 words** of teaching prose, plus the worked example.
- Vocabulary: about **1,500 common English words**, plus at most **8 subject
  terms** per lesson. Define each term the first time it is used.
- Voice: active. "Multiply both sides by 3", not "both sides may be multiplied".
- One idea per sentence. One instruction per step.
- No idioms, metaphors, sports or cultural references that need local knowledge.
- Use "you" and "we". Say what to do, then why.
- Numbers and contexts from the learners' world: bus fare, market price, water
  container, shared food, phone data. Avoid brand names and foreign currency.
- The assessed term stays in English, even when the teacher explains in another
  language.
- Every figure has a caption in words. The caption says what the figure shows,
  not "see diagram".

The 8 current lessons do not meet these rules. The first release needs a
rewrite, then a teacher review, then a learner reading check.

### 4.9 A 45-minute run sheet (teacher's view)

| Minute | Teacher | Learners | Phone |
|---:|---|---|---|
| 0–1 | Read the objective. | Say it back. | Shows the objective. |
| 1–5 | Ask two recall questions. | Answer on paper; two learners say aloud. | Shows the two items; the teacher taps the class's answers. |
| 5–9 | Give the concrete situation. | Talk in pairs. | Shows the situation and one question. |
| 9–15 | Work the example on the board. | Watch; say why each step is allowed. | Shows the same item and steps. |
| 15–20 | Show the first step of a new item. | Finish it in exercise books. | Shows the first step only. |
| 20–32 | Walk the room; check the stuck learners. | Do 4–6 items; read feedback. | Marks each answer; gives the repair. |
| 32–35 | Collect the exit ticket. | One item, no help. | Marks it; updates the gate. |
| 35–40 | Name the next lesson; give the review date. | Say the idea in one sentence. | Shows the teacher summary. |
| 40–45 | Handle the three stuck learners. | Start the review or the next step. | Shows who is stuck and what to reteach. |

If the phone is dead, the teacher uses the printed run sheet and the worksheet.
The lesson still works. The phone is an aid, not a single point of failure.

---

## 5. The content set for the first release

### 5.1 The exact topics and lesson counts

The first release is a **6-week number and algebra foundation course** for Class
10 learners who are below grade level. It is **not** the full CBSE Class 10
syllabus. It has **8 teaching lessons**, a mid-course review, a mastery/repair
session, a post-test and a delayed retention check. The baseline is the first 15
minutes of session 1. That is **12 timetabled sessions**: 6 weeks of teaching and
assessment, plus a delayed check two weeks later.

| # | Topic | Concept id | Teaching lessons | Prerequisite | Outcome |
|---:|---|---|---:|---|---|
| 1 | Fractions | `fractions` | 1 | Place value; multiplication and division facts | Read a fraction as a number, compare two fractions, and explain why 1/8 is smaller than 1/4 |
| 2 | Decimals | `decimals` | 1 | Fractions; place value | Read 0.45 as 45 hundredths, order decimals, multiply two decimals without losing the point, and change a recurring decimal to a fraction |
| 3 | Negative numbers | `negatives` | 1 | Number line; subtraction | Read, compare and calculate with numbers below zero, including negative fractions, and know which way the answer goes |
| 4 | Order of operations | `order-ops` | 1 | The four operations | Evaluate arithmetic expressions in the agreed order, and explain why that order is used |
| 5 | Expanding and factorising | `algebra-expand` | 1 | Order of operations; distributive law | Multiply out a pair of brackets, say where each of the four terms came from, and factorise a simple quadratic back again |
| 6 | Linear equations | `linear-equations` | 1 | Expanding; negatives | Solve one- and two-step equations, including unknowns on both sides, and check the answer |
| 7 | Coordinates and graphs | `coordinates` | 1 | Negatives; number line | Plot and read points on a grid, and read an equation as the shape it draws |
| 8 | Quadratic equations | `quadratics` | 1 | Expanding; factorising; linear equations | Solve a quadratic equation by factorising, and know from the equation when to use the formula instead |

**One boundary to keep clear.** `fraction-ops` (adding and subtracting fractions)
is **not** one of the 8. A learner whose baseline shows missing fraction
arithmetic gets it as a prerequisite repair. `straight-lines` (gradient and
intercept) is a later lesson; the coordinates lesson does not teach it. The
outcomes above are the plans' own objectives, not a promise of a larger course.

**The 12-session timetable**

The baseline is the first 15 minutes of session 1, not a separate session.

| Session | What happens | Time |
|---:|---|---:|
| 1 | Baseline (15 min) + Fractions | 45 min |
| 2 | Decimals | 45 min |
| 3 | Negative numbers | 45 min |
| 4 | Order of operations | 45 min |
| 5 | Mid-course review: retrieval of lessons 1–4; repair groups | 45 min |
| 6 | Expanding and factorising | 45 min |
| 7 | Linear equations | 45 min |
| 8 | Coordinates and graphs | 45 min |
| 9 | Quadratic equations | 45 min |
| 10 | Mastery/repair: re-teach the two weakest ideas; gate checks | 45 min |
| 11 | Post-test: paper, 30 marks | 40 min |
| 12 | Delayed retention: 2 weeks after the post-test, same concepts, new items | 30 min |

**Order.** The order is a teaching order, not the order of the textbook. Number
comes before algebra; algebra comes before graphs; quadratics come last because
they need expanding and factorising.

**Prerequisites.** If the baseline shows a missing prerequisite, the teacher
teaches that prerequisite from the same bank before the lesson. This adds a
lesson for that learner, not a new topic to the release. The likely
prerequisites are `place-value`, `multiplication` and `fraction-ops`.

### 5.2 Why these 8, and not 21 or 136

- They are the mathematics half of the repository's existing CBSE candidate
  pack. They already have plans, generators, figures and a CBSE mapping.
- They are the ideas a Class 10 learner who is behind actually needs before
  algebra and graphs.
- Eight is small enough for one teacher to review in two days and for one class
  to complete in six weeks.
- The 21-concept UK GCSE pack is a review queue, not a teaching course. It mixes
  Foundation and Higher and is mapped to a different qualification.
- The 4 science lessons in the CBSE pack are deferred. They are separately
  mapped and would double the measurement work.

### 5.3 What is explicitly not in this content set

- The rest of the CBSE Class 10 syllabus: real numbers, polynomials, pairs of
  linear equations, arithmetic progressions, triangles, circles, trigonometry,
  surface areas and volumes, statistics, probability.
- Science, computing and every other subject.
- Percentages, indices, surds, straight-line graphs and completing the square.
  They are in the bank, but not in this first measured course.
- A full board paper. The post-test measures the 8 concepts, not the whole
  syllabus.
- A prediction of a board grade.

### 5.4 Review state, and what must happen before a learner sees it

All 8 lessons are `unreviewed`. The CBSE mapping is `portal` verification: the
headings were recorded, but the PDF was not read here. Before a learner sees the
course:

1. a CBSE mathematics teacher reads all 8 lessons against the 2025–26 syllabus;
2. the same teacher checks the 21-concept mapping headings against the official
   PDF;
3. the teacher records a decision, with their name and date, per lesson;
4. the lessons are rewritten to the reading rules in §4.8;
5. a second teacher checks the rewritten lessons for subject accuracy;
6. the pre-test and post-test are checked by the same teacher for curriculum
   fit and marking.

No lesson is called "reviewed" because a test passes or a PDF exists. A review
is a person, a date and a decision.

---

## 6. The technical shape

### 6.1 The principle

**One install. No network in class. Content once. Progress per learner. Export
when a signal appears.**

The app is a website that can be installed on the phone. It is not a native app
in the first release. The browser already has the two things this needs: a
service worker (a small program that serves saved files without the internet)
and IndexedDB (a database in the browser for larger data). A native wrapper can
come later if the browser cannot do the job on the target phone.

### 6.2 Install

1. The teacher opens the site once on a connection, or from a school computer
   on the same local network.
2. The teacher taps **Save this course**.
3. The app downloads one versioned content pack: 8 lessons, their figures, the
   question bank for those lessons, the diagnostic, and the answer keys.
4. The app checks the pack's SHA-256 hash and shows the size before and after.
5. The app reports: "Saved. This course works with no signal."
6. The teacher opens the app in airplane mode and completes one lesson as a
   check. The app does not say "saved" until that check passes.

The first install must be possible on a 3G connection. Target: **5 MB or less**
compressed, **3 minutes or less** at 500 kbps. If the connection drops, the
download resumes; a partial download is not called complete.

### 6.3 Content storage

- **One copy per lesson, shared by every learner.** Not one copy per learner.
- Stored in IndexedDB or the Cache Storage API, not in `localStorage`.
- Format: JSON plus inline SVG. No video, no audio, no external fonts, no
  third-party scripts.
- Each lesson carries: objective, intuition, idea paragraphs, figure and
  caption, worked example, faded example, traps, 6–10 practice items, exit item,
  answer key, explanations, misconception notes, and the prerequisite id.
- The content pack has a `version` and a `hash`. A new pack replaces the old one
  only after the new one is complete.
- The pack includes the answer key because the phone must mark without a
  server. This is acceptable for formative practice. The summative pre/post test
  is on paper and is not in the app.
- Target size: **2–4 MB compressed** for 8 lessons, **25 MB or less** stored
  including 60 learner records.

### 6.4 Progress storage

- One **append-only event log per learner**, in IndexedDB.
- Each event records: `eventId`, `learnerId`, `conceptId`, `itemId`, `answer`,
  `correct`, `hints`, `mode` (guided, independent, transfer, retrieval),
  `at`, `deviceId`, `contentVersion`, `schemaVersion`.
- The learner's state is a **projection** of the log. The projection is a cache;
  the log is the truth. Rebuilding the projection from the log gives the same
  result.
- Size: about 1 KB per event. 60 learners × 12 sessions × 8 answers ≈ 5,760
  events ≈ **6 MB**. This fits on a 16 GB phone.
- The log is never edited. A correction is a new event. A deletion is an erase
  record that removes the learner's events and leaves a tombstone.
- No learner name is required. A display name or number is optional. The
  teacher can rename.

### 6.5 Identity: one tap, no account

- The first screen has one large button: **Start**.
- The tap creates a local learner with a random id and a default name
  ("Learner 1"). The learner can change the name, or not.
- No email, phone number, password or class code is needed to learn.
- The teacher can add a class list (names or numbers) in the teacher area. The
  class list is local.
- A 4-digit teacher code can lock the teacher area on a shared phone. It is not
  a learner login.
- Hand-back clears the screen, not the record. The next learner taps their name
  or number.
- If a learner moves to another phone, the teacher exports their record and
  imports it on the other phone.

This differs from the current `/kiosk` path, which uses a class code, a name and
a PIN and needs a server. The release keeps the kiosk for schools that want it,
but the default school path is the one-tap local learner.

### 6.6 The teacher view, offline

The teacher area reads the local event log and shows:

- **Class list**: each learner, last lesson, gate state (ready / not yet / not
  measured), the idea they are stuck on, the last wrong item.
- **Who is stuck**: two wrong attempts on one idea, a failed gate after three
  tries, or a due review missed by more than two days.
- **What to reteach tomorrow**: the top three concepts by weighted need, with
  the most common misconception and one board example.
- **What to print**: a class sheet (names, status, one line each), a group sheet
  (temporary groups by need), and a blank paper record for the teacher to write
  on.

The teacher view does not need the server. It is a projection of the local log.
The existing `lib/teacher-plan.ts` logic can be reused, but it must run on the
device, not only on the server.

### 6.7 Export and sync

**Export (works with no signal):**

- `class-export.json` — the class list, the events, the content version, the
  schema version.
- `class-report.csv` — one row per learner per concept: attempts, correct,
  hints, gate, last seen.
- `teacher-report.html` — printable: class summary, who is stuck, what to
  reteach, the week's plan.
- A share-sheet action on Android (WhatsApp, Bluetooth, email when online).
- A QR code for one learner's summary (small; not the whole class).
- A USB copy through the phone's file system.

**Import:**

- The teacher can import a `class-export.json` on a school computer or another
  phone.
- Events merge by `eventId`. The same event is never counted twice.
- A newer content version does not rewrite old events. It records the version
  the learner actually used.

**Sync (optional, when a signal appears):**

- The app sends events in batches to a server endpoint.
- The server checks the learner, the event shape and the content version.
- The server appends the events to its own log and returns an acknowledgement.
- The device marks those events as synced only after the acknowledgement.
- A refused event stays on the device and is shown to the teacher. It is not
  silently dropped.
- The server never overwrites the device's copy. There is no conflict resolution
  beyond "same event id = same event".

This reuses the existing `lib/sync-queue.ts` rules: one id per submission,
oldest first, no double count, the device's clock is a claim and not a fact.

### 6.8 Device budget

These are targets, not measurements. The release is not done until they are
measured on real hardware.

| Measure | Target |
|---|---|
| Install size | ≤ 5 MB compressed |
| Stored size, 8 lessons + 60 learners | ≤ 25 MB |
| JavaScript per lesson | ≤ 300 KB compressed |
| JavaScript shell | ≤ 500 KB compressed |
| First lesson open after install | ≤ 1 second on the target phone |
| Heap during a lesson | ≤ 100 MB |
| 45-minute lesson battery use | ≤ 10% of a 3,000 mAh battery |
| Install time at 500 kbps | ≤ 3 minutes |
| Crash-free sessions | ≥ 99% in the pilot |
| Offline days after install | ≥ 28 days with no network |

The current app cannot meet these targets as it stands: it has no bulk course
install, one lesson page is about 2 MB, and the shell carries a 553 KiB lesson
chunk. The install size and the 60-learner storage are not measured. The release
must split the shell, remove the client-side `mathjs` import, and load only the
current lesson's text.

### 6.9 What must change in the repository

1. **Add a school shell.** Six screens: Start, Lesson, Practice, My progress,
   Teacher, Export. The other 49 routes stay in the repository but are not in
   the school build's navigation.
2. **Separate content from progress.** One content cache per course; one event
   log per learner. Stop storing a full lesson pack per learner.
3. **Add a bulk course download.** One action, 8 lessons, a version and a hash,
   with a real size and a resume.
4. **Add a local teacher projection.** The teacher view must work from
   IndexedDB, not only from the server.
5. **Add the mastery gate.** The engine records mastery today; the school path
   must lock the next lesson until the gate is passed.
6. **Rewrite the 8 lessons** to the reading rules in §4.8.
7. **Add export/import.** JSON, CSV, printable report, share sheet, QR.
8. **Remove `mathjs` from the school path.** Use plain text and the existing
   math renderer; lazy-load the content platform only if it is needed.
9. **Add a one-tap local learner.** No profile secret, no server, no PIN for
   the learner.
10. **Add the real-device test.** Two 2018 Android phones, a 3G profile, a
    battery measurement, four weeks offline, 60 local learners.

### 6.10 Privacy and security

- The default is local: no account, no name, no upload, no telemetry.
- The phone holds the records. A stolen or lost phone exposes them. The release
  says so; it does not claim encryption.
- A 4-digit teacher code can lock the teacher area. It is a barrier, not a
  security boundary.
- Export is an explicit teacher action. Nothing leaves the phone by itself.
- A learner can be erased from the phone. The erase removes their events and
  writes a tombstone.
- The pre/post papers are on paper and are kept by the school under its own
  policy. The app does not store the papers.
- The pilot needs consent from a responsible adult and assent from the learner,
  in a language they read. A school policy and a named responsible adult are
  prerequisites.

---

## 7. How success is measured

### 7.1 The rule

**No learning gain is claimed until a pre-test and a post-test have been sat,
marked blind, and compared.** A completed lesson, a correct click, a mastery
badge or a teacher's impression is not a learning gain.

### 7.2 Stage 0: can it be taught?

One teacher, one class, two weeks, one lesson first (fractions), then the first
four lessons.

| Measure | How | Target |
|---|---|---|
| Install | Time and size on the real phone | ≤ 5 minutes, ≤ 5 MB |
| Lesson delivered | Teacher's log | 4 of 4 lessons |
| Preparation time | Teacher times the run sheet | ≤ 10 minutes per lesson |
| Learners started without help | Observation | ≥ 80% |
| Technical failures | Log | 0 lost answers; ≤ 1 restart |
| Reading | 5 learners read a paragraph and answer 3 questions | ≥ 80% correct |
| Teacher judgement | Short interview | Can teach it again; names one change |

Stage 0 produces a list of problems and a decision to fix or stop. It does not
produce an effect estimate.

### 7.3 Stage 1: does the class improve?

Two to four classes in one school, one term, pre-test and post-test.

**Design**

Assign classes to OpenMind or usual teaching by coin toss before the term. If
the school will not allow random assignment, use two matched classes and report
the study as a feasibility study, not an effect estimate.

CBSE publishes sample question papers and marking schemes. It does not publish
every past board paper. The study uses two CBSE sample papers from different
sessions or the school's own past papers. No board paper is republished in the
app; the papers stay on paper and under the school's control.

- **Pre-test:** in the first week, on paper, 30 marks, 40 minutes.
- **Teaching:** 8 lessons + 4 review sessions over 6 weeks.
- **Post-test:** in the last week, on paper, 30 marks, 40 minutes, a parallel
  form.
- **Marking:** blind. The marker does not know which paper is pre or post, or
  which class is which. Two markers mark all papers; a third resolves
  differences above 2 marks.
- **No teaching to the exact items.** The pre and post papers are built from
  two different CBSE sample papers or two school papers. The app's bank does not
  contain them. The teacher does not see the post paper before it is sat.

**The 30-mark paper**

| Part | Items | Marks | What it measures |
|---|---:|---:|---|
| Concept items | 8 (one per lesson) | 16 | Can the learner do the taught idea? |
| Transfer items | 2 (new context or form) | 8 | Can the learner use the idea somewhere new? |
| Explanation | 2 (say why a step works) | 6 | Can the learner explain, not only compute? |
| **Total** | **12** | **30** | |

The paper is marked with a rubric: method marks are separate from the answer
mark, so a right method with a slip is not zero. The rubric is checked by the
reviewing teacher before use.

**Analysis**

- Primary: the post-test score, adjusted for the pre-test score. Report the mean
  difference between the OpenMind class and the comparison class, with a 95%
  confidence interval.
- Also report the standardised difference (the difference divided by the pooled
  standard deviation), so a reader can compare it with other studies.
- Secondary: transfer items, explanation items, delayed retention at 2 weeks,
  the misconception inventory, teacher preparation time and device use.
- Report every pre-registered measure, including the ones that did not move.
- Do not exclude learners by attendance. Analyse the class as assigned.
- If a class did not use the tool, report that; do not quietly drop it.

**What Stage 1 can and cannot say.** Two to four classes can show whether the
lessons are teachable and give a first estimate of the spread. It cannot detect
a 0.25 SD effect with confidence. A result from Stage 1 is a pilot result, not a
claim that OpenMind works.

### 7.4 Stage 2: the cluster study

Use `docs/PILOT_PROTOCOL.md`. The key numbers:

- unit of randomisation: the class, not the learner;
- two arms: usual teaching + OpenMind, and usual teaching only;
- one term, at least 15 recorded sessions in the OpenMind arm;
- pre-test in the first fortnight, post-test in the final fortnight, different
  papers, blind marking;
- intra-class correlation assumed 0.15;
- 0.25 SD effect: about **26 classes per arm** at 25 learners per class, or
  **18 classes per arm** at 40 learners per class;
- pre-register the primary outcome, the analysis and the stopping rule;
- report the confidence interval, not only a p-value;
- if the interval includes zero, report "no detectable difference"; that is a
  finding, not a failure to hide.

### 7.5 The decision rule

Before the study, write down what would stop the project. The repository's
protocol suggests:

> If the adjusted effect is below **0.10 standard deviations** with an interval
> that excludes 0.25, the honest conclusion is that this version, in that
> district, is not the intervention. The next term goes into teaching quality
> and content review, not into more users.

Add one rule for this release: if the software targets in §6.8 are not met on the
real phone, the release is not ready for a learning study. A learning result
from a tool that crashes or runs out of battery is not a result about teaching.

### 7.6 What must not be claimed

- No "learning gain" from lesson completion, time on task, correct clicks,
  mastery badges or a teacher's opinion.
- No grade prediction from the app's mastery score.
- No full CBSE syllabus coverage. The release covers 8 topics.
- No causal claim from Stage 0 or Stage 1.
- No accessibility claim without a person using their own assistive setup.
- No offline claim without a real phone, a real network cut and a real restart.
- No "works in 60-learner classes" claim without a 60-learner class.

---

## 8. Out of scope for the first release

- Every country except India; every board except CBSE; every level except
  Class 10.
- Every subject except mathematics.
- Every language except English. The 15 interface dictionaries stay in the
  repository but are not part of the school build.
- The full CBSE Class 10 syllabus; board exam prediction; grade guarantees.
- Science, computing, projects, rooms, live classroom and social features.
- Accounts, email, passwords, cloud sync and a server in the classroom.
- AI tutoring, AI marking, AI question generation and any feature that needs a
  live model.
- Video, audio lessons, handwriting recognition and free-text auto-marking.
- A native iOS or Android app; an app-store release. A PWA first.
- A printer, projector or laboratory. Print is a fallback, not a requirement.
- Teacher authoring, a content editor, a school management system, attendance,
  timetables or payroll.
- Analytics for funders beyond the class export and the study data.
- A claim of accessibility conformance, offline support on iOS, 2G support or
  feature-phone support.
- Deleting or rewriting the other 128 lessons. They stay; they are not in this
  measured path.

---

## 9. The five riskiest assumptions, and cheap tests

### Risk 1: the 8 lessons do not match the CBSE syllabus or the exam

**Why it is risky.** The mapping has 0 reviews. The CBSE source is `portal`
verification, not a document read. If the lessons teach the wrong depth or the
wrong method, the pre/post test measures the wrong thing.

**Cheap test.** Ask one CBSE Class 10 mathematics teacher to review all 8
lessons against the 2025–26 syllabus and two sample papers. Give them a
one-page checklist and two days. Record their name, date and decision per
lesson. **Pass:** 7 of 8 accepted, with named fixes. **Fail:** rewrite before
building the app.

### Risk 2: the reading level is too hard

**Why it is risky.** The current lessons average 12–21 words per sentence. A
learner who cannot read the question cannot show what they know. The app would
measure reading, not mathematics.

**Cheap test.** Rewrite one lesson (fractions) to the §4.8 rules. Ask 10–20
learners in the target class to read three paragraphs, answer three questions
and say the idea in their own words. **Pass:** 80% correct and 80% can retell
the idea. **Fail:** rewrite again; do not build the rest.

### Risk 3: the phone cannot install, store or run it

**Why it is risky.** The app is 2 MB for one lesson. A 1 GB phone has little
memory, and a 3G connection is slow. "Works offline" is a claim that needs a
real phone and a real network cut.

**Cheap test.** Buy or borrow two 2018 Android phones with 1 GB RAM and 16 GB
storage. Install on a 3G profile, then use the app in airplane mode for four
weeks with 60 local learner records. Measure install time, open time, storage,
battery, crashes and lost answers. **Pass:** the §6.8 targets. **Fail:** shrink
the shell and the content before any classroom test.

### Risk 4: a teacher cannot use it with 60 learners and one phone

**Why it is risky.** A dashboard that has never been used in a class is a
hypothesis. A teacher with 60 learners has no time to learn a new system.

**Cheap test.** Three teachers in two schools use the run sheet and the phone
for two weeks. Measure preparation time, lessons delivered, the share of
learners who start without help, and whether the teacher's next-day plan matches
the app's "who is stuck". **Pass:** 80% of learners start without help, prep
≤ 10 minutes, and the teacher uses the summary at least three times. **Fail:**
simplify to a printed teacher-led lesson and keep the phone for marking only.

### Risk 5: a gain cannot be attributed to OpenMind

**Why it is risky.** A teacher who volunteers, a new phone, and a novel lesson
can all produce a gain. A single class cannot separate them.

**Cheap test.** Run two classes in one school for one term: one uses OpenMind,
one uses its usual teaching. Use parallel pre/post papers, blind marking, and the
same teacher if possible; if not, record the teacher difference. **Pass for the
next stage:** a positive adjusted difference with a confidence interval that
does not include zero, and a plausible dose relationship. **Fail:** report no
detectable difference, check whether the tool was actually used, and do not
scale. This test is cheap and cannot prove the product; it can only decide
whether a larger cluster study is worth doing.

---

## 10. What I could not determine

- **School-level device, power and connectivity.** The repository has national
  profiles, not a named school. The first school must be visited and measured.
- **The learners' reading age.** No learner has been tested. The sentence-length
  proxy is not a reading test.
- **The 2026–27 CBSE syllabus edition.** The repository mapping is 2025–26. The
  current edition must be checked before the teacher review.
- **The exact pre/post papers.** CBSE sample papers and school papers must be
  chosen, checked for parallel difficulty and cleared for use. The repository
  does not host them.
- **The real install size, speed and battery use.** The app has not been built
  for this shape. The 2 MB lesson measurement is from the current app, not from
  a future school build.
- **Whether teachers will accept a phone-led lesson.** No teacher has used it.
- **Whether the 8 lessons are the right 8.** The choice is based on the existing
  pack and the prerequisites, not on a local curriculum review.
- **The best country if the owner changes the assumption.** The spec names what
  would change: the pathway, the mapping, the papers and the school profile.
- **The copyright and permission status of past papers.** The safe route is
  CBSE sample papers and the school's own papers, used on paper and not
  republished in the app.

---

## Appendix A — The audit in one table

| Question | Answer |
|---|---|
| What is the app? | A Next.js 16 / React 19 learning application with 55 routes, a JSON server store, optional PostgreSQL, a PWA shell and an offline pack. |
| What are the lessons? | 136 concepts; 136 plans (24 authored base, 112 supplemental); 469 assessment items; 0 educator-reviewed; 0 learner-tested. |
| What is the stack? | Next.js, React, TypeScript, Node 22, `mathjs` in the content platform, optional `pg`. |
| What is reusable? | The 8 lesson plans, the genome, the generators, the grader, the diagnostic, the evidence model, retention, repair, the sync queue, print, the teacher plan, the design system. |
| What is dead weight for this goal? | The 553 KiB lesson chunk in the shell, client-side `mathjs`, per-learner lesson packs, 49 non-school routes, 15 UI languages, the AI layer, the static twin and the build caches. |
| What is missing? | One-tap local learner, shared content cache, bulk download, local teacher view, mastery gate, readable text, phone export, real device test, teacher review, learner test. |
| What has been measured? | Software: many gates. Learning: nothing. |

## Appendix B — Sources used

- Repository: `audit/lesson-catalogue.json`, `audit/curriculum-coverage.json`,
  `audit/status.json`, `docs/LOW_RESOURCE_ACCEPTANCE.md`,
  `docs/CURRICULUM_MAPPING.md`, `docs/CURRICULUM_REGISTRY.md`,
  `docs/PILOT_PROTOCOL.md`, `docs/TEACHER_DELIVERY.md`,
  `docs/country-research/IN.md`, `docs/country-research/KE.md`,
  `docs/country-research/GH.md`, `docs/country-research/PILOT_COUNTRY_RECOMMENDATION.md`.
- CBSE: *Mathematics (Subject Code 041 & 241), Classes IX–X*, 2025–26,
  `https://cbseacademic.nic.in/web_material/CurriculumMain26/Sec/Maths_Sec_2025-26.pdf`.
- CBSE Class 10 paper shape: `lib/papers.ts` (`cbse-class10-maths-standard`),
  80 marks, 180 minutes, sections A–E, 38 questions.
- ASER 2024, via `docs/country-research/IN.md`: 23.4% of Std III children in
  government schools read a Std II text; 27.6% do a Std II subtraction; 90% of
  rural 14–16-year-olds report a smartphone at home; 26.9% of girls and 36.2% of
  boys own one.
- World Bank learning poverty for India: not used as a precise claim here; the
  ASER figures are the sourced signal in the repository.

## Appendix C — Plain-word glossary

- **PWA**: a website that can be installed on a phone and opened like an app.
- **Service worker**: a small program the browser keeps. It serves saved files
  when there is no internet.
- **IndexedDB**: a database inside the browser. It holds more data than
  `localStorage`.
- **localStorage**: a small browser store, usually about 5 MB. It is not enough
  for a whole course.
- **Pre-test / post-test**: the same kind of test, sat before and after the
  teaching, on two different papers.
- **Blind marking**: the marker does not know which paper is pre or post, or
  which class is which.
- **Standard deviation (SD)**: a measure of how spread out the scores are.
- **Effect size**: the difference between two groups, divided by the spread. A
  0.25 SD effect is small but worth measuring.
- **Confidence interval**: the range of values the result is likely to fall in.
  If it includes zero, the study did not detect a difference.
- **ICC**: how similar learners in one class are. A cluster study needs more
  classes when the ICC is high.
- **Mastery gate**: the rule that says a learner is ready to move to the next
  idea. It is based on evidence, not on time.
- **Retrieval**: answering a question from memory after a delay, with no notes.
- **Transfer**: using an idea in a new context or a new form.
