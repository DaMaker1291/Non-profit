import type { AuthoredLesson } from "../../lesson-contract";

// One representative Computing lesson, authored to openmind.lesson/1.0.
//
// WHY THIS CONCEPT. "What is code?" is usually taught as vocabulary and
// finishes with a definition. A learner who can only define code cannot read a
// program, predict it, or find the line that made it wrong — and those are the
// three things every later Computing concept assumes.
export const COMPUTING_WHAT_IS_CODE: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "what-is-code",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, programming: sequence, selection and iteration",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited against the published subject content; no specification text reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Read a short program and predict its output without running it.",
      evidence:
        "Given a loop that adds the numbers one to five, the learner states that the output is fifteen and can point to the line where the running total changes.",
    },
    {
      statement:
        "Trace a program's variables one line at a time and record their values.",
      evidence:
        "The learner produces a table whose rows are the loop iterations and whose columns are the loop variable and the running total, and the final row matches the printed output.",
    },
    {
      statement:
        "Find a fault in a program by comparing the trace with the intended behaviour, and repair it.",
      evidence:
        "Given a loop that starts at zero or stops one iteration early, the learner names the line, states what it should be, and explains why the change fixes the output.",
    },
  ],

  priorKnowledge: {
    conceptIds: [],
    check: [
      {
        id: "d1",
        question:
          "A recipe says: crack two eggs, whisk, then pour into a pan. Does the order matter?",
        answer:
          "Yes. Steps in a sequence happen in order, and swapping them changes the result — pouring unwhisked eggs into a pan is a different outcome.",
        targets: ["what-is-code"],
      },
      {
        id: "d2",
        question: "What is a variable in mathematics?",
        answer:
          "A name that stands for a value which can change, such as x in an equation.",
        targets: ["what-is-code"],
      },
    ],
  },

  introduction: {
    hook:
      "A calculator does not know what a number is. Press the buttons in one order and you get an answer. Press the same buttons in another order and the answer changes. The machine did exactly what you told it both times.",
    why:
      "Code is a list of instructions. A computer follows them exactly, in order, with no judgement. That is why a program can be wrong and still run perfectly. The computer has no idea what you meant. Reading code means predicting what the machine will do. It is the only reliable way to find out why it did something else.",
  },

  explanation: [
    {
      heading: "A program is a list of instructions",
      paragraphs: [
        "A program is a list of instructions. A computer follows each instruction in turn, starting at the top. Each line does one small job. It might store a value, add two numbers, compare two values, or print something. Nothing happens unless an instruction asks for it. That is why the order matters. Move one line and the result can change. The computer has no idea what you meant. It carries out what you wrote.",
        "People write programs in a high-level language such as Python. A high-level language uses words and symbols that people can read. A computer cannot run those words directly. It needs machine code, which is a pattern of binary digits. A compiler translates the whole program before it runs. An interpreter translates and runs it line by line. Both can spot a syntax error, which is a line that breaks the language rules. Neither can spot a logic error. A logic error is a program that runs and gives the wrong answer. A run-time error is different again. The program starts, then stops at a step it cannot do.",
      ],
    },
    {
      heading: "Variables hold values",
      paragraphs: [
        "A variable is a name for a value kept in memory. The line total = 0 puts zero into a variable called total. On a later line, total = total + 5 means two things. First, work out the old value plus five. Then store the result back under the same name. The single equals sign is an instruction to store. It does not claim that both sides are equal. Read it as becomes.",
        "This rule lets you follow a program by hand. A trace writes down the value in each variable after every line. That row of values is the state of the program at that moment. When the trace reaches the end, it shows the output. A program can also take input from a user. It sends output to the screen. Read the input, trace the steps, and predict the result. Guessing skips this work and often gets it wrong.",
      ],
    },
    {
      heading: "Selection and iteration change which lines run",
      paragraphs: [
        "An if statement runs a block only when a condition is true. A for loop repeats a block. The loop notes the values it will take, one at a time. The body runs once for each value. How many values there are decides how many passes happen. That count is part of the program, not a guess. A while loop repeats while its condition stays true. A condition that never turns false makes it run forever.",
        "Together these ideas let a short program do a great deal of work. They are also where most wrong predictions begin. A reader who assumes the loop runs five times may never check the list. Writing the values down takes a few seconds. The list itself settles the question.",
      ],
    },
    {
      heading: "A trace turns a wrong answer into a named line",
      paragraphs: [
        "A trace is a table. Give each changing variable a column and each pass a row. Fill in the row by reading the program line by line. Do not skip ahead and do not use the answer you hoped for. The bottom row gives the final values, so it gives the output. If your trace disagrees with the predicted output, one of the rows holds the fault.",
        "Debugging starts with what the program actually did. Compare that with what it should do. A wrong total can mean the loop stopped early. It can also mean the total started with the wrong value. The trace shows which one it is. That is why a trace beats a guess. A guess points at the whole program. A trace points at a line.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "This program adds the numbers from one to five. Read it as five small instructions plus one loop. Do not read it as a sentence.",
      notation: "total = 0\nfor n in range(1, 6):\n    total = total + n\nprint(total)",
      caption:
        "The loop variable n takes the values one, two, three, four and five. The running total is updated once for each value. The print happens after the loop ends.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "This is the trace of the program above. Each row is one pass through the loop. The last row shows the state when the loop ends.",
      notation: "n = 1  total = 1\nn = 2  total = 3\nn = 3  total = 6\nn = 4  total = 10\nn = 5  total = 15",
      caption:
        "The total after the last pass is fifteen, so the program prints fifteen. If your prediction differs, the disagreement sits in one of these five rows.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "Three tests for a program that adds the numbers from one to n. One case is normal, one sits on the boundary, and one is invalid. A program that works for five can still fail at zero.",
      notation: "n = 5 → 15\nn = 1 → 1\nn = 0 → 0",
      caption:
        "The boundary case catches a loop written as range(1, n) instead of range(1, n + 1). With n equal to one, the faulty loop adds nothing and returns zero.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "A faulty version of the same program. The loop stops one value early. The last addition never happens.",
      notation: "total = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)",
      caption:
        "The output is ten rather than fifteen. The fault sits in the upper bound of the range. The addition is right and the print is right.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Predict the output of this program without running it:\n\ntotal = 0\nfor n in range(1, 6):\n    total = total + n\nprint(total)",
      steps: [
        {
          move:
            "Count the passes first. range(1, 6) gives one, two, three, four and five, so five passes.",
          why:
            "The upper bound of a range is exclusive in Python. Reading it as inclusive gives four passes and a wrong total. That is the most common prediction error in this shape.",
        },
        {
          move:
            "Trace the total. After one it is one. After two it is three. After three it is six. After four it is ten. After five it is fifteen.",
          why:
            "Each pass adds the current loop value to what the box already holds. Writing the values down makes the final answer checkable instead of remembered.",
        },
        {
          move: "Read the print line. It sits outside the loop. It runs once, after the last pass, and prints fifteen.",
          why:
            "Indentation decides which lines belong to the loop. A print inside the loop would print five times, once per pass.",
        },
      ],
      answer: "The program prints 15.",
    },
    {
      id: "w2",
      prompt:
        "This program is meant to add the numbers from one to five but prints ten. Find the fault and repair it:\n\ntotal = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)",
      steps: [
        {
          move:
            "Trace the program as written. n takes one to four, so the totals are one, three, six and ten.",
          why:
            "A trace turns 'it is wrong' into 'it stops after four'. Debugging starts from what the program did, not from what it should have done.",
        },
        {
          move:
            "Compare the trace with the intent. The addition is right and the print is right, but the last pass is missing.",
          why:
            "Two parts of the program behave correctly, so the fault is in the loop bound. Editing the addition would break a part that works.",
        },
        {
          move: "Repair the range to range(1, 6), then trace again. The final total is fifteen, which is the output you wanted.",
          why:
            "An exclusive upper bound is one more than the last value you need. Tracing again confirms the repair instead of assuming it.",
        },
      ],
      answer: "Change range(1, 5) to range(1, 6). The output becomes 15.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The computer works out what you meant, so small code mistakes are harmless.",
      whyItFails:
        "A computer runs the instructions it is given. No step checks intent. A loop that runs four times is not a rough version of five. It is a different program that looks similar.",
      correction:
        "Read the program as written, not as intended. If the code does not say it, it does not happen. That is why a trace beats intuition.",
      contrast: {
        wrong: "it obviously means one to five, so the computer will add all five",
        right: "range(1, 5) stops at four, so the computer adds four numbers",
      },
    },
    {
      id: "m2",
      belief: "A program that runs without an error message is correct.",
      whyItFails:
        "An error message only says the program could not run. A program with the wrong answer runs perfectly. Ten is a valid output of the faulty loop. The computer cannot know that fifteen was wanted.",
      correction:
        "Test correctness against expected outputs. Never against the absence of a crash. Use a normal case, a boundary case and an invalid case.",
      contrast: {
        wrong: "no error, so it works",
        right: "it runs and prints 10, but the test says 15, so it is wrong",
      },
    },
    {
      id: "m3",
      belief: "The equals sign in total = total + 5 is a mathematical equation.",
      whyItFails:
        "As an equation it says total equals itself plus five, which cannot be. The line is not a claim about equality. It is an instruction to work out the right side and store the result.",
      correction:
        "Read assignment as 'becomes'. The right side is worked out first with the current value. The result then replaces what the variable held.",
      contrast: {
        wrong: "total = total + 5 is impossible, so nothing changes",
        right: "total becomes its old value plus five",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "How many times does the body of this loop run?\n\nfor i in range(0, 4):\n    print(i)",
      hint: "List the values range(0, 4) produces before you count them.",
      answer: "Four times, printing 0, 1, 2 and 3.",
      feedback: {
        correct:
          "You listed the values the range produces. That beats counting to the end number, and it is the reliable method.",
        incorrect:
          "The upper bound is exclusive, so 4 never appears. List the values first, then count the list.",
      },
    },
    {
      id: "p2",
      prompt:
        "Trace this program and state its output.\n\nProgram:\ntotal = 1\nfor n in range(1, 4):\n    total = total + n\nprint(total)",
      hint: "Start from one. Add one, then two, then three.",
      answer: "Seven: one plus one is two, plus two is four, plus three is seven.",
      feedback: {
        correct:
          "Your trace carried the running total forward from the pass before. It did not restart at the loop value.",
        incorrect:
          "Check whether you restarted from the loop value. Each pass updates what the box already holds.",
      },
    },
    {
      id: "p3",
      prompt:
        "This loop is meant to print the numbers 1 to 5 but prints 1 to 4. What single change fixes it?\n\nfor i in range(1, 5):\n    print(i)",
      hint: "Find the missing value first. Then ask what the upper bound must be.",
      answer: "Change the range to range(1, 6).",
      feedback: {
        correct:
          "You changed the bound and left the start alone. That is the only edit that adds five without a duplicate.",
        incorrect:
          "Starting at zero would add a number you do not want. The missing value sits at the top of the range.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "The starter program stops at 8. Repair it to total the even numbers from 2 to 10. Then give the trace for two iterations.",
      modelAnswer:
        "total = 0\nfor n in range(2, 11, 2):\n    total = total + n\nprint(total)\n\nThe trace is: n = 2 gives total 2; n = 4 gives total 6; and so on to n = 10, which gives 30. The output is 30.",
      marking: [
        "Uses a loop with an upper bound that includes ten.",
        "Updates a running total inside the loop rather than recomputing it from scratch.",
        "Prints the total after the loop, not inside it.",
        "Gives a trace whose final value matches the stated output.",
      ],
      code: {
        starterCode:
          "total = 0\nfor n in range(2, 8, 2):\n    total = total + n\nprint(total)",
        tests: [{ name: "the total includes 10", expectedStdout: "30" }],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Explain why a program with no error message can still be wrong. Use an example from a loop in your answer.",
      modelAnswer:
        "An error message only means the program could not run. A loop with the wrong upper bound still runs and still prints a number; the number is simply not the one intended. For example, range(1, 5) adds one to four and prints ten, which is a valid output of a wrong program.",
      marking: [
        "Distinguishes a runtime error from an incorrect output.",
        "Gives a concrete loop example with a wrong bound.",
        "States that correctness is judged against expected output, not against the absence of a crash.",
      ],
    },
    {
      id: "a3",
      kind: "ordering",
      prompt:
        "Put these steps in the order a program runs them. Use Up and Down; no dragging is required.",
      modelAnswer:
        "A total starts at zero. The loop visits each even number, adds that number to the total, and only after the loop finishes does the program print the total. Printing inside the loop would show every intermediate total instead of the final one.",
      marking: [
        "Starts by setting the running total to zero.",
        "Visits each even number in turn.",
        "Adds the current number to the running total inside the loop.",
        "Prints the total only after the loop has finished.",
      ],
      ordering: {
        items: [
          { id: "s1", text: "Set the running total to 0." },
          { id: "s2", text: "Print the running total." },
          { id: "s3", text: "For each even number from 2 to 10, repeat the next step." },
          { id: "s4", text: "Add the current number to the running total." },
        ],
        correctOrder: ["s1", "s3", "s4", "s2"],
      },
    },
    {
      id: "a4",
      kind: "matching",
      prompt:
        "Match each programming idea to the behaviour it describes.",
      modelAnswer:
        "Sequence means statements run in the written order. Selection chooses between paths using a condition. Iteration repeats a block. A variable is named storage whose value can change. A trace records the values at each step so the behaviour can be checked.",
      marking: [
        "Matches sequence with ordered execution.",
        "Matches selection with a conditional choice of path.",
        "Matches iteration with repetition.",
        "Matches a variable with named, changeable storage.",
        "Matches a trace with recording values step by step.",
      ],
      matching: {
        leftHeading: "Programming idea",
        rightHeading: "Behaviour",
        left: [
          { id: "c1", text: "Sequence" },
          { id: "c2", text: "Selection" },
          { id: "c3", text: "Iteration" },
          { id: "c4", text: "Variable" },
          { id: "c5", text: "Trace" },
        ],
        right: [
          { id: "b1", text: "Statements execute in the order written" },
          { id: "b2", text: "A condition chooses which path runs" },
          { id: "b3", text: "A block of statements repeats" },
          { id: "b4", text: "Named storage whose value can change" },
          { id: "b5", text: "A record of values at each step" },
        ],
        pairs: { c1: "b1", c2: "b2", c3: "b3", c4: "b4", c5: "b5" },
      },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "This program should print the total of 2, 4, 6 and 8, which is 20, but it prints 12: total = 0; for n in range(2, 8, 2): total = total + n; print(total). Trace the running total after each pass. Name the line to change and give its repair. State the new output.",
      modelAnswer:
        "range(2, 8, 2) produces 2, 4 and 6, so the running total is 2, then 6, then 12. The upper bound excludes 8. Change the loop line to for n in range(2, 10, 2): total = total + n. The passes are then 2, 4, 6 and 8, giving 20.",
      marking: [
        "Traces the running total as 2, 6 and 12 rather than only stating the wrong answer.",
        "Identifies the exclusive upper bound as the line to change.",
        "Gives range(2, 10, 2) or an equivalent repair that includes 8.",
        "States the corrected output as 20.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A vending machine program is meant to refuse a purchase when the credit is less than the price. It currently allows a purchase when the credit exactly equals the price minus one penny. Describe how you would find the fault using a trace. Name the test that would have caught it before release.",
      whyItTransfers:
        "The setting is a state machine rather than a counting loop, and the fault is a boundary comparison rather than a range bound. The method — trace the state, compare with intended behaviour, test the boundary — is the same one the lesson taught.",
      answer:
        "Trace the credit and the decision for several inputs, including the exact boundary, and find the comparison that is off by one. A boundary test at credit equal to price minus one penny would have failed before release, which is why boundary cases belong in the test set.",
      marking: [
        "Describes tracing the credit value and the decision at each step.",
        "Identifies an off-by-one comparison as the likely fault.",
        "Names a boundary test as the test that would have caught it.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What does range(1, 4) produce, and how many times does a loop over it run?",
      answer: "It produces 1, 2 and 3, so the loop body runs three times.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "Explain the difference between `total = total + 1` and `total == total + 1`.",
      answer:
        "The single equals sign stores a new value in total; the double equals sign compares two values and produces true or false, changing nothing.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A loop is meant to run five times but runs four. What are the two most likely causes, and how would a trace distinguish them?",
      answer:
        "An exclusive upper bound one too low, or a starting value one too high. The trace shows which values the loop variable actually took, distinguishing the two immediately.",
      when: "month-later",
    },
  ],

  summary: [
    "A program is a sequence of instructions executed exactly, in order.",
    "A variable is a named box, and the equals sign stores rather than claims equality.",
    "A loop's iteration count follows from the values it is given, not from the number written at the end.",
    "A trace turns a wrong output into a named line, which is what makes debugging possible.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Code is announced line by line with indentation stated as 'inside the loop', so block structure is audible rather than visual.",
    },
    {
      need: "low-vision",
      alternative:
        "Code renders at a large monospaced size with high contrast, and every listing is also available as plain text.",
    },
    {
      need: "dyslexia",
      alternative:
        "Program listings are kept to under six lines, and the trace is given as a table so the values do not have to be held in memory.",
    },
    {
      need: "motor",
      alternative:
        "The code assessment can be answered in a plain text box; no drag-and-drop block editor is required.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note: "All programs, explanations, examples, practice and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-computing-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Scope cited against the published GCSE computer science subject content for programming.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-04",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
