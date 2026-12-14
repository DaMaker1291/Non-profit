import type { AuthoredLesson } from "../../lesson-contract";

// CONDITIONALS ARE WHERE A PROGRAM STOPS RUNNING EVERY LINE AND STARTS CHOOSING
// A PATH. The lesson makes the branch the object of study: a trace shows which
// branch ran and why, the boundary tests show that order matters, and the
// debug exercise separates `=` from `==` and independent `if`s from `elif`.
export const COMPUTING_CONDITIONALS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "conditionals",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, programming: selection, Boolean conditions, if/elif/else",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content. No specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Write an if/elif/else decision that chooses exactly one branch for every possible input.",
      evidence:
        "Given a set of ranges, the learner writes a program whose branches cover the whole number line without gaps or overlaps, and whose output matches each range.",
    },
    {
      statement:
        "Trace a conditional program and state which branch runs and why.",
      evidence:
        "The learner records the value of the condition at each test, identifies the first true branch, and explains why later branches are skipped.",
    },
    {
      statement:
        "Diagnose a boundary or ordering bug in a conditional and repair it.",
      evidence:
        "The learner explains why a threshold placed in the wrong order makes a later branch unreachable, or why an independent if can print two labels, and gives a corrected program.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["variables"],
    check: [
      {
        id: "d1",
        question: "What is the difference between assigning a value and comparing two values?",
        answer:
          "Assignment stores a value under a name using one equals sign. Comparison asks whether two values are equal using two equals signs, and produces True or False.",
        targets: ["variables"],
      },
      {
        id: "d2",
        question:
          "What does this print?\nscore = 40\nscore = score + 5\nprint(score)",
        answer:
          "45. The old value 40 is read, 5 is added, and the result is stored back in score before it is printed.",
        targets: ["variables"],
      },
    ],
  },

  introduction: {
    hook:
      "A thermostat does not heat a room all the time. It checks the temperature. It compares that reading with a target. Then it chooses one action: heat the room, or stop. That choice is a conditional. A game uses the same idea to decide if you have won. A website uses it to check a password. A phone uses it to warn you about storage.",
    why:
      "A conditional lets a program choose a path. Without one, every line runs in order. The condition is a Boolean expression. It evaluates to True or False. Comparisons such as ==, !=, < and > build one. The words and, or and not combine them. An if runs its block only when the condition is true. An elif is tested only after every earlier test was false. An else runs when nothing matched. The order of the tests is part of the logic. It is not decoration. Most conditional bugs are boundary bugs or ordering bugs.",
  },

  explanation: [
    {
      heading: "A condition is a question with a True or False answer",
      paragraphs: [
        "A comparison such as temperature >= 30 produces a Boolean value. That value is True or False. An if statement can use it directly. A comparison is not an assignment. temperature = 30 stores 30 in the variable. temperature == 30 asks whether the variable already holds 30. Python rejects the mixed use as a syntax error. In some other languages the same slip becomes a silent bug.",
        "Conditions combine with and, or and not. The word and needs both sides true. The word or needs at least one. The word not reverses a Boolean. A range check written as 0 < score < 100 is valid Python. It means both comparisons must hold. A long condition can be named in a variable. A good name makes the branch readable. A branch nobody can read is a branch nobody can check.",
      ],
    },
    {
      heading: "if, elif and else choose one path, in order",
      paragraphs: [
        "Python tests the if condition first. If it is true, the indented block runs. Every later elif and else is then skipped. If it is false, the next elif condition is tested. The else block runs only when no earlier condition was true. This is why an elif chain prints at most one label. A series of separate if statements can print several.",
        "The order of the tests matters when the ranges overlap. Suppose the first test is temperature >= 20 and the second is >= 30. A temperature of 35 matches the first test. It prints the warm label and never reaches hot. The more specific or extreme condition must come first. Writing the ranges in ascending order is a common habit. It is wrong for a chain that classifies by threshold.",
      ],
    },
    {
      heading: "Boundaries decide whether a value belongs to this branch or the next",
      paragraphs: [
        "A boundary is the value where one range ends and another begins. The choice between > and >= decides which branch owns that value. Say 30 should count as hot. Then the test must be >= 30. With > 30, a temperature of exactly 30 falls to the warm branch. Neither operator is right in every case. The ranges decide, and the tests must include the boundary.",
        "A complete set of branches has no gaps and no overlaps. A temperature classifier might use three ranges. They are below 20, from 20 to 29, and 30 or above. Take a first test of < 20, a second of < 30, and an else for the rest. Every number then has one home. Test 19, 20, 29, 30 and 35. That covers both boundaries and the two interior regions. Testing only 25 proves almost nothing.",
      ],
    },
    {
      heading: "Trace the condition, not just the output",
      paragraphs: [
        "A trace for a conditional records each test and its result. It also records the branch each result selects. Take temperature = 26. The first test 26 >= 30 is False. The second test 26 >= 20 is True. The program prints warm. A learner who writes only the output can be right by luck. A learner who records False then True has shown why the branch ran.",
        "The same trace exposes a dead branch. If the first condition is always true, the later branches can never run. That is not a runtime error. The program behaves as if the later code were absent. Reading the trace is how you notice a dead branch. Testing a value that should reach it is how you prove the bug.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "This program sorts a temperature into one of three labels. The tests run from the highest threshold down. A hot day cannot be caught by the warm branch first.",
      notation:
        "temperature = 26\nif temperature >= 30:\n    print(\"hot\")\nelif temperature >= 20:\n    print(\"warm\")\nelse:\n    print(\"cool\")",
      caption:
        "Only one branch can run. A true first condition skips the elif and the else completely. The program prints hot once and then moves on.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "Trace the program with temperature = 26. The first comparison is false. The second comparison is true. The else is skipped, because a branch has already run.",
      notation:
        "temperature = 26 · 26 >= 30 = False · 26 >= 20 = True · output = \"warm\"",
      caption:
        "The trace records the value of each test, not just the final print. That is how the branch is justified, and how a wrong prediction becomes visible.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "Five tests cover the two boundaries and the three regions. The values 30 and 20 matter most. A wrong operator changes the branch at exactly those values.",
      notation:
        "35 → \"hot\" · 30 → \"hot\" · 29 → \"warm\" · 20 → \"warm\" · 19 → \"cool\"",
      caption:
        "Testing only 26 would pass even if the boundary operators were wrong. The boundary tests separate a correct classifier from one that only looks correct at a glance.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "This program should print one label. A temperature of 35 prints both warm and hot. The two if statements are independent, so the first one does not stop the second.",
      notation:
        "temperature = 35\nif temperature >= 20:\n    print(\"warm\")\nif temperature >= 30:\n    print(\"hot\")\n\n# repair: use elif so only one branch runs\nif temperature >= 30:\n    print(\"hot\")\nelif temperature >= 20:\n    print(\"warm\")\nelse:\n    print(\"cool\")",
      caption:
        "The comparison is not the bug. The bug is that the two branches are independent. The lower threshold is also tested first, so the hotter branch never runs alone.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trace this program and state its output:\ntemperature = 18\nif temperature >= 30:\n    print(\"hot\")\nelif temperature >= 20:\n    print(\"warm\")\nelse:\n    print(\"cool\")",
      steps: [
        {
          move: "Evaluate the first condition: 18 >= 30 is False.",
          why:
            "The if branch is tested first. A false result skips its block. The program then moves to the next test.",
        },
        {
          move: "Evaluate the second condition: 18 >= 20 is False.",
          why:
            "The elif is reached only because the first test failed. It is also false, so the warm branch is skipped.",
        },
        {
          move: "No earlier branch ran, so run the else block and print cool.",
          why:
            "The else is the fallback for every value that matched nothing. It is not a test of its own.",
        },
      ],
      answer:
        "Both threshold tests are false, so the else branch runs and the output is cool.",
    },
    {
      id: "w2",
      prompt:
        "This program should print one label for any temperature, but 35 prints two:\ntemperature = 35\nif temperature >= 20:\n    print(\"warm\")\nif temperature >= 30:\n    print(\"hot\")\nExplain the bug and repair it.",
      steps: [
        {
          move:
            "Notice that the two if statements are independent. The first does not stop the second.",
          why:
            "An elif is skipped once an earlier branch has run. A new if starts a new decision, so both blocks can run for one value.",
        },
        {
          move:
            "Check the order of the thresholds: the lower one is tested first.",
          why:
            "A value of 35 satisfies the lower test, so it prints warm first. Even with elif, hot would stay unreachable for that value.",
        },
        {
          move:
            "Repair the program: test the higher threshold first, then use elif.",
          why:
            "The most specific condition must be evaluated before the general one. The elif makes exactly one branch run.",
        },
      ],
      answer:
        "The two if statements are independent, and the lower threshold is tested first. Test temperature >= 30 first, then elif temperature >= 20, then else, so 35 prints only hot.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A single equals sign can compare two values; == is only a style choice.",
      whyItFails:
        "In Python, = assigns a value and == compares two values. Writing if score = 90 is a syntax error. The condition must produce True or False, not store a value. A language that allows assignment inside a condition can change the variable instead.",
      correction:
        "Read = as 'becomes' and == as 'is equal to'. A line that asks a question needs two equals signs.",
      contrast: {
        wrong: "if score = 90:",
        right: "if score == 90:",
      },
    },
    {
      id: "m2",
      belief: "elif is another way to write if, so it cannot change the output.",
      whyItFails:
        "An elif is tested only after every earlier condition was false. It is skipped once a branch has run. A separate if is always tested. Two independent if statements can print two labels for one value. An if/elif chain prints at most one.",
      correction:
        "Use elif when the conditions are alternatives that exclude each other. Use separate if statements only when more than one action should happen.",
      contrast: {
        wrong: "if hot: print hot; if warm: print warm (both can run)",
        right: "if hot: print hot; elif warm: print warm (only one runs)",
      },
    },
    {
      id: "m3",
      belief: "The order of the tests does not matter, because the program checks them all.",
      whyItFails:
        "An if/elif chain stops at the first true branch. A broad test such as temperature >= 20 can come before a narrow one such as >= 30. Then every hot value is caught by the broad test. The hot branch is never reached.",
      correction:
        "Order the tests from the most specific range to the least. Test a value from every range, including both boundaries, to prove each branch is reachable.",
      contrast: {
        wrong: "test >= 20 before >= 30, so 35 is labelled warm",
        right: "test >= 30 before >= 20, so 35 is labelled hot",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "Trace this program for n = 7 and state the output.\nProgram:\nn = 7\nif n > 10:\n    print(\"large\")\nelif n > 5:\n    print(\"medium\")\nelse:\n    print(\"small\")",
      hint:
        "Evaluate n > 10 first. If it is false, evaluate n > 5 before you choose the else.",
      answer:
        "7 > 10 is false, and 7 > 5 is true, so the program prints medium. The else is skipped.",
      feedback: {
        correct:
          "You evaluated both tests in order and stopped at the first true branch.",
        incorrect:
          "The first test is false, but the second is true. The else runs only when every test is false.",
      },
    },
    {
      id: "p2",
      prompt:
        "A score of exactly 50 should count as a pass. The program uses if score > 50: print(\"pass\"). What is wrong, and how do you repair it?",
      hint:
        "Decide which side of the boundary 50 belongs to. Then choose > or >=.",
      answer:
        "The test excludes 50, so a learner who scores exactly 50 is not given the pass label. Change the comparison to score >= 50 so the boundary value is included.",
      feedback: {
        correct:
          "You found the boundary bug and changed the operator. You did not add a special case.",
        incorrect:
          "The problem is exactly 50. Decide whether 50 should pass, then choose the operator that includes it.",
      },
    },
    {
      id: "p3",
      prompt:
        "Why can this program print two labels for one value?\nif temperature >= 20:\n    print(\"warm\")\nif temperature >= 30:\n    print(\"hot\")",
      hint:
        "Does the first if stop the second one from being tested?",
      answer:
        "The two if statements are independent, so both conditions are tested. A temperature of 35 satisfies both, so both blocks run. Using elif for the second test makes the branches alternatives and ensures only one label prints.",
      feedback: {
        correct:
          "You explained that the two decisions are independent, not just the output.",
        incorrect:
          "There is no elif between them. Each if starts a new decision. So the first true branch does not skip the second.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Repair this program. Calls with 90 and 50 print the wrong labels. Include each boundary in its correct branch.",
      modelAnswer:
        "def label(score):\n    if score >= 90:\n        return \"excellent\"\n    elif score >= 50:\n        return \"pass\"\n    else:\n        return \"retry\"\n\nprint(label(90))\nprint(label(50))\nprint(label(49))",
      marking: [
        "Tests the higher boundary first, so a score of 95 is not caught by the pass branch.",
        "Uses >= for both 90 and 50 so the boundary values are included in the intended branches.",
        "Uses elif rather than a second independent if, so exactly one label is printed.",
        "Has an else that handles every score below 50, including zero.",
      ],
      code: {
        starterCode:
          "def label(score):\n    if score > 90:\n        return \"excellent\"\n    elif score > 50:\n        return \"pass\"\n    else:\n        return \"retry\"\n\nprint(label(90))\nprint(label(50))\nprint(label(49))",
        tests: [{
          name: "both boundaries enter the intended branch",
          expectedStdout: "excellent\npass\nretry",
        }],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What is printed by this program?\nn = 20\nif n > 20:\n    print(\"over\")\nelif n == 20:\n    print(\"exactly\")\nelse:\n    print(\"under\")",
      modelAnswer: "exactly",
      marking: [
        "Evaluates n > 20 as false for n = 20.",
        "Recognises that the elif equality test is true, so its branch runs.",
      ],
      check: { accepted: ["exactly"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Explain why replacing elif with a second if can change the output. Assume the conditions are unchanged.",
      modelAnswer:
        "An elif is tested only when every earlier condition was false, and it is skipped once a branch has run. A second if is a new decision, so it is tested even if the first branch already ran. If a value satisfies both conditions, the chain prints one label while the two independent ifs print two. The conditions are the same, but the control flow is different.",
      marking: [
        "States that elif is skipped after an earlier true branch.",
        "States that a separate if is always tested, regardless of earlier branches.",
        "Gives an example where one value satisfies both conditions and produces two outputs.",
        "Connects the difference to control flow, not to the truth value of the conditions.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "For temperature = 35 this program prints both 'warm' and 'hot': if temperature >= 20 prints warm, then a separate if temperature >= 30 prints hot. Explain why both branches run. Repair the chain so only 'hot' is printed.",
      modelAnswer:
        "The two if statements are independent decisions. Both conditions are true at 35, so both bodies run in order. An elif is tested only when the earlier condition was false, so order the most specific case first: if temperature >= 30 print hot; elif temperature >= 20 print warm; else print cool. Then 35 matches the first branch and the rest are skipped.",
      marking: [
        "Explains that separate if statements are each tested, so both true conditions run.",
        "Uses if/elif/else so only one branch can run.",
        "Orders the most specific threshold first, so 35 prints only hot.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A traffic light controller receives a colour name and must print stop for red, ready for amber, and go for green. Any other input must print unknown. Write the conditional structure and explain how you ordered the branches.",
      whyItTransfers:
        "The lesson uses numeric thresholds. Here the conditions are equality tests on strings, and the final case is an unrecognised input rather than a numeric range. The same if/elif/else structure applies, but the learner must choose equality rather than ordering and must include a fallback that is not a threshold.",
      answer:
        "colour = input(\"Colour: \")\nif colour == \"red\":\n    print(\"stop\")\nelif colour == \"amber\":\n    print(\"ready\")\nelif colour == \"green\":\n    print(\"go\")\nelse:\n    print(\"unknown\") The branches are equality tests, so their order does not create overlapping ranges; the else handles every value that is not one of the three recognised colours.",
      marking: [
        "Uses == for string comparisons, not =.",
        "Uses elif so exactly one label is printed.",
        "Includes an else for an unrecognised colour.",
        "Explains that equality tests do not have the same ordering hazard as overlapping numeric ranges.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between = and == in Python?",
      answer:
        "= assigns a value to a name; == compares two values and produces True or False.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "When is the else block of an if/elif/else chain executed?",
      answer:
        "Only when none of the if or elif conditions was true.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Why should the condition temperature >= 30 come before temperature >= 20 in an elif chain?",
      answer:
        "Because a value of 30 or more also satisfies the lower test, so the lower branch would catch it first and the hotter branch would never run.",
      when: "month-later",
    },
  ],

  summary: [
    "A condition is a Boolean expression that evaluates to True or False; == compares, while = assigns.",
    "An if/elif/else chain tests conditions in order and runs at most one branch, skipping the rest once a branch has run.",
    "Order matters when ranges overlap: test the most specific or highest threshold first, and include the boundary values deliberately.",
    "A complete conditional covers every possible input and is checked at both boundaries, not only in the middle of a range.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every code listing is also described in prose, and the trace is written as a sequence of values and true/false results rather than as an image.",
    },
    {
      need: "colour-vision",
      alternative:
        "Branches are labelled by name (if, elif, else) and by their output, never by colour alone.",
    },
    {
      need: "dyslexia",
      alternative:
        "The syntax is introduced one construct at a time, with the same short example extended rather than replaced, and indentation is described explicitly because Python uses it as syntax.",
    },
    {
      need: "motor",
      alternative:
        "The assessment accepts typed code; no drag-and-drop or timed interaction is required.",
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
        "All explanations, examples, practice and assessments are original to OpenMind.",
    },
    {
      sourceId: "gcse-computing-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE computer science subject content for selection.",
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
