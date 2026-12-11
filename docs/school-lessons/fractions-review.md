# Fractions lesson — content review

**Status:** unreviewed. No teacher has read this lesson. No learner has used it.
**Lesson:** `public/school/fractions/lesson.json`, version 1.0.0.
**Date:** 11 December 2026.
**Claim:** none about learning gain. The lesson reports what a learner answered
on the device. It does not prove that anything was learned.

## What was checked

- The mathematics was worked by hand: 12 ÷ 4 = 3; 3/4 = 6/8; 3/4 > 5/8;
  2/3 = 16/24 and 5/8 = 15/24; 3/4 = 15/20 and 7/10 = 14/20; 2/3 = 8/12 and
  3/4 = 9/12; 1/4 > 1/8; 6/8 = 3/4; 2/5 = 4/10.
- Every choice question has one correct option and three wrong options. Every
  choice wrong option and every guided wrong value has a misconception tag and
  a why sentence.
- A tag audit found three questions where the "bigger bottom" tag sat on the
  option with the *smaller* bottom. `p6`, `m3` and `m5` were rewritten so the
  tagged wrong answer is the one with the larger bottom. `p5` uses a new
  inverse tag for the learner who reads 1/4 as smaller because 4 is smaller.
  The same audit corrected `p7` and the guided blank, whose tags did not match
  their explanations.
- The repair now teaches division as well as equal pieces, and its check asks
  12 ÷ 4. The pass result says "You answered the exit check", not that the
  learner can read fractions.
- Renderer settings (`storageKey`, `cacheName`, assets, main steps) are in the
  data. The required step ids are documented in `content/school-lessons/README.md`.
- Chrome drove the lesson at 320, 375, 430, 768, 1024 and 1440 px. No page had
  sideways scroll. The start-check failure route, the full route, the hint, all
  9 practice items (two answered wrong), a two-wrong gate failure, the return to
  a teach step and a clean gate pass were walked. All 54 browser checks passed.
  The page reopened with the network cut after Save for offline. This is one
  browser on one laptop, not a low-end phone.
- Chrome's print-to-PDF produced **one A4 page** with all 9 practice items, the
  guided step, the 6 exit-check items and the key. A physical school printer was
  not tested.
- The lesson adds **110.1 KiB raw / 25.2 KiB gzip** to the first load. The
  estimate to the first check question is **1.3 s** at 400 kbps with 300 ms RTT
  and **2.2 s** at 200 kbps with 500 ms RTT. This is a transfer-and-render
  estimate, not a 1 GB Android measurement.
- The reading level is a **target**, not a measurement. The sentences were
  written short, but no learner has read them.

## What a teacher should check before a child sees it

1. **The reading level.** The target is Grade 4 to 5. Some words are defined in
   the sentence, but "denominator", "numerator", "equivalent" and "common
   denominator" are still school words. A teacher should read the lesson aloud
   once and mark any sentence a learner would need in their home language.
2. **The same-whole condition.** "A bigger bottom means a smaller piece" is true
   only when the whole stays the same size. The lesson says this. A learner may
   still apply it to two different-sized bars. Check with two bars of different
   lengths before the practice.
3. **The figure.** On screen the shaded bars are drawn to the same length. The
   print sheet has no bars, only words and questions. For a no-device lesson,
   cut two paper bars of the same length and shade one part of each.
4. **The number-line idea.** The lesson says 3/4 sits between 0 and 1. It does
   not ask a number-line question in the exit check. If the school's syllabus
   expects that skill now, add a question before using the lesson as evidence.
5. **The CBSE fit.** The lesson is written for the number foundations of CBSE
   Class 10 Mathematics (041), but no CBSE sample paper or board paper was used
   to set the wording. A subject teacher should check that the method and the
   terms match the school's current textbook and syllabus.
6. **The 80 per cent gate.** The gate has 6 questions. 5 correct passes. That is
   a short check, not a reliable measure of mastery. A learner can guess. Use the
   printed answers and the learner's written work as well as the screen result.
7. **The adding example.** Question 6 of the exit check uses 1/5 + 1/5 = 2/10 to
   test the denominator idea. It does not teach addition of fractions. A teacher
   should check that learners do not think this lesson is the whole fractions
   unit.
8. **The print sheet.** It is one A4 page in two columns in Chrome's PDF output,
   with answers as letters only. Check that your printer keeps it on one page,
   and that the inline `1/8` fractions are readable at the school's print size.
9. **The language.** The lesson is English only. It does not have a reviewed
   translation. Code-switching to explain is allowed; the assessed term stays in
   English because the exam is in English.

## Known limits

- No teacher review, no learner test, no measured learning gain.
- No real 1 GB Android or 3G measurement. The 110.1 KiB and 1.3 s / 2.2 s
  figures are calculations, not device measurements.
- The lesson is now inside the school shell at `public/school/`. The home page
  lists it, the generic viewer opens it, and the root worker caches it. It is
  not yet inside the teacher roster or the sync/export path described in
  `docs/product-spec.md`.
- The local record is one JSON value in `localStorage`. It is not encrypted. On a
  shared phone, anyone who opens the browser's site data can read it. The next
  release needs the local learner identity and the teacher export.

## If a learner gets something wrong

The lesson shows the right answer, the reason, the named misconception and a
repair. In the independent practice the learner can use a hint before answering.
In the exit check there are no hints. A failed exit check sends the learner to
the teach step for the skill they missed, then lets them try again.

## Sign-off

A teacher who reviews this lesson should record:

- name and subject;
- date;
- the sentences or questions they changed;
- whether they would use it with a Class 10 foundation group;
- any item they could not check.

Until that record exists, the lesson stays `unreviewed`.
