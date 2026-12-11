# Feedback to improvement

A pilot that collects problems and does nothing with them is a survey. This
page says how a classroom problem becomes a tracked correction, who decides
what to fix first, and how the fix is checked.

## 1. Two channels

| Problem | Where it goes | Why |
|---|---|---|
| Content: an explanation, example, answer, misconception, curriculum reference or diagram | `/lesson-review/fractions` | The route binds the finding to the lesson version and content hash, and creates an improvement task. |
| Classroom: a device, the network, the print, the timing, an instruction or an accessibility need | `ISSUES.md` | The finding is about delivery, not the lesson text. It has no content hash. |

Do not put a pupil's name or personal data in either channel.

A content finding recorded in the issue log is not a content review. Copy it to
the review route if it is about the lesson text.

## 2. What every issue records

| Field | What to write |
|---|---|
| **ID** | A short stable id, for example `ISSUE-001` |
| **Date** | The date it happened |
| **Source** | Teacher / learner observation / project owner / automated check |
| **What happened** | One or two sentences. What the person saw, not what they inferred. |
| **Who was affected** | A count and a role. “6 pupils in the class”, not a name. |
| **Category** | Technical / instructional / curriculum / accessibility / print / offline / administration |
| **Severity** | Blocker / major / minor (section 3) |
| **Evidence** | The slip, the screen, the time, the error message, the photo of the screen with no pupil in it |
| **Proposed correction** | The smallest change that would fix it |
| **Retest** | Which check or classroom task would show the fix worked |
| **Owner** | Who will make the change |
| **Status** | Open / in progress / fixed, awaiting retest / fixed and retested / will not fix |

## 3. Severity

| Severity | Meaning | Response |
|---|---|---|
| **Blocker** | The lesson or the independent task cannot run, or the evidence is invalid | Stop, use the paper fallback, fix before the next cycle |
| **Major** | More than one pupil is prevented from showing understanding, or the material is wrong in a way that teaches a misconception | Fix before the lesson is used again |
| **Minor** | A single pupil is inconvenienced, or the problem is cosmetic | Batch with other minor fixes |

When in doubt, choose the higher severity. A teacher's time is more valuable
than a tidy backlog.

## 4. Triage order

Fix in this order:

1. **Learning blockers.** A pupil cannot show what they understand.
2. **Fairness and access.** A pupil is excluded by a device, a format, a
   language or a need.
3. **Content accuracy.** The lesson teaches something wrong.
4. **Technical failures.** The platform does not do what it says.
5. **Cosmetic issues.** Wording, spacing, colour.

A cosmetic fix never jumps ahead of a learning blocker.

## 5. The workflow

```text
observe
  ↓
record one issue, with a count and evidence
  ↓
triage by severity and category
  ↓
make the smallest correction
  ↓
retest with the named check or a classroom task
  ↓
mark fixed and retested, or reopen
```

A fix without a retest is **fixed, awaiting retest**, not done. The issue stays
open until the retest is recorded.

## 6. Retest rules

| Category | Retest |
|---|---|
| Content | Re-read the changed section with the lesson pack; run the content gate; record the new version and hash |
| Technical | Run the named browser or unit check, and repeat the step that failed |
| Accessibility | Ask the person who needed the alternative to try it again. A software check is not a substitute. |
| Print | Re-render the PDF at the school's paper size; a physical print is still needed |
| Offline | Download, turn off the connection, reopen, answer one item, reconnect |
| Instructional | Teach the changed section with one group and record whether the confusion recurs |

## 7. Decision rules

- If two or more pupils show the same unaddressed misconception, add a repair
  or an example. Retest it with the same misconception probe.
- If a blocker occurs, do not report a learning result from that cycle. Report
  the blocker and the workaround.
- If the same issue appears in two cycles, it is a design problem, not a
  training problem.
- If a fix changes the lesson text, the old review no longer applies. The lesson
  must be reviewed again.
- Do not add a feature to fix a wording problem.

## 8. Examples of a usable issue

These are format examples, not recorded findings.

```text
ID: ISSUE-001
Date: 2026-12-10
Source: teacher observation
What happened: The projector would not connect, so the teacher used the printed
  worksheet. The lesson continued.
Who was affected: 24 pupils, one class
Category: technical
Severity: major
Evidence: observation log, 10:05
Proposed correction: add a one-line check to the before-lesson list: test the
  projector before the class arrives.
Retest: run the before-lesson list with a different teacher
Owner: project owner
Status: open
```

```text
ID: ISSUE-002
Date: 2026-12-10
Source: teacher review
What happened: The worked example says "forty is the smallest number that both
  eight and five divide into". A pupil read "divide into" as "divide by".
Who was affected: 3 pupils
Category: instructional
Severity: minor
Evidence: teacher note on the lesson pack, page 2
Proposed correction: add "the smallest number that is a multiple of both" in
  brackets.
Retest: read the changed sentence with two pupils; record whether the confusion
  recurs.
Owner: project owner
Status: open
```
