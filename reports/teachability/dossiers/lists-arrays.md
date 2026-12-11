# Lists & arrays (`lists-arrays`)

- Subject: **computing**
- Genome stage: **1**
- Genome prereqs: `variables`, `loops`
- Curriculum: GCSE Computer Science, programming: lists, zero-based indexing, iteration, list methods and fixed-size arrays
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 589
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Access and update items in a Python list by index, and predict the IndexError caused by reading past the end.**
   - Evidence of success: The learner states that a three-item list has indices 0, 1 and 2, updates an item by its index, and explains why index 3 raises IndexError.
2. **Traverse a list to calculate a total or select items, using the length correctly rather than treating it as the last index.**
   - Evidence of success: The learner writes a loop that visits every item once and prints 311 for the scores used in the lesson, not 239 from a loop that starts at index 1.
3. **Choose between a Python list and a fixed-size array, and use append when the collection must grow.**
   - Evidence of success: The learner explains that a list can change size and that append adds at the end, while an array has a fixed size and a declared element type.

## Declared prior knowledge and check

Concept ids: `variables`, `loops`

- **d1:** What is the value of total after this program runs?
total = 0
total = total + 7
  - Expected answer: Seven. The assignment reads the old value, adds seven and stores the result back under the same name.
  - Targets: variables
- **d2:** How many times does the body of for n in range(3): run?
  - Expected answer: Three times, with n equal to 0, 1 and 2. The upper bound is excluded, so range(3) does not produce a 3.
  - Targets: loops

## Introduction

**Hook:** A teacher marks a stack of tests. Each score belongs to one learner, the order matters, and the same operation is applied to every score. Writing a separate variable for each paper would not survive a class of thirty, let alone a school. A list gives the whole collection one name and gives every item a numbered position.

**Why it matters:** A Python list is an ordered collection. The position of an item is its index, and Python counts the first position as 0. That single convention explains both the first item and the last-valid index. A list can grow with append and shrink with remove, while an array is usually a fixed-size collection whose length is decided when it is created. The difference matters: a list is convenient when the number of items changes, while a fixed array makes the size a promise the program can rely on. This lesson uses the index as a position, not as a count, then builds traversal and aggregation on that distinction.

## Explanation

### An index is a position, and the first position is zero

In a Python list, square brackets hold the items and commas separate them. scores = [72, 85, 64, 90] creates four items. The item at index 0 is 72, index 1 is 85, index 2 is 64 and index 3 is 90. The number in the brackets is an offset from the start, so the first item is zero steps from the beginning. Reading scores[1] therefore gives the second item, not the first.

The valid indices of a list of length n are 0 through n − 1. A four-item list has indices 0 to 3; index 4 is one past the end and raises IndexError. A negative index counts from the end: scores[-1] is the last item, scores[-2] the second last. Negative indices are convenient, but they do not change the rule that every position must exist. An empty list has no valid index at all, not even zero.

### Traverse the items, not the indices, when order is not the point

A for loop can visit every item directly: for score in scores: uses each value in turn, without asking the learner to manage an index. That is the clearest form when the job is to add the values, count them or find the largest. The loop body runs once per item, so a four-item list produces four iterations. The variable score is a copy of the current value, not a permanent reference to the list.

Use an index loop when the position itself matters, such as replacing every item or comparing item i with item i + 1. The safest index loop is for i in range(len(scores)): because range stops before its upper bound. Writing range(1, len(scores)) skips index 0, while range(len(scores) + 1) eventually asks for an index that does not exist. The boundary is not a detail to memorise after the fact; it follows from the length being a count and the last index being count − 1.

### Methods change the list; their return value is often None

append adds one item to the end and changes the existing list. scores.append(95) gives the list five items; it does not create a second list. The method returns None, so scores = scores.append(95) replaces the list with None and loses every score. The same pattern appears with sort and remove: the useful result is the changed collection, not the method's return value.

Index assignment replaces an item without changing the length: scores[0] = 80 changes 72 to 80. Slicing copies a section: scores[1:3] gives the items at indices 1 and 2, and the stop index is excluded. An empty slice is possible, but an out-of-range index in an assignment is not silently ignored. Read the list before and after a method call, and state which object changed.

### A list and an array make different promises

A Python list is dynamic: append and remove can change its length while the program runs, and its items can be of different types. That flexibility is useful for a queue of messages or a growing set of readings. A fixed-size array is declared with a length and usually one element type; the program cannot add a fifth item to a four-item array. The restriction can be a feature because the memory layout and the size are known in advance.

Choosing a structure is a design decision, not a spelling choice. If the program needs fast lookup by a unique label, a list forces a scan; a dictionary will be the better structure in the next lesson. If the program needs order and repeated traversal, a list is natural. If the size is known and fixed, an array makes that constraint explicit. Start from the operations the program must perform, then choose the collection that makes those operations clear.

## Representations

### r1 — `computing.code`

This program has an off-by-one error. It starts at index 1, so it adds the second, third and fourth scores but never the first. Run it, then repair the range so that every score is counted once.

```text
scores = [72, 85, 64, 90]
total = 0
for i in range(1, len(scores)):
    total = total + scores[i]
print(total)
```

Caption: The output is 239, not 311. The missing 72 is the first item, at index 0; the loop's start is the bug.

### r2 — `computing.trace`

Trace the repaired loop over the four scores. The index column is a position, while the total column is the running sum after that iteration.

```text
i = 0: scores[0] = 72, total = 72 · i = 1: scores[1] = 85, total = 157 · i = 2: scores[2] = 64, total = 221 · i = 3: scores[3] = 90, total = 311
```

Caption: Four iterations for four items. The last index is 3, one less than len(scores), which is 4.

### r3 — `computing.test`

The tests check the normal case, the first index and the boundary. The third case is deliberately invalid: it proves that the program reports an IndexError rather than silently returning a made-up value.

```text
scores[0] = 72 · scores[3] = 90 · len(scores) = 4 · scores[4] raises IndexError
```

Caption: A boundary test is not an optional extra. It is the test that distinguishes a list of length four from a list with a fifth position.

### r4 — `computing.debug`

This program is meant to add a score and keep the list, but it replaces the list with None. The append method changes the list in place and returns None, so assigning its result discards the collection.

```text
scores = [72, 85, 64]
scores = scores.append(90)
print(scores)  # None

# repair: keep the list, call the method for its effect
scores = [72, 85, 64]
scores.append(90)
print(scores)  # [72, 85, 64, 90]
```

Caption: Read a method call as an action plus a return value. Here the action is useful and the return value is not.

## Worked examples

### w1: Trace this program and state the final total:
scores = [72, 85, 64]
total = 0
for score in scores:
    total = total + score

1. **Move:** Start with total = 0 and the first item, 72.
   - **Why:** A running total must start at the identity value for addition. If it started at 72, the first score would be counted twice.
2. **Move:** After the first iteration, total = 0 + 72 = 72.
   - **Why:** The loop variable takes the value of the current item. The body runs once for each item, in list order.
3. **Move:** After the second iteration, total = 72 + 85 = 157.
   - **Why:** The old total is read before the assignment stores the new one. This is the same right-hand-side rule as an ordinary variable assignment.
4. **Move:** After the third iteration, total = 157 + 64 = 221.
   - **Why:** There are three items, so the body runs three times. The loop ends after the last item; it does not run once more to check a fourth.

**Answer:** The final total is 221. The three iterations add 72, then 85, then 64; the loop runs exactly three times.

### w2: This program should print 311 for the four scores, but it prints 239:
scores = [72, 85, 64, 90]
total = 0
for i in range(1, len(scores)):
    total = total + scores[i]
print(total)
Find the error, repair it, and explain why the repair is not simply adding one to the total.

1. **Move:** Read the range: range(1, 4) produces 1, 2 and 3.
   - **Why:** The start is included and the stop is excluded. The first index produced is 1, so index 0 is never visited.
2. **Move:** Compare the skipped score with the output: 239 = 311 − 72.
   - **Why:** The difference identifies the missing item. A numerical check localises the bug faster than rereading the loop without a hypothesis.
3. **Move:** Change the start to 0, or use for score in scores.
   - **Why:** Index 0 is the first item. Starting at 0 makes the loop cover indices 0 through 3, which is exactly the four-item list.
4. **Move:** Run the repaired program and check the output is 311.
   - **Why:** Adding 72 to 239 would hide the bug for this input but fail for any list whose first item is different. The repair must fix the traversal, not compensate for the missing value.

**Answer:** Use range(len(scores)) or iterate over scores directly. The repaired loop adds 72 + 85 + 64 + 90 = 311; starting at index 1 skipped the first item.

## Misconceptions taught

### m1

- **Belief:** The first item of a list is at index 1, because that is the first item a person counts.
- **Why it fails:** An index is an offset from the start, not an ordinal number. The first item is zero steps from the beginning, so it is at index 0. A three-item list has indices 0, 1 and 2; index 3 is the first position that does not exist.
- **Correction:** Translate between count and position explicitly. The item at position k in ordinary counting is at index k − 1 in Python, and the last valid index is length − 1.
- **Contrast:** wrong: the first of three items is items[1] · right: the first of three items is items[0], and the last is items[2]

### m2

- **Belief:** Calling append returns a new list, so you should assign it back to the variable.
- **Why it fails:** append changes the existing list in place. Its return value is None, so scores = scores.append(90) stores None and loses the list. The method has done its work, but its result is not the collection.
- **Correction:** Call the method for its effect: scores.append(90). Assign only when an operation returns a new value, such as a slice or a comprehension.
- **Contrast:** wrong: scores = scores.append(90) leaves scores as None · right: scores.append(90) leaves the same list with one more item

### m3

- **Belief:** The length of a list is also its last valid index.
- **Why it fails:** Length counts the items, while an index names a position. A four-item list has length 4 and indices 0 to 3. Using the length as an index asks for the fifth position, which raises IndexError.
- **Correction:** Keep the two facts side by side: length is the number of items; last index is length − 1. range(len(items)) stops at the last valid index because the upper bound is excluded.
- **Contrast:** wrong: for i in range(len(items) + 1) visits every item · right: for i in range(len(items)) visits every item without going past the end

## Guided practice

### p1

- **Prompt:** What is printed?
items = ["pen", "book", "bag"]
print(items[1])
print(items[-1])
print(len(items))
- **Hint:** Index 1 is the second item. A negative index counts from the end, and len returns a count.
- **Answer:** It prints book, then bag, then 3. Index 1 is the second item, index −1 is the last item, and len counts the three items.
- **Feedback:** correct: You kept the index position separate from the ordinary-language count and read the negative index from the end. · incorrect: items[1] is not the first item; index 0 is. Read the brackets as positions before translating them into first, second and last.

### p2

- **Prompt:** What is the final value of numbers?
numbers = [4, 7, 2]
numbers.append(9)
numbers[0] = 10
print(numbers)
- **Hint:** append changes the end; assignment at index 0 changes the first item. Track the length after each line.
- **Answer:** The list becomes [10, 7, 2, 9]. append adds 9 at the end, and the index assignment replaces 4 with 10.
- **Feedback:** correct: You separated the method that changes the length from the assignment that changes a value in place. · incorrect: append does not replace the first item, and the assignment at 0 does not add an item. Follow each line in order.

### p3

- **Prompt:** This program is meant to print every name, but it crashes after printing all three:
names = ["Ada", "Grace", "Lin"]
for i in range(len(names) + 1):
    print(names[i])
Explain the crash and give a repaired loop.
- **Hint:** The length is 3. Which indices exist, and what does range(4) produce?
- **Answer:** The valid indices are 0, 1 and 2. range(len(names) + 1) produces 0, 1, 2 and 3; the last iteration reads names[3], which does not exist, so Python raises IndexError. Use range(len(names)) or iterate directly over names.
- **Feedback:** correct: You identified the extra upper-bound value and repaired the range rather than catching the error and hiding it. · incorrect: The loop does not run out of names at index 2. It asks for index 3 because the range goes one beyond the length.

## Assessment

### a1 — `code`

- **Prompt:** Repair this program so it prints the number of values strictly greater than 15 in the list. It should print 3. Do not use a function; use a loop and a counter.
- **Model answer:** values = [12, 18, 9, 25, 21]
count = 0
for value in values:
    if value > 15:
        count = count + 1
print(count)
- **Marking criteria:** Traverses every value rather than stopping at the first match. · Uses a strict comparison, so a value equal to 15 is not counted. · Updates a counter rather than relying on a function return value. · Prints the final count, and the result is 3 for the given data.
- **Code exercise:** 1 tests

### a2 — `short-answer`

- **Prompt:** What is printed?
values = [3, 8, 5]
values.append(values[0])
print(values)
- **Model answer:** [3, 8, 5, 3]
- **Marking criteria:** Reads values[0] before the append operation. · Adds the copied value at the end, giving four items rather than replacing the first.
- **Accepted answers:** [3, 8, 5, 3] · [3,8,5,3]

### a3 — `short-answer`

- **Prompt:** A list has three items. Explain why items[3] raises an error, and state the last valid index.
- **Model answer:** The valid indices are 0, 1 and 2, because an index is a position starting at zero. Index 3 is one past the end of the three-item list, so Python raises IndexError. The last valid index is 2.
- **Marking criteria:** States that indexing starts at 0. · Distinguishes the length 3 from the last valid index 2. · Names IndexError or explains that the position does not exist.

### a4 — `short-answer`

- **Prompt:** What is printed?
total = 0
for n in [2, 4, 6]:
    total = total + n
print(total)
- **Model answer:** 12
- **Marking criteria:** Adds the three items in order: 2, then 6, then 12. · Prints the final total rather than the last item.
- **Accepted answers:** 12 · twelve

### a5 — `short-answer`

- **Prompt:** A weather station adds one new temperature reading each day. Would you store the readings in a Python list or a fixed-size array? Give one reason for your choice and one limitation of the other structure.
- **Model answer:** A Python list, because the station does not know in advance how many days it will record and a list can grow with append. A fixed-size array cannot grow beyond its declared length, so it would either waste space or reject a new reading; the list's flexibility is the reason to choose it here.
- **Marking criteria:** Chooses a list because the number of readings grows. · Names append or a changing length as the supporting operation. · States that a fixed-size array cannot grow, or would need a new allocation.

## Transfer

### t1

- **Prompt:** A weather station stores daily temperature readings in a list. Using a loop and a counter, not a function, count the readings strictly above 18 and print the count. State what the loop prints for an empty list, and explain why a fixed-size array would be a poor choice if the station keeps adding days.
- **Why it transfers:** The lesson counts values in a list of scores. Here the list is sensor data and the threshold is a temperature, but the same traversal and comparison are needed. The empty list is a boundary the lesson did not use, and the growing collection still requires a structure whose size can change.
- **Answer:** readings = [17, 21, 18, 25]
count = 0
for reading in readings:
    if reading > 18:
        count = count + 1
print(count)

The loop prints 2, because 21 and 25 are strictly above 18 while 17 and 18 are not. For an empty list the loop body never runs and the counter stays at 0, so it prints 0. A fixed-size array cannot grow when another day is added; a list can, so it matches the station's changing number of readings.
- **Marking:** Traverses every reading and compares it with 18 using >. · Updates a counter inside the loop and prints 2 for the given list. · States that an empty list produces 0 without indexing an item. · Explains that a list can grow while a fixed-size array cannot.

## Retrieval

- **x1 (next-day):** What are the valid indices of a list with five items? — answer: 0, 1, 2, 3 and 4. The length is 5, but the last valid index is 4.
- **x2 (week-later):** Why does scores = scores.append(90) leave scores as None? — answer: append changes the list in place and returns None. Assigning that return value replaces the list with None.
- **x3 (month-later):** When would you use an index loop instead of for item in items? — answer: Use an index loop when the position matters, such as replacing items by index or comparing an item with the next one. Use direct iteration when you only need each value.

## Summary

- A list is an ordered collection; its first index is 0, and a list of length n has valid indices 0 to n − 1.
- Iterate directly when you need the values, and use range(len(items)) when you need the positions; the upper bound is excluded.
- append and many other list methods change the list in place and return None, so do not assign their result back to the list.
- A Python list can grow and hold mixed types; a fixed-size array promises a size and usually one element type. Choose by the operations the program needs.

## Accessibility alternatives

- **screen-reader:** Every code block is short enough to be read line by line, and each trace states the index, value and running total in words before the code is shown.
- **dyslexia:** The lesson keeps one statement per line and names the index and length in full rather than relying on abbreviations or bracket counting.
- **colour-vision:** Index positions are written as numbers and labels, not shown by colour; the invalid boundary is named IndexError in text.
- **motor:** The code lab requires typing, not dragging or timed clicking; the starter program can be copied and run again after a timeout.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-computing-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

