# Teacher guide — one lesson, one class

This guide is for a qualified teacher who has never used OpenMind. It explains
what the platform is, what this first cycle tests, how to run the lesson and
what to send back. You do not need to read the source code.

Read this once. Keep `ONE_PAGE.md` on the desk during the lesson. Use
`LESSON_PACK_fractions.md` for the content and expected answers.

## 1. What OpenMind is

OpenMind is a free, open-source learning platform. It has lessons, practice
questions, a diagnostic, a learner record and an offline pack. It works without
a cloud account, and it can work without an internet connection after a lesson
has been downloaded.

The platform currently has:

- 136 authored lessons across five subjects: mathematics, physics, chemistry,
  biology and computing;
- a full lesson contract for each one: objectives, prior knowledge,
  explanation, worked examples, misconceptions, guided practice, assessment,
  transfer and retrieval;
- 24 lessons with a hand-authored teaching sequence; the others have a
  complete lesson contract and a teaching plan composed from the concept's own
  explanation;
- 15 interface languages.

Two limits matter more than the counts:

1. **No lesson has been reviewed by a qualified teacher.** The platform records
   **0 educator-reviewed lessons**.
2. **No lesson has been tested with learners in a recorded study.** The platform
   records **0 learner-tested lessons**.

The 15 interface languages translate menus and labels. They are **not**
translated lessons. This lesson is in English.

## 2. What this first cycle tests

This is a **feasibility and descriptive pilot**, not a trial. It asks:

- Can a teacher prepare and run this lesson in one period with these materials?
- Do pupils improve from the baseline to the independent task, including on
  two transfer tasks?
- Which named misconceptions remain after teaching?
- Does the chosen delivery route work: paper, shared device or one device each?
- Is the material teachable and trustworthy from the teacher's point of view?

It does **not** test whether OpenMind is better than another method. There is
no control group and no random assignment. One class cannot show a general
effect. The report will say that.

The later comparative study is described in `docs/PILOT_PROTOCOL.md`. It is not
this cycle. Do not use its sample-size numbers to justify a claim from one
class.

## 3. What the platform can and cannot do

| Can | Cannot |
|---|---|
| Present an authored lesson on screen or on paper | Replace the teacher's subject judgement |
| Mark selected multiple-choice and short-answer items on a device | Mark a pupil's written explanation without a teacher |
| Keep a downloaded lesson on a device and open it with no connection | Download a lesson without internet the first time |
| Record completion and answers on the device, then sync later | Prove that a pupil understood, from a correct option alone |
| Print a pupil worksheet and a separate teacher key | Print a translated lesson; only English is available |
| Show a teacher a run of show for a whole class or shared devices | Assume a projector, a printer or a working network |
| Record a teacher's content review against the exact lesson version and hash | Provide a qualified reviewer or their professional judgement |

A green automated check means the software behaved as specified. It does not
mean the teaching is good. Do not cite the checks as evidence of learning.

## 4. The lesson

The first cycle uses **Fractions** (`fractions`), authored lesson version
**1.1.1**.

Why this lesson:

- it is in the 21-concept UK GCSE mathematics review pack;
- its generated answers are re-derived by machine, not only checked for
  structure;
- it has an authored lesson contract with three named misconceptions;
- it has a printable worksheet, a separate key, a teacher-led presentation and
  an offline pack;
- the direct next concept, `fraction-ops`, names `fractions` as a prerequisite,
  and the lesson's own "used for" section names percentages, ratio and
  probability as places the idea returns.

The lesson review pack is `LESSON_PACK_fractions.md`. It prints the exact
content hash. A review covers that version and hash only. If the lesson changes,
the review no longer applies. This is the first cycle's review. The 21-concept,
228-item generated bank is a later queue, recorded by the project in
`audit/item-reviews.json`; a teacher does not edit that file.

The lesson teaches:

- the denominator is the size of the pieces, not the number of pieces you have;
- equivalent fractions rename the pieces without changing the amount;
- a fraction is one number at one place on the number line;
- two fractions with different denominators can be compared by making the
  pieces the same size.

It does **not** make addition with different denominators its main objective.
The misconception correction names the common-denominator method; the next
concept (`fraction-ops`) teaches it as a full procedure. Do not add that lesson
to this cycle.

## 5. Before the day (30–40 minutes) and before the lesson (15 minutes)

1. **Read the lesson pack.** Check the explanation, the worked examples and the
   three misconceptions against your own subject knowledge.
2. **Record the review decision before you teach.** Sign in at
   `/onboarding?role=teacher&mode=signin`, open
   `/lesson-review/fractions`, and record the six checks against version
   1.1.1. A tick needs a reason. The seven questions in the lesson pack and the
   thirteen rows in `TEACHER_REVIEW_FORM.md` are preparation notes; the six
   checks at the route are the record. A change request needs at least one
   finding with a location, problem, consequence and recommendation; the route
   creates a task from it. If you ask for changes, do not teach that version
   until the changes are made and the pack is regenerated.
3. **Do the prior-knowledge check yourself.** The lesson assumes division: what
   twelve divided by three means. It teaches why one eighth is smaller than one
   quarter; do not pre-teach that comparison.
4. **Print the learner slips.** One baseline slip and one independent task per
   pupil. One delayed slip per pupil, kept closed until the delayed session.
5. **Print the teacher marking guide.** Do not give it to pupils. The printed
   worksheet is 9 A4 pages, the printed guide is 12, the key is 3, and the forms
   packet is 10.
6. **Choose the delivery route** (section 6).
7. **If you use devices, test the pack offline.** Sign in as the learner, open
   `/offline/study`, choose **Fractions** and press **Download lesson**. Then
   turn the connection off and open the lesson once. A pack that has never been
   opened offline is not yet known to work offline.
8. **Prepare learner codes.** Use P01, P02 and so on. Do not put names on any
   slip.
9. **Confirm approval and consent.** Use the school's own process. See
   `PRIVACY_AND_SAFEGUARDING.md`.

**Accounts.** The review route, the teacher-led presentation and the answer key
need a teacher account. If the school has no teacher account, the project owner
creates one for the reviewer; do not use a learner account. The offline pack
needs a learner account and one download with internet. The printed worksheet,
the lesson pack and the paper forms need no account. If learner accounts are not
ready, use the printed route for the first cycle. Do not spend the lesson
creating accounts.

Read the lesson pack before the day. The 15 minutes before the lesson is for
printing, checking the pack offline and preparing codes. If you have not read
the lesson pack, allow 30–40 minutes. Record the preparation time you actually
spent.

## 6. Choose how to deliver

| Route | What you need | What the pupil writes on | What the evidence can show |
|---|---|---|---|
| **No pupil devices** | Printed worksheet and exercise books; a board or a teacher screen | The paper slips and the worksheet | Individual written work, marked by you |
| **Shared devices** | One device per group of three or four; printed slips | The paper slips, plus group work on the device | Group answers are practice, not individual mastery; the paper slip is the individual evidence |
| **One device each** | A device per pupil; the downloaded pack | The device, plus the paper slips | Individual digital answers, plus the paper task for written reasoning |

For the first cycle, **the paper slips are the primary evidence in every
route**. The device is a delivery tool, not the measure. This is deliberate: a
correct option can be a guess, and a shared device cannot tell you which pupil
chose it.

### No pupil devices

Use `/teach/maths/fractions?context=no-student-devices` if you have a teacher
screen, or the printed worksheet if you do not. The presentation has a teacher
mode and a group mode. Press **G** or the **Whole class / Group mode** button.

### Shared devices

Use the **Shared devices** context. The presentation gives a group routine:
reader, recorder, challenger, device operator. It says, correctly, that no
learner answers are recorded in this mode. Use the printed slips for individual
evidence, or a kiosk session if the school uses one.

A kiosk session gives each pupil a short-lived PIN and clears the device on
hand-back. Do not leave a pupil signed in on a shared device.

### One device each

Pupils can use `/learn/maths/fractions` online, or the downloaded pack offline.
If the connection is unreliable, download the pack before the lesson:

1. Sign in as the learner.
2. Open `/offline/study`.
3. Choose **Fractions** and press **Download lesson**.
4. Turn the connection off and open the lesson once.
5. If it opens, the pack is ready. If it does not, use the printed sheet and
   record the failure.

The pack opens with no connection. The first download and the sync afterwards
need a connection.

## 7. Run the lesson (60 minutes)

| Time | Activity | Teacher action |
|---|---|---|
| 0–5 | Baseline slip | Say it is not a graded test. Pupils answer alone. Collect. |
| 5–10 | Prior knowledge | Ask what twelve divided by three means. Then ask which is bigger, one quarter or one eighth, and why. Do not correct the comparison yet; the lesson teaches it. |
| 10–30 | Teaching | Use the bar model and the number line. Pause after each explanation block. Ask one pupil to restate the key sentence. |
| 30–45 | Independent task | Pupils work alone. Give no help. If you must help, write **H** beside that item on the slip. |
| 45–50 | Misconception check | Three true/false statements, each with a reason. Collect. |
| 50–55 | Collect and count | Count how many pupils completed each section. Do not mark yet. |
| 55–60 | Close | Ask one pupil to say the main idea in their own words. Record it in the observation log. |

For a 45-minute period, give the baseline slip in the previous lesson. Keep the
teaching, independent task and misconception check in the period.

The presenter has 25 slides. Do not show all of them in 20 minutes. Use the
20-minute core on `ONE_PAGE.md`: the objective, the prior-knowledge check, two
explanation blocks, the representations and the two worked examples. Stop before
the guided-practice and assessment slides; Form C is the independent task. This
is a deliberate first-cycle choice: the lesson's own assessment slides are for
a longer lesson or a second cycle.

### If a device or the network fails

- Use the printed worksheet. It is the same lesson.
- Write what failed in the observation log.
- Do not stop the lesson to debug the platform.
- Do not mark the lesson as a technology failure if the teaching continued.

## 8. Mark the work

Use Form E, the teacher marking guide.

- **2 marks:** the answer is correct and the reason is correct.
- **1 mark:** the answer is correct but the reason is missing, vague or wrong,
  or the method is right but the final answer is wrong.
- **0 marks:** the answer is wrong and the reason does not recover it.

A correct answer with no reason is **not** evidence of understanding. Record it
as 1, not 2.

The pilot's outcome measure is **Form C**, the independent task. The lesson's
own assessment items are in the lesson pack. You may use them for teaching or
for extra evidence, but do not substitute them for Form C. If you do mark them,
use the criteria in the lesson pack. They are criteria, not a fixed mark
allocation; record the allocation you used.

## 9. The delayed check

Run the delayed slip 7–10 days after the lesson.

- 10 minutes.
- Closed book. No lesson pack, no device, no notes.
- Pupils answer alone.
- Mark it with the same guide.

The delayed check is the measure that a single lesson cannot fake. If a pupil
scores well immediately and poorly after a week, that is a finding about
retention, not a reason to discard the result.

If the term does not allow a delayed check, say so. Do not replace it with the
same immediate questions and call it retention.

## 10. Record problems

Record every problem in one of two places:

1. **Content problem** — the explanation, an example, an answer, a
   misconception or the curriculum reference. Record it at
   `/lesson-review/fractions` after signing in as a teacher. The route
   binds the record to the lesson version and content hash, and creates an
   improvement task. The pre-use review in section 5 uses the same route; do not
   leave the lesson UNREVIEWED because the classroom ran without a problem.
2. **Classroom problem** — a device, the network, the print, the timing, an
   accessibility need or a confusing instruction. Record it in
   `ISSUES.md` using the fields in `FEEDBACK.md`.

Use one line per problem. Say what happened, who was affected (a count, not a
name), how serious it was, and what you did instead.

Do not put a pupil's name, contact details, diagnosis or free-text comment in
either record.

## 11. Privacy and consent

- The school approves the cycle before any pupil takes part.
- Use the school's own consent and assent process. This pack is not a consent
  form.
- Use learner codes. Do not write names on the slips.
- Do not photograph, record or film pupils.
- Keep paper in a locked drawer. Keep digital files in the school's approved
  storage.
- Send back aggregate totals and anonymised slips, not a class list.
- A pupil can withdraw at any time. Remove that pupil's slip and marks, and
  report how many withdrew.

Read `PRIVACY_AND_SAFEGUARDING.md` before the lesson.

## 12. What to send back

Send only:

- the class record (one page);
- the anonymised baseline, independent and delayed slips;
- the observation log;
- the teacher debrief;
- the list of issues, with no pupil names.

Do not send names, contact details, diagnoses, photographs or free-text
comments about a named pupil.

## 13. If something goes wrong

| Problem | What to do |
|---|---|
| The device will not open the pack | Use the printed worksheet. Record the failure. |
| The projector will not connect | Teach from the printed guide or the board. Record it. |
| The network is down and the pack was not downloaded | Use the printed worksheet. Record it. |
| A pupil cannot read the screen | Use the printed sheet and the school's normal access arrangement. Record whether it worked. |
| A pupil asks for help on the independent task | Give the minimum prompt. Write **H** beside the item. Do not count it as independent. |
| A pupil discloses a safeguarding concern | Follow the school's safeguarding policy. Do not put it in the pilot forms. |
| The lesson runs out of time | Collect what exists. Record which section was not completed. Do not invent a score. |

## 14. What happens to the evidence

The project owner will:

- mark nothing that you have already marked, unless a second marker is agreed;
- combine the class totals into a short report;
- state the size, the delivery route and what was not measured;
- turn content findings into improvements and retest them;
- not report a learning gain from one class as a general result.

The standard is not "the checks passed". The standard is "a pupil understood
something they could not understand before". This cycle is the first attempt to
find out whether that happened.
