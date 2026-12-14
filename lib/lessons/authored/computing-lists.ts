import type { AuthoredLesson } from "../../lesson-contract";

// LISTS ARE WHERE A LEARNER FIRST HAS TO HOLD A COLLECTION IN MIND.
//
// The lesson is organised around the two errors that survive a vocabulary
// test: treating the first index as 1, and using the length as if it were the
// last index. The code lab makes the boundary observable, and the transfer
// task uses a list of sensor readings rather than another list of names.
export const COMPUTING_LISTS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "lists-arrays",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference:
      "GCSE Computer Science, programming: lists, zero-based indexing, iteration, list methods and fixed-size arrays",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Access and update items in a Python list by index, and predict the IndexError caused by reading past the end.",
      evidence:
        "The learner states that a three-item list has indices 0, 1 and 2, updates an item by its index, and explains why index 3 raises IndexError.",
    },
    {
      statement:
        "Traverse a list to calculate a total or select items, using the length correctly rather than treating it as the last index.",
      evidence:
        "The learner writes a loop that visits every item once and prints 311 for the scores used in the lesson, not 239 from a loop that starts at index 1.",
    },
    {
      statement:
        "Choose between a Python list and a fixed-size array, and use append when the collection must grow.",
      evidence:
        "The learner explains that a list can change size and that append adds at the end, while an array has a fixed size and a declared element type.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["variables", "loops"],
    check: [
      {
        id: "d1",
        question: "What is the value of total after this program runs?\ntotal = 0\ntotal = total + 7",
        answer:
          "Seven. The assignment reads the old value, adds seven and stores the result back under the same name.",
        targets: ["variables"],
      },
      {
        id: "d2",
        question: "How many times does the body of for n in range(3): run?",
        answer:
          "Three times, with n equal to 0, 1 and 2. The upper bound is excluded, so range(3) does not produce a 3.",
        targets: ["loops"],
      },
    ],
  },

  introduction: {
    hook:
      "A teacher marks a stack of tests. Each score belongs to one learner. The order matters. The same sum is applied to every score. One variable per paper would not work for a class of thirty. A list gives the whole stack one name. Every item gets a numbered position.",
    why:
      "A Python list is an ordered collection. An item's position is its index. Python counts the first position as 0. That one rule explains the first item and the last valid index. A list can grow with append and shrink with remove. An array usually has a fixed size and one type. Pick a list when the count changes. Pick an array when the size is a promise. This lesson treats the index as a position, not a count. Traversal and totals then follow from that reading.",
  },

  explanation: [
    {
      heading: "An index is a position, and the first is 0",
      paragraphs: [
        "A Python list uses square brackets and commas. scores = [72, 85, 64, 90] makes four items. Index 0 holds 72. Index 1 holds 85. Index 2 holds 64. Index 3 holds 90. The number counts steps from the start. The first item is zero steps in. So scores[1] reads the second item, not the first.",
        "A list of length n has valid indices 0 to n − 1. Four items give 0 to 3. Index 4 is past the end and raises IndexError. A negative index counts from the end. scores[-1] is the last item. The rule stays: every position must exist. An empty list has no valid index, not even 0.",
      ],
    },
    {
      heading: "Traverse the items when order is not the point",
      paragraphs: [
        "A for loop can read each item directly. for score in scores: gives the values one by one. No index is needed. This is the clearest form for a total, a count or a largest item. The body runs once per item. Four items give four runs. The loop name holds a copy of the value. It is not a link to the list.",
        "Use an index loop when the position matters. Replacing every item is one case. Comparing item i with item i + 1 is another. Write for i in range(len(scores)): and the loop stops before the end. range(1, len(scores)) skips index 0. range(len(scores) + 1) asks for a position that does not exist. The length is a count. The last index is count − 1.",
      ],
    },
    {
      heading: "Methods change the list, and often return None",
      paragraphs: [
        "append adds one item to the end. It changes the existing list. scores.append(95) gives five items. It does not make a new list. The method returns None. So scores = scores.append(95) stores None and loses every score. sort and remove behave the same way. The changed collection is the result. The return value is not.",
        "Index assignment replaces an item and keeps the length. scores[0] = 80 changes 72 to 80. A slice copies a section. scores[1:3] gives indices 1 and 2. The stop index is excluded. An empty slice is allowed. An out-of-range index in an assignment is not ignored. Read the list before and after each call.",
      ],
    },
    {
      heading: "A list and an array promise different things",
      paragraphs: [
        "A Python list can change size while the program runs. Its items may have different types. That suits a queue of messages or a growing set of readings. A fixed array is declared with a length. It usually holds one type. A four-item array cannot take a fifth item. That limit can help, because the size is known in advance.",
        "Choosing a structure is a design decision. Look up by a unique label and a list forces a scan. A dictionary will fit better in a later lesson. Order and repeated visits suit a list. A known, fixed size suits an array. Start from the operations the program needs. Then pick the collection that makes them clear.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "This program has an off-by-one error. It starts at index 1. So it adds the second, third and fourth scores. The first score is never added. Run it, then repair the range so each score counts once.",
      notation: `scores = [72, 85, 64, 90]
total = 0
for i in range(1, len(scores)):
    total = total + scores[i]
print(total)`,
      caption:
        "The output is 239, not 311. The missing 72 is the first item, at index 0. The loop's start is the bug, so the first run is the one to fix.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "Trace the repaired loop over the four scores. The index column is a position. The total column is the running sum after that run.",
      notation:
        "i = 0: scores[0] = 72, total = 72 · i = 1: scores[1] = 85, total = 157 · i = 2: scores[2] = 64, total = 221 · i = 3: scores[3] = 90, total = 311",
      caption:
        "Four runs for four items. The last index is 3, one less than len(scores), which is 4. The trace has the same number of rows as the list has items.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "The tests check a normal case, the first index and the boundary. The third case is invalid on purpose. It proves the program raises IndexError rather than inventing a value.",
      notation:
        "scores[0] = 72 · scores[3] = 90 · len(scores) = 4 · scores[4] raises IndexError",
      caption:
        "A boundary test is not an optional extra. It separates a list of length four from a list with a fifth position. The first case alone cannot show that difference.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "This program should add a score and keep the list. Instead it replaces the list with None. append changes the list in place and returns None. Assigning that result throws the collection away.",
      notation: `scores = [72, 85, 64]
scores = scores.append(90)
print(scores)  # None

# repair: keep the list, call the method for its effect
scores = [72, 85, 64]
scores.append(90)
print(scores)  # [72, 85, 64, 90]`,
      caption:
        "Read a method call as an action plus a return value. Here the action is useful and the return value is not. Only one of the two belongs to the list.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trace this program and state the final total:\nscores = [72, 85, 64]\ntotal = 0\nfor score in scores:\n    total = total + score",
      steps: [
        {
          move: "Start with total = 0 and the first item, 72.",
          why:
            "A running total starts at the identity value for addition. Starting at 72 would count the first score twice.",
        },
        {
          move: "After the first run, total = 0 + 72 = 72.",
          why:
            "The loop name holds the current item. The body runs once for each item, in order.",
        },
        {
          move: "After the second run, total = 72 + 85 = 157.",
          why:
            "The old total is read before the new one is stored. That is the same right-hand rule as before.",
        },
        {
          move: "After the third run, total = 157 + 64 = 221.",
          why:
            "Three items give three runs. The loop stops after the last item. It does not run once more.",
        },
      ],
      answer:
        "The final total is 221. The three iterations add 72, then 85, then 64; the loop runs exactly three times.",
    },
    {
      id: "w2",
      prompt:
        "This program should print 311 for the four scores, but it prints 239:\nscores = [72, 85, 64, 90]\ntotal = 0\nfor i in range(1, len(scores)):\n    total = total + scores[i]\nprint(total)\nFind the error, repair it, and explain why the repair is not simply adding one to the total.",
      steps: [
        {
          move: "Read the range: range(1, 4) gives 1, 2 and 3.",
          why:
            "The start is included and the stop is excluded. Index 0 is never visited.",
        },
        {
          move: "Compare the missing score with the output: 239 = 311 − 72.",
          why:
            "The difference names the missing item. A number check finds the bug faster than a reread.",
        },
        {
          move: "Change the start to 0, or loop over scores.",
          why:
            "Index 0 is the first item. Starting at 0 covers 0 to 3, which is all four items.",
        },
        {
          move: "Run the repair and check the output is 311.",
          why:
            "Adding 72 to 239 would hide this bug. It would still fail for a list with another first item.",
        },
      ],
      answer:
        "Use range(len(scores)) or iterate over scores directly. The repaired loop adds 72 + 85 + 64 + 90 = 311; starting at index 1 skipped the first item.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The first item of a list is at index 1.",
      whyItFails:
        "An index is an offset, not a count. The first item is zero steps from the start, so it sits at index 0. A three-item list has indices 0, 1 and 2. Index 3 is the first position that does not exist.",
      correction:
        "Convert between count and position out loud. The kth item in ordinary counting is at index k − 1. The last valid index is length − 1.",
      contrast: {
        wrong: "the first of three items is items[1]",
        right: "the first of three items is items[0], and the last is items[2]",
      },
    },
    {
      id: "m2",
      belief: "Calling append returns a new list, so you should assign it back.",
      whyItFails:
        "append changes the existing list in place. Its return value is None. So scores = scores.append(90) stores None and loses the list. The action worked. The result is not the collection.",
      correction:
        "Call the method for its effect: scores.append(90). Assign only when the operation returns a new value, as a slice does.",
      contrast: {
        wrong: "scores = scores.append(90) leaves scores as None",
        right: "scores.append(90) leaves the same list with one more item",
      },
    },
    {
      id: "m3",
      belief: "The length of a list is also its last valid index.",
      whyItFails:
        "Length counts the items. An index names a position. A four-item list has length 4 and indices 0 to 3. Using the length asks for a fifth position, which raises IndexError.",
      correction:
        "Keep two facts side by side. Length is the number of items. The last index is length − 1. range(len(items)) stops at that index because the upper bound is excluded.",
      contrast: {
        wrong: "for i in range(len(items) + 1) visits every item",
        right: "for i in range(len(items)) visits every item without going past the end",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "What is printed?\nitems = [\"pen\", \"book\", \"bag\"]\nprint(items[1])\nprint(items[-1])\nprint(len(items))",
      hint: "Index 1 is the second item. A negative index counts from the end. len returns a count.",
      answer:
        "It prints book, then bag, then 3. Index 1 is the second item, index −1 is the last item, and len counts the three items.",
      feedback: {
        correct:
          "You kept position separate from the ordinary count. You also read the negative index from the end.",
        incorrect:
          "items[1] is not the first item. Index 0 is. Read brackets as positions before you name them.",
      },
    },
    {
      id: "p2",
      prompt:
        "What is the final value of numbers?\nnumbers = [4, 7, 2]\nnumbers.append(9)\nnumbers[0] = 10\nprint(numbers)",
      hint: "append changes the end. Assignment at index 0 changes the first item. Track the length after each line.",
      answer:
        "The list becomes [10, 7, 2, 9]. append adds 9 at the end, and the index assignment replaces 4 with 10.",
      feedback: {
        correct:
          "You separated the call that changes length from the assignment that changes a value.",
        incorrect:
          "append does not replace the first item. The assignment at 0 does not add an item. Follow each line in order.",
      },
    },
    {
      id: "p3",
      prompt:
        "This program is meant to print every name, but it crashes after printing all three:\nnames = [\"Ada\", \"Grace\", \"Lin\"]\nfor i in range(len(names) + 1):\n    print(names[i])\nExplain the crash and give a repaired loop.",
      hint: "The length is 3. Which indices exist? What does range(4) give?",
      answer:
        "The valid indices are 0, 1 and 2. range(len(names) + 1) produces 0, 1, 2 and 3; the last iteration reads names[3], which does not exist, so Python raises IndexError. Use range(len(names)) or iterate directly over names.",
      feedback: {
        correct:
          "You found the extra upper-bound value. You repaired the range instead of hiding the error.",
        incorrect:
          "The loop does not run out of names at index 2. It asks for index 3 because the range goes past the length.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Repair this program. It prints how many values are strictly greater than 15. It should print 3. Do not use a function; use a loop and a counter.",
      modelAnswer:
        `values = [12, 18, 9, 25, 21]
count = 0
for value in values:
    if value > 15:
        count = count + 1
print(count)`,
      code: {
        starterCode:
          `values = [12, 18, 9, 25, 21]
count = 0
for value in values:
    if value < 15:
        count = count + 1
print(count)`,
        timeoutMs: 12000,
        tests: [{ name: "the count of values above 15 is 3", expectedStdout: "3" }],
      },
      marking: [
        "Traverses every value rather than stopping at the first match.",
        "Uses a strict comparison, so a value equal to 15 is not counted.",
        "Updates a counter rather than relying on a function return value.",
        "Prints the final count, and the result is 3 for the given data.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What is printed?\nvalues = [3, 8, 5]\nvalues.append(values[0])\nprint(values)",
      modelAnswer: "[3, 8, 5, 3]",
      marking: [
        "Reads values[0] before the append operation.",
        "Adds the copied value at the end, giving four items rather than replacing the first.",
      ],
      check: { accepted: ["[3, 8, 5, 3]", "[3,8,5,3]"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A list has three items. Explain why items[3] raises an error, and state the last valid index.",
      modelAnswer:
        "The valid indices are 0, 1 and 2, because an index is a position starting at zero. Index 3 is one past the end of the three-item list, so Python raises IndexError. The last valid index is 2.",
      marking: [
        "States that indexing starts at 0.",
        "Distinguishes the length 3 from the last valid index 2.",
        "Names IndexError or explains that the position does not exist.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "What is printed?\ntotal = 0\nfor n in [2, 4, 6]:\n    total = total + n\nprint(total)",
      modelAnswer: "12",
      marking: [
        "Adds the three items in order: 2, then 6, then 12.",
        "Prints the final total rather than the last item.",
      ],
      check: { accepted: ["12", "twelve"] },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A weather station adds one new temperature reading each day. Would you store the readings in a Python list or a fixed-size array? Give one reason for your choice. Give one limitation of the other structure.",
      modelAnswer:
        "A Python list, because the station does not know in advance how many days it will record and a list can grow with append. A fixed-size array cannot grow beyond its declared length, so it would either waste space or reject a new reading; the list's flexibility is the reason to choose it here.",
      marking: [
        "Chooses a list because the number of readings grows.",
        "Names append or a changing length as the supporting operation.",
        "States that a fixed-size array cannot grow, or would need a new allocation.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A weather station stores daily temperature readings in a list. Count the readings strictly above 18 and print the count. Use a loop and a counter, not a function. State what the loop prints for an empty list. The station keeps adding days. Explain why a fixed-size array is a poor choice.",
      whyItTransfers:
        "The lesson counts values in a list of scores. Here the list is sensor data and the threshold is a temperature, but the same traversal and comparison are needed. The empty list is a boundary the lesson did not use, and the growing collection still requires a structure whose size can change.",
      answer:
        "readings = [17, 21, 18, 25]\ncount = 0\nfor reading in readings:\n    if reading > 18:\n        count = count + 1\nprint(count)\n\nThe loop prints 2, because 21 and 25 are strictly above 18 while 17 and 18 are not. For an empty list the loop body never runs and the counter stays at 0, so it prints 0. A fixed-size array cannot grow when another day is added; a list can, so it matches the station's changing number of readings.",
      marking: [
        "Traverses every reading and compares it with 18 using >.",
        "Updates a counter inside the loop and prints 2 for the given list.",
        "States that an empty list produces 0 without indexing an item.",
        "Explains that a list can grow while a fixed-size array cannot.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What are the valid indices of a list with five items?",
      answer: "0, 1, 2, 3 and 4. The length is 5, but the last valid index is 4.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does scores = scores.append(90) leave scores as None?",
      answer:
        "append changes the list in place and returns None. Assigning that return value replaces the list with None.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "When would you use an index loop instead of for item in items?",
      answer:
        "Use an index loop when the position matters, such as replacing items by index or comparing an item with the next one. Use direct iteration when you only need each value.",
      when: "month-later",
    },
  ],

  summary: [
    "A list is an ordered collection; its first index is 0, and a list of length n has valid indices 0 to n − 1.",
    "Iterate directly when you need the values, and use range(len(items)) when you need the positions; the upper bound is excluded.",
    "append and many other list methods change the list in place and return None, so do not assign their result back to the list.",
    "A Python list can grow and hold mixed types; a fixed-size array promises a size and usually one element type. Choose by the operations the program needs.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every code block is short enough to be read line by line, and each trace states the index, value and running total in words before the code is shown.",
    },
    {
      need: "dyslexia",
      alternative:
        "The lesson keeps one statement per line and names the index and length in full rather than relying on abbreviations or bracket counting.",
    },
    {
      need: "colour-vision",
      alternative:
        "Index positions are written as numbers and labels, not shown by colour; the invalid boundary is named IndexError in text.",
    },
    {
      need: "motor",
      alternative:
        "The code lab requires typing, not dragging or timed clicking; the starter program can be copied and run again after a timeout.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note:
        "All explanations, examples, practice, assessments and code in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-computing-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE computer science subject content for programming and data structures.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-08",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
