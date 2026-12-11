# Classroom rehearsal — what was tested, and what was not

**Date:** 10 December 2026
**Lesson:** Fractions (`fractions`), authored version 1.1.1
**Content hash:** `47e1e12cddd719670639d8161be163ad18cbcd1a5562d207963ccbbc66d0c8e7`
**Command:** `OPENMIND_BASE=http://127.0.0.1:4174 node scripts/verify-pilot-classroom.mjs`
**Result:** **55 passed, 0 failed**

This was a software rehearsal on one computer. It was not a classroom, a
physical printer, a projector, a school network or an old device.

## 1. What the rehearsal did

| Route | What it checked | Result |
|---|---|---|
| Teacher-led, no pupil devices | The presenter names the lesson, states the no-device context, moves slides, gives the group routine and links to the worksheet, guide and key | Passed |
| Teacher-led, shared devices | The context switches to shared devices, states that no learner answers are recorded, points to a kiosk session for individual evidence, and gives the group routine | Passed |
| Review gate | `/lesson-review/fractions` shows version 1.1.1, the current hash, all six checks, and refuses submission before the checks and notes are complete; no review was submitted | Passed |
| Pupil worksheet | The sheet is the fractions lesson, contains no assessment model answer and no teacher-answer banner, and renders a PDF | Passed |
| Teacher guide | The guide identifies itself, withholds the assessment model answers, and renders a PDF | Passed |
| Teacher answer key | The key is behind the teacher account, contains the model answers, and renders a PDF | Passed |
| Pilot forms | `forms.html` renders Forms A–G, keeps the marking guide teacher-only, and prints as a PDF | Passed |
| Printed sheet at 320 px | The document and the sheet do not need a sideways gesture | Passed |
| Digital learner lesson | `/learn/maths/fractions` shows the lesson text at 375 px with no sideways scroll | Passed |
| Offline pack | Download, service worker control, browser restart, network off, reopen, answer, mark, complete | Passed |
| Completion | Two authored items alone do not show completion; all 5 activities do | Passed |

The review submission path is exercised separately at the HTTP and browser
levels: `validation:http` 24/0, `validation:browser` 38/0, and the same browser
journey 18/0 after an application restart. Those runs use the ratio fixture and
a scratch store; they are technical evidence, not a teacher review of the
fractions lesson.

## 2. Print output

The rehearsal used Chrome's real print-to-PDF path at A4 with 0.35-inch
margins. It did not use a physical printer.

| Route | Pages | Bytes |
|---|---:|---:|
| `/print/maths/fractions` | 9 | 272,677 |
| `/print/maths/fractions/guide` | 12 | 312,673 |
| `/print/maths/fractions/key` | 3 | 130,302 |
| `docs/pilot/forms.html` | 10 | about 378 KB |

The pupil worksheet has no **assessment** model answers and no teacher-answer
banner. It does contain the worked-example answers, as the teaching text
should. The key has the model answers. The guide does not contain the
assessment model answers.

The forms packet prints to A4 (594.96 × 841.92 pt), 10 pages. Every form starts
on a new page; Form E and Form F each run to a second page. This is a Chrome PDF,
not a physical print.

The 320 px check measured the document at 320 px and the sheet content at
278 px. The sheet did not widen the document.

## 3. Offline cycle

The rehearsal:

1. downloaded the `fractions` pack while online;
2. confirmed the pack carries 3 generated questions, the diagram-labelling item
   (`a3`) and the short-answer item (`a4`), and excludes the two prose
   constructed responses;
3. confirmed the pack carries the authored worked examples;
4. waited for a service worker to control the page;
5. closed the browser and reopened the same profile;
6. cut the network for the page **and** two service-worker targets;
7. reopened `/offline/study?concept=fractions` with no network;
8. labelled the diagram correctly (4/4, local only);
9. answered the short-answer item correctly (local only);
10. answered all three generated questions;
11. saw the completion panel count all 5 activities and link back to the marked
    work.

The two authored constructed responses are not in the pack. A device cannot
mark extended prose. The teacher marks them on paper.

## 4. A real gap the rehearsal found

The `fractions` offline pack did **not** carry the authored worked examples
before this rehearsal. It carried the plan's explanation and traps, but the
plan record has no worked examples, and the route used the plan alone.

The pack route now merges the authored worked examples into the English pack
when the plan has none. The rehearsal checks that the pack carries at least two
worked examples. The change is in `app/api/offline-pack/route.ts`.

This was a teaching gap, not a cosmetic one: a pupil could read the idea and
then meet practice without a modelled step. The printed worksheet and the
digital lesson always had the examples; the offline route did not.

## 5. What still needs the internet

| Action | Needs the internet? |
|---|---|
| Sign in and download the pack for the first time | Yes |
| Open a downloaded pack and answer it | No |
| Sync queued answers | Yes, when the connection returns |
| Load `/learn/...`, `/teach/...` or `/print/...` for the first time | Yes, unless the page or PDF was saved earlier |
| Print a saved PDF | No |
| Use the teacher-led presentation after it is loaded | A reload needs the server |
| Read the lesson pack and the paper forms | No |

For a school with no connection on the day, print the worksheet, the guide and
the key beforehand, and download the pack beforehand. Do not rely on opening
the print or teach route for the first time in the lesson.

## 6. What was not tested

These are not minor footnotes. They are the main external gaps.

- **No physical printer.** Ink, paper size, photocopy legibility and
  double-sided pagination were not tested.
- **No projector.** The presentation was rendered in a headless browser, not
  projected.
- **No school LAN, filter or proxy.** The server ran on loopback.
- **No old Android or low-memory device.** The browser ran on the development
  computer.
- **No person using a screen reader, low vision, motor or colour-vision
  route.** The browser checks do not use assistive technology as a person does.
- **No real shared-device hand-back.** The kiosk and pack isolation have
  automated checks; a class of pupils rotating a handset was not observed.
- **No multi-device sync.** The offline test did not reconnect and verify the
  ledger in this run; the existing offline suite covers sync separately.
- **No classroom.** No teacher, pupil, timetable, interruption or school
  process was involved.
- **No second marker.** Marking reliability was not measured.

## 7. What the teacher can rely on

- The four routes exist and render the selected lesson.
- The pupil worksheet does not contain the assessment model answers or the teacher key. It does contain the worked-example answers, as the teaching text should.
- The teacher key is a separate, teacher-only route.
- The pack opens after a download with no network.
- The device marks the diagram and short-answer items with the same rule as the
  online lesson, and says the result is local-only.
- The completion panel does not appear until every activity is answered.
- The printed sheet does not force a sideways gesture at 320 px.

The teacher cannot rely on:

- a physical print looking like the PDF;
- a school device opening the pack;
- a school network allowing the first download;
- a screen reader announcing the lesson correctly;
- the offline pack marking a written explanation;
- the lesson being teacher-reviewed. It is not.

## 8. What this rehearsal changes in the pilot

The paper route remains the primary evidence. The device route is a delivery
route, not the measure.

The offline pack is now closer to the digital lesson, but it is still a partial
copy: no prose assessment, no teacher marking and no guarantee on a school
device. The teacher guide says this, and the class record asks what actually
happened.

The next check is not another browser run. It is a teacher reading the lesson
pack and a class using it. The evidence for that is in `FORMS.md`, not in this
file.
