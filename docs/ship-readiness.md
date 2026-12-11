# Ship readiness

**Built folder:** `dist/school-static/` — 45 files, 590.0 KiB raw. Top-level
`index.html` opens `./school/index.html`. No server code and no school build step.

## Verified

- Blank learner check: **1,615 passed, 0 failed, 38 hesitations** on the built
  copy, from an empty profile with no class, no learner and the network off. Four
  personas reach the fractions mastery and the saved post test: a learner who
  knows nothing and takes the optional pre test, a weak reader using Bigger text /
  Easy reading / One idea at a time / Read aloud, a learner who misses the same
  skill twice and takes the slower route, and a literal learner who does no typing
  at all and never clicks a skip. The last one presses Start learning on the first
  screen, guesses the entry check, uses the repair, taps the guided choice and
  taps all nine post-test answers; its report says “No pre test” and has no gain.
  The run also checks every screen for missing strings, clipping, sideways scroll,
  controls under 44px, focus rings, contrast, and six widths. Transcript and audit:
  `docs/blank-learner-run.md`.
- Shell check: **295 passed, 0 failed**.
- Static check: **20 passed, 0 failed** — file:// with the network cut, a lesson
  from file://, active service worker, manifest, installability, six start-page
  widths, and one A4 print page.
- Evidence check: **61 passed, 0 failed** — the test page's tap choices and help,
  the same nine items and marking, no answers shown, the same report counts.
- Lesson data check: passed.
- First visit: **137.8 KiB gzip**, **+10.6 KiB (10,813.2 bytes)** over the piece 8
  figure of 127.2 KiB. The piece 10 limit is 15 KiB; the margin is about 4.4 KiB.
- Reading tools: Bigger text and Easy reading and One idea at a time survive a
  reload; the read-aloud control speaks in the headless browser; a load with no
  speech engine at all says so on screen and points to Bigger text. No silent
  failure was seen.
- One idea at a time shows the current paragraph only, with “Idea n of m” and a
  separate “Show all ideas” control.
- The first screen leads with **Start learning** as a filled button. The optional
  pre test is the second, outlined action, after one sentence saying it is for
  comparing before and after and is not needed. The test page has a Start
  learning link at the top and says “You do not need this test.”
- Every pre-test item has tap choices; a choice fills the existing input, so the
  items, answers, marking and gain are unchanged. The typed answer still works.
  Every pre-test item also shows a short help line that explains division,
  equivalent, simplest form, different bottoms and the other words it uses. The
  help uses different numbers, so it does not show the item's answer. The post
  test hides the help.
- The “Fill one step” guided practice has tap choices (4, 6, 8, 9) as well as the
  typed box. The answer is still 8.
- No-class evidence: the pre and post tests save as “This phone”, the report has
  that row, and the saved screens say the score stays on the phone.
- No outside origin, font, icon library, analytics or API call in the school.

## Not verified

- A real Android Chrome install prompt on a physical school phone. The served
  copy passes Chrome's installability check, but no phone was touched.
- iPhone Safari install and offline use.
- A real screen reader (VoiceOver or TalkBack) and the phone's own speech output.
  The blind run uses headless Chrome; the speech engine started, but that is not a
  person hearing it.
- A real person's learning gain. The blind learner is a scripted solver reading
  the screen. Its 9/9 post score shows the items are answerable from the teaching,
  not that anyone learned.
- The “speech engine exists but never starts” 2.5-second path. The absent-engine
  fallback is verified; the no-start message was not seen in the run.
- Keyboard focus on every screen. The Tab sweep covered 16 presses on the first
  screen of each persona; the focus ring is a global rule, but later screens were
  measured for size and contrast only.
- A learner who cannot read at all and has no helper. The page can read aloud and
  enlarge text; it cannot replace a reader. Typing is no longer required: the
  four-persona run includes a learner that taps every answer.
- A real school network, shared phone, or learner using the printed sheet.
- The start page before its first visit. It is not in the first-visit shell; it
  is cached after it is opened once.
- Remaining English outside `content/en.js`: evidence test/report generated
  sentences, the 9-item test banks, and teacher/placement/review generated
  strings. See `docs/string-map.md`.

## Publish

Run from the project root. This uploads the built folder; it does not build.

```bash
npx wrangler pages deploy dist/school-static --project-name openmind-school --branch main
```

One-time: `npx wrangler login` if Wrangler asks. The command was **not run**.
No deploy, commit, push or Next build was run for this piece.
