# School lessons

A school lesson is **data**, not a page of hand-written HTML. The renderer reads
one JSON file and draws the lesson, marks every answer on the device, saves the
learner's place and builds the print sheet from the same data.

The two lessons are `public/school/fractions/lesson.json` and
`public/school/equivalent/lesson.json`. The shared renderer is
`public/school/lesson.js`; the shared styles are `public/school/lesson.css`.
One generic viewer, `public/school/lesson.html`, reads the lesson named in its
query string. The fractions folder also keeps a direct page,
`public/school/fractions/index.html`, for an old link. Placement is
`public/school/placement.html`; the review store is
`public/school/school-review.js`.

The school home is `public/school/index.html`. It reads
`public/school/lessons.json`, which is the one-line-per-lesson index. One root
worker, `public/school/sw.js`, caches the home shell on the first visit (about
34 KiB gzip) and caches a lesson when the learner opens it. `Save all lessons`
caches every page and every lesson at once, and that is the deliberate offline
step. There is no per-lesson worker. The old
`public/school/fractions/sw.js` is no longer registered; it stays only so an old
client can finish its update check. The lesson page unregisters its scope, and
the root worker deletes its cache.

## The five-minute version

A lesson is a list of **steps**. Every step has one `id` and one `type`:

| Type | What it does |
|---|---|
| `teach` | Shows short paragraphs, one figure, then a Continue button. |
| `worked_example` | Shows a problem and every step, with a reason for each step. |
| `guided_practice` | Shows the working and leaves exactly one blank for the learner. |
| `independent_practice` | A set of questions. Each answer is marked as soon as it is chosen. |
| `check` | A short gate. It can send the learner to a repair instead of the main lesson. |
| `mastery_gate` | No hints. 80 per cent to pass. A fail goes back to the exact teach step for the skill missed. |

The page follows the order in the data. A `teach` step may name the next step in
`next`; the renderer also has a safe default order.

## A question

Every question has:

- `id` — unique in the lesson;
- `concept` — the concept it tests, for example `fractions` or `division`;
- `skill` — one of the keys in `skills`;
- `prompt` — plain English, short sentences;
- `answer` — the correct option id (choice) or the correct value (number);
- `hint` — the next small step, never the answer. Omit it in a mastery gate;
- `explanation` — the reason, shown after the answer.

A **choice** question also has four `options`. Exactly one is `correct: true`.
Each wrong option must have:

```json
{
  "id": "b",
  "text": "1/8",
  "misconception": "bigger-denominator-means-bigger-fraction",
  "why": "8 is bigger than 4, but more cuts make each piece smaller. 1/8 is smaller."
}
```

A **number** question has `wrongAnswers` with the same `value`, `misconception`,
and `why` fields. The identifier must exist in the lesson's `misconceptions`
map. The map's `label` says what the learner believes; `repair` says what to do
next.

Every skill needs at least three wrong answers that carry a misconception. The
validator counts them.

## Renderer settings

The top-level `renderer` block belongs to the renderer, not the teaching:

```json
"renderer": {
  "storageKey": "openmind:school:fractions:v1",
  "cacheName": "openmind-school-v3",
  "serviceWorker": "../sw.js",
  "assets": ["./", "./index.html", "./lesson.json", "../lesson.css", "../lesson.js", "../school-review.js"],
  "mainSteps": ["teach-parts", "teach-compare", "worked-compare", "guided-one-step", "practice", "mastery"]
}
```

Every lesson uses the same `cacheName` and the same root `serviceWorker`. Give
lesson 2 a different `storageKey` so its progress is separate. The root worker
reads `assets` from each lesson's `lesson.json`; it caches those files, the
viewer URL from the index and the lesson data. `mainSteps` sets the progress
bar; it must name steps that exist, in order.

The fractions `assets` list includes `./` and `./index.html` because that direct
page exists. A new lesson needs no page: list only files that exist, for example
`["./lesson.json", "../lesson.css", "../lesson.js", "../school-review.js"]`.
Do not list a missing file; `cache.addAll` fails the whole install on a 404.

## Skill graph

The graph is content, not code. Every lesson declares what it teaches, what it
needs first, and which entry questions place a learner. A new lesson changes its
own file and one line in `lessons.json`; the placement page and the home read
the graph from the files.

```json
"graph": {
  "teaches": ["equivalent-names"],
  "requires": [
    {
      "lesson": "fractions-foundation",
      "skill": "compare-different",
      "label": "Compare fractions with different bottoms",
      "href": "lesson.html?lesson=fractions/lesson.json",
      "repair": "compare-different"
    }
  ],
  "placement": {
    "passMark": 2,
    "questionIds": ["eq-start-1", "eq-start-2"],
    "rule": "A learner starts at the highest lesson whose entry questions they pass."
  }
}
```

`teaches` names keys in `skills`. `requires` names a prerequisite. A local
prerequisite has `local: true` and its repair step is in this lesson's `skills`
map. A prerequisite from another lesson names that lesson, its viewer `href`
and the `repair` query. `placement.questionIds` must name questions that exist
in this lesson's steps. The placement page also checks that every required
skill was shown in a correct entry answer before it places the learner past it.

## Placement, review and mastery

- Placement asks every indexed lesson's entry questions, then starts the
  learner at the **highest** lesson whose entry check they pass and whose
  required skills they have shown. If none is eligible, it starts at the first
  lesson and says the first check will repair what is missing. The result screen
  prints that rule in plain words and saves the choice on the phone.
- Review is local. A wrong answer is due tomorrow. The home due item opens
  `review.html`, which asks up to two questions for that skill. A correct review
  answer moves the item on a fixed schedule of 1, 3, 7 and 14 days. A wrong
  review answer resets it to the next day. A correct answer inside a lesson or
  gate does not clear a due review; the review page is the place that moves it
  on. The store keeps `lastSeen`; if the device clock moves backward, the app
  moves saved due dates back by the same amount, names the problem, and uses the
  corrected date, so changing the clock cannot skip a review. A forward jump of
  more than a week is named on screen because some reviews may show early; the
  app cannot tell a real long absence from a wrong clock without a server clock.
- A mastery gate needs 5 of 6 correct, with no hints. The gate blocks Next until
  an answer is chosen. A near miss (4 of 6) is not mastery: the result names the
  missing skills and offers the shortest repair. A local repair returns to the
  same gate; a cross-lesson repair opens the prerequisite lesson's viewer with
  `?repair=<skill>&return=<url>`, and its back link brings the learner to the
  same gate result with the place kept. Mastery is stored only after a pass.
- Teacher review is a separate local record in
  `openmind:school:teacher:v1`. It needs a teacher name and date. No learner
  page has a clear-review action; `lesson.json` `status` is not rewritten.
- Class records are local only. `school-class.js` keeps up to 60 names and one
  progress record per learner. The teacher page reads 20 learners at a time and
  prints all 60 on one progress sheet. No record leaves the phone.
- The answer key and class page use `teacher/teacher-data.js`, which is generated
  from the lesson files. After a question, answer or misconception changes, run
  `node scripts/school-teacher-data.mjs --write`. The shell check fails when that
  file is stale.


## Required step ids

The shared renderer expects these ids:

| Id | Type |
|---|---|
| `start-check` | `check` |
| `repair` | `teach` |
| `repair-check` | `check` |
| `teach-parts` | `teach` |
| `teach-compare` | `teach` |
| `worked-compare` | `worked_example` |
| `guided-one-step` | `guided_practice` |
| `practice` | `independent_practice` |
| `mastery` | `mastery_gate` |

Keep these ids. If you rename one, change the renderer too. The data still holds
all the words, questions and answers.

A tag must fit the option it sits on. If the tag says a bigger bottom means a
bigger fraction, the tagged option must have the bigger bottom. If the tagged
option has the smaller bottom, the tag describes the other answer.

## The print block

`print` holds `check` (a two-line teacher prompt), `teach`, `worked`, `stuck`
and `practiceIds`. The renderer prints the check, notes, worked example, the
chosen practice questions, the guided step, the six-item gate and a letters-only
key. Keep it to one A4 page. Print it and count the pages after any edit.

## Reading rules

- One idea per sentence. Aim for 8 to 14 words.
- Define a word in the same sentence where it first appears. For example: "A
  common denominator is the same bottom number for both fractions."
- No idiom, no joke that carries meaning, no unexplained symbol.
- Use `1/8`, not a Unicode fraction. The renderer prints it as a stacked
  fraction for the learner.
- Keep the whole lesson readable in 45 minutes on one shared phone.
- The lesson is `unreviewed` until a teacher reads it. Do not change that field
  without a named review.

## Adding lesson 2

1. Create `public/school/<new-id>/lesson.json`. Keep the schema, the six step
   types and the required step ids.
2. Change `id`, `version`, `title`, `conceptId` and the questions. Add a
   `graph` block with `teaches`, `requires` and `placement`, and a
   `masteryRule` block. In `renderer`, set a new `storageKey`, keep `cacheName`
   as the root cache (currently `openmind-school-v3`), keep `serviceWorker` as
   `../sw.js`, and list only the files that exist in `assets` and the steps in
   `mainSteps`.
3. Add one line to `public/school/lessons.json`: `id`, `title`, `subject`,
   `timeMinutes`, `href`, `data`, `description`, `status`, `version` and
   `storageKey`. Use
   `"href": "lesson.html?lesson=<new-id>/lesson.json"` and
   `"data": "<new-id>/lesson.json"`. That line is the only index change. Do not
   add a page, a worker or a cache name.
4. Run `node scripts/school-teacher-data.mjs --write`, then
   `node scripts/school-shell-check.mjs` and
   `node scripts/school-lesson-check.mjs`; fix every failure. Then run the
   learner walks for the shell and the mastery engine.
5. Review the lesson in a browser at 320, 375, 430, 768, 1024 and 1440px.
6. Give the print sheet to a teacher before a learner uses the screen.

Do not add an account, a network call, a tracking script or a learning-gain
claim. The lesson must work with the network off after one save. A new lesson
only needs its own file and the index line: the worker fetches `lessons.json`
network-first and caches the new lesson in the background. When you change the
shell code (not just lesson data), bump `VERSION` in `public/school/sw.js` (for
example `v3`) and the `cacheName` in `lessons.json` and every lesson's
`renderer`; the new worker waits until the next open, so a learner halfway
through keeps the old copy and their saved progress.
