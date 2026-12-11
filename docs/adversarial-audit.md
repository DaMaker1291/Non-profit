# Adversarial audit: learner and teacher, built copy

Date: 11 December 2026. The school pages are in `public/school/`. The blind and adversarial checks run on the built copy `dist/school-static`, opened from `file://`; the shell check reads `public/school`; the static check starts its own temporary server; the shell, mastery, lesson and evidence walks use 127.0.0.1:8099. Chrome profile deleted before the run. No outside network; the lesson JS makes no fetch except its own files. The learner record was an empty profile, not a real person. This is a scripted audit, not a learning-gain claim.

Two hats, in order. Hat 1: get stuck, not finish. Hat 2: run a class of 60 and print.

## Numbers from the checks

| Check | Result |
| --- | --- |
| Static pages and print sheets | **21 passed, 0 failed** |
| Shell check | **298 passed, 0 failed**; first visit **141.5 KiB gzip**; growth over the 127.2 KiB piece 8 baseline **14,675.2 bytes (14.3 KiB)**; **684.8 bytes under the 15 KiB cap** |
| Shell walk | **88 passed, 0 failed** |
| Mastery walk | **160 passed, 0 failed** |
| Lesson walk | **55 passed, 0 failed**; lesson data check: all structural checks passed |
| Update | **13 passed, 0 failed** |
| Blind learner | **1,653 passed, 0 failed, 38 hesitations** |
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

No commit, deploy, push or Next build was made for that piece.

## Live deployment sweep (11 December 2026)

The live site is `https://non-profit-bay.vercel.app/`. `/api/health` names the commit the deployment serves. At the start of this sweep it served `448b04e1b4358984fc252509dcb2ca13c08cfcf4`, the same commit as `main`. The site deploys from `main` on each push. No new account or project was made, and wrangler was not used.

The school is a static app under `/school/`. `/school/` is a directory index, not a Next route. Vercel strips the trailing slash (`/school/` → `/school`), so relative paths such as `./content/en.js` resolved above `/school/`. The first live shell walk found this break at once.

### Round 1: defects found and fixed

1. **`/school/` and `/school/teacher/` rendered blank.** The host's 308 redirect removed the slash, so every `./` asset path was 404. Fixed with explicit redirects to each directory's `index.html` in `vercel.json` (`bc18fa5`); the same rule for the fractions page followed in `78d3e89`. `.html` pages and API routes are unchanged.
2. **A cold reopen failed with `ERR_FAILED`, even online.** The service worker had cached `/school/` through that redirect chain. The stored response carried `redirected: true`, and Chrome will not render a redirected response for a top-level navigation. Fixed in `public/school/sw.js` (`d96d94d`): a rebuilt response clears the flag, and extensionless directory URLs pass through to the host redirect so the document keeps the correct base path. The cache name stays `v2` because the cached content did not change.
3. **`/school/fractions/` rendered blank.** The same slash cause on the standalone fractions page. The redirect in item 1 fixes it.
4. **The answer key and progress pages hid their own controls.** `teacher.css` hid `.no-print` on screen as well as in print, so the Print button and the Teacher tools link were invisible. The pages were a dead end and the Print button could not be reached. Fixed in `a8d8a94`; print still hides the controls.

A pre-test width check first failed because the probe's learner had already taken the pre test. The page was correct (it showed the result, not a form), so the probe was changed to use a learner with no pre test. This was not a product defect.

### Round 2: clean

| Live check | Result |
| --- | --- |
| Shell walk (home, 320/768, save all, offline cold start, print) | **81 passed, 0 failed** |
| Mastery walk (both lessons, gates, teacher, review, offline) | **160 passed, 0 failed** |
| Evidence check (pre/post, report, six widths) | **61 passed, 0 failed** |
| Lesson walk (fractions, six widths, repair, offline, PDF) | **55 passed, 0 failed** |
| Teacher probe (60 learners, report, every print, widths, links) | **87 passed, 0 failed** |
| OpenMind home (320/1440, links, requests, exceptions) | **9 checks passed** |

The teacher probe seeded 60 roster learners and 60 local results (45 with a post test, 15 without). This exercises the report at class size; it is not a real class run. The home check found no broken link, no 4xx/5xx request and no exception. Its inline prose and table links are below 24 px; they are inside text and fall under the WCAG 2.2 inline exception, so they are not counted as tap-target defects.

### Print, at 320 px and 1440 px

| Sheet | Pages |
| --- | --- |
| Answer key (19 items) | 1 / 1 |
| 60-row progress sheet | 2 / 2 |
| 60-learner gain report | 2 / 2 |
| Lesson teacher sheet | 1 / 1 |
| Worksheet | 1 / 1 |
| Start page | 1 / 1 |

### Round 3: the independent audit found one requirement gap

5. **Save all lessons did not cache the pre or post test, or the gain report.** The worker cached the lesson and teacher pages, but the test and report pages were cached only if a learner had opened them online. After the documented flow — load, Save all, go offline — the test showed the home fallback, not the form. Fixed in `75e16ca`: six evidence files (`test.html`, `test.js`, `tests.js`, `evidence.css`, `report.html`, `report.js`) are an `OFFLINE_EXTRAS` list fetched only by the Save-all message. They are not in the install shell, so the first visit keeps its weight cap. The shell walk now opens the pre test and the gain report with the network cut, after clearing the lesson place (the pre test is correctly refused after a lesson starts).

Two harness defects were found and fixed with it. `waitFor` cannot await a Promise, so the new cache check returned `{}` at once and raced the worker; it now polls with `evaluateAsync`. Chrome's bundled Google Docs Offline extension reported its own failure to `docs.google.com` while the walk was offline; extension targets are now left out of the offline cut and extension-initiated requests are not counted as the product leaving its origin.

### Final live numbers after Round 3

| Live check | Result |
| --- | --- |
| Shell walk, including the offline test and report | **88 passed, 0 failed** |
| Mastery walk | **160 passed, 0 failed** |
| Evidence check | **61 passed, 0 failed** |
| Lesson walk | **55 passed, 0 failed** |
| Teacher probe | **87 passed, 0 failed** |
| Print buttons (answer key, progress, report) | **3 passed, 0 failed**, each called `window.print` |

### First visit weight on the live site

The live files were measured with gzip level 9 on the same 34 unique files the shell check uses: **447.4 KiB raw**, **99.8 KiB text gzip + 41.7 KiB PNG raw = 141.5 KiB gzip**. Growth over the 127.2 KiB piece-8 baseline is **14,675 bytes (14.3 KiB)**, **685 bytes under the 15 KiB cap**. The Save-all extras are not part of this number; they are fetched only when the learner asks for them.

### Local suite, re-run after the fixes

Static 21/0; adversarial 64/0/0; update 13/0; blind learner 1,653/0 with 38 hesitations; shell check 298/0; shell walk 88/0. The nine pre-test items, the nine post-test items, the marking rule and the gain formula are unchanged: `git diff 448b04e..HEAD` on `tests.js` and both lesson files is empty. The product edits in this sweep are routing, the service worker, CSS and the sheet controls only.

### Still open after this sweep

- **A device that cached the old worker may need one reload.** The first navigation still goes through the old worker, which can fail once before the new worker installs. No real device has been through this transition.
- **The main OpenMind home does not link to `/school/`.** The school is reachable by its URL and from its own pages, but not from the Next app's navigation. This is a product decision and was not changed.
- **The OpenMind home was smoke-tested only.** It rendered at 320 and 1440 px, had no sideways scroll, all 20 unique links resolved, no request returned 4xx/5xx and no exception was thrown. Its search field, overflow menus and keyboard order were not walked; the Next app's own `verify:a11y` and `verify:ui` are the full checks for that surface.
- **The live 60-learner probe is not committed.** The 60-learner, report and print checks ran from a temp script. The repo's adversarial check already covers 60 learners and all prints at file://; the live run is evidence, not a maintained gate.
- **The unchanged limits:** no real phone, no real A4 printer, no real class, no real learning gain, no named teacher review (both lessons are still `unreviewed`), and no Android, iPhone, Safari, 1 GB or 2G run.
- **The redirect rules are host-specific.** A host that strips the slash from a directory index must keep it or the school's relative paths break; this fix belongs in `vercel.json` for this host.
