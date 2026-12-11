# Sorting algorithms (`algorithms-sort`)

- Subject: **computing**
- Genome stage: **2**
- Genome prereqs: `algorithms-search`
- Curriculum: GCSE Computer Science, algorithms and sorting
- Declared level: Key Stage 4
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 423
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Trace a bubble sort and a merge sort on a small list, recording the list after each pass or merge.**
   - Evidence of success: Given [4, 2, 3, 1], the learner writes the list after the first bubble pass and shows the two sorted halves and merged result for merge sort.
2. **Explain why bubble sort is O(n²) while merge sort is O(n log n), using the number of comparisons rather than a stopwatch.**
   - Evidence of success: The learner counts the comparisons on a list of size 4 and explains how the counts grow as the list doubles.
3. **Choose a sorting algorithm for a stated situation and justify the choice using input size, memory and stability.**
   - Evidence of success: The learner chooses merge sort for a million records because the growth is n log n, and explains the extra memory the merge needs.

## Declared prior knowledge and check

Concept ids: `algorithms-search`

- **d1:** What does a linear search do, and what is its worst-case number of checks for n items?
  - Expected answer: It checks items one at a time until it finds the target; in the worst case it checks all n items, so the cost grows linearly.
  - Targets: algorithms-search
- **d2:** Why can a binary search discard half the list at each step?
  - Expected answer: Because the list is sorted, the target must lie on one side of the middle item; the other half cannot contain it and can be discarded.
  - Targets: algorithms-search

## Introduction

**Hook:** A teacher has a pile of 30 exam papers to put in order. Bubble sort compares neighbouring papers and swaps them until the pile is ordered; merge sort splits the pile into single papers and repeatedly merges sorted piles. Both finish, and on 30 papers the difference is small. On three million records the difference is the difference between a usable system and one that never returns.

**Why it matters:** Sorting is the clearest place to learn that an algorithm is a process with a cost curve. A program that works on a test list can still be unusable on real data. Bubble sort is worth reading because its invariant is visible; merge sort is worth reading because its divide-and-conquer shape recurs in searching, compression and databases. Comparing them by operation counts, not by seconds on one machine, is the habit this lesson builds.

## Explanation

### Bubble sort moves the largest remaining item to the end

One bubble pass compares each neighbouring pair from left to right and swaps when the left item is larger. After the pass, the largest item has moved to the last position, because every comparison pushes it one place right. The next pass can stop one position earlier: the end is already in its final place. The invariant is “the tail is sorted and contains the largest items”, and each pass extends that tail by one.

The simple version always makes n − 1 passes. A useful optimisation stops early when a pass makes no swaps, because no swaps means every neighbour is already in order. That does not change the worst case, which is a reversed list, but it changes the best case to one pass. The algorithm is stable when equal items are never swapped, which matters when records have a second key such as a name.

### Merge sort splits until the pieces are trivial, then merges

Merge sort divides the list in half, sorts each half recursively, and merges the two sorted halves by repeatedly taking the smaller front item. A one-item list is already sorted, so the recursion stops there. The merge is where the ordering is established: at each step, the smallest remaining item must be one of the two fronts, so comparing those two fronts is enough.

The recursion has log₂ n levels because each split halves the problem. Every level merges all n items once, so the total work is about n log n comparisons. The cost is extra memory: the merge needs a second array for the combined result unless the implementation is unusually careful. That trade-off is why an in-place sort may be preferred when memory is tight even though its worst-case comparisons are worse.

### Big-O describes growth, not a stopwatch

Doubling a bubble-sorted input roughly quadruples the comparisons, because the nested passes scale with n × n. Doubling a merge-sorted input does not quadruple the work: n log n grows by a factor of about 2(1 + 1/log₂ n), which approaches 2 for large n but is higher at small sizes. Big-O keeps the fastest-growing term and discards constants, so it answers “what happens when the input gets much larger?” rather than “which program wins on this laptop today?”.

A small input can favour the simpler algorithm: bubble sort has low overhead and may beat merge sort on ten items. That is not a contradiction. Complexity describes the shape of growth; constants and memory decide the crossover. The engineering question is therefore two-part: what is the largest input this system must survive, and which cost — time, memory or stability — is the binding constraint?

## Representations

### r1 — `computing.code`

This is a complete bubble sort with the early-exit flag. The swapped flag is the evidence that the list is already ordered; without it the loop would keep making passes that cannot change anything.

```text
def bubble_sort(values):
    items = list(values)
    for end in range(len(items) - 1, 0, -1):
        swapped = False
        for i in range(end):
            if items[i] > items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        if not swapped:
            break
    return items

print(bubble_sort([4, 2, 3, 1]))
```

Caption: The outer loop shrinks the unsorted region from the right. The inner loop performs one pass, and the flag turns “no swaps” into an early stop.

### r2 — `computing.trace`

The trace records the list after each pass. The vertical bar marks the sorted tail, so the shrinking region is visible rather than remembered.

```text
start:        [4, 2, 3, 1]
pass 1:       [2, 3, 1 | 4]
pass 2:       [2, 1 | 3, 4]
pass 3:       [1 | 2, 3, 4]
comparisons:   3 + 2 + 1 = 6
```

Caption: Each pass places one more item in the sorted tail. The comparison count for this four-item list is six, which is n(n − 1)/2 for n = 4.

### r3 — `computing.test`

The tests cover the empty list, a reversed list and duplicates. The duplicate case is the one that catches an unstable swap or a merge that drops an equal item.

```text
assert bubble_sort([]) == []
assert bubble_sort([3, 2, 1]) == [1, 2, 3]
assert bubble_sort([2, 2, 1]) == [1, 2, 2]
assert bubble_sort([1, 2, 3, 4]) == [1, 2, 3, 4]
```

Caption: The already-sorted case checks the early exit, while the duplicate case checks that equal values survive the merge or swap unchanged.

## Worked examples

### w1: Trace one bubble-sort pass over [4, 2, 3, 1] and state the list at the end of the pass.

1. **Move:** Compare 4 and 2: 4 is larger, so swap. The list becomes [2, 4, 3, 1].
   - **Why:** Bubble sort compares neighbours and puts the larger one on the right, so the largest value travels toward the end of the pass.
2. **Move:** Compare 4 and 3: swap, giving [2, 3, 4, 1]. Then compare 4 and 1: swap, giving [2, 3, 1, 4].
   - **Why:** The same neighbour rule is applied across the pass. The 4 keeps moving right until it meets the end, which is why one pass is enough to place the maximum.
3. **Move:** The pass ends at [2, 3, 1, 4]; the 4 is now in its final position and the next pass can stop before it.
   - **Why:** The sorted tail is the invariant. The next pass only needs to sort the first three items because the largest item cannot move again.

**Answer:** [2, 3, 1, 4] after one pass, with 4 fixed at the end.

### w2: Merge [1, 3, 5] and [2, 4, 6], showing which front item is chosen at each step.

1. **Move:** Compare the fronts 1 and 2: choose 1. Compare 3 and 2: choose 2. The merged prefix is [1, 2].
   - **Why:** Each front is the smallest remaining item in its own sorted list, so the smaller front is the smallest item overall.
2. **Move:** Compare 3 and 4: choose 3. Compare 5 and 4: choose 4. The prefix is now [1, 2, 3, 4].
   - **Why:** The merge never needs to look deeper than the two fronts. That is why merging two sorted lists costs only a linear pass.
3. **Move:** Compare 5 and 6: choose 5, then append the remaining 6. The merged list is [1, 2, 3, 4, 5, 6].
   - **Why:** When one list is exhausted, the rest of the other is already sorted and can be copied without further comparisons.

**Answer:** [1, 2, 3, 4, 5, 6].

## Misconceptions taught

### m1

- **Belief:** Merge sort is always faster, so bubble sort should never be used.
- **Why it fails:** On a tiny list, merge sort's splitting, recursion and extra array can cost more than a few neighbour comparisons. Bubble sort is also easier to verify and can be stable with no extra memory. The right choice depends on input size, memory and whether stability matters, not on a slogan.
- **Correction:** Compare the growth first, then the constants and memory for the actual input range. A simple sort is defensible for a handful of items; it is indefensible for a million records.
- **Contrast:** wrong: Merge sort is O(n log n), so it wins everywhere. · right: Merge sort wins as n grows, but a small in-place sort can win on a short list with tight memory.

### m2

- **Belief:** Big-O tells you exactly how many seconds an algorithm will take.
- **Why it fails:** Big-O discards constant factors and lower-order terms. Two O(n log n) programs can differ by a large constant because of memory access, language or implementation. It describes the growth shape as n becomes large, not a runtime on one machine.
- **Correction:** Use Big-O to reject algorithms that cannot scale, then benchmark the realistic input sizes and implementations. Report the machine and the input, not only the class.
- **Contrast:** wrong: This sort is O(n log n), so it will take 2 seconds. · right: This sort grows as n log n; measure it on the target machine and input size.

## Guided practice

### p1

- **Prompt:** How many comparisons does one full bubble pass make on a list of 5 items?
- **Hint:** A pass compares each adjacent pair once, from the first pair to the last pair.
- **Answer:** Four comparisons: (1,2), (2,3), (3,4) and (4,5).
- **Feedback:** correct: You counted adjacent pairs rather than items; n items have n − 1 gaps. · incorrect: A pass compares neighbours, so five items have four adjacent pairs. The number of passes is a separate question.

### p2

- **Prompt:** After the first bubble pass on [5, 1, 4, 2], what is the list?
- **Hint:** Move left to right, swapping whenever the left value is larger.
- **Answer:** [1, 4, 2, 5], because 5 travels to the end.
- **Feedback:** correct: You applied the neighbour rule across the whole pass and fixed the maximum at the end. · incorrect: The 5 must be compared with every later item and swapped each time, so it ends in the last position. The other items keep their relative order until a swap moves them.

### p3

- **Prompt:** A list of 1,000,000 records must be sorted, and memory is tight. Which cost matters most when choosing between bubble sort and merge sort?
- **Hint:** One algorithm needs an extra array proportional to the input; the other is in place but grows quadratically.
- **Answer:** Bubble sort's quadratic comparisons make it unusable at that size; merge sort needs extra memory but scales as n log n. A memory-tight system might choose an in-place n log n sort such as heapsort rather than either extreme.
- **Feedback:** correct: You treated memory and time as separate constraints and rejected the false choice between only two algorithms. · incorrect: At a million records, bubble sort's n² comparisons dominate. Merge sort is the scalable choice but its extra array is a real cost, so an in-place n log n alternative may be the engineering answer.

## Assessment

### a1 — `short-answer`

- **Prompt:** How many comparisons does bubble sort make in total on the list [3, 1, 2] with early exit enabled?
- **Model answer:** 3
- **Marking criteria:** Counts two comparisons in the first pass and one in the second. · Recognises that the third pass would make no swaps and stops.
- **Accepted answers:** 3 · three

### a2 — `short-answer`

- **Prompt:** After the first pass of bubble sort on [5, 1, 4, 2], which value is fixed at the end?
- **Model answer:** 5
- **Marking criteria:** Follows the largest value as it is swapped right across the pass. · Distinguishes the fixed maximum from the unsorted prefix.
- **Accepted answers:** 5 · five

### a3 — `code`

- **Prompt:** Repair the bubble sort so it returns a new list in ascending order and leaves the caller's list unchanged. Keep the function pure: do not mutate the input list. The test checks the sorted output and the unchanged original.
- **Model answer:** Copy the input first, then compare each adjacent pair inside a shrinking outer loop and swap when the left value is larger. Return the copy, so the caller's list is untouched. An early exit is a separate improvement, assessed in a7.
- **Marking criteria:** Copies the input, so the caller's list is unchanged. · Uses a nested pass with the correct neighbour comparison and swaps out-of-order pairs. · Returns the sorted copy rather than the original list.
- **Code exercise:** 1 tests

### a7 — `short-answer`

- **Prompt:** A bubble sort with an early-exit flag sorts the already-sorted list [1, 2, 3, 4]. How many passes and comparisons does it make, and why does it stop? Contrast this with the same algorithm without the flag.
- **Model answer:** It makes one pass: it compares 1 with 2, 2 with 3, and 3 with 4, which is three comparisons. No swap occurs, so the flag records that the pass was clean and the algorithm stops. Without the early exit it would make three passes and six comparisons even though the list was already sorted.
- **Marking criteria:** States one pass and three comparisons. · Explains that a clean pass with no swaps triggers the early exit. · Contrasts this with three passes and six comparisons without the flag.

### a4 — `short-answer`

- **Prompt:** Trace merge sort on [3, 1, 4, 2]. Show the two halves after splitting, the sorted halves, and the comparisons that produce the final merged list.
- **Model answer:** Split into [3, 1] and [4, 2]. Split again into [3], [1], [4], [2]. Merge [3] and [1] by comparing fronts: choose 1, then 3, giving [1, 3]. Merge [4] and [2]: choose 2, then 4, giving [2, 4]. Merge [1, 3] and [2, 4]: compare 1 and 2, choose 1; compare 3 and 2, choose 2; compare 3 and 4, choose 3; append 4. Result [1, 2, 3, 4].
- **Marking criteria:** Shows the halves [3, 1] and [4, 2] and their one-item splits. · Produces the sorted halves [1, 3] and [2, 4]. · Merges by comparing the two fronts and gives [1, 2, 3, 4].

### a5 — `short-answer`

- **Prompt:** Bubble sort's worst case is 6 comparisons on 4 items and 28 on 8 items with no early exit. Merge sort's worst case is 5 comparisons on 4 items and 17 on 8. Explain why doubling the input roughly quadruples bubble sort's work but does not quadruple merge sort's work. Use the counts and the growth classes.
- **Model answer:** Bubble sort's comparisons grow as n(n − 1)/2, which is O(n²). Doubling n replaces n with 2n, so the count is multiplied by about 4: 6 to 28 is about 4.7 times, close to the quadratic factor of 4. Merge sort's work is about n log₂ n. Doubling n doubles n and adds one level, so the factor is 2(1 + 1/log₂ n), which is less than 4 for these sizes: 5 to 17 is 3.4 times. The factor approaches 2 for very large n, but at n = 4 the logarithm is small, so the observed factor is higher. The different growth shapes, not a stopwatch, explain the gap.
- **Marking criteria:** Identifies bubble sort's quadratic growth and the factor-of-four effect of doubling n. · Identifies merge sort's n log n growth and explains why its factor is below 4 but above 2 at small n. · Uses the corrected comparison counts (6, 28, 5, 17) as evidence rather than claiming one algorithm is always faster.

### a6 — `short-answer`

- **Prompt:** A school sorts exam entries by surname. Entries with the same surname must keep their existing order by year group. Explain which property the sort needs, why an unstable sort could break the requirement, and name one cost of choosing a stable merge sort.
- **Model answer:** The sort must be stable: it must preserve the original relative order of records whose surname keys are equal. An unstable sort could swap two pupils with the same surname, changing their year-group order even though the surnames compare equal. A stable merge sort needs extra memory for the merge array, so it trades space for stability and predictable n log n growth.
- **Marking criteria:** Names stability and defines it as preserving the order of equal keys. · Explains how an unstable sort could reorder same-surname entries. · Names extra memory or another real cost of the stable merge sort.

## Transfer

### t1

- **Prompt:** A library must sort one million loan records by due date, and records with the same date must keep their original order. Explain which algorithm you would choose, why stability matters here, and what cost you accept.
- **Why it transfers:** The lesson traces small lists; the library changes the scale and adds a second key. The learner must connect the growth class and stability to a real requirement instead of choosing the algorithm with the friendliest name.
- **Answer:** Use a stable O(n log n) sort such as merge sort. One million records makes bubble sort's quadratic comparisons impractical, and stability preserves the original order of loans with the same due date. Accept the extra memory for the merge array unless an in-place stable sort is available and measured to fit the server.
- **Marking:** Chooses an O(n log n) algorithm and rejects bubble sort for the stated scale. · Explains stability as preserving the original order of equal keys. · Names the memory or implementation cost rather than claiming a free improvement.

## Retrieval

- **x1 (next-day):** What does one bubble-sort pass guarantee? — answer: It moves the largest remaining item to the end of the unsorted region, so that item is fixed for the next pass.
- **x2 (week-later):** Why does merge sort have log n levels? — answer: Each split halves the number of items, so the number of halvings needed to reach one-item lists is log₂ n.
- **x3 (month-later):** What does a stable sort preserve? — answer: The original relative order of items whose sort keys are equal.

## Summary

- Bubble sort repeatedly swaps neighbours; each pass fixes the largest remaining item at the end.
- Merge sort splits to one-item lists and merges sorted fronts, costing about n log n comparisons and extra memory.
- Big-O describes the growth of work as input size increases, not the runtime on one machine.
- Stability and memory can decide an algorithm choice even when two algorithms share a complexity class.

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

