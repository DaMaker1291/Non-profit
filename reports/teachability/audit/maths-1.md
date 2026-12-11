# Maths 1 — teachability audit

**Group:** maths-1  
**Reviewer:** OpenMind content audit (AI-assisted)  
**Method:** full dossier read; simulated first-time learner walkthrough; no teacher review, learner trial or outcome evidence.

## What this is, and is not

This is an AI-assisted desk audit of the actual teaching text in the twelve dossiers. It is not a teacher review, a learner trial, or evidence that pupils learn. A score of 2 or 3 means the teaching meets the rubric on the evidence read; it does not mean a named teacher approved it. No status in this group is `educator-reviewed`, `learner-tested` or `outcomes-evaluated`.

The rubric is in `reports/teachability/RUBRIC.md`. Scores are 0-3: 0 missing/incorrect, 1 insufficient, 2 meets the standard, 3 particularly strong. Essential dimensions are accuracy, explanation, prerequisites, worked examples, feedback, assessment alignment and stage appropriateness. A lesson with any essential dimension below 2 fails.

## Result

**12 of 12 lessons audited. 12 require correction. 0 can be marked ready for qualified educator review.**

The most important finding is not the average score. It is that several lessons contain a concrete error or contradiction that a learner would meet as teaching:

- `addition` transfer t1 says 198 and 197 are 3 below 400 in total; they are 5 below.
- `fractions` retrieval x1 says four sevenths is larger than seven twelfths; 7/12 = 49/84 is larger than 4/7 = 48/84.
- `division` r3 claims four jumps of 39 but draws 40 + 40 + 40 + 36.
- `fraction-ops` says a fraction product is always smaller than either factor, then gives 1 1/2 x 2 2/3 = 4, which is larger than both.
- `factors-primes` t2 says 35 minutes is when each bus has made one more journey; at 08:35 neither bus departs.
- `negatives` w2 claims to derive (-2) x (-3) = 6 from a pattern that stops at (-1) x (-2) = 2.

There is also a systemic prerequisite gap: the lessons name one or two prerequisites and check them, but several depend on another unacknowledged operation (addition facts, multiplication, division or fractions) and give no bridge when the check fails. The page links to prerequisite lessons, but a link is not a taught bridge.

## At a glance

| Concept | Stage | Total /51 | Essential below 2 | Status | Main defect |
| --- | ---: | ---: | --- | --- | --- |
| `place-value` | 0 | 44 | prerequisites | correction-required | Declared prior knowledge is incomplete and the diagnostic does not lead to a bridge. |
| `addition` | 0 | 42 | accuracy, prerequisites | correction-required | The transfer answer contains a wrong explanatory calculation. |
| `subtraction` | 0 | 42 | accuracy, prerequisites | correction-required | The opening example confuses two different subtractions. |
| `multiplication` | 0 | 44 | prerequisites | correction-required | Addition facts and times tables are unacknowledged prerequisites. |
| `division` | 0 | 43 | accuracy, prerequisites | correction-required | The number-line representation does not show 39. |
| `negatives` | 0 | 45 | prerequisites, workedExamples | correction-required | Fraction arithmetic is an unacknowledged prerequisite for objective 4. |
| `fractions` | 0 | 41 | accuracy, prerequisites | correction-required | x1's answer is inverted and would teach a false comparison. |
| `fraction-ops` | 1 | 44 | accuracy | correction-required | The 'always smaller' multiplication rule contradicts m3 and objective 4. |
| `factors-primes` | 1 | 44 | accuracy | correction-required | t2's explanation of why 35 minutes is wrong is incorrect. |
| `decimals` | 0 | 45 | prerequisites, assessmentAlignment | correction-required | Fractions and division are unacknowledged prerequisites. |
| `percentages` | 1 | 44 | assessmentAlignment | correction-required | The assessment covers only two of the three objectives. |
| `ratio` | 1 | 45 | prerequisites, assessmentAlignment | correction-required | Division and multiplication are unacknowledged prerequisites. |

A total is shown only for navigation. It is **not** a pass mark and does not average away a hard failure.

## place-value

**Stage 0.** Intended learner: A KS2-KS3 learner beginning written number who can count and recognise digits but has not been taught column value.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 3 | Checked 452 = 400 + 50 + 2, 3,040 = 3,000 + 40, 999 < 1,000 and 4,099 < 4,100; every stated answer is correct. |
| Objectives | 3 | Three measurable objectives: compare by the highest differing column, write expanded form, and explain a one-place left shift. |
| Prerequisites | 1 | The record says 'Concept ids: none', but the lesson assumes counting, digit recognition and comparison; d1/d2 test counting and comparison, yet no explanation or route is offered if either fails, and the first explanation already assumes a learner can read 452. |
| Explanation | 3 | 'In four hundred and fifty-two, the digit four does not mean four. It sits in the hundreds column, so it means four hundreds' builds the idea from the column rather than from a definition. |
| Depth | 2 | Explains place value, the ten-to-one column relationship, the zero placeholder and why length does not decide size; stops before decimal columns, which are a later lesson. |
| Worked Examples | 3 | w1 compares 452 and 425 by the highest differing column; w2 explains the zero in 3,040 as structural, with a reason for every move. |
| Guided Practice | 3 | p1-p3 cover digit value, expanded form with two empty columns, and 4,099 versus 4,100; each hint moves one step and each feedback names the column. |
| Independent Practice | 2 | a1 writes 3,040 and a2 explains why 999 < 1,000, but both are close to the worked examples; no independent item asks the learner to move a digit one place and state the new value. |
| Feedback | 3 | Feedback is specific: 'Count the columns from the right: ones, tens, hundreds', not a generic retry. |
| Misconceptions | 3 | m1 attacks length as a proxy for size and m2 attacks deleting a zero; both give the wrong belief, why it fails, the correction and a contrast pair. |
| Assessment Alignment | 2 | a1 tests reading/writing a number and a2 tests comparison, but objective 3, why moving a digit one place multiplies its value by ten, has no assessment item. |
| Transfer | 3 | t1 uses a till and receipt (1,050 versus 1,500) and asks for the deciding column, not a repeat of the worksheet numbers. |
| Retrieval | 3 | Three spaced items (next-day, week-later, month-later); x3 uses 30,407 and asks for the value of the 3. |
| Stage Appropriateness | 3 | Base-ten blocks, spoken prices and KS2-KS3 vocabulary fit the declared stage without talking down to the learner. |
| Accessibility | 2 | Declares screen-reader, dyslexia and colour-vision alternatives, including column headings announced before digits; no assistive-technology test is recorded. |
| Teacher Usability | 2 | Objectives, diagnostic answers, worked answers and misconceptions are usable, but the lesson record gives no suggested structure, questions to ask or differentiation notes. |
| Offline | 3 | The core teaching is text and local figures; no external site, video or model is required. |

**Hard failures**

- Prerequisite handling: prior knowledge is declared as none, yet the lesson depends on counting, digit recognition and comparison; the check gives no teaching or return route if those are missing.

**Strengths**

- The zero-placeholder explanation and the 3,040/3,400 comparison are unusually clear.
- Misconceptions are taught as reasoning, with contrast pairs rather than rules to memorise.

**Defects**

- Declared prior knowledge is incomplete and the diagnostic does not lead to a bridge.
- Objective 3 is not assessed.
- Independent practice is limited to two items close to the examples.

**Required fixes**

- Declare counting, digit recognition and comparison as prerequisites, and add a short counting/numeral bridge that a learner can use before returning.
- Add an assessment item that moves a digit one place and asks for the new value and the reason.
- Add one unfamiliar comparison item whose numbers differ in a middle column.

**Simulated first-time learner walkthrough:** A learner who can count and read 452 follows the bar model and the zero example and can explain why 3,040 is not 340. A learner who cannot count to ten meets a diagnostic question but no teaching bridge, so they are lost before the first explanation.

## addition

**Stage 0.** Intended learner: A KS2-KS3 learner who knows place value and is learning a written addition method.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 1 | Checked 47 + 25 = 72, 68 + 27 = 95, 198 + 203 = 401, 276 + 158 = 434 and 397 + 205 = 602; the worked and guided answers are correct, but transfer t1 says '198 and 197 are 3 below 400 in total' when 198 + 197 = 395, which is 5 below 400. |
| Objectives | 3 | Three measurable objectives: carry in a written sum, use commutativity to reorder, and check by estimation and adding back. |
| Prerequisites | 1 | Only place-value is declared and checked, but the method assumes addition facts (7 + 5, 8 + 7, 6 + 8) and counting; no check or bridge covers those facts. |
| Explanation | 3 | 'Twelve ones is one ten and two ones, so the ten is exchanged for a single ten in the next column' explains carrying as an exchange rather than a trick. |
| Depth | 3 | Connects the written method, base-ten exchange, commutativity, compensation and estimation; the conceptual coverage is strong. |
| Worked Examples | 3 | w1 explains each carry and checks the size; w2 uses 198 + 203 as 200 - 2 and 200 + 3, with the reason for each adjustment. |
| Guided Practice | 3 | p1-p3 cover carrying, estimation and compensation, with hints and specific feedback. |
| Independent Practice | 2 | a1 is the same 68 + 27 as w1 and a2 asks for an explanation of 47 + 25; the two items do not independently test reordering or estimation. |
| Feedback | 3 | Feedback names the missed exchange: '6 plus 8 is 14, so 4 stays and one ten carries into the tens column'. |
| Misconceptions | 3 | m1 teaches the 612 error as writing twelve ones in a one-digit column; m2 teaches losing the carried ten; both explain why the wrong answer is a different quantity. |
| Assessment Alignment | 2 | a1/a2 test carrying and explaining it, but objectives 2 (reordering) and 3 (estimation) have no assessment item. |
| Transfer | 2 | The badges context and the decision to avoid a column sum are good transfer, but the stated '3 below 400' shortcut is arithmetically wrong and would teach a false check. |
| Retrieval | 3 | Three spaced items; x3 correctly carries twice in 276 + 158. |
| Stage Appropriateness | 3 | The concrete turnstile/stadium context and column language fit KS2-KS3. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including a announced carry and a carry button; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested lesson structure or differentiation notes. |
| Offline | 3 | No external dependency; the teaching and practice are self-contained. |

**Hard failures**

- Subject accuracy: transfer t1 states that 198 and 197 are 3 below 400 in total; they are 5 below, so the explanatory shortcut is false even though the final 600 is correct.
- Prerequisite handling: the lesson assumes addition facts and counting but declares and checks only place-value.

**Strengths**

- Carrying is taught as an exchange of ten ones for one ten, with a clear base-ten picture.
- The 612 misconception and the lost-carry misconception are both diagnosed with specific reasoning.

**Defects**

- The transfer answer contains a wrong explanatory calculation.
- Reordering and estimation are taught but not assessed.
- Addition facts are an unacknowledged prerequisite.
- Independent practice is too close to the worked example.

**Required fixes**

- Correct t1: 198 + 197 = 395, which is 5 below 400; rewrite the shortcut so it accounts for 205 being 5 above 200 or remove the shortcut.
- Declare addition facts and counting as prerequisites, with a short check and a route to practise them.
- Add assessment items for reordering and for rejecting an impossible sum by estimation.

**Simulated first-time learner walkthrough:** The exchange and the 47 + 25 counterexample give a beginner a real reason for carrying. A learner who does not know 7 + 5 or 8 + 7 is assumed ready, and the transfer answer's '3 below 400' would teach a false shortcut.

## subtraction

**Stage 0.** Intended learner: A KS2-KS3 learner who knows place value and addition and is learning a written subtraction method.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 1 | Checked 63 - 28 = 35, 300 - 47 = 253, 81 - 46 = 35, 147 - 89 = 58 and 500 - 268 = 232; all answers are correct, but the introduction says the red/blue questions use the same two numbers and the same calculation. |
| Objectives | 3 | Three measurable objectives: exchange in a written subtraction, choose between taking away and finding the difference, and check by adding back and estimating. |
| Prerequisites | 1 | Only place-value is declared and checked; the lesson assumes addition facts for the check (35 + 28 = 63, 253 + 47 = 300) and does not name or check addition. |
| Explanation | 2 | The exchange explanation is strong, but the opening says '63 take away 23' and '63 minus 40' are 'the same calculation with the parts named the other way round'; the second question about how many more red than blue is 40 - 23, not 63 - 40, so the example does not demonstrate the reading it claims. |
| Depth | 3 | Connects subtraction as removal, as gap, as inverse of addition, with decomposition and estimation. |
| Worked Examples | 3 | w1 handles the empty tens column with two exchanges; w2 explains the exchange and checks by adding back, with a reason for each move. |
| Guided Practice | 3 | p1-p3 cover exchanging, estimation and an addition check, with specific feedback. |
| Independent Practice | 2 | a1 repeats 300 - 47 and a2 explains 63 - 28; the two items do not independently test the 'how far apart' reading or the estimate. |
| Feedback | 3 | 'Twelve ones minus seven is five, and four tens minus three is one' names the exact exchange and result. |
| Misconceptions | 3 | m1 teaches reversing digits in a column; m2 teaches an answer larger than the start; both explain why the error changes the meaning. |
| Assessment Alignment | 2 | a1/a2 test the written method and the exchange, but objective 2 (difference reading) and objective 3 (estimation) are not assessed. |
| Transfer | 3 | t1 uses a journey and asks why counting on equals taking away; the 58 km answer and the gap reasoning are correct. |
| Retrieval | 3 | Three spaced items; x3 uses 500 - 268 and describes both exchanges. |
| Stage Appropriateness | 3 | The jar/marbles context and column layout fit KS2-KS3. |
| Accessibility | 2 | Declares screen-reader, dyslexia and colour-vision alternatives, including before/after values for an exchange; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested lesson structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Subject accuracy/explanation: the introduction says the red/blue questions use the same two numbers and the same calculation, but 'not blue' is 63 - 23 = 40 and 'how many more red than blue' is 40 - 23 = 17; they are different subtractions.
- Prerequisite handling: addition is assumed for every check but is neither declared nor checked.

**Strengths**

- The two-exchange example 300 - 47 is explicit and correct.
- The reversal misconception and the addition check are taught with reasons.

**Defects**

- The opening example confuses two different subtractions.
- Addition is an unacknowledged prerequisite.
- The difference reading and estimation are unassessed.
- Independent practice repeats the worked examples.

**Required fixes**

- Rewrite the opening so 'not blue' is 63 - 23 and 'how many more red than blue' is 40 - 23, and state that these are different questions.
- Declare addition as a prerequisite with a check and a route to practise it.
- Add assessment items for the difference reading and for rejecting an answer larger than the starting number.

**Simulated first-time learner walkthrough:** The exchange is clear and the 300 - 47 example teaches the hard case. The opening marble example makes two different subtractions sound like one, so a novice may not know which numbers to use for 'how many more'.

## multiplication

**Stage 0.** Intended learner: A KS2-KS3 learner who knows place value and addition and is learning multiplication as equal groups.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 2 | Checked 23 x 4 = 92, 23 x 14 = 322, 34 x 12 = 408, 0.5 x 0.5 = 0.25, 68 x 7 = 476 and 12 x 34 = 408; correct. r3 draws 0 -> 80 -> 92 as two unequal jumps while the caption calls them four jumps of 23, a grouped picture that is not self-explanatory. |
| Objectives | 3 | Three measurable objectives: split a two-digit product, use partial products with the tens row shifted, and predict when a product is smaller. |
| Prerequisites | 1 | Only place-value is declared and checked; the method assumes addition facts and times tables (20 x 4, 3 x 4, 230 + 92) that are not named or checked. |
| Explanation | 3 | 'The second row is multiplied by the tens digit, so every digit in it is ten times larger' explains the shift as place value, not a layout rule. |
| Depth | 3 | Connects equal groups, rectangle area, place-value splitting, partial products and the size effect of a multiplier below one. |
| Worked Examples | 3 | w1 splits 23 into 20 + 3 and explains the carry; w2 explains why 23 x 10 is 230 and why the second row shifts. |
| Guided Practice | 3 | p1-p3 cover a two-digit product, the shifted row, and a size prediction without calculating. |
| Independent Practice | 2 | a1 repeats 23 x 14 and a2 explains the 115 error; no independent item tests the 'product smaller than its factors' objective. |
| Feedback | 3 | 'The 1 in 12 is worth ten, so 34 times it is 340, not 34' names the exact place-value error. |
| Misconceptions | 3 | m1 teaches the missing shift with 23 x 14 = 115; m2 teaches 'multiplication always grows' with 0.5 x 0.5; both explain why the belief fails. |
| Assessment Alignment | 2 | a1/a2 test the two-digit method and the shift, but objective 3 (predicting size) has no assessment item. |
| Transfer | 3 | t1 asks whether 400 tiles cover a 12 x 34 floor; the 408 answer and the 'eight short' decision are correct. |
| Retrieval | 3 | Three spaced items; x3 uses 18 x 24 = 432 and asks for both partial products. |
| Stage Appropriateness | 3 | The chair-array and tiling contexts fit KS2-KS3. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including labelled partial products; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Prerequisite handling: the lesson assumes addition facts and times tables but declares and checks only place-value.

**Strengths**

- The area model and the shifted partial product are connected explicitly.
- The 'multiplying can make a number smaller' misconception is taught with 0.5 x 0.5.

**Defects**

- Addition facts and times tables are unacknowledged prerequisites.
- The r3 number line is a grouped picture whose drawn jumps do not match its caption.
- The size-prediction objective is not assessed.
- Independent practice repeats the worked example.

**Required fixes**

- Declare addition facts and times tables as prerequisites, with a short check and a route to practise them.
- Redraw r3 as four equal jumps of 23, or label the two grouped jumps explicitly as 4 x 20 and 4 x 3.
- Add an assessment item that asks whether a product is larger or smaller than a factor and why.
- Add one unfamiliar two-digit product to independent practice.

**Simulated first-time learner walkthrough:** The rectangle and the 230/92 partial products make the method understandable. A learner who does not know 7 x 8 or 230 + 92 is assumed ready, and the r3 line's drawn jumps do not match the four jumps the caption describes.

## division

**Stage 0.** Intended learner: A KS2-KS3 learner who knows place value and multiplication and is learning sharing and grouping.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 1 | Checked 156 / 4 = 39, 47 / 0.5 = 94, 96 / 8 = 12, 13 / 4 = 3.25, 84 / 7 = 12 and 1,250 / 25 = 50; the answers are correct. r3 says 'four jumps of thirty-nine' but draws 0 -> 40 -> 80 -> 120 -> 156, which is 40 + 40 + 40 + 36, not four jumps of 39. |
| Objectives | 3 | Three measurable objectives: carry a remainder in a written division, distinguish sharing from grouping, and predict/check a quotient. |
| Prerequisites | 1 | Only place-value is declared and checked; the method assumes multiplication facts and subtraction (4 x 39 = 156, 15 - 12 = 3) that are not named or checked. |
| Explanation | 3 | 'The remainder carried from one column is not discarded: it is converted into ten of the next column down' explains the method as place value rather than a procedure. |
| Depth | 3 | Connects sharing, grouping, place-value exchange, the inverse relationship and the effect of a divisor below one. |
| Worked Examples | 3 | w1 explains each column share and remainder; w2 explains 47 / 0.5 as a grouping question and checks 94 x 0.5 = 47. |
| Guided Practice | 3 | p1-p3 cover a two-digit division, a sharing remainder and a size prediction, with specific feedback. |
| Independent Practice | 2 | a1 repeats 156 / 4 and a2 explains 47 / 0.5; no independent item tests the sharing/grouping distinction or a non-exact division. |
| Feedback | 3 | 'Nine tens shared into eight gives one ten each and one ten left, which is sixteen ones' names the carried remainder. |
| Misconceptions | 3 | m1 teaches 'division always makes smaller'; m2 teaches dropping a remainder or writing 3.1; both explain why the belief fails. |
| Assessment Alignment | 2 | a1/a2 test the written method and the size effect, but objective 2 (sharing versus grouping) has no assessment item; t1 is transfer, not assessment. |
| Transfer | 3 | t1 asks whether 1,250 sheets answer a booklet question or a year-group sharing question; both quotients and the meaning of a remainder are correct. |
| Retrieval | 3 | Three spaced items; x3 asks for 42 full boxes and interprets the 5-book remainder. |
| Stage Appropriateness | 3 | The coach/minibus and sweet-sharing contexts fit KS2-KS3. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including separate quotient and remainder entry; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Subject accuracy/representation: r3 claims four jumps of 39 but draws jumps of 40, 40, 40 and 36; the picture contradicts the quotient it is meant to illustrate.
- Prerequisite handling: multiplication facts and subtraction are assumed but not declared or checked.

**Strengths**

- The remainder-as-tens explanation is clear and correct.
- Sharing and grouping are distinguished with the same numbers and different meanings.

**Defects**

- The number-line representation does not show 39.
- Multiplication and subtraction are unacknowledged prerequisites.
- Sharing versus grouping is not assessed.
- Independent practice repeats the worked example.

**Required fixes**

- Redraw r3 as four equal jumps of 39, or label the jumps as 40 + 40 + 40 + 36 and explain the grouping.
- Declare multiplication facts and subtraction as prerequisites, with a short check and practice route.
- Add an assessment item that gives one division and asks which reading, sharing or grouping, the question uses.
- Add a non-exact division item to independent practice.

**Simulated first-time learner walkthrough:** The long-division explanation and the remainder-as-tens move are strong. The number-line picture shows jumps of 40 and 36 while calling them four 39s, so a learner checking the answer against the picture may think the quotient is wrong.

## negatives

**Stage 0.** Intended learner: A KS3-GCSE learner who knows whole-number arithmetic and simple fractions.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 3 | Checked -7 < -2, 5 - (-3) = 8, (-2) x (-3) = 6, -2/3 + 1/4 = -5/12, -3/4 / 2/5 = -15/8 and the temperature difference 3 - (-7) = 10; all stated answers are correct. |
| Objectives | 3 | Four measurable objectives: order, subtract a negative, decide the sign of a product/quotient, and operate on negative fractions. |
| Prerequisites | 1 | Only place-value is declared and checked, but objective 4 uses fraction addition, comparison, multiplication and division; no fraction prerequisite is named or checked. |
| Explanation | 3 | The position model, the debt interpretation and the pattern argument for two negatives build the rules from a picture rather than asking for memorisation. |
| Depth | 3 | Connects ordering, signed moves, multiplication as repeated direction reversal, and negative fractions as positions. |
| Worked Examples | 1 | w1, w3, w4 and w5 justify every move. w2 is not complete: it runs 3 x (-2), 2 x (-2), 1 x (-2), 0 x (-2), then says '(-1) x (-2) = 2, so (-2) x (-3) = 6'; the pattern line for (-1) x (-2) does not derive the product (-2) x (-3). |
| Guided Practice | 3 | p1-p6 cover ordering, subtracting a negative, a signed product, ordering negative fractions, adding fractions and multiplying fractions; hints and feedback are specific. |
| Independent Practice | 3 | a1-a5 cover add, product sign, fraction addition, fraction division and fraction comparison; the set is substantial and independent. |
| Feedback | 3 | 'Three with a move of six to the left removed travels six to the right instead, arriving at nine' names the direction reversal. |
| Misconceptions | 3 | m1 ordering, m2 subtracting a negative, m3 adding fraction denominators, m4 dividing by a fraction; each explains why the belief fails and gives a contrast. |
| Assessment Alignment | 3 | a1-a5 test all four objectives with short, constructed and structured items; the marking criteria name the reasoning. |
| Transfer | 3 | t1 uses a mountain temperature and a pupil's 7 - 3 error; t2 uses a submarine and negative fractions; both require the signed reading, not a repeated calculation. |
| Retrieval | 3 | Five spaced items cover subtraction, product sign and negative fractions. |
| Stage Appropriateness | 3 | The car-park floors and debt model fit KS3, while the fraction objectives stretch to GCSE appropriately. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including direction-based announcements and signed-number entry; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, many worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Prerequisite handling: objective 4 depends on fraction arithmetic, but only place-value is declared and checked.
- Worked-example reasoning: w2 claims to derive (-2) x (-3) = 6 from a pattern that stops at (-1) x (-2) = 2; the final line is asserted, not shown.

**Strengths**

- The position/debt model makes the rules rebuildable rather than memorised.
- The fraction section correctly applies the same sign logic to addition, multiplication and division.

**Defects**

- Fraction arithmetic is an unacknowledged prerequisite for objective 4.
- The w2 pattern proof has an unexplained jump.
- The lesson is long for one sitting and has no suggested split.

**Required fixes**

- Declare fraction addition, comparison, multiplication and division as prerequisites, with a diagnostic and a route to the fractions/fraction-ops lessons.
- Extend w2 with the actual pattern line that produces (-2) x (-3), or replace it with a direct direction argument.
- Add a suggested two-part lesson structure so the fraction objectives are not crowded into the integer lesson.

**Simulated first-time learner walkthrough:** The car-park and debt model gives a beginner a real way to decide direction. A learner without fraction arithmetic is lost at objective 4, and the w2 pattern stops one line before the product it claims to prove.

## fractions

**Stage 0.** Intended learner: A KS2-KS3 learner who knows division and is beginning fractions.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 1 | Checked 3/4 = 6/8, 3/8 < 2/5 (15/40 < 16/40), 2/3 = 8/12 and 3/5 < 5/8 (24/40 < 25/40); correct. Retrieval x1 says four sevenths is larger than seven twelfths, but 7/12 = 49/84 and 4/7 = 48/84, so seven twelfths is larger. |
| Objectives | 3 | Three measurable objectives: compare by piece size, write an equivalent fraction with a reason, and place a fraction on the number line. |
| Prerequisites | 1 | Only division is declared and checked; equivalent fractions require multiplication (2 x 4 = 8, 3 x 4 = 12), which is not named or checked. |
| Explanation | 3 | The bottom-number-as-size and top-number-as-count explanation is sustained and answers the common '8 is bigger than 4' error before it appears. |
| Depth | 3 | Connects fractions, equivalence, comparison, number-line position and decimal/percentage notation. |
| Worked Examples | 3 | w1 converts to fortieths and compares; w2 subtracts 9/12 from 10/12 and explains the difference in twelfths. |
| Guided Practice | 3 | p1-p3 cover comparison, equivalence and ordering three fractions, with common-denominator hints. |
| Independent Practice | 3 | a1-a4 cover explaining 1/8 < 1/4, the 1/2 + 1/2 = 2/4 error, a shaded bar diagram and 2/3 = 8/12; the set is substantial. |
| Feedback | 2 | Guided feedback is specific, but the x1 answer key is wrong, so a learner who correctly says seven twelfths is larger would be told the opposite. |
| Misconceptions | 3 | m1 denominator size, m2 comparing tops, m3 adding tops and bottoms; each gives the wrong belief, why it fails and a contrast. |
| Assessment Alignment | 2 | a1-a4 assess comparison, equivalence and a diagram, but objective 3 (placing a fraction on the number line) has no assessment item. |
| Transfer | 3 | t1 compares 3/5 of Class A with 5/8 of Class B and asks for a method; the 25/40 versus 24/40 conclusion is correct. |
| Retrieval | 1 | x1 is wrong: it prints 49/84 against 48/84 and then names four sevenths as larger. x2 and x3 are correct. |
| Stage Appropriateness | 3 | Pizza/bar models and short fraction sentences fit KS2-KS3. |
| Accessibility | 2 | Declares screen-reader, dyslexia, motor and colour-vision alternatives, including spoken fractions and patterned shading; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Subject accuracy/feedback: retrieval x1 claims four sevenths is larger than seven twelfths, but 7/12 = 49/84 and 4/7 = 48/84; the answer and its explanation are wrong.
- Prerequisite handling: equivalent fractions require multiplication, but only division is declared and checked.

**Strengths**

- The denominator-as-piece-size explanation is clear and directly addresses the common error.
- The bar model and number line connect equivalence to a visual amount rather than a rule.

**Defects**

- x1's answer is inverted and would teach a false comparison.
- Objective 3 (number-line position) is not assessed.
- Multiplication is an unacknowledged prerequisite.
- Independent practice is good but has no number-line item.

**Required fixes**

- Correct x1: seven twelfths is larger because 49/84 > 48/84; rewrite the explanation to match.
- Declare multiplication facts as a prerequisite, with a short check and a route to practise them.
- Add an assessment item that places 5/8 on a number line and asks why it is nearer one half than one.

**Simulated first-time learner walkthrough:** The bar and number-line explanation teaches a beginner why 1/8 is smaller than 1/4. A learner who reaches x1 is told the wrong fraction is larger, and a learner without multiplication facts has no bridge to creating equivalent fractions.

## fraction-ops

**Stage 1.** Intended learner: A KS2-KS3 learner who knows what a fraction is and is learning the four operations.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 1 | Checked 1/3 + 1/4 = 7/12, 2/3 / 1/6 = 4, 3 1/3 + 2 1/2 = 5 5/6, 4 1/5 - 2 3/4 = 1 9/20, 3 3/4 / 2/3 = 5 5/8 and 2 1/3 x 3/4 = 1 3/4; all answers are correct. But the lesson states that multiplying fractions always gives an answer smaller than either fraction, while m3's own correct example 1 1/2 x 2 2/3 = 4 is larger than both factors. |
| Objectives | 3 | Four measurable objectives: add/subtract with a common denominator, multiply as 'of', divide by counting how many fit, and convert/operate on mixed numbers. |
| Prerequisites | 2 | Fractions is declared and checked with two diagnostic questions, and the page links to the fractions lesson; this is a genuine prerequisite route. |
| Explanation | 2 | The common-denominator and 'how many fit' explanations are strong, but the rule 'multiplying fractions ... the answer is smaller than either fraction' is false when a factor is greater than one, and m3's 4 is not used to correct it. |
| Depth | 3 | Covers the four operations, improper/mixed numbers and the size effects of multiplication and division; deep for the stage. |
| Worked Examples | 2 | w1-w3 are fully justified, but the m3 mixture example gives 4 without reconciling it with the 'always smaller' rule, so the worked sequence leaves a contradiction. |
| Guided Practice | 3 | p1-p4 cover addition, multiplication, division and mixed-number multiplication, with specific hints and feedback. |
| Independent Practice | 3 | a1-a5 cover add, explain, subtract mixed numbers, divide a mixed number and multiply a mixed number; the set is substantial. |
| Feedback | 3 | 'If you wrote three twentieths, only the bottom changed — that makes the fraction five times smaller' is specific and corrective. |
| Misconceptions | 3 | m1 adding tops and bottoms, m2 dividing tops and bottoms, m3 multiplying mixed parts separately; each explains why the error fails and gives a contrast. |
| Assessment Alignment | 3 | a1-a5 test all four objectives, including mixed numbers and division; the marking criteria name the steps. |
| Transfer | 3 | t1 contrasts 4 x 2/3 with 4 / 2/3 and asks which operation the loaf question uses; the 6-loaf answer is correct. |
| Retrieval | 3 | Four spaced items; x4 uses 3 2/5 x 5/17 = 1 and exposes the common factor. |
| Stage Appropriateness | 3 | Recipe and baker contexts fit KS2-KS3; mixed numbers and division by a fraction are appropriately stretched. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including spoken fractions and separate numerator/denominator entry; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Subject accuracy/explanation: the lesson says multiplying fractions gives an answer smaller than either fraction, but 1 1/2 x 2 2/3 = 4 is larger than both factors; the rule is false for improper fractions and the lesson contradicts itself.

**Strengths**

- The common-denominator and 'how many fit' explanations give the operations real meaning.
- The mixed-number assessment items are substantial and well marked.

**Defects**

- The 'always smaller' multiplication rule contradicts m3 and objective 4.
- m3's correct 4 is not used to repair the rule.
- The lesson is long and lacks a suggested split.

**Required fixes**

- Qualify the rule: a product of two positive proper fractions is smaller than either, but multiplying by an improper fraction or a mixed number can make the result larger; use 3/2 x 8/3 = 4 as the counterexample.
- Rewrite objective 2 and the summary to state the condition.
- Add a worked example that explicitly compares a proper-fraction product with an improper-fraction product.

**Simulated first-time learner walkthrough:** A learner follows the proper-fraction examples and understands 'of a part'. At m3 the correct answer 4 is larger than both factors, directly contradicting the rule they were just taught, and the lesson does not resolve the conflict.

## factors-primes

**Stage 1.** Intended learner: A KS2-KS3 learner who knows multiplication and division and is learning factors, primes, HCF and LCM.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 1 | Checked 36 = 2^2 x 3^2, HCF(24, 36) = 12, LCM(24, 36) = 72, HCF x LCM = 864, 60 = 2^2 x 3 x 5, HCF(18, 30) = 6 and LCM(18, 30) = 90; correct. Transfer t2 says 15 + 20 = 35 would be 'the time when each bus has made one more journey', but at 08:35 neither bus departs and the buses have made different numbers of journeys. |
| Objectives | 3 | Four measurable objectives: factor/multiple and factor pairs, prime factorisation, HCF/LCM from primes, and uniqueness of prime factorisation. |
| Prerequisites | 2 | Multiplication and division are declared and checked with 7 x 8 = 56 and 56 / 7 = 8; the page links to both; appropriate. |
| Explanation | 3 | The factor/multiple direction, the factor tree and the HCF/LCM prime powers are explained as consequences of multiplication, not lists to memorise. |
| Depth | 3 | Covers factor pairs, primes, factor trees, index notation, HCF/LCM and the uniqueness argument; strong for the stage. |
| Worked Examples | 3 | w1 factorises 36, w2 derives HCF/LCM from primes and checks the product, w3 applies LCM to two bells with a correct 10:12 answer. |
| Guided Practice | 3 | p1-p4 cover factor pairs, prime factorisation, HCF/LCM and a packing context, with specific feedback. |
| Independent Practice | 3 | a1-a7 cover prime factors, index form, factors/multiples, common factors, HCF/LCM, prime-factor HCF/LCM and uniqueness; substantial. |
| Feedback | 3 | '6 is a common factor but not the greatest, so it does not use the largest possible pack' names the exact distinction. |
| Misconceptions | 3 | m1 1 is prime, m2 multiple/factor reversal, m3 HCF 6 instead of 12, m4 LCM 864 instead of 72; each explains why the belief fails. |
| Assessment Alignment | 3 | a1-a7 test all four objectives, including uniqueness and the HCF/LCM method, with marking criteria. |
| Transfer | 2 | t1 packs 48 red and 60 blue pens with HCF 12 and 9 boxes, correct. t2's 09:00 answer is correct, but its explanation of why 35 is wrong is itself wrong. |
| Retrieval | 3 | Three spaced items; x3 checks HCF x LCM = 16 x 24 with 8 x 48 = 384. |
| Stage Appropriateness | 2 | Factors and primes fit KS2-KS3, but the uniqueness objective is a sketch of the fundamental theorem and needs teacher support at this stage. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including factor trees as multiplication lines and both index/word forms; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Subject accuracy/transfer: t2 says 15 + 20 = 35 is when each bus has made one more journey; at 08:35 neither bus departs, and the buses have made two and one journeys respectively, so the explanation of the distractor is false.

**Strengths**

- The HCF/LCM method is derived from prime factors and checked with the product identity.
- The 1-is-prime, factor/multiple reversal, HCF and LCM misconceptions are all specific.

**Defects**

- t2's explanation of why 35 minutes is wrong is incorrect.
- The uniqueness proof is only a sketch for the stated stage.
- No assessment item asks the learner to explain why 35 is not the LCM of 15 and 20.

**Required fixes**

- Correct t2: 35 minutes is the sum of one interval from each schedule, not a common departure; at 08:35 neither bus leaves. Explain that 60 is the first common multiple.
- Either simplify the uniqueness objective for KS3 or label it as an extension with a fuller proof.
- Add a transfer item that asks the learner to reject 35 as a common multiple.

**Simulated first-time learner walkthrough:** The factor tree and HCF/LCM sequence is clear, and the 24/36 example is fully checked. The t2 explanation of 35 minutes would confuse a learner about what 35 represents, even though the 09:00 answer is right.

## decimals

**Stage 0.** Intended learner: A KS3-GCSE learner who knows place value and fractions and is learning decimal notation and recurring decimals.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 3 | Checked 0.3 = 3/10, 0.07 = 7/100, 0.09 < 0.1, 0.3 x 0.2 = 0.06, 5/12 = 0.41666..., 0.41666... = 5/12, 0.999... = 1 and the terminating/recurring denominator rule; all stated mathematics is correct. |
| Objectives | 3 | Four measurable objectives: read/compare decimals, convert to fractions, multiply decimals, and convert recurring decimals/decide termination. |
| Prerequisites | 1 | Only place-value is declared and checked; the lesson uses fractions (0.3 = 3/10, 5/12) and division (5 / 12) throughout, but neither is named or checked. |
| Explanation | 3 | The point-as-column-boundary, trailing/inner zero distinction and recurring-block argument are clear and connected. |
| Depth | 3 | Covers decimal place value, comparison, multiplication, termination and recurring-to-fraction conversion, including 0.999... = 1. |
| Worked Examples | 3 | w1 compares 0.09/0.1 by columns; w2 multiplies 0.4 x 0.3 and checks the size; w3 and w4 derive 5/12 both ways with every step explained. |
| Guided Practice | 3 | p1-p5 cover digit value, comparison, multiplication, 1/6 and 0.444...; hints and feedback are specific. |
| Independent Practice | 3 | a1-a7 cover multiplication, comparison, recurring-to-fraction, fraction-to-recurring, termination, 0.999... and a mixed recurring decimal; substantial. |
| Feedback | 3 | 'The 7 is not worth seven tenths. The tenths column holds the 2' names the exact column error. |
| Misconceptions | 3 | m1 digit-string comparison, m2 multiplication always grows, m3 0.999... < 1, m4 recurring means irrational; each explains why the belief fails. |
| Assessment Alignment | 1 | The set tests multiplication, comparison and recurring decimals, but no item asks the learner to write 0.07 as 7/100 or 0.3 as 3/10 (objective 2), and a4 accepts '0.41666' or '0.4166' even though the prompt asks to show the repeating part. |
| Transfer | 3 | t1 uses medicine labels for 0.5 versus 0.45; t2 explains why three 1/3 shares shown as 0.33 do not lose a penny; both require the notation and rounding distinction. |
| Retrieval | 3 | Five spaced items cover comparison, multiplication, 0.305/0.35, 0.363636... and terminating/recurring denominators. |
| Stage Appropriateness | 3 | Decimal columns and recurring notation fit KS3-GCSE; the 0.999... proof is appropriately stretchy. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including column-by-column announcements and pre-placed points; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Prerequisite handling: the lesson depends on fractions and division but declares and checks only place-value.
- Assessment alignment: objective 2 (write a decimal as a fraction) has no assessment item, and a4 accepts a truncated decimal that does not show the repeating part the prompt asks for.

**Strengths**

- The recurring-decimal algebra is derived twice, in both directions, with clear reasons.
- The 0.999... = 1 and denominator-prime-factor explanations are unusually complete.

**Defects**

- Fractions and division are unacknowledged prerequisites.
- No assessment item tests decimal-to-fraction conversion.
- a4's accepted answers include non-recurring forms.
- The lesson is long and lacks a suggested split.

**Required fixes**

- Declare fractions and division as prerequisites, with a short check and a route to the fractions lesson.
- Add an assessment item such as writing 0.07 as a fraction and 3/10 as a decimal.
- Remove '0.41666' and '0.4166' from a4's accepted answers unless the learner marks the recurrence with dots or an ellipsis.

**Simulated first-time learner walkthrough:** The column explanation and the two-way 5/12 derivation teach a beginner why the point moves and why the decimal recurs. A learner without fractions is lost at '0.3 is 3/10', and a learner can pass a4 with a truncated decimal that does not show recurrence.

## percentages

**Stage 1.** Intended learner: A KS2-KS4 learner who knows fractions and decimals and is learning percentage change.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 3 | Checked 15% of 40 = 6, 48 / 0.8 = 60, 48 + 20% of 48 = 57.60 and 57.60 x 0.8 = 46.08, 40 x 1.2 x 0.8 = 38.40, 0.85 x 0.9 = 0.765 and 12.5% of 80 = 10; all correct. |
| Objectives | 3 | Three measurable objectives: convert between forms, find a percentage of an amount, and apply/reverse a change with a multiplier. |
| Prerequisites | 2 | Fractions and decimals are declared and checked with 3/4 and 0.25 = 1/4, and the page links to both; appropriate. |
| Explanation | 3 | The fixed hundred-part, multiplier and reverse-by-division explanations are clear and connected. |
| Depth | 3 | Covers conversion, percentage-of-amount, successive changes and reverse percentages; good depth for the stage. |
| Worked Examples | 2 | w1 finds 15% of 40 by multiplier and chunks; w2 reverses a 20% discount with a check. There is no worked example of fraction/decimal/percentage conversion or successive changes; m2 carries the successive-change reasoning. |
| Guided Practice | 3 | p1-p3 cover 30% of 80, a 12% increase and a reverse 25% discount, with specific feedback. |
| Independent Practice | 2 | Only a1 (18% of 50) and a2 (20% rise/fall); neither conversion nor a reverse percentage is independently assessed. |
| Feedback | 3 | 'A quarter off leaves three quarters, so £36 is seventy-five per cent of the original' is specific and corrective. |
| Misconceptions | 3 | m1 adding 20% of the discounted price; m2 equal rise/fall; both explain why the percentage is applied to the wrong whole. |
| Assessment Alignment | 1 | a1 tests percentage-of-amount and a2 tests a rise/fall, but objective 1 (conversion) and the reverse half of objective 3 have no assessment item. |
| Transfer | 3 | t1 compares 15% then 10% with a single 25%; the 0.765 versus 0.75 conclusion is correct. |
| Retrieval | 3 | Three spaced items cover conversion, 12.5% and a 15% increase. |
| Stage Appropriateness | 3 | Discounts and prices fit KS2-KS4; reverse percentages are appropriately stretchy. |
| Accessibility | 2 | Declares screen-reader, dyslexia and motor alternatives, including naming the whole and pre-supplied units; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Assessment alignment: the assessment does not test conversion between fractions, decimals and percentages, and it does not test reverse percentages, although both are stated objectives.

**Strengths**

- The multiplier model makes successive and reverse changes one idea rather than separate rules.
- The equal-rise-and-fall misconception is explained with the different wholes.

**Defects**

- The assessment covers only two of the three objectives.
- There is no worked example of conversion.
- Independent practice is too small for the objective range.

**Required fixes**

- Add assessment items for 85% = 0.85 = 85/100, and for finding the original price after a stated percentage discount.
- Add a short worked example of converting between forms.
- Expand independent practice to at least one item per objective.

**Simulated first-time learner walkthrough:** The fixed hundred-part and multiplier explanations are clear, and w2's reverse discount is well checked. A learner can finish a1/a2 without ever converting a percentage or reversing a discount, so the assessment does not establish the full objective.

## ratio

**Stage 1.** Intended learner: A KS3-GCSE Foundation learner who knows fractions and is learning ratio notation and sharing.

**Status:** `correction-required`

| Dimension | Score | Evidence |
| --- | ---: | --- |
| Accuracy | 3 | Checked 18:24 = 3:4 and 3/7 + 4/7, 84 in 5:2 = 60/24, 1.5 m:50 cm = 3:1, 45 in 4:5 = 20/25, 300 g flour at 5:2 = 120 g sugar/420 g total, 72 in 5:4 = 40/32 and 150 kg cement at 1:4 = 600 kg sand with 150 kg left; all correct. |
| Objectives | 3 | Three measurable objectives: interpret part-to-part and the whole, simplify/equivalent ratios, and share a quantity including different units. |
| Prerequisites | 1 | Only fractions is declared and checked; the sharing method uses division (84 / 7) and multiplication (5 x 12, 2 x 60), which are not named or checked. |
| Explanation | 3 | The colon-as-part-to-part and the whole-as-sum explanations are clear; the bar model makes the parts visible before the arithmetic. |
| Depth | 3 | Covers part-to-part versus part-to-whole, equivalence by scaling, sharing, unit conversion and a limiting-ingredient application. |
| Worked Examples | 3 | w1 simplifies 18:24 and gives 3/7, 4/7; w2 shares £84 in 5:2 with a check; w3 converts 1.5 m:50 cm to 3:1 with reasons. |
| Guided Practice | 3 | p1-p3 cover simplifying, sharing 45 in 4:5 and a recipe with 300 g flour, with specific feedback. |
| Independent Practice | 3 | a1-a3 cover simplifying 45:60, explaining 3:2 versus 3/2, and sharing 72 in 5:4; substantial. |
| Feedback | 3 | 'Dividing 45 by four or by five would use one share as though it were the whole' names the exact error. |
| Misconceptions | 3 | m1 3:2 as 3/2 of the whole, m2 adding to both parts, m3 simplifying different units; each explains why the belief fails. |
| Assessment Alignment | 1 | a1-a3 test simplification, part-to-part fractions and sharing, but no item tests the different-units objective (1.5 m:50 cm) from objective 3. |
| Transfer | 3 | t1 uses a concrete mix with 150 kg cement and 750 kg sand; the 600 kg needed, 150 kg left and 187.5 kg required for all the sand are correct, and the limiting ingredient is named. |
| Retrieval | 3 | Three spaced items; x3 uses a 4:5 ratio with whole 63 and gets 28/35. |
| Stage Appropriateness | 3 | Squash, recipes and concrete fit KS3-GCSE Foundation. |
| Accessibility | 2 | Declares screen-reader, dyslexia, motor and colour-vision alternatives, including ratios read as words and labelled bar groups; no assistive-technology test is recorded. |
| Teacher Usability | 2 | The lesson supplies objectives, diagnostic answers, worked answers and misconceptions, but no suggested structure or differentiation notes. |
| Offline | 3 | No external dependency; all teaching is local. |

**Hard failures**

- Prerequisite handling: the sharing method depends on division and multiplication, but only fractions is declared and checked.
- Assessment alignment: objective 3 includes a ratio with different units, but no assessment item asks the learner to convert and simplify 1.5 m:50 cm.

**Strengths**

- The part-to-part versus part-to-whole distinction is explained with the bar model and fractions.
- The concrete-mix transfer asks the learner to choose the whole and identify the limiting ingredient.

**Defects**

- Division and multiplication are unacknowledged prerequisites.
- The different-units objective is unassessed.
- Independent practice does not include a context where the whole must be chosen.

**Required fixes**

- Declare division and multiplication as prerequisites, with a short check and a route to practise them.
- Add an assessment item that simplifies 1.5 m:50 cm and explains why the units must match.
- Add a transfer-style assessment item where the learner must choose the whole from a real stock.

**Simulated first-time learner walkthrough:** The squash example and the five-box bar teach a beginner why 3:2 has five parts, not three. A learner who cannot divide 84 by 7 or multiply 5 by 12 is assumed ready, and a learner can pass a1-a3 without ever converting a ratio with different units.

## What must happen before this group can be called ready

1. Correct the concrete errors named above. Do not leave a wrong answer in a retrieval, transfer or representation item.
2. Add a prerequisite bridge to each lesson whose assumed operation is not declared: addition facts, multiplication, division or fraction arithmetic. The bridge needs a short explanation, an example, a check and a return to the lesson.
3. Add the missing assessment items so every stated objective is tested at least once. In this group the largest gaps are place-value objective 3, addition objectives 2-3, subtraction objectives 2-3, multiplication objective 3, division objective 2, fractions objective 3, decimals objective 2, percentages objectives 1 and reverse 3, and ratio different units.
4. Add a suggested lesson structure and differentiation notes. The content is usable, but a teacher should not have to invent the sequence and the support routes.
5. Keep the human and learner rungs empty. This audit does not create a teacher review or a learner result.

## Limits

- This is a simulated instructional review. It cannot establish that a learner understood the lesson, retained it or transferred it.
- Accessibility alternatives are declared in the lesson records. No screen-reader, switch-access, low-vision or assistive-technology session was run for this group.
- Offline usability is inferred from the absence of external dependencies in the dossier. No offline device test was run in this audit.
- No teacher has reviewed these lessons. No learner has been tested. The two rungs remain empty, and must stay empty until a named human and real evidence exist.
