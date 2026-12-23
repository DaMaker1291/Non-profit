import type { AuthoredLesson } from "../../lesson-contract";

// VARIABLES IS WHERE A LEARNER FIRST HAS TO HOLD A CHANGING STATE IN MIND.
//
// The genome paragraph lists int, float, string and boolean, which is a
// vocabulary list. This lesson makes the state the object of study: assignment
// reads the right-hand side first, types decide what an operator means, and the
// reliable way to know what a program does is to trace its values rather than
// guess from the names.
export const COMPUTING_VARIABLES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "variables",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, programming: variables, data types, assignment and tracing",
    level: "Key Stage 3 to GCSE",
    note: "Scope cited against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Predict the value and type of a variable after a sequence of assignments, including reassignment.",
      evidence:
        "The learner traces each line in order and states the final value with its type, rather than reading the last line in isolation.",
    },
    {
      statement:
        "Trace a short program in a table, record each variable's value, and use the trace to explain its output.",
      evidence:
        "The learner produces a line-by-line table and an output that matches the trace, including a case where a variable is overwritten.",
    },
    {
      statement:
        "Diagnose a type error caused by treating text as a number, and repair the program.",
      evidence:
        "The learner explains that input returns a string, identifies the line where a number is needed, and adds the conversion.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["what-is-code"],
    check: [
      {
        id: "d1",
        question: "What is a program?",
        answer:
          "A program is a sequence of instructions that a computer follows in order to carry out a task.",
        targets: ["what-is-code"],
      },
      {
        id: "d2",
        question: "Why does the order of two instructions matter?",
        answer:
          "Each instruction changes the state the next one sees, so running them in a different order can produce a different result or an error.",
        targets: ["what-is-code"],
      },
    ],
  },

  introduction: {
    hook:
      "A game shows your score in the corner of the screen. It starts at zero. It rises when you collect something. It is still there after the next level loads. The computer is not remembering the number because it is displayed. The program gave that value a name and keeps updating it. Remove the name, and the score is lost between lines.",
    why:
      "A variable is a name for a stored value. One part of a program writes a value. Another part reads it later. That is what makes a program more than one calculation. The type decides what an operation means. Adding two numbers is arithmetic. Adding two strings joins them. Most beginner bugs are not mysterious. They are a value of the wrong type, or a name read before it changed.",
  },

  explanation: [
    {
      heading: "A variable is a name for a stored value",
      paragraphs: [
        "A variable is a named place where a program keeps one value. The name is called an identifier. A line like score = 0 stores zero under that name. Later lines can read the name and get the value back. The name is a label for the value, not the value itself. Two names can hold the same number at once. Changing one of them leaves the other as it was.",
        "Reassignment uses the same shape as assignment. A line like score = score + 10 reads the stored value first. It adds ten, then writes the result under the same name. The right-hand side is worked out before the left-hand name is changed. That order is why the score grows by ten. Reading a name before it has a value raises an error. A declaration marks the name's type before any value is stored. A name's scope is the part of the program where it can be read. Some languages ask for a declaration first, and some do not.",
      ],
    },
    {
      heading: "Types decide what an operation means",
      paragraphs: [
        "Every value has a data type. The type limits the operations that are allowed. An integer holds a whole number, such as 7 or -3. A float holds a number with a decimal part, such as 3.14. A string holds text inside quotes, such as \"Ada\". A Boolean holds only true or false. The same symbol can act differently on two different types. Adding two integers gives their sum. Adding two strings joins them into one longer string. With \"3\" and \"4\", the plus sign gives \"34\".",
        "Some conversions have to be written out by the programmer. The call int(\"42\") turns the text \"42\" into a number. The call str(42) turns a number back into text. Python will not quietly add a string to an integer. It stops with a TypeError and names the line. That message is useful evidence, not an obstacle. It shows that two kinds of value met by mistake. Input is the usual cause, because input returns a string. Convert at the input line, and the arithmetic works.",
      ],
    },
    {
      heading: "Assignment happens right to left",
      paragraphs: [
        "The equals sign in an assignment is not the equality of algebra. It means store the right-hand value under the left-hand name. A comparison uses two equals signs, as in x == 5. That line asks a question and gives true or false. Mixing the two is common, because English uses equals for both. Order also matters when names are copied. After a = 5 and b = a, both names hold 5. The copy is independent, since the value was written into b. Changing a afterwards has no effect on b. This trace assumes each line runs once, in order.",
      ],
    },
    {
      heading: "Trace the state, not the text",
      paragraphs: [
        "A trace is a table with one row for each line that runs. Give each variable its own column. After a line runs, write down each name's current value. The table turns a program into a series of states. When the output surprises you, find the first row that differs. That row points straight at the line to check. Tracing is faster than guessing from a name. A name like total tells you little about the type or the value.",
        "A test states an input and the output it should produce. A wrong program then fails in a visible way. Choose a normal input first, then a boundary such as zero. Also try text where a number was expected. Good names follow a naming convention, such as lower case words joined by underscores. A good name helps a reader follow the trace. Names cannot rescue a value that has the wrong type. A constant is a named value that the program never changes. Writing it once as a named constant stops small slips spreading.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "score is a number storing the points; name is text storing the person's name. The program adds 10 to score, joins name and score into a sentence, and prints it.",
      notation:
        "score = 0\nscore = score + 10\nname = \"Ada\"\nprint(name + \" scored \" + str(score))",
      caption:
        "The right-hand score is read first, then the result is stored back in score. The print joins text with the number converted to text.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "score is the number stored by the program; line 2 reads the old value 0, adds 10, and stores 10. The trace shows the final printed sentence is Ada scored 10.",
      notation: "line 2: score = 0 + 10 = 10 · line 4: \"Ada\" + \" scored \" + \"10\"",
      caption:
        "A trace records the value after each line, not the value you expect at the end. A wrong prediction shows in the middle rows.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "score is the number storing the points; the expected output is the sentence Ada scored 10. The test checks that output and checks that adding text \"10\" to score raises a TypeError.",
      notation: "expected: \"Ada scored 10\" · error case: score + \"10\" raises TypeError",
      caption:
        "Testing only the final sentence could miss a wrong intermediate score. The test checks the value as well as the printed text.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "age is the input text for a person's age; next_age is the number for age + 1. The program shows the fault: adding 1 to text raises TypeError; converting age to an integer number first fixes it.",
      notation:
        "age = input(\"Age: \")\nnext_age = age + 1\nprint(next_age)\n\n# repair\nage = int(input(\"Age: \"))\nnext_age = age + 1",
      caption:
        "The error names the line and the types involved. The value arrived as text, so convert age to a number at the input line instead of hiding the error.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trace this program and state its output:\nx = 5\ny = x + 2\nx = y + y\nprint(x)",
      steps: [
        {
          move: "Trace line 1. x becomes 5.",
          why:
            "The first assignment creates the name and stores the value. Nothing on the right needs an earlier value.",
        },
        {
          move: "Trace line 2. y becomes 5 + 2, which is 7.",
          why:
            "The right-hand side uses the current value of x, which is 5. The result is stored under y, so x is unchanged.",
        },
        {
          move: "Trace line 3. x becomes 7 + 7, which is 14.",
          why:
            "Both references to y read the value stored on line 2. The old x is not used, because the name x is overwritten.",
        },
      ],
      answer:
        "The output is 14. After line 1 x is 5, after line 2 y is 7, and after line 3 x is 14.",
    },
    {
      id: "w2",
      prompt:
        "This program crashes when the user types 12:\nage = input(\"Age: \")\nnext_age = age + 1\nExplain why and repair it.",
      steps: [
        {
          move: "Identify the type that input returns.",
          why:
            "input always returns a string, even when the characters look like a number. The value in age is the text \"12\", not the integer 12.",
        },
        {
          move: "Explain the operation that fails.",
          why:
            "The expression age + 1 adds an integer to a string. Python does not define that operation. It raises a TypeError at the addition.",
        },
        {
          move: "Repair the input line with an explicit conversion.",
          why:
            "Wrapping the input in int converts the text to a number first: int(input(\"Age: \")). That conversion can fail for non-numeric text, which is a later case.",
        },
      ],
      answer:
        "The program fails because input returns the string \"12\" and a string cannot be added to the integer 1. Change the first line to age = int(input(\"Age: \")) so that age holds the number 12 and next_age becomes 13.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The equals sign in a program checks whether two values are equal.",
      whyItFails:
        "A single equals sign assigns. It stores the right-hand value under the left-hand name. A comparison uses two equals signs and produces a boolean. That is why score = score + 10 is a sensible instruction. It is not a false equation.",
      correction:
        "Read a single equals sign as becomes or stores. To ask a question, use == and expect True or False.",
      contrast: {
        wrong: "score = score + 10 asks whether the score has increased",
        right: "score = score + 10 stores the old score plus ten back in score",
      },
    },
    {
      id: "m2",
      belief: "input returns a number when the user types digits.",
      whyItFails:
        "input returns a string of characters. It does this whatever the characters look like. The program must convert the string before arithmetic. Without that conversion, adding 1 raises a TypeError. It does not produce the next number.",
      correction:
        "Name the type at the boundary. Text comes in, so convert it before the arithmetic. Use int(input(...)) for whole numbers and float(input(...)) for decimals.",
      contrast: {
        wrong: "typing 12 makes age the number 12",
        right: "typing 12 makes age the string \"12\" until it is converted",
      },
    },
    {
      id: "m3",
      belief: "Assigning a new value to a variable also changes every other variable set from it.",
      whyItFails:
        "For the numbers and strings here, assignment copies the value. After a = 5 and b = a, b holds 5. Changing a to 10 does not change b. The two names refer to values independently. That is why a trace can treat them as separate columns.",
      correction:
        "Trace each name separately. If two variables should stay in step, the program must update both. Assuming they are linked makes a total and a count drift apart.",
      contrast: {
        wrong: "b was set from a, so b changes when a changes",
        right: "b copied a's value at the moment of assignment and keeps it",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "What does this program print?\na = 3\nb = a\na = 10\nprint(b)",
      hint: "Trace each line. Which value was copied into b? Does the later change to a reach it?",
      answer:
        "It prints 3. b received the value of a at line 2, before a was changed; line 3 changes only a.",
      feedback: {
        correct:
          "You traced the copy at the moment of assignment. You did not assume the names stay linked.",
        incorrect:
          "b does not follow a. Look at the value a had on the line where b was assigned.",
      },
    },
    {
      id: "p2",
      prompt: "What is the value of total after this program runs?\ntotal = \"5\"\ntotal = total + \"5\"\nprint(total)",
      hint: "Both values are strings. What does + do to two strings?",
      answer:
        "The value is the string \"55\", because + joins two strings rather than adding their numerical values.",
      feedback: {
        correct:
          "You recognised the quotes, so the operator joins rather than adds.",
        incorrect:
          "The quotes are part of the value. Two strings do not add up to the number 10.",
      },
    },
    {
      id: "p3",
      prompt:
        "This program is meant to add one to a score but crashes:\nscore = 0\nscore = score + \"1\"\nExplain the error and give a repaired line.",
      hint: "What type is \"1\", and what type is score?",
      answer:
        "score is an integer and \"1\" is a string, so the addition is undefined and raises a TypeError. Use score = score + 1, or convert with int(\"1\") if the value really arrives as text.",
      feedback: {
        correct:
          "You named both types and repaired the operation. You did not remove the addition.",
        incorrect:
          "The problem is not that score is zero. The two values beside + have different types.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Write a program that starts with score = 0. Add 5. Double the score by adding it to itself. Print the final score and state the expected output.",
      modelAnswer:
        "score = 0\nscore = score + 5\nscore = score + score\nprint(score)\n\nThe expected output is 10.",
      marking: [
        "Starts with an integer assignment and updates the same variable rather than creating unrelated names.",
        "Adds 5 before doubling, so the order of operations is correct.",
        "Doubles by reading the current value, not by adding a fixed 10 that would only work for this starting value.",
        "States the expected output as 10 and shows a trace or comment that supports it.",
      ],
      code: {
        starterCode:
          "score = 0\nscore = score + 5\nscore = score + 10\nprint(score)",
        tests: [{ name: "the score is doubled from its current value", expectedStdout: "10" }],
      },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the value of x after this program runs?\nx = 4\nx = x + 3",
      modelAnswer: "7",
      marking: [
        "Reads the old value of x before the assignment.",
        "Gives 7 rather than 4 or 3.",
      ],
      check: { accepted: ["7", "seven"] },
      feedback: {
        correct: "The right-hand side uses the old value: 4 + 3 = 7, and then x is set to 7.",
        incorrect:
          "The right-hand side is worked out before the assignment: 4 + 3 = 7, so x becomes 7. The answer is not 4 (the old value kept) or 3 (the amount added).",
      },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Trace this program. State its final value and its type.\nProgram: x = '4'; x = int(x); x = x + x; x = str(x) + '0'; print(x).",
      modelAnswer:
        "After line 1 x is the string '4'. int(x) changes it to the integer 4. Doubling gives the integer 8. str(x) + '0' converts 8 to the string '8' and joins '0', so the final value is the string '80', and the program prints 80.",
      marking: [
        "Traces the value as '4', 4, 8, then '80'.",
        "Names the type change at the conversion lines.",
        "States that the final output is 80 as a string, not the number 80.",
      ],
      check: {
        accepted: [ "After line 1 x is the string '4'. int(x) changes it to the integer 4. Doubling gives the integer 8. str(x) + '0' converts 8 to the string '8' and joins '0', so the final value is the string '80', and the program prints 80.", "80, as a string",
          "80 as a string",
          "string '80'",
          "the string '80'",
          "'80'",
          "\"80\"",
          "80 (string)",
          "string 80",
          "eighty as a string",
        ],
      },
      feedback: {
        correct:
          "Tracing each assignment gives '4' → 4 → 8 → '80', so the final value is the string '80'.",
        incorrect:
          "Trace the types as well as the values: int('4') gives 4, 4 + 4 gives 8, and str(8) + '0' joins text to give the string '80'. The final value is text, not the number 80.",
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "This program raises a TypeError when the learner enters 12: age = input('Age: ') then next_age = age + 1 then print(next_age). Identify the cause, state the type of age, and repair the first line.",
      modelAnswer:
        "input returns a string, so age holds the text '12', not the number 12. Adding 1 to a string raises TypeError because Python does not silently convert it. age is a str. Convert the input at the boundary: age = int(input('Age: ')), or float if decimals are allowed, so the addition is numeric.",
      marking: [
        "Identifies input as returning a string rather than a number.",
        "Explains that adding an integer to a string raises TypeError.",
        "Repairs the input with int() or float() before the addition.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A quiz program stores the user's answer with answer = input(\"Your answer: \") and then checks if answer == 10. A learner types 10, but the program never accepts it. Explain why, and give a repaired version of the check.",
      whyItTransfers:
        "The lesson repairs a type error in an arithmetic line. Here the same string-versus-number mistake appears in a comparison, in a program the learner has not seen. The learner must recognise the type at the input boundary and transfer the conversion to a different operation.",
      answer:
        "input returns the string \"10\", so answer == 10 compares a string with an integer and is always False. Convert before comparing, for example score = int(input(\"Your answer: \")) and then if score == 10. If non-numeric input is possible, the conversion needs its own error handling.",
      marking: [
        "Identifies that input returns a string, so the comparison is between different types.",
        "Explains why the comparison is False even when the characters are 10.",
        "Repairs the program by converting the input before the comparison.",
        "Mentions that the conversion can fail for non-numeric input, rather than assuming every answer is a number.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between = and == in a program?",
      answer:
        "= assigns a value to a name; == compares two values and produces True or False.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does input need converting before arithmetic?",
      answer:
        "input returns a string, and arithmetic needs a number, so the string must be converted with int or float first.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Trace: total = 2; total = total + total; total = total + 1. What is the final value?",
      answer:
        "After the first line total is 2, after the second it is 4, and after the third it is 5.",
      when: "month-later",
    },
  ],

  summary: [
    "A variable is a name for a stored value; assignment evaluates the right-hand side first and then stores the result.",
    "Types decide what an operation means: adding numbers is arithmetic, while adding strings joins them.",
    "A trace records each variable after each line, which turns a prediction into something that can be checked.",
    "input returns a string, so convert it before arithmetic or comparison; most beginner type errors happen at that boundary.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every code block is short enough to be read line by line, and each trace names the line and the value in words before the code is shown.",
    },
    {
      need: "dyslexia",
      alternative:
        "Code is presented with one statement per line and the trace repeats each variable's name in full, so no step depends on remembering an abbreviation.",
    },
    {
      need: "colour-vision",
      alternative:
        "Syntax is explained by the words and structure of the statement, not by colour highlighting; the repaired line is labelled as the repair in text.",
    },
    {
      need: "motor",
      alternative:
        "The lesson requires typing, not dragging or timed clicking; every code block can be copied and run in any Python environment.",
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
        "Scope cited against the published GCSE computer science subject content for programming and data types.",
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
