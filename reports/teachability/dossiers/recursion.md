# Recursion (`recursion`)

- Subject: **computing**
- Genome stage: **3**
- Genome prereqs: `functions-code`
- Curriculum: GCSE Computer Science, recursion and recursive algorithms
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 380
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Trace a recursive function through its base case and recursive calls, recording the stack of pending returns.**
   - Evidence of success: For factorial(4), the learner writes the calls down to factorial(0), then unwinds 1, 1, 2, 6 in the correct order.
2. **Explain why a recursive function needs a base case and what happens when the input does not move toward it.**
   - Evidence of success: The learner identifies a missing or unreachable base case as the cause of infinite recursion and names the resulting stack overflow.
3. **Choose recursion or iteration for a stated problem and justify the choice using depth, readability and memory.**
   - Evidence of success: The learner chooses iteration for a million-step loop because recursion would create a million pending frames, but accepts recursion for a shallow tree traversal.

## Declared prior knowledge and check

Concept ids: `functions-code`

- **d1:** What happens when a function returns a value to its caller?
  - Expected answer: The caller receives that value and continues from the point after the call, using the returned result in its own expression.
  - Targets: functions-code
- **d2:** What is a call stack?
  - Expected answer: It is the structure that records active function calls and the point each one must return to when it finishes.
  - Targets: functions-code

## Introduction

**Hook:** A set of nested Russian dolls contains another doll, which contains another. To count them, you open one, then solve the same problem for the smaller set inside, and stop when a doll does not open. The stopping case is not an afterthought: without it, you keep opening and never return an answer. Recursion is that shape in code.

**Why it matters:** A recursive function is often introduced with factorial and then left as a trick. The important idea is that the function solves a smaller instance of the same problem and trusts the result. That trust is only safe when the input moves toward a base case every time. The call stack is what remembers the unfinished work; it is also the resource that overflows when the stopping condition is wrong or too deep.

## Explanation

### A recursive call is a smaller version of the same problem

factorial(4) is defined as 4 × factorial(3). The function does not expand the whole chain in one step; it asks for the smaller result and multiplies when that result returns. The same definition applies at every level, which is why the code is short. The price is that the function must be able to recognise when the problem is small enough to answer directly.

The base case is the smallest instance with a known answer. For factorial, factorial(0) = 1. For a list sum, the empty list sums to zero. The base case must be reached by every path; a function that only reduces an even number, for example, will miss the odd case and recurse forever. Writing the base case first makes that condition part of the design rather than a patch.

### The stack remembers where each call must return

When factorial(4) calls factorial(3), the first call is suspended with a pending multiplication by 4. That pending work sits on the call stack. The calls nest until factorial(0) returns 1, then the stack unwinds: 1 returns to factorial(1), which computes 1 × 1 = 1; that returns to factorial(2), which computes 2 × 1 = 2; and so on until 4 × 6 = 24.

The stack is finite. A recursion a million levels deep can overflow even when each frame is small, because every pending call consumes memory. A language may optimise tail calls, where the recursive call is the last operation and no work remains after it, but a learner should not assume that optimisation. Depth is part of the algorithm's cost, just like time.

### Recursion and iteration are different shapes for repetition

Any recursion can be rewritten as a loop with an explicit stack, and many simple recursions become a loop with an accumulator. Iteration usually uses constant extra memory and avoids function-call overhead. Recursion usually expresses a divide-and-conquer structure more directly: a tree walk visits a node and then recursively visits its children, which mirrors the data.

The choice is not about which is more advanced. A factorial is clearer as a loop for most readers; a directory tree or a parser is clearer recursively because the data is nested. The engineering question is whether the natural expression is worth the stack depth. If the depth is bounded and small, recursion can be the better explanation; if it grows with user input, an explicit loop or stack is safer.

## Representations

### r1 — `computing.code`

The function has one base case and one recursive step. The parameter decreases by one on every call, so the base case is reachable for every non-negative integer.

```text
def factorial(n):
    if n < 0:
        raise ValueError("n must be non-negative")
    if n == 0:
        return 1
    return n * factorial(n - 1)

print(factorial(4))
```

Caption: The guard rejects an input that would never reach the base case. The recursive call uses n − 1, so each level moves toward zero.

### r2 — `computing.trace`

The trace separates the descent from the unwind. The left column records pending work; the right column records the value returned as each frame finishes.

```text
call factorial(4) -> pending 4 * ?
call factorial(3) -> pending 3 * ?
call factorial(2) -> pending 2 * ?
call factorial(1) -> pending 1 * ?
call factorial(0) -> return 1
unwind: 1 * 1 = 1; 2 * 1 = 2; 3 * 2 = 6; 4 * 6 = 24
```

Caption: The multiplication cannot happen until the smaller call returns. The stack holds four pending multiplications at the deepest point.

### r3 — `computing.test`

The tests cover the base case, a normal case and the invalid negative input. The negative case is important because a missing guard would recurse forever rather than fail clearly.

```text
assert factorial(0) == 1
assert factorial(5) == 120
assert factorial(1) == 1
try:
    factorial(-1)
except ValueError:
    pass
else:
    raise AssertionError("negative input must be refused")
```

Caption: A base case of zero does not protect negative inputs. The guard is a second boundary, and the test makes it part of the contract.

## Worked examples

### w1: Trace factorial(3) and state the value returned at each level.

1. **Move:** factorial(3) calls factorial(2) with a pending multiplication by 3.
   - **Why:** The function cannot finish until the smaller result arrives. The pending work is stored on the call stack rather than lost.
2. **Move:** factorial(2) calls factorial(1), which calls factorial(0). The base case returns 1.
   - **Why:** Each call reduces n by one, so the chain reaches zero. The base case gives the first concrete value the unwind can use.
3. **Move:** Unwind: factorial(1) returns 1, factorial(2) returns 2, factorial(3) returns 6.
   - **Why:** Each pending multiplication is applied as its call resumes. The final result is the product of every integer from 1 to 3.

**Answer:** factorial(3) returns 6; the intermediate returns are 1, 1, 2 and 6.

### w2: A recursive directory walk visits a folder, then each child folder. Explain why it stops and why a very deep tree can still fail.

1. **Move:** The base case is a folder with no child folders: it returns after visiting its files.
   - **Why:** A leaf has no smaller directory to recurse into, so that branch finishes and returns to its parent.
2. **Move:** Every recursive call moves one level down the tree, and a finite tree has finite depth.
   - **Why:** The input is structurally smaller at each call. That is the condition that guarantees the base case is eventually reached.
3. **Move:** A pathologically deep tree can still exhaust the call stack before reaching a leaf.
   - **Why:** Termination and resource use are separate. The recursion may be logically finite and still need more frames than the runtime allows.

**Answer:** It stops at leaf folders; a deep tree can overflow the stack because each level keeps a pending frame.

## Misconceptions taught

### m1

- **Belief:** A recursive function is just a function that calls itself, so any self-call is recursion.
- **Why it fails:** A self-call without a reachable base case or without reducing the problem is infinite recursion, not a usable recursive definition. The structure needs a smaller instance and a stopping case; the self-call alone is only the mechanism.
- **Correction:** Check two things before calling it recursion: every path must move toward a base case, and the base case must return without another call. Then verify the depth is acceptable for the input.
- **Contrast:** wrong: def count(n): return count(n + 1) · right: def count(n): return 0 if n == 0 else 1 + count(n - 1)

### m2

- **Belief:** Recursion is always slower and should always be replaced by a loop.
- **Why it fails:** Recursion has call overhead and stack memory, so it can be slower for a simple linear repetition. But a recursive tree traversal can be clearer and less error-prone than an explicit stack, and the depth may be small. The costs depend on the shape of the data and the language.
- **Correction:** Compare the depth, the readability and the memory. Use iteration for a long linear repetition; use recursion when the data is naturally nested and the depth is bounded.
- **Contrast:** wrong: Never use recursion; a loop is always better. · right: Use a loop for a million-step count; use recursion for a shallow tree whose structure mirrors the call.

## Guided practice

### p1

- **Prompt:** What is the base case of a recursive sum of a list?
- **Hint:** What is the sum of no items?
- **Answer:** The empty list has sum 0; that case returns without another call.
- **Feedback:** correct: You chose the smallest instance with a known answer. · incorrect: The base case is the empty list, whose sum is zero. A one-item list can also be a base, but the empty list is the natural boundary.

### p2

- **Prompt:** Why does factorial(-1) need an explicit guard?
- **Hint:** Subtracting one from a negative number moves away from zero, not toward it.
- **Answer:** Without a guard, n − 1 becomes more negative and never reaches the base case, so the calls continue until the stack overflows.
- **Feedback:** correct: You checked that the input moves toward the base case, not only that a base case exists. · incorrect: The base case is n = 0, but −1 steps to −2, −3 and so on. The guard refuses an input that cannot reach the base case.

### p3

- **Prompt:** A file system may nest 10,000 folders deep. Would you use recursion or an explicit stack, and why?
- **Hint:** Each recursive call keeps a frame until its children finish.
- **Answer:** Use an explicit stack or an iterative walk. The logical recursion is finite, but 10,000 pending frames may exceed the runtime's stack; an explicit structure puts the depth in heap memory and can be bounded.
- **Feedback:** correct: You separated logical termination from the runtime's stack limit. · incorrect: A finite tree can still be too deep for the call stack. An explicit stack makes the depth a data structure you can monitor rather than a runtime failure.

## Assessment

### a1 — `short-answer`

- **Prompt:** Trace factorial(4) from the first call to the base case and back. Record each pending multiplication, the value returned at each level, and the final result.
- **Model answer:** factorial(4) calls factorial(3) with pending 4 × ?; factorial(3) calls factorial(2) with pending 3 × ?; factorial(2) calls factorial(1) with pending 2 × ?; factorial(1) calls factorial(0) with pending 1 × ?; factorial(0) returns 1. The unwind is 1 × 1 = 1, 2 × 1 = 2, 3 × 2 = 6, 4 × 6 = 24. The final result is 24.
- **Marking criteria:** Records the descent to factorial(0) and the pending multiplication at each level. · Unwinds in the correct order: 1, 1, 2, 6, 24. · States that the final result is 24, not merely the last intermediate value.

### a2 — `short-answer`

- **Prompt:** What part of a recursive function stops the chain of calls?
- **Model answer:** base case
- **Marking criteria:** Names the case that returns without another recursive call. · Recognises that every path must reach it.
- **Accepted answers:** base case · the base case · stopping case

### a3 — `code`

- **Prompt:** Complete the recursive factorial function. It must return 1 for n = 0, multiply n by the factorial of n − 1 for positive n, and refuse a negative input with ValueError.
- **Model answer:** Check for a negative input first, return 1 at zero, otherwise return n multiplied by the recursive call on n minus one so each level moves toward the base case.
- **Marking criteria:** Includes a reachable base case and a recursive step that reduces n. · Refuses negative input instead of recursing away from zero.
- **Code exercise:** 1 tests

### a4 — `short-answer`

- **Prompt:** A program must process 2,000,000 log lines one after another. Would you use recursion or iteration? Justify the choice using stack depth, memory and readability.
- **Model answer:** Use iteration. A recursive call for every line would create up to 2,000,000 pending frames, which can exhaust the call stack; a loop keeps one frame and constant stack space. The data is a flat sequence, so recursion adds no structural clarity here. Recursion would be reasonable only for a naturally nested structure with bounded depth.
- **Marking criteria:** Chooses iteration for the long linear sequence. · Explains stack depth or memory as the reason, not simply that loops are faster. · Contrasts this with a nested or bounded-depth problem where recursion could be clearer.

## Transfer

### t1

- **Prompt:** A parser reads nested brackets such as “(a + (b × c))”. Explain why recursion fits the structure, what the base case is, and one input that would make the recursion unsafe without a depth limit.
- **Why it transfers:** The lesson uses factorial and a directory tree. A parser adds grammar and adversarial input, so the learner must identify the nested substructure and a depth guard rather than repeat a numeric example.
- **Answer:** A bracketed expression contains a smaller expression, so parsing the inside is the same problem on a smaller input; a token or a parenthesised group with no nested brackets is the base case. An attacker can send thousands of opening brackets, creating a deep chain of pending calls; a depth limit or an explicit stack prevents a stack overflow.
- **Marking:** Identifies the nested subexpression as the smaller instance of the same problem. · Names a base case that returns without another parse call. · Explains that adversarial nesting can exhaust the call stack without a depth limit.

## Retrieval

- **x1 (next-day):** What does a base case return? — answer: The known answer for the smallest instance, without making another recursive call.
- **x2 (week-later):** What does the call stack store during recursion? — answer: The active calls and the point each must return to, including pending work such as a multiplication still to be applied.
- **x3 (month-later):** Give one reason to prefer iteration over recursion. — answer: A long linear repetition would create many pending frames; a loop uses constant stack space and avoids call overhead.

## Summary

- A recursive function solves a smaller instance of the same problem and combines the returned result.
- A reachable base case stops the calls; the call stack holds the unfinished work until each call returns.
- Depth is a resource: a logically finite recursion can still overflow the stack.
- Use iteration for long linear repetition and recursion when the data is naturally nested and shallow enough.

## Accessibility alternatives

- **screen-reader:** Every expression, table and trace is also stated in words, so a reader who cannot see the layout still hears what each part represents.
- **motor:** Answers are typed into ordinary fields or selected with standard buttons; no dragging, drawing or timed pointer movement is required.
- **dyslexia:** Working is split into short labelled lines, and a new term is defined where it first appears rather than in a separate glossary.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- curriculum-citation: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

