import type { AuthoredLesson } from "../../lesson-contract";

// LOOPS ARE WHERE A PROGRAM STOPS BEING A LIST OF STATEMENTS AND STARTS HAVING
// A SHAPE. The genome note names for and while; this lesson makes the choice
// between them depend on the task, makes the trace the way to see an accumulator
// working, and treats the boundary as the place loops actually fail.
export const COMPUTING_LOOPS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "loops",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, programming: iteration, for and while loops, tracing",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Choose between a for loop and a while loop for a given task and justify the choice.",
      evidence:
        "The learner selects for when the number of repetitions is known or a sequence is being processed, and while when repetition depends on a condition that may change unpredictably.",
    },
    {
      statement:
        "Trace a loop line by line, recording the loop variable and any accumulator, and state the output.",
      evidence:
        "The learner produces a table of values for each iteration and an output that matches the trace, including the final value after the loop ends.",
    },
    {
      statement:
        "Identify and repair an off-by-one or non-terminating loop.",
      evidence:
        "The learner explains why the boundary excludes or includes one extra value, or why the condition never becomes false, and gives a corrected loop.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["variables"],
    check: [
      {
        id: "d1",
        question: "What does an assignment statement do?",
        answer:
          "It stores a value under a name, evaluating the right-hand side before updating the name on the left.",
        targets: ["variables"],
      },
      {
        id: "d2",
        question: "What is the value of total after: total = 3; total = total + 2?",
        answer:
          "5, because the old value 3 is read, 2 is added, and the result is stored back in total.",
        targets: ["variables"],
      },
    ],
  },

  introduction: {
    hook:
      "A program that prints one name is useful once. A program that prints every name on a register repeats one instruction. A loop does that. A block runs again and again, and a variable changes on each pass.",
    why:
      "Iteration lets a program handle data whose size it does not know. A for loop walks a known sequence. A range of numbers or a list will do. A while loop repeats while a condition is true. The accumulator pattern updates one variable on every pass, which gives totals, counts and searches. Most loop bugs sit at a boundary, and a trace shows them.",
  },

  explanation: [
    {
      heading: "A loop repeats a block, with a variable that changes",
      paragraphs: [
        "A loop runs the same block of code again and again. In Python, a for loop visits the items of a sequence in order. The statement for n in range(1, 6) sets five values of n. They are 1, 2, 3, 4 and 5. The body sits indented under the for line. The loop variable receives a new value at the start of each pass. The stop value, here 6, is left out. Many loop errors come from that single rule.",
        "A while loop has no sequence built in. It tests a condition before each pass. While the condition stays true, the body runs again. So the body must change something the condition reads. If nothing changes, the test stays true and the loop never finishes. Programmers call that an infinite loop. A counter or a sentinel value in the body usually supplies the change. A break statement leaves the loop from inside. A continue statement jumps straight to the next test.",
      ],
    },
    {
      heading: "Choose the loop from the task, not from habit",
      paragraphs: [
        "Pick a for loop when the repetition count is known before the loop starts. Pick it as well when the program must handle every item of a sequence. Adding a list of prices suits a for loop. So does printing a times table. The sequence itself fixes the boundary. Nobody has to update a hand-made counter and risk a slip. Choose a while loop when the finish depends on a test. That test may change in ways nobody can predict. A program may keep asking until the user types zero. The condition sits at the top, where a reader can check it.",
      ],
    },
    {
      heading: "The accumulator pattern: a variable updated every pass",
      paragraphs: [
        "Many loops build an answer instead of printing each step. A variable called an accumulator holds the work so far. Create it before the loop with a starting value. Assign a new value to it inside the body. Read it once the loop has ended. The starting value matters. A sum begins at 0, since adding 0 changes nothing. A product begins at 1, since multiplying by 1 changes nothing. A count of matches starts at 0. It rises by 1 whenever a test passes. A maximum starts from the first item. A larger value replaces it.",
        "The trace table is how you check an accumulator. Draw one column for the loop variable and one for the accumulator. Write a row after each pass. The bottom row shows the value the program prints. A wrong starting value appears in the first row. A missing update leaves the accumulator flat. The method assumes the body reads no outside input. When it does, add a column for that input too.",
        "Loops also make searching practical. Take a list of names and a target. A for loop visits each name in turn. A test inside the body checks the name against the target. If they match, save the position and break out. A flag or a position of -1 records that nothing matched. Leaving the loop early saves time on a long list. The code assumes the list has no duplicates. With duplicates, keep the first match or collect them all.",
      ],
    },
    {
      heading: "Boundaries are where loops fail",
      paragraphs: [
        "A boundary mistake runs the body one pass too many or too few. Python's range(1, 5) yields 1, 2, 3 and 4. To reach 5 as well, write range(1, 6). Positions in a list follow the same pattern. A list of five items has valid indices 0 to 4. Its length is one more than its final index. Test the edges, not only the middle. Run the loop on no items, on one item and on exactly the limit. Code that works for five passes can still break at zero.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "This program adds the numbers 1 to 5. The total is created before the loop. It is updated on every pass, and it is printed once after the loop ends.",
      notation:
        "total = 0\nfor n in range(1, 6):\n    total = total + n\nprint(total)",
      caption:
        "range(1, 6) gives 1, 2, 3, 4 and 5. The stop value 6 is left out, which is why a loop that reaches 5 is written with 6 and why the total reaches 15.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "Before the loop, total = 0. On the first pass n = 1, so total = 0 + 1 = 1. On the second pass n = 2, so total = 1 + 2 = 3. The passes continue to n = 5. The total is then 15 and the loop ends.",
      notation: "n = 1 → total = 1 · n = 2 → total = 3 · n = 5 → total = 15",
      caption:
        "The trace records the values after each pass. The final row is the value the program prints. It is not the value at the start of the last pass. Read the bottom row.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "The normal test expects 15 for range(1, 6). A boundary test with range(1, 1) expects 0: the range is empty and the body never runs. A one-item test with range(1, 2) expects 1. These three cases separate a correct loop from one that is off by one.",
      notation: "range(1, 6) → 15 · range(1, 1) → 0 · range(1, 2) → 1",
      caption:
        "An empty range is not a broken test. It catches a loop that assumes at least one item. It costs one line beside the normal case.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "This while loop never ends because count never changes inside the body. The condition count < 5 stays true, so the program prints 0 again and again. The repair adds an update to count on every pass.",
      notation:
        "count = 0\nwhile count < 5:\n    print(count)\n\n# repair\ncount = 0\nwhile count < 5:\n    print(count)\n    count = count + 1",
      caption:
        "A while loop needs a change that moves the condition towards false. Without that change the loop is valid syntax. It never ends, and the screen fills with the same line.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trace this program and state its output:\ntotal = 0\nfor n in range(1, 4):\n    total = total + n\nprint(total)",
      steps: [
        {
          move: "Write the values the loop variable takes: 1, 2 and 3.",
          why:
            "range(1, 4) starts at 1 and stops before 4, so the body runs three times. Reading the stop as inclusive would give one extra pass.",
        },
        {
          move: "Update the total after each pass: 1, then 3, then 6.",
          why:
            "Each pass adds the current n to the total so far. The total carries its value from one pass to the next. That is what builds one answer.",
        },
        {
          move: "Print the total after the loop ends.",
          why:
            "The print sits outside the loop, so it runs once, after the last update. A print inside the loop would show every middle total instead of the answer.",
        },
      ],
      answer:
        "The loop runs for n = 1, 2 and 3, giving totals of 1, 3 and 6. The output is 6.",
    },
    {
      id: "w2",
      prompt:
        "This program is meant to print the numbers 0 to 4, but it never stops:\ncount = 0\nwhile count < 5:\n    print(count)\nExplain why and repair it.",
      steps: [
        {
          move: "Identify the condition that controls the loop.",
          why:
            "The loop continues while count < 5. To end, count must reach 5 or more at some point.",
        },
        {
          move: "Check what changes count inside the body.",
          why:
            "Nothing changes count, so it stays 0. The condition is always true, and the loop has no way to end.",
        },
        {
          move: "Add an update that moves count towards the boundary.",
          why:
            "Add count = count + 1 at the end of the body. Count then rises by one on each pass. The condition then becomes false after the pass with count = 4.",
        },
      ],
      answer:
        "The loop never ends because count is never updated. Add count = count + 1 inside the body, after the print, so the loop runs for 0, 1, 2, 3 and 4 and then stops.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "range(1, 5) includes 5.",
      whyItFails:
        "The second argument is the stop value and is excluded. range(1, 5) gives 1, 2, 3 and 4. A loop that must include 5 uses range(1, 6). This is the most common off-by-one error in Python. It makes the answer wrong by exactly the missing term.",
      correction:
        "Read range(start, stop) as start is included and stop is not. Count the passes of a one-item range before you trust a longer one.",
      contrast: {
        wrong: "range(1, 5) gives 1, 2, 3, 4, 5",
        right: "range(1, 5) gives 1, 2, 3, 4; use range(1, 6) to include 5",
      },
    },
    {
      id: "m2",
      belief: "A while loop repeats forever by nature.",
      whyItFails:
        "A while loop repeats while its condition is true. It stops when that condition becomes false. It runs forever only when nothing in the body changes the condition. The endless loop is a bug in the body, not a property of while.",
      correction:
        "For every while loop, name the thing that changes. Name the value that makes the condition false. If you cannot name both, the loop is not finished.",
      contrast: {
        wrong: "while always loops forever",
        right: "while stops when its condition becomes false; the body must make that happen",
      },
    },
    {
      id: "m3",
      belief: "A for loop automatically adds up the items it visits.",
      whyItFails:
        "The for loop only gives each item to the loop variable and runs the body. It adds nothing unless the body updates a total. Without total = total + n, the loop visits every number and produces no sum.",
      correction:
        "Separate the loop from the calculation. The loop supplies the sequence. A total created before the loop and updated inside it produces the result.",
      contrast: {
        wrong: "for n in range(1, 6) already calculates the sum",
        right: "the loop visits n; total = total + n builds the sum",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",        prompt: "The range below starts at 3 and stops before 8. Count the passes the body makes:\nfor i in range(3, 8):\n    print(i)",
      hint: "List the values range(3, 8) produces before you count them.",
      answer:
        "It runs five times, for i = 3, 4, 5, 6 and 7. The stop value 8 is excluded.",
      feedback: {
        correct:
          "You listed the values instead of subtracting the endpoints. That is the reliable way to count a range.",
        incorrect:
          "The stop value is not included. Count the values 3, 4, 5, 6 and 7.",
      },
    },
    {
      id: "p2",
      prompt:
        "What is the value of total after this program runs?\ntotal = 0\nfor n in range(1, 4):\n    total = total + n\nprint(total)",
      hint: "Trace the total after each pass: 1, then add 2, then add 3.",
      answer:
        "The total is 6, because the passes add 1, then 2, then 3. The loop stops before 4.",
      feedback: {
        correct:
          "You traced the total across the passes instead of adding the endpoints.",
        incorrect:
          "Add each value the loop visits in turn: 1 + 2 + 3. The value 4 is never visited.",
      },
    },
    {
      id: "p3",
      prompt:
        "This loop never stops:\ncount = 0\nwhile count < 3:\n    print(count)\nExplain the bug and give the repaired body.",
      hint: "What has to change for count < 3 to become false?",
      answer:
        "count is never updated, so the condition stays true. Add count = count + 1 inside the body after the print, so count reaches 3 and the loop ends.",
      feedback: {
        correct:
          "You named the missing update and put it inside the body.",
        incorrect:
          "Changing the condition outside the loop does not help while it runs. The body must move count towards the boundary.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Write a program that totals the even numbers 2 to 10. Include 10. Use a loop and an accumulator. State the expected output.",
      modelAnswer:
        "total = 0\nfor n in range(2, 11, 2):\n    total = total + n\nprint(total)\n\nThe expected output is 30.",
      marking: [
        "Creates an accumulator before the loop and updates it inside the loop.",
        "Uses a range that starts at 2 and includes 10, either with a step of 2 or an explicit condition.",
        "Prints once after the loop rather than inside it.",
        "States the expected output as 30 and supports it with a trace or a check.",
      ],
      code: {
        starterCode:
          "total = 0\nfor n in range(2, 12, 2):\n    total = total + n\nprint(total)",
        tests: [{ name: "the range stops at 10", expectedStdout: "30" }],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Trace this loop. State the final total.\nProgram: total = 0; for n in range(4, 9): total = total + n; print(total).",
      modelAnswer:
        "range(4, 9) produces 4, 5, 6, 7 and 8. The running total is 4, then 9, then 15, then 22, then 30. The output is 30.",
      marking: [
        "Lists 4, 5, 6, 7 and 8.",
        "Traces the running total to 30 rather than adding the endpoints.",
      ],
      check: { accepted: [ "range(4, 9) produces 4, 5, 6, 7 and 8. The running total is 4, then 9, then 15, then 22, then 30. The output is 30.", "the output is 30","30", "thirty"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "How many times does the body run? x = 1; while x < 10: x = x + 2. Trace the value of x at the start of each pass.",
      modelAnswer:
        "The body runs five times, with x equal to 1, 3, 5, 7 and 9 at the start of the passes. After the fifth pass x becomes 11, so x < 10 is false and the loop stops.",
      marking: [
        "Lists the starting values 1, 3, 5, 7 and 9.",
        "States that the loop stops when x becomes 11, giving five passes.",
      ],
      check: { accepted: [ "The body runs five times, with x equal to 1, 3, 5, 7 and 9 at the start of the passes. After the fifth pass x becomes 11, so x < 10 is false and the loop stops.", "five times, with x equal to 1, 3, 5, 7 and 9","5", "five"] },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "This loop is meant to count down from 10 to 1 but never stops: count = 10; while count > 0: print(count); count = count + 1. Explain why the update never makes the condition false. Write the repaired update.",
      modelAnswer:
        "The condition checks count > 0, but the body increases count, so count moves away from zero and the condition stays true forever. The update must move toward the exit: count = count - 1, so the printed values fall from 10 to 1 and then count becomes 0, making the condition false.",
      marking: [
        "Identifies that count increases while the condition requires it to fall to zero.",
        "Explains that the update moves away from the exit rather than toward it.",
        "Gives count = count - 1 as the repair and names the expected final value 0.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "For each task, choose a for loop or a while loop and give one reason: (a) print every name in a list of 30 names; (b) keep asking for a password until the correct one is entered.",
      modelAnswer:
        "(a) A for loop, because the program processes a known sequence of 30 names and does not need a separate termination condition. (b) A while loop, because the number of attempts is unknown and the loop must continue until the input satisfies a condition.",
      marking: [
        "Chooses for for the known list and while for the password.",
        "Gives the known sequence or known count as the reason for for.",
        "Gives the unknown number of attempts or input-dependent condition as the reason for while.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A program must ask the user for numbers until they enter 0, then print how many numbers were entered. Explain why a for loop is unsuitable. Write the while loop's condition. Describe what must change inside the body.",
      whyItTransfers:
        "The lesson uses a while loop with a counter that the programmer controls. Here the termination depends on input the program cannot predict, so the learner must choose the loop form for a new reason and identify the state that changes. The code shape transfers, but the boundary is no longer a number the programmer chooses.",
      answer:
        "A for loop is unsuitable because the number of repetitions is not known before the program runs; it depends on when the user enters 0. Use a while loop with a condition such as number != 0, read a number inside the body, and update the count only when the number is not 0. The input changes the condition, which is what allows the loop to end.",
      marking: [
        "Explains that the number of repetitions is unknown before the loop starts.",
        "Chooses a while loop and gives a condition that becomes false on the sentinel value.",
        "Describes reading a new value inside the body so the condition can change.",
        "Updates the count only for valid numbers, not for the terminating zero.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "When should you use a for loop rather than a while loop?",
      answer:
        "When the number of repetitions is known or every item in a sequence must be processed.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What values does range(4, 9) produce?",
      answer: "4, 5, 6, 7 and 8; the stop value 9 is excluded.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Trace: total = 0; for n in range(1, 4): total = total + n. What is total?",
      answer:
        "6, because the passes add 1, then 2, then 3; the loop stops before 4.",
      when: "month-later",
    },
  ],

  summary: [
    "A for loop repeats over a known sequence; a while loop repeats while a condition is true and needs a change inside the body to end.",
    "An accumulator is created before the loop, updated on each pass, and used after the loop; its starting value must be the identity for the operation.",
    "range(start, stop) includes start and excludes stop, which is the usual source of off-by-one errors.",
    "Trace a small case and test the boundaries — empty, one item, exact limit — before trusting a loop.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each loop is read line by line with its indentation described, and every trace names the variable and value in words before the code is shown.",
    },
    {
      need: "dyslexia",
      alternative:
        "Code is kept to one statement per line, and the trace is presented as a sequence of short lines rather than a dense table.",
    },
    {
      need: "colour-vision",
      alternative:
        "The loop body and the statement after the loop are distinguished by indentation and labels, not by colour highlighting.",
    },
    {
      need: "motor",
      alternative:
        "The lesson requires typing, not dragging blocks or timed clicking; every program can be copied and run in any Python environment.",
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
        "All explanations, examples, practice and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-computing-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE computer science subject content for programming and iteration.",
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
