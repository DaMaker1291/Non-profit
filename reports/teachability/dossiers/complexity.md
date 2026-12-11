# Computational thinking & Big-O (`complexity`)

- Subject: **computing**
- Genome stage: **3**
- Genome prereqs: `algorithms-sort`, `functions-code`
- Curriculum: A-level Computer Science, computational thinking and algorithm efficiency
- Declared level: Key Stage 5
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 483
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Classify a simple algorithm as O(1), O(log n), O(n), O(n log n) or O(n²) from the way its work grows.**
   - Evidence of success: Given a loop, a nested loop and a halving loop, the learner assigns the correct class and explains the operation count for n = 8.
2. **Use decomposition and abstraction to describe a problem before choosing an algorithm, naming what detail is deliberately hidden.**
   - Evidence of success: For a route-planning problem, the learner separates map data, graph model and search, and says which real-world detail the graph omits.
3. **Compare two algorithms at a stated input size and choose one using growth, memory and the largest input the system must survive.**
   - Evidence of success: The learner rejects an O(n²) approach for a million records and states the measured or estimated operation count that supports the choice.

## Declared prior knowledge and check

Concept ids: `algorithms-sort`, `functions-code`

- **d1:** Why is merge sort O(n log n) rather than O(n²)?
  - Expected answer: It splits the input into log n levels and merges all n items once per level, so the work is about n multiplied by log n.
  - Targets: algorithms-sort
- **d2:** What does a function's return value allow a caller to do?
  - Expected answer: It lets the caller use the result without knowing the function's internal steps, which is the basis of abstraction and decomposition.
  - Targets: functions-code

## Introduction

**Hook:** Two programs both find a name in a sorted list. The first checks every name from the top; the second opens the middle, decides which half cannot contain the name, and repeats. On ten names the difference is a few checks. On a billion names the first program may run for hours while the second needs about thirty comparisons. Same problem, different growth.

**Why it matters:** Complexity is not notation to memorise; it is a way of asking what happens when the input becomes real. A nested loop is easy to write and can be perfectly correct, yet unusable on a large data set. The lesson therefore counts operations on small inputs, fits the count to a growth class, and then uses that class to make an engineering decision. Abstraction and decomposition are included because the choice of model often decides the cost before a line of code is written.

## Explanation

### Decompose the problem before optimising the loop

Decomposition splits a problem into parts that can be solved and checked separately: read the map, build a graph, find a route, render the route. Abstraction chooses what each part must expose and what it may hide. The graph needs junctions and travel times; it does not need the colour of the buildings. A good abstraction keeps the decisions that affect the answer and discards the rest, which also keeps the data small enough to process.

Optimising before decomposing often produces a fast version of the wrong model. If the graph stores every possible pair of junctions, the memory cost is quadratic before any search begins. If it stores only neighbours, the same route can be found with a smaller structure. The data model is part of the algorithm's cost, not a separate storage detail.

### Count the work, then keep the fastest-growing term

Big-O is a statement about an upper bound on growth, not a count of seconds. O(1) means the work stays bounded as n grows; O(n) means it grows at most proportionally to n; O(log n) means it grows at most with the logarithm of n. Constants and smaller terms are discarded because the comparison is about large inputs. This is A-level notation: before using it, read O(f(n)) as “the work grows no faster than a constant multiple of f(n) for large n”.

A single statement is O(1): its cost does not depend on n. One pass through n items is O(n). A loop that halves n until it reaches one is O(log n), because the number of halvings is the logarithm. A loop inside a loop that both run n times is O(n²), because the inner work is repeated n times for each of n outer steps. These are counts of dominant operations, not seconds.

When an algorithm does n work at each of log n levels, the product is O(n log n). When a function does an O(n) pass and then an O(n²) pass, the quadratic term dominates as n grows, so the whole is O(n²). Constants and smaller terms still matter at small n; they are discarded only to describe the growth shape at large n.

### The input range decides which class is acceptable

An O(n²) algorithm on 100 items is 10,000 operations, which may be instant. On 1,000,000 items it is 1,000,000,000,000, which is not. The same code can be acceptable in a classroom exercise and unusable in production. The engineering question is not “which is fastest?” in the abstract but “what is the largest input, how often does it run, and what latency does the user tolerate?”.

Memory has the same shape. An algorithm that stores every pair is O(n²) in space even if its time is linear. A cache can turn repeated work into O(1) lookups while consuming memory that another process needs. A complexity claim should therefore name the resource and the input, not only a letter. “O(n) time and O(1) extra space” is a more useful sentence than “efficient”.

## Representations

### r1 — `computing.code`

The counter makes the growth visible. The nested loop performs n × n inner steps; the binary search instead halves the remaining interval each time.

```text
def pair_count(n):
    operations = 0
    for i in range(n):
        for j in range(n):
            operations += 1
    return operations

def halving_steps(n):
    steps = 0
    while n > 1:
        n = n // 2
        steps += 1
    return steps

print(pair_count(4), halving_steps(16))
```

Caption: The first function returns 16 for n = 4, which is n². The second returns 4 for n = 16, which is log₂ 16. The code shapes are the complexity classes.

### r2 — `computing.trace`

The trace records the remaining interval in a binary search. Each comparison removes half the candidates, so the number of rows is logarithmic in the list size.

```text
search 23 in [2, 5, 8, 12, 16, 23, 38, 56]
step 1: mid = 12, 23 > 12 -> keep [16, 23, 38, 56]
step 2: mid = 38, 23 < 38 -> keep [16, 23]
step 3: mid = 23 -> found
comparisons = 3; list size = 8; log2(8) = 3
```

Caption: The interval halves at every step. This target needs three comparisons; the worst case for eight items is four, because the final one-item interval still needs a probe. Both counts grow logarithmically.

### r3 — `computing.test`

These assertions pin the operation counts rather than a runtime. They would still pass on a slower machine, which is the point of measuring growth instead of seconds.

```text
assert pair_count(4) == 16
assert pair_count(10) == 100
assert halving_steps(16) == 4
assert halving_steps(1024) == 10
assert halving_steps(1) == 0
```

Caption: The pair count quadruples when n doubles, while the halving count increases by one. The tests demonstrate the two growth curves without timing anything.

## Worked examples

### w1: Classify a linear search through 8 items and count its worst-case comparisons.

1. **Move:** The search checks one item per step until it finds the target, so the work grows with n.
   - **Why:** There is one comparison per item in the worst case, which is a single pass rather than a nested or halving structure.
2. **Move:** For 8 items the worst case is 8 comparisons, so the class is O(n).
   - **Why:** The count is proportional to the input size. Doubling the list doubles the worst-case checks, which is the defining behaviour of linear growth.

**Answer:** O(n), with 8 comparisons in the worst case for 8 items.

### w2: Classify a binary search through 8 sorted items and count its worst-case comparisons.

1. **Move:** Each comparison halves the remaining interval: 8, then 4, then 2, then 1.
   - **Why:** The search discards the half that cannot contain the target because the list is ordered. The number of halvings is logarithmic.
2. **Move:** For 8 items the worst case is 4 comparisons, so the class is O(log n).
   - **Why:** The interval sizes are 8, 4, 2 and 1, so four probes may be needed. log₂ 8 = 3 counts the halvings, but the final one-item interval still needs a comparison. The count grows by one when the list doubles, not by a factor of two.

**Answer:** O(log n), with 4 comparisons in the worst case for 8 items.

### w3: A program has one O(n) pass followed by a nested O(n²) pass. What is the overall class?

1. **Move:** Write the total as n + n² dominant operations.
   - **Why:** The two parts run one after the other, so their costs add rather than multiply.
2. **Move:** For large n, n² dominates n, so keep n² and discard the linear term.
   - **Why:** At n = 1,000, the quadratic term is 1,000,000 while the linear term is 1,000; the smaller term does not change the growth shape.

**Answer:** O(n²).

## Misconceptions taught

### m1

- **Belief:** O(n²) means the program performs exactly n² operations.
- **Why it fails:** Big-O is an upper bound on growth, and it discards constants and smaller terms. A nested loop might perform n²/2 comparisons, or 3n² + 7n operations, and still be O(n²). The notation describes the shape as n grows, not an exact instruction count.
- **Correction:** Use Big-O to compare growth classes, then count or measure the actual operations when constants matter. State the input size and the operation you counted.
- **Contrast:** wrong: The loop is O(n²), so it runs in exactly 100 steps for n = 10. · right: The loop grows quadratically; its exact count for n = 10 depends on the constants and comparisons.

### m2

- **Belief:** A faster computer makes an exponential algorithm practical.
- **Why it fails:** Exponential growth outruns hardware improvements. Doubling the processor speed adds one to the largest n a 2ⁿ algorithm can finish; it does not change the shape. Going from n = 30 to n = 31 doubles the work, while a linear algorithm barely notices.
- **Correction:** Change the algorithm or the model, not only the hardware. If the input can grow without bound, an exponential approach needs a different strategy such as approximation, pruning or a polynomial-time reformulation.
- **Contrast:** wrong: Buy a faster server and the exponential search will scale. · right: A faster server shifts the boundary by one input size; the exponential growth still dominates.

## Guided practice

### p1

- **Prompt:** What is the complexity of a loop that halves n until it reaches 1?
- **Hint:** Count how many times you can divide 16 by 2 before reaching 1.
- **Answer:** O(log n), because the number of halvings is logarithmic in n.
- **Feedback:** correct: You connected repeated halving to the logarithm rather than to a single pass. · incorrect: The loop does not visit every item; it removes half the remaining candidates each time, which is logarithmic growth.

### p2

- **Prompt:** A nested loop runs n times inside n times. What is its complexity, and what happens when n doubles?
- **Hint:** Multiply the outer repetitions by the inner repetitions, then compare n and 2n.
- **Answer:** O(n²); doubling n roughly quadruples the inner work.
- **Feedback:** correct: You multiplied the loops and translated the square into a fourfold increase. · incorrect: The inner loop runs in full for every outer step, so the total is n × n. Doubling n therefore multiplies the work by about four.

### p3

- **Prompt:** Name one detail a graph model of a bus network can hide, and one detail it must keep to answer a journey-time query.
- **Hint:** Think about what changes the answer versus what only makes the map look realistic.
- **Answer:** It can hide building colours, road names and bus liveries. It must keep stops, connections and travel times (or frequencies) because those change the journey time.
- **Feedback:** correct: You separated decorative detail from the information that changes the computed answer. · incorrect: An abstraction may discard appearance, but it must keep the entities and costs the question depends on: stops, links and travel times.

## Assessment

### a1 — `short-answer`

- **Prompt:** An algorithm compares each of n records with every other record once. What complexity class describes the number of comparisons, and what happens to that count when n doubles?
- **Model answer:** The count is about n²/2 comparisons, so the class is O(n²). When n doubles, (2n)² = 4n², so the comparison count roughly quadruples.
- **Marking criteria:** Names O(n²) or quadratic growth. · Explains that doubling n roughly quadruples the work, not merely doubles it.

### a2 — `short-answer`

- **Prompt:** A route planner uses a graph of junctions connected by roads. Name one real-world detail the graph can abstract away and one detail it must keep to answer a fastest-journey query. Explain why each choice is appropriate.
- **Model answer:** It can hide building colours, road names, speed-camera locations or the shape of every bend because those do not change the fastest travel time. It must keep the junctions, the connecting roads and the travel time or distance along each road, because a change to a connection or its cost can change the fastest route. The abstraction keeps exactly the entities and costs the query depends on.
- **Marking criteria:** Names a detail that can be hidden because it does not affect the answer. · Names junctions, connections or travel costs as information that must be kept. · Explains the choice by what the query needs, not by realism alone.

### a3 — `short-answer`

- **Prompt:** A system must search 2,000,000 sorted records many times per second. Compare a linear scan with a binary search, state their growth classes, and choose one with a justification that uses the input size.
- **Model answer:** A linear scan checks up to 2,000,000 records, so its worst case is O(n); at this input size it is far too slow for many searches per second. A binary search halves the remaining interval each time, so it is O(log n); about 21 comparisons are enough for 2,000,000 sorted records. Choose binary search because the input is sorted and large, and the logarithmic growth keeps each lookup bounded. The linear scan would be reasonable only for a small or unsorted collection where sorting once is not worth it.
- **Marking criteria:** States O(n) for the linear scan and O(log n) for binary search. · Uses the large input size or the halving argument to justify the choice. · Names the sorted precondition for binary search rather than treating it as always available.

### a4 — `code`

- **Prompt:** Complete total_work(n) so it returns the dominant operation count for one O(n) pass followed by a nested O(n²) pass: n + n². Print the result for 3 and 10.
- **Model answer:** Return n + n * n. For n = 3 the result is 3 + 9 = 12; for n = 10 it is 10 + 100 = 110. The quadratic term dominates as n grows, so the class is O(n²).
- **Marking criteria:** Adds the linear and quadratic terms rather than multiplying them. · Prints 12 and 110 for the two stated inputs. · Connects the n² term to the resulting O(n²) class.
- **Code exercise:** 1 tests

## Transfer

### t1

- **Prompt:** A delivery company can test every possible route through 25 stops, or use a heuristic that checks nearby stops first. Explain why the exhaustive approach is impractical, which complexity idea applies, and what the heuristic gives up.
- **Why it transfers:** The lesson uses small loops and searches; the delivery problem is a different algorithmic structure with real stakes. The learner must recognise factorial or exponential growth, not force the problem into O(n²), and state the quality trade-off of a heuristic.
- **Answer:** The number of routes grows factorially, far faster than any polynomial; 25 stops already produces an astronomical search space, so exhaustive testing is impractical. A heuristic can find a good route in polynomial time but gives up the guarantee of the optimal route. The choice depends on whether “good enough quickly” is acceptable.
- **Marking:** Recognises that the route count grows faster than polynomial (factorial or exponential). · Explains why exhaustive search is impractical at the stated size. · States that the heuristic trades optimality for tractable runtime.

## Retrieval

- **x1 (next-day):** What does O(1) mean? — answer: The work does not grow with the input size; the operation takes a bounded number of steps regardless of n.
- **x2 (week-later):** Why does a single pass followed by a nested loop have complexity O(n²)? — answer: The costs add as n + n², and the quadratic term dominates as n grows, so the smaller term is discarded.
- **x3 (month-later):** Name one cost that Big-O time complexity does not describe. — answer: Memory or space usage; an algorithm can be fast in time and still need quadratic extra storage.

## Summary

- Decomposition splits a problem into parts; abstraction chooses the detail each part must expose.
- Count the dominant operations, then keep the fastest-growing term to describe the complexity class.
- Halving gives O(log n), a pass gives O(n), nested passes give O(n²), and n work at log n levels gives O(n log n).
- The acceptable class depends on the largest input, the available memory and the latency the user can tolerate.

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

