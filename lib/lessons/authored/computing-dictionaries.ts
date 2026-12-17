import type { AuthoredLesson } from "../../lesson-contract";

// A DICTIONARY IS A LOOKUP BY MEANING, NOT BY POSITION.
//
// The code lab deliberately uses `counts[word] += 1` on a key that has never
// been seen. That is not a syntax error; it is a missing-key error at run
// time. The learner must decide what an absent key should mean before the
// program can count anything, which is the conceptual work of the lesson.
export const COMPUTING_DICTIONARIES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "dictionaries",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference:
      "GCSE Computer Science, programming: key-value data structures, dictionary access, updates, iteration and frequency counting",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content; dictionaries extend the list and array work with lookup by key.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Create a dictionary, access and update values by key, and explain why a missing key raises KeyError.",
      evidence:
        "The learner updates an existing key without changing the dictionary's size and repairs a missing-key access with get or a membership check.",
    },
    {
      statement:
        "Iterate over a dictionary and count occurrences with get(key, 0) + 1, distinguishing a key from a value.",
      evidence:
        "The learner produces a frequency table for a short word list and states the count for a repeated word and an absent word.",
    },
    {
      statement:
        "Choose a dictionary for labelled lookup and a list for ordered traversal, and state one limitation of each.",
      evidence:
        "The learner explains that a dictionary finds a value by its key while a list must be searched by position, and that dictionary keys must be unique and immutable.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["lists-arrays"],
    check: [
      {
        id: "d1",
        question: "What does values[1] mean for a list?",
        answer:
          "The item at index 1, which is the second item because list indices start at zero.",
        targets: ["lists-arrays"],
      },
      {
        id: "d2",
        question: "How would you find whether \"Ada\" is in a list of names, and what does the check cost?",
        answer:
          "Use \"Ada\" in names. Python checks the items one by one, so the time grows with the length of the list.",
        targets: ["lists-arrays"],
      },
    ],
  },

  introduction: {
    hook:
      "A school office finds a pupil by name or admission number. It does not count places in a queue. Reordering the queue changes every position, but no pupil's label changes. A dictionary works the same way. A key finds a value directly, without counting through what came before.",
    why:
      "A dictionary stores pairs. Each key is a label, and each key holds one value. scores[\"Ada\"] asks for the value under the key \"Ada\". Keys are unique. Assigning to an existing key replaces its value. Reading a key that is absent raises KeyError. A program can read safely with get, or check membership first. A dictionary suits meaningful labels and repeated lookups, such as a frequency count. It does not replace a list when order and position are the point.",
  },

  explanation: [
    {
      heading: "A key labels a value, while an index counts a position",
      paragraphs: [
        "Make a dictionary with curly braces and colon pairs. For example, scores = {\"Ada\": 8, \"Lin\": 10, \"Sam\": 7}. The strings are keys and the numbers are values. scores[\"Lin\"] returns 10. There is no scores[1] that means the second pupil. The number 1 would be a key, and no such key exists. A list counts positions, and a dictionary matches labels.",
        "Keys are unique. The line scores[\"Ada\"] = 9 updates Ada's entry. It does not create a second Ada. The length counts distinct keys, not assignments. A literal with a repeated key keeps the last value. A key must be immutable. A string, a number or a tuple can be a key. A list cannot be a key. A value can be any type, including a list or another dictionary.",
      ],
    },
    {
      heading: "A missing key is a decision, not an accident",
      paragraphs: [
        "Reading an absent key raises KeyError. That is useful when absence is a bug. A program that expects every pupil to have a score should stop. It should not invent a score. Absence is normal when the program checks a new word. The program must choose a meaning rather than hope for zero.",
        "The get method makes the choice explicit. scores.get(\"Ada\") returns 8. scores.get(\"Kai\") returns None. scores.get(\"Kai\", 0) returns 0 as a default. The default applies only when the key is absent. A stored 0 still returns 0. The check \"Kai\" in scores gives a Boolean and never raises. Use get for a read with a fallback. Use an in check when absence and a stored zero need different handling.",
      ],
    },
    {
      heading: "Counting is the natural worked example",
      paragraphs: [
        "Counting words is the natural example. Start with an empty dictionary. For each word, read the count, add one, and store it back. The safe line is counts[word] = counts.get(word, 0) + 1. A new key gets 0 from get, so the assignment stores 1. An existing key gets its count, so the assignment updates it.",
        "The unsafe line counts[word] = counts[word] + 1 assumes the key exists. On the first occurrence it raises KeyError. The program then stops, and no later word is counted. The safe form does not hide errors in general. It states the meaning of an unseen word: the previous count is zero. That is a decision about the data, not a trick.",
      ],
    },
    {
      heading: "Choose by the question the program asks",
      paragraphs: [
        "A list is ordered and read by position. Finding a value usually means checking items until it appears. A dictionary is read by key and finds a value without scanning everything. That suits a register keyed by admission number. It also suits a frequency table keyed by word. It is wrong when the program needs the item at position 3. It is also wrong when a stored order matters.",
        "A dictionary also makes a good record. A pupil can be stored as name, year and balance. Each field is a named key. A list of such dictionaries is a small table. The loop for name in scores visits keys. scores.values() visits values. scores.items() gives key and value pairs. Choose the form that names what the body needs. A dictionary is not a sequence just because it can be looped over.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "counts is the dictionary of word counts; word is each word in the list. The program crashes on the first unseen word because counts[word] is missing; starting each new word's count at 0 fixes it.",
      notation: `counts = {}
for word in ["pen", "book", "pen"]:
    counts[word] = counts[word] + 1
print(counts["pen"])`,
      caption:
        "The first word has no stored count, so counts[word] cannot be read. The repair must start each count at zero; catching the error and carrying on would leave counts one short.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "word is each word read from the list; get returns the stored number for a word or 0 when absent. The trace shows pen becoming 1, book becoming 1, and pen then becoming 2.",
      notation:
        "word = pen: get(pen, 0) → 0; pen becomes 1 · word = book: get(book, 0) → 0; book becomes 1 · word = pen: get(pen, 0) → 1; pen becomes 2",
      caption:
        "The default 0 is used only for the first two words. On the third word the key exists, so get returns the stored count 1, not the default.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "scores is the dictionary storing Ada's number 8; get returns a stored number or default; in checks whether a key exists. The tests check a present key, a missing key returning 0, a KeyError, and membership.",
      notation:
        "scores = {\"Ada\": 8} · scores.get(\"Ada\", 0) = 8 · scores.get(\"Kai\", 0) = 0 · \"Kai\" in scores = False · scores[\"Kai\"] raises KeyError",
      caption:
        "A test for absence is not the same as a test for zero. get returns 0 for both cases here, while membership tells them apart.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "stock is the dictionary storing a number for each item; stock[\"pens\"] = 5 replaces the old 3, not add to it. Reading the current value first, stock[\"pens\"] + 5, stores 10 on the next line.",
      notation: `stock = {"pens": 3}
stock["pens"] = 5
print(stock["pens"])  # 5, not 8

stock["pens"] = stock["pens"] + 5
print(stock["pens"])  # 10`,
      caption:
        "Assigning to a dictionary key replaces the old value; it does not add to it. The old number is used only if the new value reads it first, as stock[\"pens\"] + 5 does.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trace this program and state what is printed:\ncounts = {}\nfor word in [\"pen\", \"book\", \"pen\"]:\n    counts[word] = counts.get(word, 0) + 1\nprint(counts[\"pen\"])\nprint(counts[\"book\"])\nprint(len(counts))",
      steps: [
        {
          move: "Start with an empty dictionary. There are no keys, and len is 0.",
          why:
            "A frequency table has no entries before the first item. Starting empty makes the first occurrence a real new case.",
        },
        {
          move: "For pen, get(pen, 0) returns 0. Assign 0 + 1 = 1 under pen.",
          why:
            "The key is absent, so the default applies. The assignment creates the key and stores the first count.",
        },
        {
          move: "For book, the same step creates book = 1. The second pen reads 1 and stores 2.",
          why:
            "The repeated key is updated, not duplicated. The dictionary still has two keys, while the counts sum to three.",
        },
        {
          move: "The three print statements give 2, then 1, then 2.",
          why:
            "pen was seen twice and book once. len counts distinct keys, so the answer is two.",
        },
      ],
      answer:
        "The output is 2, then 1, then 2. pen has count 2, book has count 1, and len(counts) counts the two distinct keys.",
    },
    {
      id: "w2",
      prompt:
        "A register stores scores = {\"Ada\": 8, \"Lin\": 10}. A new pupil Kai has no entry. Explain what scores[\"Kai\"] does, what scores.get(\"Kai\", 0) does, and which one a program should use when it wants to treat an unseen pupil as having zero.",
      steps: [
        {
          move: "scores[\"Kai\"] looks for the key and finds none. It raises KeyError.",
          why:
            "Bracket access claims the key exists. Python does not invent a value, because a silent zero would hide a typo.",
        },
        {
          move: "scores.get(\"Kai\", 0) returns 0 and adds no key.",
          why:
            "get reads with an explicit fallback. The fallback is a return value, not an insertion. The register still holds Ada and Lin.",
        },
        {
          move: "Use get when absence means zero for this sum. Use an in check when the program must know the entry exists.",
          why:
            "The two intentions differ. A zero score and no record at all may need different actions.",
        },
        {
          move: "To add Kai, assign scores[\"Kai\"] = 0 first. Then update normally.",
          why:
            "Creating the record is a separate decision from reading a default. Stating it keeps the dictionary's contents clear.",
        },
      ],
      answer:
        "The bracket access raises KeyError; get returns 0 and leaves the dictionary unchanged. Use get when an unseen pupil should count as zero, but add the key explicitly if Kai should become part of the register.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A dictionary is read by a number like a list. So scores[1] means the second pupil.",
      whyItFails:
        "The value in brackets is a key, not a position. When keys are names, scores[1] looks for the key 1. It raises KeyError unless a number key exists. A dictionary has no first, second or third item.",
      correction:
        "Read the bracket as the value under this label. Use the real key, such as scores[\"Lin\"]. Iterate the dictionary when position is not the question.",
      contrast: {
        wrong: "scores[1] returns the second pupil",
        right: "scores[\"Lin\"] returns the value stored under the key Lin",
      },
    },
    {
      id: "m2",
      belief: "A missing key returns 0 or None, so a dictionary needs no check.",
      whyItFails:
        "Bracket access raises KeyError for a missing key. It does not guess a default. A missing entry and a stored zero are different states. Treating them as one can hide a misspelled key.",
      correction:
        "Decide what absence means. Use get(key, default) for a read with a stated fallback. Use key in dictionary when the two states need different handling.",
      contrast: {
        wrong: "counts[word] starts at 0 automatically",
        right: "counts.get(word, 0) supplies zero only for the read; the assignment then creates or updates the entry",
      },
    },
    {
      id: "m3",
      belief: "Assigning a value to an existing key adds a second entry with the same name.",
      whyItFails:
        "Keys are unique. Assignment updates the value for that key, and it does not append a copy. The length counts distinct keys, so replacing Ada's score leaves the size alone.",
      correction:
        "Separate creating a key from updating one. Both use the same brackets, and len shows whether a key was created. Use a new key only for a truly new label.",
      contrast: {
        wrong: "scores[\"Ada\"] = 9 makes a second Ada entry",
        right: "scores[\"Ada\"] = 9 replaces Ada's value and leaves the key count unchanged",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "What is printed?\nages = {\"Ada\": 15, \"Lin\": 16}\nprint(ages[\"Lin\"])\nages[\"Ada\"] = 16\nprint(ages[\"Ada\"])\nprint(ages.get(\"Sam\", 0))",
      hint: "Read the key in brackets. An assignment to an existing key updates it. get uses the default only when the key is absent.",
      answer:
        "It prints 16, then 16, then 0. Lin's value is 16; Ada's value is updated to 16; Sam is absent, so get returns the supplied default 0 without adding Sam.",
      feedback: {
        correct:
          "You separated three cases. One is a lookup. One is an update to an existing key. One is a read of an absent key with a default.",
        incorrect:
          "ages[\"Ada\"] = 16 does not create a second Ada. The third print reads Sam, who is not there, so get uses 0.",
      },
    },
    {
      id: "p2",
      prompt:
        "What is printed?\ncounts = {}\nfor letter in [\"a\", \"b\", \"a\"]:\n    counts[letter] = counts.get(letter, 0) + 1\nprint(counts[\"a\"])\nprint(counts.get(\"z\", 0))",
      hint: "Trace the count after each letter. A get call never adds the key z.",
      answer:
        "It prints 2, then 0. The first a creates count 1, b creates count 1, and the second a updates count to 2. z was never seen, so get returns 0.",
      feedback: {
        correct:
          "You traced the stored count and noticed that get does not insert the absent key.",
        incorrect:
          "The second a reads the stored count 1 and stores 2. The last get(\"z\", 0) returns 0 and adds no key.",
      },
    },
    {
      id: "p3",
      prompt:
        "This program crashes on its second line:\ninventory = {\"pen\": 3}\ninventory[\"book\"] += 1\nExplain the error and repair it so book starts at 1 if it is missing.",
      hint: "The right side reads book before the assignment. Does book exist in the literal?",
      answer:
        "book is not a key, so inventory[\"book\"] raises KeyError before the addition can happen. Repair it with inventory[\"book\"] = inventory.get(\"book\", 0) + 1, which supplies 0 for the missing key and stores 1.",
      feedback: {
        correct:
          "You found the missing-key read. You repaired the meaning of an unseen item instead of catching the error.",
        incorrect:
          "The literal holds only pen. Reading inventory[\"book\"] on the right raises KeyError. Use get with 0 to set the first stock.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Repair this frequency counter so it counts every word without crashing. It should print 3 for pen and 2 for the number of distinct words. Do not use a function; write the counting loop directly.",
      modelAnswer:
        `words = ["pen", "book", "pen", "pen"]
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts["pen"])
print(len(counts))`,
      code: {
        starterCode:
          `words = ["pen", "book", "pen", "pen"]
counts = {}
for word in words:
    counts[word] = counts[word] + 1
print(counts["pen"])
print(len(counts))`,
        timeoutMs: 12000,
        tests: [
          {
            name: "pen is counted three times and the dictionary has two keys",
            expectedStdout: "3\n2",
          },
        ],
      },
      marking: [
        "Uses get(word, 0) or a membership check so the first occurrence is handled.",
        "Stores the incremented count back under the same key.",
        "Updates the dictionary inside the loop rather than defining a helper function.",
        "Prints 3 for pen and 2 for len(counts), showing the difference between occurrences and distinct keys.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What is printed? scores = {'Ada': 8, 'Lin': 10, 'Sam': 0}; print(scores['Sam']); print(scores.get('Kai', 0)); print(len(scores))",
      modelAnswer: "0\n0\n3",
      marking: [
        "Reads Sam's stored value of 0 rather than treating 0 as missing.",
        "Returns 0 for the absent Kai without adding a fourth key.",
        "Reports len(scores) as 3, the number of distinct keys.",
      ],
      check: { accepted: ["0\n0\n3", "0 0 3"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "What is printed? stock = {'ink': 0}; print(stock.get('ink', 5)); print(stock.get('pen', 5))",
      modelAnswer:
        "The first line prints 0, because ink exists with the stored value 0; the default 5 is not used when the key exists. The second line prints 5, because pen is absent and get returns the supplied default without adding the key.",
      marking: [
        "Prints 0 for ink because the stored value is 0, not missing.",
        "Prints 5 for pen because the key is absent.",
        "Distinguishes a stored zero from a missing key.",
      ],
      check: { accepted: [ "The first line prints 0, because ink exists with the stored value 0; the default 5 is not used when the key exists. The second line prints 5, because pen is absent and get returns the supplied default without adding the key.", "0 then 5","0\n5", "0 5"] },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A program must record how many times each product code is scanned. Would you use a list or a dictionary? Give one reason and one limitation of your choice.",
      modelAnswer:
        "A dictionary, keyed by product code. Each scan can update that code's count without searching the whole collection, and a repeated code updates one entry. A limitation is that the keys must be unique and immutable, and a dictionary is not accessed by position when order matters.",
      marking: [
        "Chooses a dictionary and names lookup or update by key as the reason.",
        "States a real limitation: unique keys, immutable keys or no positional access.",
        "Distinguishes counting occurrences from storing an ordered sequence.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "A stock dictionary starts with pens: 3. The programmer writes stock['pens'] = 5 and the result is 5, not 8. Identify the fault, explain what the assignment does to the old value, and write the statement that adds 5 instead.",
      modelAnswer:
        "Assigning stock['pens'] = 5 replaces the value; it does not read the old one. The dictionary does not add automatically. Read the old value and add: stock['pens'] = stock['pens'] + 5, which is 3 + 5 = 8. The augmented form stock['pens'] += 5 does the same thing.",
      marking: [
        "Identifies the assignment as replacement rather than addition.",
        "Explains that the old value must be read before the new value is stored.",
        "Gives stock['pens'] = stock['pens'] + 5 or the equivalent += update.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A shelf scanner has already produced this list of product codes: codes = ['A1', 'B2', 'A1', 'A1']. Write a loop that counts how often each code appears. Do not use a function. Print the count for A1 and the number of distinct codes. Explain why those two numbers differ.",
      whyItTransfers:
        "The lesson counts a supplied list of words. Here the items are product codes and the output is a stock count. The learner must reuse the dictionary-update pattern and interpret the difference between total scans and distinct codes, rather than repeat the words from the lesson.",
      answer:
        "codes = ['A1', 'B2', 'A1', 'A1']\ncounts = {}\nfor code in codes:\n    counts[code] = counts.get(code, 0) + 1\nprint(counts['A1'])\nprint(len(counts))\n\nThe program prints 3 for A1 and 2 for the number of distinct codes. There are four scans in total, but A1 was scanned three times and B2 once, so the dictionary has two keys. len(counts) counts distinct keys, not occurrences.",
      marking: [
        "Builds a dictionary and updates it inside the loop without a function definition.",
        "Uses get(code, 0) or an equivalent check so the first scan is handled.",
        "Prints 3 for A1 and 2 for the number of distinct codes.",
        "Explains that length counts distinct keys, not total scans.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What does scores[\"Ada\"] mean, and how is it different from scores[0]?",
      answer:
        "It looks up the value stored under the key Ada. scores[0] would look for the key 0, not the first position; dictionaries are not indexed by position.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does counts[word] += 1 fail for a new word, and what expression handles it?",
      answer:
        "The right-hand side reads a missing key and raises KeyError. Use counts[word] = counts.get(word, 0) + 1, which supplies zero for the first occurrence.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "When is a list a better choice than a dictionary?",
      answer:
        "When order and position matter, when the collection needs to grow at one end, or when the same value may appear repeatedly without a unique label. A dictionary is for lookup by a unique key.",
      when: "month-later",
    },
  ],

  summary: [
    "A dictionary maps unique keys to values; access is by key, not by position.",
    "Assigning to an existing key updates its value, while reading a missing key raises KeyError.",
    "Use get(key, default) when absence has a defined meaning, and use in when the program must distinguish absence from a stored value.",
    "Frequency counting works because each key holds its own running count; len(counts) counts distinct keys, not occurrences.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every dictionary literal is short enough to read one pair at a time, and each trace states key, stored value and updated value in words.",
    },
    {
      need: "dyslexia",
      alternative:
        "The lesson uses one statement per line, names keys in full and avoids relying on brace counting or punctuation alone to convey structure.",
    },
    {
      need: "colour-vision",
      alternative:
        "Keys and values are named in prose and separated by labels, not distinguished by colour or shading.",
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
