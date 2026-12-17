import type { AuthoredLesson } from "../../lesson-contract";

// A FUNCTION IS A CONTRACT BETWEEN A CALLER AND A BODY.
//
// The lesson makes the call the object of study: arguments bind to parameters,
// the body runs in a local scope, and return is how a value travels back. The
// code lab starts with a function that prints instead of returning, because
// that produces a visible `None` in the caller and makes the distinction
// impossible to hand-wave.
export const COMPUTING_FUNCTIONS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "functions-code",
  version: "1.0.0",
  subject: "computing",
  curriculum: {
    reference:
      "GCSE Computer Science, programming: functions, parameters and arguments, return values, local scope and decomposition",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Define a function with parameters and a return value, and trace the values bound during a call.",
      evidence:
        "The learner traces total_area(3, 4, 5) through area(3, 4) to 60 and states which value each parameter holds.",
    },
    {
      statement:
        "Distinguish printing a value inside a function from returning it to the caller.",
      evidence:
        "The learner repairs a function that prints 60 and then returns None, and explains why the caller cannot use the printed value.",
    },
    {
      statement:
        "Explain local scope and decompose a repeated calculation into smaller named functions.",
      evidence:
        "The learner explains why a variable created inside a function is unavailable outside it, then writes a helper function used by a larger calculation.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["variables", "conditionals"],
    check: [
      {
        id: "d1",
        question: "What does the assignment total = total + 5 do?",
        answer:
          "It reads the old value of total, adds five and stores the result back under the same name. The right-hand side is evaluated before the name is updated.",
        targets: ["variables"],
      },
      {
        id: "d2",
        question: "When does the body of an if statement run?",
        answer:
          "Only when its condition evaluates to True. If the condition is False, the indented block is skipped.",
        targets: ["conditionals"],
      },
    ],
  },

  introduction: {
    hook:
      "A school works out the cost of a trip for every pupil. The steps are always the same. Multiply the ticket price by the number of pupils. Add the coach cost. Subtract the deposit already paid. Copying those steps into every button means one copy will drift. A function gives that calculation one name. It also gives one place to edit and one result to test.",
    why:
      "A function is a named block of code. It runs when something calls it. Its parameters are names for the inputs. Its arguments are the values given at the call. The body can make decisions and call other functions. A return statement sends one value back and ends the call at once. Printing is different. It shows a value to a person and hands nothing back. A name made inside a function stays inside it, unless the function returns that value.",
  },

  explanation: [
    {
      heading: "A definition describes a job, and a call performs it",
      paragraphs: [
        "The def keyword defines a function. The indented body does not run when Python reads that line. It runs when a later line calls the function by name. area(3, 4) is a call. Python binds 3 to width and 4 to height. It runs the body and returns a value. A definition with no call does no calculation.",
        "A function should have one clear job. The name total_area says what the caller gets back. The name do_stuff forces a reader to inspect the body. Python does not check the name. Every person who later edits the program does. Small functions also make tests specific. area can be tested on its own, apart from the trip calculation.",
        "Calling code does not need the body's detail. It needs the function name, its parameters and the value returned. That promise is the contract. A reusable subroutine hides its working steps from the rest of the program. Every caller gets the same job done the same way. When those steps change, only the definition changes.",
      ],
    },
    {
      heading: "Arguments bind to parameters in the order written",
      paragraphs: [
        "Parameters are the names in the definition. Arguments are the values in the call. In def area(width, height), width and height are parameters. In area(3, 4), 3 goes to width and 4 goes to height. The order matters when the values mean different things. Swapping them may raise no error and still give a wrong answer.",
        "A function returns a value with return. The expression is worked out, the call stops, and that value becomes the result. Code after a return in the same branch does not run. A function with no return gives None. None is a real value, but using it in arithmetic raises a TypeError. The caller must know what it receives.",
      ],
    },
    {
      heading: "A local name lives inside the call, not outside it",
      paragraphs: [
        "A variable assigned inside a function is local to that call. A local called subtotal is made when the call starts. It is gone when the call returns. The caller cannot read subtotal afterwards. Doing so raises NameError. That is useful. The function can use a short internal name. That name cannot collide with the caller's names.",
        "Parameters are local too. Rebinding a parameter inside the function does not change the caller's variable. The parameter holds a copy of the value passed in. A list behaves differently, and that is a later topic. For now keep one rule. Return the value the caller needs. Do not expect an internal name to survive.",
        "The trace assumes one call finishes before the next line runs. Under that model, a return ends the call at once. Any remaining lines in that function are skipped. A branch with no return hands back None. Name the contract clearly, and the caller can trust the result.",
      ],
    },
    {
      heading: "Break the program into jobs you can test one at a time",
      paragraphs: [
        "Decomposition means splitting a problem into named jobs. A trip cost can become ticket_cost, coach_cost and amount_due. Each function has a small contract. Its parameters say what it needs. Its return value says what it gives back. A larger function joins them. When the total is wrong, each piece can be called and checked alone.",
        "Trace a call from the outside in. Write the arguments and bind them to the parameters. Work out the body, then replace the call with its return value. For total_area(3, 4, 5), area(3, 4) returns 12, and 12 × 5 gives 60. The function may print instead of returning. The trace then shows the printed line, and the call still holds None.",
        "A test calls one function and checks the value that comes back. Choose an ordinary input first. Then try an edge value, such as zero or an empty list. An edge case often exposes a missing return. Each check on a small piece builds trust in the whole program.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "apply_discount is the function; price is the starting price number; percent is the discount number out of 100. The function prints 60 but returns None, so the caller cannot use the discounted number.",
      notation: `def apply_discount(price, percent):
    print(price - price * percent / 100)

print(apply_discount(80, 25))`,
      caption:
        "The screen shows 60.0 and then None. Printing shows a value to a person, while returning gives the program a value it can use; this function never returns one.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "total_area is the outer function; width, height and count are its input numbers; area is the inner function returning width × height. The trace shows area(3, 4) giving 12, then 12 × 5 giving 60.",
      notation:
        "total_area(3, 4, 5) → bind width = 3, height = 4, count = 5 · area(3, 4) → 3 × 4 = 12 · 12 × 5 = 60, because count = 5 · total_area returns 60",
      caption:
        "The outer function does not need to know how area works; it only needs area to return a number. That returned 12 is multiplied by 5 next.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "apply_discount is the function taking price and percent and returning the discounted price number. The tests check 80 with 25 percent giving 60.0, 0 percent giving 80.0, 100 percent giving 0.0, and a printing-only version giving None.",
      notation:
        "apply_discount(80, 25) = 60.0 · apply_discount(80, 0) = 80.0 · apply_discount(80, 100) = 0.0 · a function that prints instead of returning gives None",
      caption:
        "Testing only the normal case misses the zero boundary and the difference between printing and returning. That difference is the bug in this lesson.",
    },
    {
      id: "r4",
      kind: "computing.debug",
      body:
        "total is the function; subtotal is the running total number inside it; prices is the list of price numbers; price is one price in the loop. The code raises NameError because subtotal exists only inside total, so the caller must store the returned number in its own variable.",
      notation: `def total(prices):
    subtotal = 0
    for price in prices:
        subtotal = subtotal + price
    return subtotal

print(total([4, 6]))  # 10
print(subtotal)       # NameError`,
      caption:
        "Returning subtotal is what makes the value available. The caller should store the returned value in a variable it owns; a local name is never a shared name.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Trace this program and state its output:\ndef add_ten(n):\n    return n + 10\n\nx = 3\ny = add_ten(x)\nprint(add_ten(y))",
      steps: [
        {
          move: "x is assigned 3 before any function is called.",
          why:
            "A call can only use values that already exist. This assignment sets the argument for the first call.",
        },
        {
          move: "add_ten(x) binds n = 3, evaluates 3 + 10 and returns 13; y becomes 13.",
          why:
            "The return value replaces the call in the assignment. The local n is gone after the call, but 13 survives in y.",
        },
        {
          move: "add_ten(y) binds n = 13, evaluates 13 + 10 and returns 23.",
          why:
            "Each call makes a fresh local binding. The second call does not reuse the first n. It receives y, which is 13.",
        },
        {
          move: "print receives 23 and displays it.",
          why:
            "The outer call returns a value to print. If add_ten only printed, print would receive None.",
        },
      ],
      answer:
        "The output is 23. The first call returns 13 to y, and the second call adds ten to 13.",
    },
    {
      id: "w2",
      prompt:
        "This program is meant to print 15, but it prints 15 and then None:\ndef add_fee(price):\n    print(price + 5)\n\nprint(add_fee(10))\nExplain the two outputs and repair the function.",
      steps: [
        {
          move: "Identify the first output as the function's print.",
          why:
            "The function displays the price plus the fee while it runs. That line is output, not a value handed back.",
        },
        {
          move: "Identify the second output as the caller printing the function's return value.",
          why:
            "A function with no return statement gives None. The outer print shows None, even though a number appeared above it.",
        },
        {
          move: "Replace print inside the function with return.",
          why:
            "The caller needs the number for more work, not only to see it. Returning it makes the call equal 15.",
        },
        {
          move: "Keep one print in the caller, then check the output is only 15.",
          why:
            "The caller decides whether to display the result. Display inside and outside gives two outputs for one calculation.",
        },
      ],
      answer:
        "The function prints 15 and returns None, so the caller prints None. Change the inner line to return price + 5; the outer print then displays 15 once.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Printing a value inside a function is the same as returning it.",
      whyItFails:
        "Print sends characters to the screen for a person. Return sends a value back and ends the call. A caller that calculates with a printed value receives None. Printing never becomes the result of the call.",
      correction:
        "Ask who needs the value. If the caller uses it, return it. If a person only needs to see it, the caller can print the returned value.",
      contrast: {
        wrong: "the function prints 60, so the caller can multiply it",
        right: "the function returns 60; the caller stores or prints that returned value",
      },
    },
    {
      id: "m2",
      belief: "A function runs as soon as Python reads its def line.",
      whyItFails:
        "A definition only makes a name for a block of code. The body does not run. It runs when a call supplies arguments and Python enters the function. A program with a definition and no call does no work.",
      correction:
        "Keep a definition apart from a call. Read def as 'here is the recipe'. Read name(...) as 'make it now with these inputs'.",
      contrast: {
        wrong: "def area(width, height): is the calculation",
        right: "area(3, 4) is the call that performs the calculation",
      },
    },
    {
      id: "m3",
      belief: "A variable created inside a function can be read anywhere after the function runs.",
      whyItFails:
        "A local name belongs to one call. When the function returns, its local names are gone. The caller cannot read them, even on the next line. Returning the value is the supported way out.",
      correction:
        "Return the value and store it in a caller-owned name. If a name must be shared, pass it in as a parameter. Do not rely on a local leaking out.",
      contrast: {
        wrong: "print(subtotal) works because total() created subtotal",
        right: "result = total(prices); print(result) uses the returned value",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "What is printed?\ndef add_two(n):\n    return n + 2\n\nprint(add_two(add_two(3)))",
      hint: "Work out the inner call first. Its return value becomes the argument for the outer call.",
      answer:
        "The inner add_two(3) returns 5, then add_two(5) returns 7, so the program prints 7.",
      feedback: {
        correct:
          "You traced from the inner call outward and replaced each call with its value.",
        incorrect:
          "The inner call is not skipped. add_two(3) returns 5, and that 5 goes to the outer call.",
      },
    },
    {
      id: "p2",
      prompt:
        "What is printed, and why?\ndef add_five(n):\n    n + 5\n\nprint(add_five(10))",
      hint: "Trace the function to its end. What does a function return when it has no return statement?",
      answer:
        "It prints None. The function calculates 10 + 5 but never returns it, so the call's value is None; the outer print displays that None.",
      feedback: {
        correct:
          "You spotted the missing return instead of assuming the value escapes the function.",
        incorrect:
          "The result is not returned on its own. Without a return, the function gives None.",
      },
    },
    {
      id: "p3",
      prompt:
        "This function is called with the arguments reversed from the intended calculation:\ndef subtract(first, second):\n    return first - second\n\nprint(subtract(10, 4))\nWhat does it print, what would subtract(4, 10) print, and which call gives 4 - 10?",
      hint: "Bind the first argument to first and the second to second. Do not reorder the parameters for one call.",
      answer:
        "It prints 6, because first = 10 and second = 4. subtract(4, 10) prints -6, which is 4 - 10. The argument order must match the parameter meanings.",
      feedback: {
        correct:
          "You bound the arguments in order and kept the intended sum apart from the call.",
        incorrect:
          "The call subtract(10, 4) means first 10 and second 4, so it gives 6. The call for 4 - 10 is subtract(4, 10), and it prints -6.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "code",
      prompt:
        "Repair this function so it returns the discounted price, not prints it. Run the program; it should print only 60.0.",
      modelAnswer:
        "def apply_discount(price, percent):\n    return price - price * percent / 100\n\nprint(apply_discount(80, 25))",
      code: {
        starterCode:
          "def apply_discount(price, percent):\n    print(price - price * percent / 100)\n\nprint(apply_discount(80, 25))",
        timeoutMs: 12000,
        tests: [{ name: "the function returns 60.0 and prints it once", expectedStdout: "60.0" }],
      },
      marking: [
        "Replaces print inside the function with return.",
        "Returns the calculated value rather than a string or a stored global.",
        "Leaves one print in the caller, so the output is 60.0 once rather than 60.0 followed by None.",
        "Explains that the caller can now use the returned value in another calculation.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "Trace this program. State the three printed values.\nProgram: def double(n): n = n + n; return n. Then x = 5; y = double(x); z = double(y); print(x); print(y); print(z).",
      modelAnswer:
        "The first call binds n to 5, doubles the local n to 10 and returns 10, so y is 10. The second call binds n to 10, doubles it to 20 and returns 20, so z is 20. The caller's x is unchanged at 5. The output is 5, 10 and 20 on separate lines.",
      marking: [
        "Binds the argument to the parameter at each call.",
        "Shows that reassigning the local n does not change the caller's x.",
        "Gives the three outputs 5, 10 and 20 in order.",
      ],
      check: { accepted: [ "The first call binds n to 5, doubles the local n to 10 and returns 10, so y is 10. The second call binds n to 10, doubles it to 20 and returns 20, so z is 20. The caller's x is unchanged at 5. The output is 5, 10 and 20 on separate lines.", "5, 10 and 20","5\n10\n20", "5 10 20", "5, 10, 20"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "Explain why a function's own variable is unreadable after its return. What should the function do instead?",
      modelAnswer:
        "The variable is local to that call and stops existing when the function returns, so the caller has no name to read. The function should return the value; the caller can then store that return value in a variable it owns.",
      marking: [
        "Names local scope or explains that the name belongs to the call.",
        "States that the local name is unavailable after return.",
        "Recommends returning the value and storing it in the caller.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Complete the function so it returns the area of a rectangle.\nProgram:\ndef rectangle_area(width, height):\n    # your line here\n\nWhat should rectangle_area(6, 4) return?",
      modelAnswer: "24",
      marking: [
        "Uses a return statement, not print.",
        "Returns width * height, giving 24 for 6 and 4.",
      ],
      check: { accepted: ["24", "twenty four", "twenty-four"] },
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "This program prints 10 and then raises NameError: total(prices) builds subtotal and returns it, but the caller then runs print(subtotal). Identify the fault, explain why subtotal does not exist outside the call, and write the repair.",
      modelAnswer:
        "subtotal is a local variable. It is created when total is called and discarded when the call returns, so the caller has no name subtotal to read; the returned value is the only thing that crosses the boundary. Store the return value: answer = total([4, 6]) then print(answer). If the caller needs the subtotal later, the function must return it rather than relying on a local name.",
      marking: [
        "Identifies subtotal as local to the function call.",
        "Explains that the local name is gone when the function returns, so the caller cannot read it.",
        "Repairs the caller by storing and printing the returned value.",
      ],
    },
    {
      id: "a6",
      kind: "code",
      prompt:
        "Complete this program. Define a helper function ticket_cost(children, adults). It returns eight times the number of children plus twelve times the number of adults. Make total_cost call the helper and add the 5-pound fee. The program should print 57 for 2 children and 3 adults.",
      modelAnswer:
        `def ticket_cost(children, adults):
    return children * 8 + adults * 12

def total_cost(children, adults):
    return ticket_cost(children, adults) + 5

print(total_cost(2, 3))`,
      code: {
        starterCode:
          `def total_cost(children, adults):
    return ticket_cost(children, adults) + 5

print(total_cost(2, 3))`,
        timeoutMs: 12000,
        tests: [{ name: "the composed total is 57", expectedStdout: "57" }],
      },
      marking: [
        "Defines a helper with parameters for children and adults.",
        "The helper returns the ticket subtotal instead of printing it.",
        "total_cost calls the helper and adds the booking fee to its return value.",
        "The program prints 57, showing that the two functions compose.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A cinema charges £8 per child and £12 per adult, then adds a £5 booking fee. Write a function total_cost(children, adults). It returns the total. Use at least one helper function. Explain how your decomposition makes the booking fee easy to change later.",
      whyItTransfers:
        "The lesson repairs a single discount function. Here the learner must compose two prices and a fixed fee, choose a helper boundary, and explain a maintenance consequence rather than only return a number. The unfamiliar part is the design of the decomposition, not the arithmetic.",
      answer:
        "def ticket_cost(children, adults):\n    return children * 8 + adults * 12\n\ndef total_cost(children, adults):\n    return ticket_cost(children, adults) + 5\n\nprint(total_cost(2, 3))  # 57\n\nThe booking fee appears once, in total_cost. Changing it to £6 requires one edit and leaves ticket_cost untouched, so every caller gets the new rule without copies drifting apart.",
      marking: [
        "Defines a helper that returns a ticket subtotal, with parameters for both groups.",
        "Defines total_cost that calls the helper and adds the booking fee.",
        "Returns values rather than printing inside the helper.",
        "Explains that one named fee removes duplicated constants and makes the change local.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "What is the difference between a parameter and an argument?",
      answer:
        "A parameter is the name in the function definition; an argument is the actual value supplied by a call.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why does a function that only prints return None?",
      answer:
        "Printing displays a value but does not supply a return value. Without an explicit return, Python returns None.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does local scope mean for a variable assigned inside a function?",
      answer:
        "It exists only during that call. The caller cannot read it after the function returns; the function must return any value the caller needs.",
      when: "month-later",
    },
  ],

  summary: [
    "A function is defined once and called with arguments; the arguments bind to parameters in order.",
    "return hands a value back to the caller, while print only displays it. A function without return gives None.",
    "Variables assigned inside a function are local to that call and cannot be read by the caller without being returned.",
    "Decomposition gives each calculation a named, testable job; the caller composes the returned values.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every code block is short enough to be read line by line, and the trace names the parameter, argument and returned value in words.",
    },
    {
      need: "dyslexia",
      alternative:
        "The lesson uses one statement per line and repeats the function name at each call, so the reader does not have to track an abbreviation.",
    },
    {
      need: "colour-vision",
      alternative:
        "Return values, printed output and local names are labelled in text; no step depends on syntax highlighting or colour.",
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
        "Scope cited against the published GCSE computer science subject content for programming and decomposition.",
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
