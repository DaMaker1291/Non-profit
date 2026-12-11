# Pilot issue register

**Status: no teacher-reported issues yet. The first cycle has not run.**

This file is the live register for classroom and delivery problems. Content
problems go to `/lesson-review/fractions`, which binds the finding to the
lesson version and content hash.

Do not add a row until a real teacher reports the problem. A hypothetical
problem belongs in `FEEDBACK.md` as a format example, not here.

## Register

| ID | Date | Source | What happened | Affected | Category | Severity | Evidence | Proposed correction | Retest | Owner | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  |  |  |  |  |

## How to add an issue

Use the fields in `FEEDBACK.md` §2. Keep the row short; put the detail in a
linked note if the school permits one.

- Use a count, not a name, in **Affected**.
- Use **Blocker**, **Major** or **Minor** in **Severity**.
- A fix without a retest is **fixed, awaiting retest**.
- Do not close an issue because the next cycle is busy.

## Known limitations

These are not teacher-reported issues. They are limits that already exist and
must be stated in any report.

| Limitation | Evidence |
|---|---|
| No lesson has a qualified teacher's review | `audit/item-reviews.json` has no entries; `docs/VERIFICATION_COVERAGE.md` reports 0 human-reviewed |
| No lesson has been tested with learners | The lesson contracts carry `learnerTesting: []`; this pilot has not run |
| Lessons are English only | The 15 interface languages are not translated lessons; `docs/PAPER_OFFLINE_AUDIT.md` §"International print" |
| The `fractions` offline pack marks only the diagram and short-answer items | `offlineAssessmentItems` excludes constructed response; a1 and a2 need teacher marking |
| The print path was tested to PDF, not on paper | `docs/PAPER_OFFLINE_AUDIT.md` §3 |
| No screen-reader user has tested the lesson | The browser checks do not use assistive technology as a person does |
| No old Android or low-memory device was tested | The local browser run is not a device test |
| No school LAN, filter or projector was tested | The rehearsal used loopback on one computer |
| No real shared-device hand-back was tested | The kiosk and pack isolation have automated checks only |
| One class cannot show a general learning effect | The design has no control group |
| Marking is not blind | One teacher marks their own class; a second marker is optional |
| The 21-concept review pack is larger than this cycle | The first cycle uses one lesson; the other 20 are a later review queue |

## What would change a limitation into evidence

| Limitation | Evidence that would close it |
|---|---|
| No teacher review | A named qualified teacher records a decision at `/lesson-review/fractions` against the current version and hash |
| No learner test | A completed class record, anonymised slips and a delayed check |
| No accessibility user | A person who uses the alternative tries it and says whether it worked |
| No physical print | A printed class set, checked for legibility and pagination |
| No old device | The pack opened and used on the school's actual device |
| No school network | The lesson runs on the school's network, or offline after a download |
| No general effect | A later comparative study, not more claims from this cycle |
