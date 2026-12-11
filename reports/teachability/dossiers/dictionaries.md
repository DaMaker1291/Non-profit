# Dictionaries & hashing (`dictionaries`)

- Subject: **computing**
- Genome stage: **1**
- Genome prereqs: `lists-arrays`
- Curriculum: GCSE Computer Science, programming: key-value data structures, dictionary access, updates, iteration and frequency counting
- Declared level: Key Stage 3 to GCSE
- Lesson version: 1.0.0; declared status: draft
- Teaching words (explanation only): 570
- Reviews: 0; learner testing: 0; translations: 0

## Learning objectives

1. **Create a dictionary, access and update values by key, and explain why a missing key raises KeyError.**
   - Evidence of success: The learner updates an existing key without changing the dictionary's size and repairs a missing-key access with get or a membership check.
2. **Iterate over a dictionary and count occurrences with get(key, 0) + 1, distinguishing a key from a value.**
   - Evidence of success: The learner produces a frequency table for a short word list and states the count for a repeated word and an absent word.
3. **Choose a dictionary for labelled lookup and a list for ordered traversal, and state one limitation of each.**
   - Evidence of success: The learner explains that a dictionary finds a value by its key while a list must be searched by position, and that dictionary keys must be unique and immutable.

## Declared prior knowledge and check

Concept ids: `lists-arrays`

- **d1:** What does values[1] mean for a list?
  - Expected answer: The item at index 1, which is the second item because list indices start at zero.
  - Targets: lists-arrays
- **d2:** How would you find whether "Ada" is in a list of names, and what does the check cost?
  - Expected answer: Use "Ada" in names. Python checks the items one by one, so the time grows with the length of the list.
  - Targets: lists-arrays

## Introduction

**Hook:** A school office does not identify a pupil by position in a queue. It uses the pupil's name or admission number, and that label points to one record: year group, tutor, emergency contact, dinner balance. Reordering the queue changes every position but no record's label. A dictionary is the programming version of that idea: a key identifies a value directly, without counting through everything before it.

**Why it matters:** A dictionary stores key-value pairs. The key is a label, not a position: scores["Ada"] asks for the value stored under the key "Ada". Keys are unique, so assigning to an existing key replaces its value rather than adding a duplicate. Looking up a missing key raises KeyError unless the program asks safely with get or checks membership first. Dictionaries are especially useful when the labels are meaningful and the collection must be searched repeatedly, as in a frequency count or a small database. They are not a replacement for a list when order and position are the point.

## Explanation

### A key identifies a value; an index identifies a position

Create a dictionary with curly braces and colon-separated pairs: scores = {"Ada": 8, "Lin": 10, "Sam": 7}. The strings are keys and the integers are values. scores["Lin"] returns 10. There is no scores[1] that means the second pupil; 1 would be a key, and the dictionary has no integer key 1. This is the central difference from a list: a lookup is by label rather than by counting positions.

Keys are unique. Assigning scores["Ada"] = 9 updates Ada's existing entry; it does not create a second Ada. The dictionary's length counts distinct keys, not assignments. A duplicate key written in a literal keeps only the last value. Keys must be immutable and hashable, so strings, numbers and tuples can be keys, while a list cannot. Values can be any type, including lists or other dictionaries.

### Missing keys are a decision, not an accident

Reading a key that is absent raises KeyError. That is useful when absence is a bug: a program that expects every pupil to have a score should stop rather than silently invent one. It is inconvenient when absence is normal, such as checking whether a new word has been seen. The program must choose which meaning it intends instead of hoping the missing case behaves like zero.

The get method makes the choice explicit. scores.get("Ada") returns 8, while scores.get("Kai") returns None. scores.get("Kai", 0) returns 0 as a default. The default is used only when the key is absent; an existing key with the value 0 still returns 0. Membership with "Kai" in scores also returns a Boolean without raising. Use get for a read with a fallback, and use an explicit in check when the program needs to distinguish 'absent' from 'present with a false-looking value'.

### Counting is the dictionary's natural worked example

To count words, start with an empty dictionary. For each word, read the current count and add one, then store it back under the same key. The safe expression is counts[word] = counts.get(word, 0) + 1. When the key is new, get supplies 0 and the assignment creates the key with 1. When the key exists, get supplies its current count and the assignment updates it.

The unsafe expression counts[word] = counts[word] + 1 assumes the key already exists. On the first occurrence it raises KeyError and stops the whole program, so no later word is counted. The safe form does not hide errors in general; it states the correct meaning of an unseen word: its previous count is zero. That is a semantic decision about the data, not a trick for avoiding error messages.

### Choose by the question the program asks

A list is ordered and accessed by position; finding a value usually means checking items until it appears, which is linear in the number of items. A dictionary is accessed by key and, on average, finds a value without scanning the whole collection. That is why a dictionary is appropriate for a register keyed by admission number or a frequency table keyed by word. It is inappropriate when the program needs the item in position 3 or must preserve an order that is not the key order.

Dictionaries also make good records: a pupil can be represented by name, year and balance, with each field a named key. A list of such dictionaries is a small table. Iterating with for name in scores visits keys, while scores.values() visits values and scores.items() gives key-value pairs. Choose the iteration form that names what the body needs, and do not assume a dictionary is a sequence just because it can be looped over.

## Representations

### r1 — `computing.code`

This program is meant to count three words, but the first unseen word raises KeyError before anything is printed. Run it, then make an unseen word mean a previous count of zero.

```text
counts = {}
for word in ["pen", "book", "pen"]:
    counts[word] = counts[word] + 1
print(counts["pen"])
```

Caption: The first word has no existing count, so counts[word] cannot be read. The fix must define the initial count, not catch the error and continue.

### r2 — `computing.trace`

Trace a frequency count with get. The second column is the value read before the update; the third is what is stored back.

```text
word = pen: get(pen, 0) → 0; pen becomes 1 · word = book: get(book, 0) → 0; book becomes 1 · word = pen: get(pen, 0) → 1; pen becomes 2
```

Caption: The default 0 is used only on the first two words. On the third word the key exists, so get returns the stored count 1.

### r3 — `computing.test`

These checks separate an existing key, an absent key with a default and an absent key without one. The last case is expected to raise; that is part of the contract.

```text
scores = {"Ada": 8} · scores.get("Ada", 0) = 8 · scores.get("Kai", 0) = 0 · "Kai" in scores = False · scores["Kai"] raises KeyError
```

Caption: A test for absence is not the same as a test for a value of zero. get can return 0 for both, while membership can tell them apart.

### r4 — `computing.debug`

The key already exists, so assignment replaces the old value. If the intention is to add stock, read the old value before assigning the new one.

```text
stock = {"pens": 3}
stock["pens"] = 5
print(stock["pens"])  # 5, not 8

stock["pens"] = stock["pens"] + 5
print(stock["pens"])  # 10
```

Caption: A dictionary assignment is not an append. It sets the value for that key; the previous value survives only if the new expression uses it.

## Worked examples

### w1: Trace this program and state what is printed:
counts = {}
for word in ["pen", "book", "pen"]:
    counts[word] = counts.get(word, 0) + 1
print(counts["pen"])
print(counts["book"])
print(len(counts))

1. **Move:** Start with an empty dictionary; there are no keys and len is 0.
   - **Why:** A frequency table has no entries before any item has been seen. Starting empty is what makes the first occurrence a genuine new case.
2. **Move:** For pen, get(pen, 0) returns 0; assign 0 + 1 = 1 under pen.
   - **Why:** The key is absent, so the default applies. The assignment creates the key and stores the first count.
3. **Move:** For book, the same step creates book = 1; for the second pen, get returns 1 and stores 2.
   - **Why:** The repeated key is updated, not duplicated. The number of keys is still two, while the sum of the counts is three.
4. **Move:** The three print statements produce 2, 1 and 2.
   - **Why:** pen was seen twice, book once, and len counts distinct keys. The dictionary has two keys, not three occurrences.

**Answer:** The output is 2, then 1, then 2. pen has count 2, book has count 1, and len(counts) counts the two distinct keys.

### w2: A register stores scores = {"Ada": 8, "Lin": 10}. A new pupil Kai has no entry. Explain what scores["Kai"] does, what scores.get("Kai", 0) does, and which one a program should use when it wants to treat an unseen pupil as having zero.

1. **Move:** scores["Kai"] looks for an existing key and finds none, so it raises KeyError.
   - **Why:** Square-bracket access makes a claim that the key exists. Python does not invent a value, because silently returning zero would hide a misspelled name or a missing record.
2. **Move:** scores.get("Kai", 0) returns the supplied default 0 without adding Kai to the dictionary.
   - **Why:** get reads with an explicit fallback. The fallback is a return value, not an insertion; the register still has only Ada and Lin.
3. **Move:** Use get when absence means zero for this calculation, and use an in check when the program must know whether the entry exists.
   - **Why:** The two intentions differ. A zero score and no record at all can require different actions, even though both produce the number 0 in a total.
4. **Move:** If the program should add Kai, assign scores["Kai"] = 0 first, then update normally.
   - **Why:** Creating the record is a separate decision from reading a default. Making it explicit keeps the dictionary's contents understandable.

**Answer:** The bracket access raises KeyError; get returns 0 and leaves the dictionary unchanged. Use get when an unseen pupil should count as zero, but add the key explicitly if Kai should become part of the register.

## Misconceptions taught

### m1

- **Belief:** A dictionary is accessed by a number in the same way as a list, so scores[1] means the second pupil.
- **Why it fails:** The value in brackets is a key, not a position. If the keys are names, scores[1] looks for the key 1 and raises KeyError unless an integer key exists. A dictionary is not a sequence with a first, second and third item.
- **Correction:** Read the bracket as 'value stored under this label'. Use the actual key, such as scores["Lin"], and iterate the dictionary when position is not the question.
- **Contrast:** wrong: scores[1] returns the second pupil · right: scores["Lin"] returns the value stored under the key Lin

### m2

- **Belief:** Reading a missing key returns 0 or None, so a dictionary can be used without checking.
- **Why it fails:** Square-bracket access raises KeyError for a missing key. It does not guess a default. A missing entry and an entry whose value is zero are different states, and a program that treats them as the same can hide a misspelled key.
- **Correction:** Decide what absence means. Use get(key, default) for a read with a stated fallback, or check key in dictionary before accessing it when the two states need different handling.
- **Contrast:** wrong: counts[word] starts at 0 automatically · right: counts.get(word, 0) supplies zero only for the read; the assignment then creates or updates the entry

### m3

- **Belief:** Assigning a value to an existing key adds a second entry with the same name.
- **Why it fails:** Keys are unique. Assignment updates the value associated with the key; it does not append a duplicate. The length counts distinct keys, so replacing Ada's score leaves the dictionary the same size.
- **Correction:** Separate creating a key from updating a key. Both use the same bracket syntax, but the dictionary's length tells you whether a new key was created. Use a new key only when the label is genuinely new.
- **Contrast:** wrong: scores["Ada"] = 9 makes a second Ada entry · right: scores["Ada"] = 9 replaces Ada's value and leaves the key count unchanged

## Guided practice

### p1

- **Prompt:** What is printed?
ages = {"Ada": 15, "Lin": 16}
print(ages["Lin"])
ages["Ada"] = 16
print(ages["Ada"])
print(ages.get("Sam", 0))
- **Hint:** Read the key in brackets. Assignment to an existing key updates its value; get supplies the default only when the key is absent.
- **Answer:** It prints 16, then 16, then 0. Lin's value is 16; Ada's value is updated to 16; Sam is absent, so get returns the supplied default 0 without adding Sam.
- **Feedback:** correct: You distinguished a lookup, an update to an existing key and a read of an absent key with a default. · incorrect: ages["Ada"] = 16 does not create a second Ada. The third print reads Sam, who is not in the dictionary, so get uses 0.

### p2

- **Prompt:** What is printed?
counts = {}
for letter in ["a", "b", "a"]:
    counts[letter] = counts.get(letter, 0) + 1
print(counts["a"])
print(counts.get("z", 0))
- **Hint:** Trace the count after each letter. The key z is never added by get.
- **Answer:** It prints 2, then 0. The first a creates count 1, b creates count 1, and the second a updates count to 2. z was never seen, so get returns 0.
- **Feedback:** correct: You traced the stored count and also noticed that get does not insert the absent key. · incorrect: The second a reads the existing count 1 and stores 2. The final get("z", 0) returns 0 without adding z to the dictionary.

### p3

- **Prompt:** This program crashes on its second line:
inventory = {"pen": 3}
inventory["book"] += 1
Explain the error and repair it so book starts at 1 if it is missing.
- **Hint:** The right-hand side reads book before the assignment. Does book exist in the literal?
- **Answer:** book is not a key, so inventory["book"] raises KeyError before the addition can happen. Repair it with inventory["book"] = inventory.get("book", 0) + 1, which supplies 0 for the missing key and stores 1.
- **Feedback:** correct: You located the missing-key read and repaired the meaning of an unseen item rather than catching the error blindly. · incorrect: The dictionary literal contains only pen. Reading inventory["book"] on the right-hand side raises KeyError; use get with 0 to define the initial stock.

## Assessment

### a1 — `code`

- **Prompt:** Repair this frequency counter so it counts every word without crashing. It should print 3 for pen and 2 for the number of distinct words. Do not use a function; write the counting loop directly.
- **Model answer:** words = ["pen", "book", "pen", "pen"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts["pen"])
print(len(counts))
- **Marking criteria:** Uses get(word, 0) or a membership check so the first occurrence is handled. · Stores the incremented count back under the same key. · Updates the dictionary inside the loop rather than defining a helper function. · Prints 3 for pen and 2 for len(counts), showing the difference between occurrences and distinct keys.
- **Code exercise:** 1 tests

### a2 — `short-answer`

- **Prompt:** What is printed? scores = {'Ada': 8, 'Lin': 10, 'Sam': 0}; print(scores['Sam']); print(scores.get('Kai', 0)); print(len(scores))
- **Model answer:** 0
0
3
- **Marking criteria:** Reads Sam's stored value of 0 rather than treating 0 as missing. · Returns 0 for the absent Kai without adding a fourth key. · Reports len(scores) as 3, the number of distinct keys.
- **Accepted answers:** 0
0
3 · 0 0 3

### a3 — `short-answer`

- **Prompt:** What is printed? stock = {'ink': 0}; print(stock.get('ink', 5)); print(stock.get('pen', 5))
- **Model answer:** The first line prints 0, because ink exists with the stored value 0; the default 5 is not used when the key exists. The second line prints 5, because pen is absent and get returns the supplied default without adding the key.
- **Marking criteria:** Prints 0 for ink because the stored value is 0, not missing. · Prints 5 for pen because the key is absent. · Distinguishes a stored zero from a missing key.
- **Accepted answers:** 0
5 · 0 5

### a4 — `short-answer`

- **Prompt:** A program must record how many times each product code is scanned. Would you use a list or a dictionary? Give one reason and one limitation of your choice.
- **Model answer:** A dictionary, keyed by product code. Each scan can update that code's count without searching the whole collection, and a repeated code updates one entry. A limitation is that the keys must be unique and immutable, and a dictionary is not accessed by position when order matters.
- **Marking criteria:** Chooses a dictionary and names lookup or update by key as the reason. · States a real limitation: unique keys, immutable keys or no positional access. · Distinguishes counting occurrences from storing an ordered sequence.

### a5 — `short-answer`

- **Prompt:** A stock dictionary starts with pens: 3. The programmer writes stock['pens'] = 5 and the result is 5, not 8. Identify the fault, explain what the assignment does to the old value, and write the statement that adds 5 instead.
- **Model answer:** Assigning stock['pens'] = 5 replaces the value; it does not read the old one. The dictionary does not add automatically. Read the old value and add: stock['pens'] = stock['pens'] + 5, which is 3 + 5 = 8. The augmented form stock['pens'] += 5 does the same thing.
- **Marking criteria:** Identifies the assignment as replacement rather than addition. · Explains that the old value must be read before the new value is stored. · Gives stock['pens'] = stock['pens'] + 5 or the equivalent += update.

## Transfer

### t1

- **Prompt:** A shelf scanner has already produced this list of product codes: codes = ['A1', 'B2', 'A1', 'A1']. Write a loop, not a function, that builds a dictionary of how many times each code appears. Print the count for A1 and the number of distinct codes, then explain why those two numbers differ.
- **Why it transfers:** The lesson counts a supplied list of words. Here the items are product codes and the output is a stock count. The learner must reuse the dictionary-update pattern and interpret the difference between total scans and distinct codes, rather than repeat the words from the lesson.
- **Answer:** codes = ['A1', 'B2', 'A1', 'A1']
counts = {}
for code in codes:
    counts[code] = counts.get(code, 0) + 1
print(counts['A1'])
print(len(counts))

The program prints 3 for A1 and 2 for the number of distinct codes. There are four scans in total, but A1 was scanned three times and B2 once, so the dictionary has two keys. len(counts) counts distinct keys, not occurrences.
- **Marking:** Builds a dictionary and updates it inside the loop without a function definition. · Uses get(code, 0) or an equivalent check so the first scan is handled. · Prints 3 for A1 and 2 for the number of distinct codes. · Explains that length counts distinct keys, not total scans.

## Retrieval

- **x1 (next-day):** What does scores["Ada"] mean, and how is it different from scores[0]? — answer: It looks up the value stored under the key Ada. scores[0] would look for the key 0, not the first position; dictionaries are not indexed by position.
- **x2 (week-later):** Why does counts[word] += 1 fail for a new word, and what expression handles it? — answer: The right-hand side reads a missing key and raises KeyError. Use counts[word] = counts.get(word, 0) + 1, which supplies zero for the first occurrence.
- **x3 (month-later):** When is a list a better choice than a dictionary? — answer: When order and position matter, when the collection needs to grow at one end, or when the same value may appear repeatedly without a unique label. A dictionary is for lookup by a unique key.

## Summary

- A dictionary maps unique keys to values; access is by key, not by position.
- Assigning to an existing key updates its value, while reading a missing key raises KeyError.
- Use get(key, default) when absence has a defined meaning, and use in when the program must distinguish absence from a stored value.
- Frequency counting works because each key holds its own running count; len(counts) counts distinct keys, not occurrences.

## Accessibility alternatives

- **screen-reader:** Every dictionary literal is short enough to read one pair at a time, and each trace states key, stored value and updated value in words.
- **dyslexia:** The lesson uses one statement per line, names keys in full and avoids relying on brace counting or punctuation alone to convey structure.
- **colour-vision:** Keys and values are named in prose and separated by labels, not distinguished by colour or shading.
- **motor:** The code lab requires typing, not dragging or timed clicking; the starter program can be copied and run again after a timeout.

## Provenance and review state

- openmind-authored: openmind-authored; licence: OpenMind internal; reproduction: none
- gcse-computing-subject-content: curriculum-citation; licence: official-reference; reproduction: none
- Authors: OpenMind curriculum team (ai-assisted-then-edited)
- Reviews: none
- Learner testing: none
- Translations: none

