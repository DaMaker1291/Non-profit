# Computing 1 — teachability audit

**Reviewer:** OpenMind content audit (AI-assisted)  
**Method:** Full dossier read for all nine concepts; simulated first-time learner with the declared prerequisites; code, traces, outputs and assessment alignment checked by hand; no teacher review, learner trial or learning outcome claimed.

## Result

Nine lessons audited. **8 require correction.** **1 are internally audited** with non-essential fixes. **0 are ready for qualified educator review** because each has teacher-usability and/or assessment gaps identified below.

No lesson has a subject-teacher review or learner evidence. A green structural check is not a pass.

## Systemic findings

1. **The assessment often tests the mechanics but not every stated objective.** `loops` never tests choosing for versus while; `lists-arrays` never tests choosing a list versus an array; `functions-code` never tests decomposition; `algorithms-search` never tests a bounds trace; `algorithms-sort` never tests merge, growth or stability.
2. **Two stage-1 assessments use functions before functions are taught.** `lists-arrays` and `dictionaries` both ask for a `def` with a parameter and return, while `functions-code` is a separate concept and is not a declared prerequisite.
3. **One lesson’s code is not displayed as code.** `conditionals` stores its classifier, debug listing and several prompts with literal backslash-n characters; the authored renderer prints block notation raw in a `<pre>`, so the learner sees one line.
4. **Every lesson lacks a real teacher guide.** Objectives, answers and misconceptions exist, but none gives suggested questions, expected responses, a lesson sequence or differentiation.
5. **Accessibility is declared, not tested.** The alternatives are specific and relevant, but no screen-reader or assistive-technology test is recorded.

## At a glance

| Concept | Stage | Essential below 2 | Status | Main defect |
| --- | ---: | --- | --- | --- |
| `what-is-code` | 0 | assessmentAlignment | correction-required | The assessment does not test the debugging objective. |
| `variables` | 0 | — | internally-audited | Teacher guidance is absent. |
| `conditionals` | 0 | explanation | correction-required | The central code representation is broken by escaped newlines in the source. |
| `loops` | 0 | assessmentAlignment | correction-required | The loop-choice objective is unassessed. |
| `lists-arrays` | 1 | prerequisites, assessmentAlignment | correction-required | a1 assumes functions that the lesson does not teach. |
| `functions-code` | 1 | assessmentAlignment | correction-required | The decomposition objective is unassessed. |
| `dictionaries` | 1 | prerequisites | correction-required | a1 assumes functions that the lesson has not taught. |
| `algorithms-search` | 2 | assessmentAlignment | correction-required | The trace objective is unassessed. |
| `algorithms-sort` | 2 | assessmentAlignment | correction-required | Two of the three objectives and the merge half of the first objective are unassessed. |

## what-is-code

**Intended learner:** A KS3-GCSE beginner who can read simple arithmetic and follow a short sequence, but has not written or traced a program.

**Status:** `correction-required`

**Hard failures:** 
- Assessment alignment: objective 3 asks the learner to find and repair a fault, but no scored item does so. a1 writes a new even-sum program, a2 explains why a running program can be wrong, a3 orders steps and a4 matches terms.

**Strengths:**
- The faulty range is used as a contrast pair, so the exclusive upper bound is taught rather than announced.
- The trace is taught as the debugging method, connecting the table to a named line rather than a guessed output.

**Defects:**
- The assessment does not test the debugging objective.
- The prerequisite checks have no teaching route if a learner cannot order steps or recognise a variable.
- There is no teacher-facing lesson structure or assistive-technology evidence.

**Required fixes:**
- Add a scored debugging item: a faulty loop with a trace, the line to change, the repaired line and the new output.
- Add a short bridge for sequence order and variable-as-storage, or state that the lesson is the first teaching of both and remove the implication that they are prerequisites.
- Add teacher questions, expected responses and differentiation for the trace.

**Novice walkthrough:** A first-time learner can follow the calculator hook and w1, and the trace makes the fault visible. The first loss is a1: they have not been asked to repair a faulty program in the assessment, so the debugging objective is not demonstrated; the teacher has no prompts for the first trace.

## variables

**Intended learner:** A KS3-GCSE beginner who has read a short program and knows that instructions run in order, but has not studied data types or reassignment.

**Status:** `internally-audited`

**Hard failures:** None.

**Strengths:**
- The distinction between a variable's name and its stored value is made concrete through the copied-value example.
- The input boundary is taught as a type boundary, which is the most common beginner error in this shape.

**Defects:**
- Teacher guidance is absent.
- a2 and a3 are recall items close to the worked examples and do not add a new trace.
- Accessibility alternatives are declared but not tested with assistive technology.

**Required fixes:**
- Add teacher questions, expected responses and a short lesson sequence for the trace and the input boundary.
- Replace a2 or a3 with a new trace where a variable is overwritten twice and its type changes.
- Record an assistive-technology check or state that none has been run.

**Novice walkthrough:** A beginner follows the score hook, w1 and the input example; the copied-value idea is the point at which names stop being labels for one shared box. The first loss is a3, which asks for len('12') + 3 without a preceding explanation of len, although the model answer assumes it.

## conditionals

**Intended learner:** A KS3-GCSE learner who knows variables and assignment and is beginning selection and Boolean conditions.

**Status:** `correction-required`

**Hard failures:** 
- Examples are not presented as readable code: the source stores the classifier, debug listing and several prompts as one string with the characters backslash-n, and components/authored-lesson.tsx prints block.notation raw in a pre element. A learner sees 'temperature = 26\nif temperature >= 30:' on one line, not an executable program.

**Strengths:**
- The ordering and reachability explanation is precise: the higher threshold must come first, and a later branch can be dead rather than erroneous.
- The two-independent-if bug and the boundary operator are both taught with contrast pairs and complete reasoning.

**Defects:**
- The central code representation is broken by escaped newlines in the source.
- The same defect appears in the diagnostic and assessment prompts, so it is not a single cosmetic line.
- Teacher guidance is absent.

**Required fixes:**
- Replace every double-escaped newline in lib/lessons/authored/computing-conditionals.ts with a real line break (or decode it in the renderer) and verify the rendered pre element and prompts in a browser.
- Add teacher questions, expected responses and differentiation for the boundary and two-if examples.
- Add an assistive-technology check after the code is line-separated.

**Novice walkthrough:** The hook and the prose explain why order matters, and w2's two-label bug is understandable in words. The first loss is r1: the code is a single line containing backslash-n, so a beginner cannot see the indentation or run the program; the defect repeats in the assessment.

## loops

**Intended learner:** A KS3-GCSE learner who knows variables and assignment and is beginning for and while loops.

**Status:** `correction-required`

**Hard failures:** 
- Assessment alignment: objective 1 asks the learner to choose between for and while and justify the choice, but no scored item does so. The only loop-choice reasoning is in transfer t1, outside the assessment.

**Strengths:**
- The accumulator is taught through its identity value (0 for a sum, 1 for a product), which explains the starting value rather than asserting it.
- The while-loop termination condition is presented as a state change the body must cause, not as syntax to memorise.

**Defects:**
- The loop-choice objective is unassessed.
- a2/a3 are close to the guided examples and a4 repeats the infinite-loop case.
- Teacher guidance and assistive-technology evidence are absent.

**Required fixes:**
- Add a scored item that gives two tasks and asks for for or while with a one-sentence reason.
- Replace a2/a3 with a new trace on a different range and a count-the-passes item, and make a4 a different non-termination bug such as a condition that never becomes true.
- Add teacher questions and a differentiation route for the boundary cases.

**Novice walkthrough:** A beginner follows the register hook and w1's trace, and the accumulator identity explains why the total starts at zero. The first loss is the assessment: the lesson teaches how to choose a loop, but the scored work only traces and repairs loops, so the choice remains untested.

## lists-arrays

**Intended learner:** A KS3-GCSE learner who knows variables and loops and is beginning ordered collections and indexing.

**Status:** `correction-required`

**Hard failures:** 
- Essential prior knowledge: a1 requires a function definition with def, a parameter and a return value, but functions-code is a separate stage-1 concept and is not declared or checked here.
- Assessment alignment: objective 3 (choose between a Python list and a fixed-size array) is not assessed; it appears only in transfer t1.

**Strengths:**
- The length-versus-last-index distinction is taught through a concrete off-by-one trace, not a rule to memorise.
- append's None return is shown as a bug that destroys the list, which makes in-place mutation visible.

**Defects:**
- a1 assumes functions that the lesson does not teach.
- The list-versus-array objective is unassessed.
- Teacher guidance and assistive-technology evidence are absent.

**Required fixes:**
- Rewrite a1 as a plain loop-and-accumulator script without def, or declare functions-code as a prerequisite and add a check and route.
- Add a scored item that asks which structure fits a growing set of readings and why a fixed array does not.
- Add teacher prompts and differentiation for the first index and the append return value.

**Novice walkthrough:** A beginner follows the index offset and the 311/239 trace, and the append bug is clear. The first loss is a1: it asks them to repair a function with a parameter and a return before functions have been taught, so the assessment tests a different prerequisite from the one declared.

## functions-code

**Intended learner:** A KS3-GCSE learner who knows variables and conditionals and is beginning functions, parameters, return values and scope.

**Status:** `correction-required`

**Hard failures:** 
- Assessment alignment: objective 3 includes decomposing a calculation into smaller named functions, but the scored assessment never asks the learner to define a helper and compose it. Only transfer t1 does so.

**Strengths:**
- Print versus return is taught through the two-output None bug, which a learner can observe rather than memorise.
- Local scope is explained as a consequence of the call boundary, with the caller-owned result as the repair.

**Defects:**
- The decomposition objective is unassessed.
- a1 and a2 repeat the worked examples closely.
- Teacher guidance and assistive-technology evidence are absent.

**Required fixes:**
- Add a scored code item that requires a helper function and a caller that composes its return value, with a test for the composed result.
- Replace a2 with a new trace where a function is called twice with different arguments and a local name is rebound.
- Add teacher prompts and a differentiation route for return versus print.

**Novice walkthrough:** A beginner follows the trip hook and w1's nested call, and the printed-None example makes the return boundary visible. The first loss is the assessment: the lesson teaches decomposition, but the scored work only repairs single functions, so the learner never has to design a helper.

## dictionaries

**Intended learner:** A KS3-GCSE learner who knows lists and loops and is beginning key-value lookup, get and frequency counting.

**Status:** `correction-required`

**Hard failures:** 
- Essential prior knowledge: a1 requires def, a parameter and return to build word_count, but functions-code is a separate stage-1 concept and is not declared, taught or checked in this lesson.

**Strengths:**
- The distinction between a missing key and a stored zero is taught through get, membership and the frequency count.
- The frequency count is derived from the meaning of absence, not presented as a syntax trick.

**Defects:**
- a1 assumes functions that the lesson has not taught.
- a2 and a3 are close to the guided examples.
- Teacher guidance and assistive-technology evidence are absent.

**Required fixes:**
- Rewrite a1 as a script that counts and prints without def, or declare functions-code as a prerequisite and add a check and route.
- Replace a2 with a new count on a different word list and a3 with a case where a key exists with value 0.
- Add teacher prompts and differentiation for missing keys versus stored zeros.

**Novice walkthrough:** A beginner follows the school-office hook and the get trace, and the KeyError repair is concrete. The first loss is a1: it asks for a function with def and return before functions have been taught, so the assessment's syntax is a hidden prerequisite.

## algorithms-search

**Intended learner:** A KS3-GCSE learner who knows lists, conditionals and loops and is beginning linear and binary search.

**Status:** `correction-required`

**Hard failures:** 
- Assessment alignment: objective 1 asks the learner to trace both searches and record low, high and mid, but no scored item asks for a trace; a2 counts comparisons, a3 explains sorting and a4 repairs a loop.
- Assessment alignment: a1 asks for a boolean contains function, while objective 3's evidence says the function returns the index or -1, so the assessed contract differs from the stated objective.

**Strengths:**
- The sorted precondition is argued from what a middle comparison can justify, not presented as a rule.
- The bounds trace and the low < high bug make the off-by-one visible at the exact final item.

**Defects:**
- The trace objective is unassessed.
- The assessed function contract differs from objective 3.
- Teacher guidance and assistive-technology evidence are absent.

**Required fixes:**
- Add a scored trace item for a target in the middle and a missing target, recording low, high, mid and the comparison count.
- Change a1 to return the index or -1, or change objective 3 and its evidence to a boolean membership function.
- Add teacher prompts and differentiation for the final one-item range.

**Novice walkthrough:** A beginner follows the dictionary hook and w1's three-step trace, and w2 explains why the last item is skipped. The first loss is a1: the lesson teaches an index-returning search, but the assessment asks for a boolean function, so the contract changes without explanation.

## algorithms-sort

**Intended learner:** A KS4 learner who knows linear and binary search and is beginning bubble sort, merge sort and growth comparisons.

**Status:** `correction-required`

**Hard failures:** 
- Assessment alignment: the scored assessment tests only bubble-sort mechanics. It does not test objective 1's merge-sort trace, objective 2's O(n²) versus O(n log n) comparison argument, or objective 3's stability/memory choice.

**Strengths:**
- The bubble invariant and the merge front argument explain why each algorithm works, rather than listing steps.
- The lesson separates Big-O growth from a stopwatch and makes stability and memory part of the choice.

**Defects:**
- Two of the three objectives and the merge half of the first objective are unassessed.
- a1-a3 are all bubble-sort items and do not establish independent merge or growth reasoning.
- Teacher guidance and assistive-technology evidence are absent.

**Required fixes:**
- Add a scored merge-sort trace for a four- or six-item list showing the halves and merged result.
- Add a scored comparison-growth item, such as doubling the input for bubble and merge, and a stability/memory choice item.
- Add teacher prompts and differentiation for the merge and Big-O sections.

**Novice walkthrough:** A beginner follows the paper-pile hook, w1's bubble pass and w2's merge fronts. The first loss is the assessment: it asks only bubble questions, so the learner never has to demonstrate the merge trace or the growth/stability reasoning that the lesson's objectives promise.

