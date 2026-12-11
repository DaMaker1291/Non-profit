# Adversarial audit: learner and teacher, built copy

Date: 11 December 2026. The school pages are in `public/school/`. The blind and adversarial checks run on the built copy `dist/school-static`, opened from `file://`; the shell check reads `public/school`; the static check starts its own temporary server; the shell, mastery, lesson and evidence walks use 127.0.0.1:8099. Chrome profile deleted before the run. No outside network; the lesson JS makes no fetch except its own files. The learner record was an empty profile, not a real person. This is a scripted audit, not a learning-gain claim.

Two hats, in order. Hat 1: get stuck, not finish. Hat 2: run a class of 60 and print.

## Numbers from the checks

| Check | Result |
| --- | --- |
| Static pages and print sheets | **21 passed, 0 failed** |
| Shell check | **295 passed, 0 failed**; first visit **139.9 KiB gzip**; growth over the 127.2 KiB piece 8 baseline **13,040.2 bytes (12.7 KiB)**; **2.3 KiB under the 15 KiB cap** |
| Shell walk | **81 passed, 0 failed** |
| Mastery walk | **160 passed, 0 failed** |
| Lesson walk | **55 passed, 0 failed**; lesson data check: all structural checks passed |
| Update | **13 passed, 0 failed** |
| Blind learner | **1,666 passed, 0 failed, 38 hesitations** |
| Adversarial harness | **64 passed, 0 failed, 0 open** |
| Pre/post evidence | **61 passed, 0 failed** |
| Lesson structure (last recorded) | 1,078 words, 131 sentences, 8.2 words per sentence, 0 over 20; 152.3 KiB raw, 33.8 KiB gzip; 1.4 s first render, 2.6 s full |
| Brute force | 68 lesson taps, 4 guided choices, 36 test taps: **108 taps, 0 wrong accepts, 0 crashes, 9 correct test choices** |
| 60-row progress sheet | all 60 rows, **2 A4 pages at 320 px and 1440 px** (28 + 32 rows); page 2 repeats the Learner heading and carries “Page 2 of 2” |
| Answer key | 19 questions, **1 A4 page at 320 px and 1440 px** |
| Lesson teacher sheet and worksheet | **1 A4 page each at 320 px and 1440 px** |
| Slow connection | first screen **7.7 s at 50 KB/s** |
| Cut mid-lesson | lesson still opens; saved place and answers intact |

## Hat 1: the learner

### Tried, and what broke

- **Reload mid-lesson, mid-question and mid-repair.** The saved place and answers survived a reload, a closed tab and Back. The one loss found was the test draft: a half-filled pre or post test lost its typed answers on reload. Fixed with a per-learner, per-phase draft in localStorage. It is cleared on save and on a new attempt.
- **Answer wrong, wrong again, then right.** The first wrong answer was kept as history; the second wrong answer offered the slower route; the right answer scored once. No double count. The attempt history is shown, and a long unbroken answer now wraps instead of pushing the page sideways.
- **Brute force every tap choice.** Every option on every question was tapped: 68 lesson taps, 4 guided choices, 36 test taps. No choice was accepted wrongly, and no tap crashed the page. Each test item has exactly one accepted choice.
- **Keyboard only.** Tab moved through the reader tools, the options and the buttons; Enter and Space selected; the arrow keys moved the text-size control. No focus trap and no control reachable only by mouse.
- **320 px and landscape.** No cut-off options, no horizontal overflow, no control smaller than the touch target rule. The landscape phone keeps the question and the options above the fold.
- **Slow connection and a cut connection.** At 50 KB/s the first screen took 7.7 s. Cutting the connection mid-lesson and reloading still opened the lesson from the saved shell and kept the saved place.
- **Skip the pre test, take the post test.** The report says **No pre test** and shows no gain. The post test score is stored against the active learner, not against the first learner. A test opened with no class is labelled “This phone · no class saved” and is not written under an orphan learner key; adding a class later does not credit that earlier result to the new class.
- **Two learners in a row on one device.** The second learner starts from a clean lesson state and cannot see the first learner's answers or score. Changing the active learner in another tab reloads the lesson page, and an answer is refused if the active learner changed under it.
- **Rubbish in typed boxes.** `1/0` is refused with the marking rule, `abc` and a blank are refused, `0/5` is marked wrong without a crash, an emoji is kept as text, and a very long unbroken string wraps and does not break the layout.
- **Double tap.** A second tap within 250 ms of a step action is ignored, so the same tap cannot answer the next question or move two steps. The same rule now covers the “Next question” control that is drawn under the finger by the feedback. A guided choice followed by Check is not delayed.

### Accepted or closed, learner side

- **A class result can be seen without a teacher sign-in — accepted, not open.** The class report is a file on the same phone; it lists scores, not answers, and anyone who opens it can see them. This is deliberate: in shared-device, low-resource classrooms a forgotten teacher credential would lock the class out of its own scores. The report now says at the top, in the same voice: “Anyone using this device can see these scores. Answers are not shown.” It stays open, by decision.
- **The evidence check's first gate — closed.** The check saved the first pre test, opened the fractions lesson and tapped the first answer, then tapped the next step within 250 ms; the page correctly ignored that second tap. The page was right. The check now waits 300 ms after every step action (`STEP_SETTLE_MS`), and the evidence check passes 61/61.

## Hat 2: the teacher

### Tried, and what broke

- **A class of 60 on one device.** The roster accepts 60 learners and refuses the 61st with a visible message. Duplicate names are refused. Learner ids are never reused after a roster change, so a new learner cannot inherit an old learner's result.
- **Paging, reteach, answer key, progress sheet.** The class page pages through all 60 learners; the reteach list shows the learners who need it; the answer key opens every question; the progress sheet lists all 60 rows on two pages, and the answer key is one page.
- **Printing at 320 px and 1440 px, on A4.** The answer key is **1 A4 page** at both widths (3 columns, 6.2 pt, all 19). The progress sheet is **2 A4 pages** at both widths: 28 rows then 32, page 2 repeats the Learner heading and carries “Page 2 of 2”, all 60 rows at 9.5 pt. The lesson teacher sheet and worksheet are **1 A4 page each**. The print preview uses A4, not the screen width: the check sets print media and a 794 px A4 page before `printToPDF`. Nothing needed for print exists only in the browser: the print sheets are in the page and print without the app chrome.
- **Review record and lock.** A name and a date can be saved; a second save is refused while the record is locked. The date cannot be set in the future. A locked review redraws from its saved values.
- **A gain the data does not support.** The class report only shows a gain where a pre test and a post test exist for the same learner and the same lesson. It says “No pre test” instead of implying a gain, and it does not credit a no-class result to a later class. On the 60-learner class the report does not claim a class gain beyond the rows that have both tests.

### Accepted or closed, teacher side

- The class report has no teacher sign-in — accepted (same decision and reason as above).
- The 60-row progress sheet — **closed.** It now prints as two explicit A4 pages, 28 rows then 32, at 9.5 pt. Page 2 repeats the Learner column heading, is headed “Class progress (continued)”, and carries “Page 2 of 2”; page 1 carries “Page 1 of 2”. All 60 rows print. The answer key stays one A4 page (3 columns, 6.2 pt, all 19); the lesson teacher sheet and worksheet are one A4 page each.

## What changed in this piece (piece 11 close-out)

- `public/school/evidence/report.html`: the class report says “Anyone using this device can see these scores. Answers are not shown.”
- `public/school/evidence/evidence.css`: the visible `.report-audience` line, in print too; the evidence report page is not hidden in print.
- `public/school/teacher/progress.js`: the 60-row sheet is two explicit pages, 28 and 32 rows, each with its own header, page number and the second marked “continued”.
- `public/school/teacher/teacher.css`: the progress page break and print sizes; the answer key prints 3 columns at 6.2 pt with the section wrappers flattened; the teacher `.page` is visible in print.
- `public/school/start.html`: the start page is visible in print.
- `public/school/lesson.css`: when a print sheet is chosen, the lesson screen is hidden and the print sheet is the only page.
- `scripts/school-evidence-check.mjs`: 300 ms settle after every step action; the check is paced, the page's 250 ms guard is unchanged. The mastery and lesson walks wait 320 ms, which is a separate check.
- `scripts/school-static-check.mjs`: the start page must be visible in print, not only one page long.
- `scripts/school-adversarial-check.mjs`: the report line; print at A4 width with print media; the answer key, progress, lesson and worksheet print-visibility checks; 64 checks.
- `scripts/school-mastery-walk.mjs`, `scripts/school-lesson-walk.mjs`: 320 ms after each tap so the 250 ms guard is not raced.

## Follow-ups that need a person, or a later pass

- **A teacher should print the 6.2 pt answer key on a real A4 printer.** The browser PDF is one page with all 19 items, but the wrong/skill lines are 5.6–5.8 pt; that is small for paper. The page count is proven; readability on paper is not.
- **Print-page visibility lives in four files.** `teacher.css` (`.sheet-page .page`), `evidence.css` (`.evidence-report-page .page`), `start.html` (inline print rule) and `lesson.css` (`body[data-print] .page`) each restore a page that `lesson.css` hides. A future printable must know all four. Consolidating this into one class is a maintenance follow-up, not a defect in this piece.
- **The 28/32 progress split is tuned to the current 15-review class head.** A much longer review or signature block could need the split re-measured; the page-2 fit is checked by the adversarial harness.
- **The class report has no teacher sign-in — accepted by decision.** It carries the visible line and shows scores, not answers. This is not open for a later pass.

No commit, deploy, push or Next build was made.
