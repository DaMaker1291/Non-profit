# School string map

`public/school/content/en.js` is the English source for the school UI. It is
generated from `scripts/school-content.mjs`; edit the map there, then run
`node scripts/school-content.mjs --write`.

| Source | Keys | Notes |
| --- | --- | --- |
| `public/school/lesson.js` | `lesson.*` | Every visible lesson word, button, error, print label and status line. Dynamic values use `{n}`, `{m}` or `{where}`. |
| `public/school/index.html` | `home.*`, `brand.homeSmall`, `common.skipLessons` | Home headings, install card, review card, lesson list, offline note, footer. |
| `public/school/lesson.html` | `lesson.*` | Viewer chrome, loading, storage, print and start-over controls. |
| `public/school/placement.html` | `placement.*`, `brand.homeSmall` | Placement chrome and footer. |
| `public/school/review.html` | `review.*`, `brand.homeSmall` | Review chrome and footer. |
| `public/school/teacher/index.html` | `teacher.*` | Review, class, table, reteach and footer. |
| `public/school/teacher/answer-key.html` | `answer.*` | Teacher tools and print button. |
| `public/school/teacher/progress.html` | `progress.*` | Teacher tools and print button. |
| `public/school/fractions/index.html` | `fractions.*`, `lesson.*` | Static lesson chrome; the lesson body still comes from `lesson.json`. |
| `public/school/evidence/test.html` | `evidence.*`, `lesson.loadingEyebrow` | Test chrome only. |
| `public/school/evidence/report.html` | `evidence.*`, `lesson.loadingEyebrow` | Report chrome only. |
| `public/school/start.html` | `start.*` | The printable start page. |

The main school pages empty the translated element and let the English pack
fill it on load. The start, fractions and evidence pages keep English fallback
text in the HTML; the same key is in `en.js`. The `noscript` blocks still
explain what is missing when JavaScript is off.

## Still outside `en.js`

- `public/school/evidence/test.js` and `report.js`: generated test and report
  sentences (questions, result labels, limits). They need an evidence UI map.
- `public/school/evidence/tests.js`: the 9-item test banks. These are lesson
  content, not UI chrome, and should move with each lesson's content pack.
- `public/school/teacher/teacher.js`, `answer-key.js`, `progress.js`: table
  rows, reteach lines and print headings built after data load.
- `public/school/school.js`, `placement.js`, `review.js`: status, error and
  button text built after data load.
- `public/school/lesson.js`: `aria-label` "over" is now `lesson.over`; the
  remaining `"?"` is a fallback letter, not English prose.
