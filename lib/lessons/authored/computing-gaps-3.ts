import { defineGapLesson } from "./_gap-lesson";

// COMPUTING GAP BATCH 3 — recursion, data and the web.
//
// Each lesson keeps one executable observation. The code lab compares the whole
// stdout of a run with one expected string, so an exercise with several prints
// names the combined output rather than pretending each test runs separately.

export const COMPUTING_RECURSION = defineGapLesson({
  conceptId: "recursion",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, recursion and recursive algorithms",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for functions, recursion and algorithm design. The traces and programs are original.",
  },
  objectives: [
    {
      statement:
        "Trace a recursive function through its base case and recursive calls, recording the stack of pending returns.",
      evidence:
        "For factorial(4), the learner writes the calls down to factorial(0), then unwinds 1, 1, 2, 6 in the correct order.",
    },
    {
      statement:
        "Explain why a recursive function needs a base case and what happens when the input does not move toward it.",
      evidence:
        "The learner identifies a missing or unreachable base case as the cause of infinite recursion and names the resulting stack overflow.",
    },
    {
      statement:
        "Choose recursion or iteration for a stated problem and justify the choice using depth, readability and memory.",
      evidence:
        "The learner chooses iteration for a million-step loop because recursion would create a million pending frames, but accepts recursion for a shallow tree traversal.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["functions-code"],
    check: [
      {
        id: "d1",
        question: "What happens when a function returns a value to its caller?",
        answer:
          "The caller receives that value and continues from the point after the call, using the returned result in its own expression.",
        targets: ["functions-code"],
      },
      {
        id: "d2",
        question: "What is a call stack?",
        answer:
          "It is the structure that records active function calls and the point each one must return to when it finishes.",
        targets: ["functions-code"],
      },
    ],
  },
  introduction: {
    hook:
      "A set of Russian dolls holds a smaller doll inside. You open one doll, then solve the same problem for the smaller set. You stop when a doll does not open. Recursion is that shape in code.",
    why:
      "A recursive function solves a smaller copy of the same problem. It trusts the result that comes back. That trust is safe only when the input moves toward a base case. The call stack remembers the unfinished work. It is also the memory that overflows when the stopping rule is wrong.",
  },
  explanation: [
    {
      heading: "A recursive call is a smaller copy of the same problem",
      paragraphs: [
        "A recursive function calls itself to do part of its own job. To work out factorial(4), the code needs 4 × factorial(3). So it asks the same function for a smaller answer. It waits for that value, then does its own multiplication. The definition repeats at each level, and that keeps the code short. The function must also know when to stop. Its base case names that point.",
        "The base case is the smallest version of the problem. Its answer can be stated at once. factorial(0) is 1, because an empty product leaves any number unchanged. A sum over an empty list is 0. Design the base case first, before the recursive line. Then check that every possible input can reach it. A rule that only handles even numbers runs away on an odd one. Each route through the function must land on the base case.",
        "For the calls to end, the input must get closer to the base case. In factorial(n − 1) the argument drops by one, so it will arrive at zero. Passing n straight back changes nothing at all. Calling n + 1 travels away from the base case. Both mistakes keep adding stack frames until the computer refuses. That failure is a stack overflow, not a wrong answer. Checking the direction of the change prevents it.",
      ],
    },
    {
      heading: "The stack remembers where each call must return",
      paragraphs: [
        "When factorial(3) calls factorial(2), it pauses and waits. The pending multiplication by 3 is kept on the call stack. The machine holds one frame for each call that is still open. When factorial(0) hands back 1, the unwinding starts. factorial(1) returns 1. factorial(2) returns 2. factorial(3) returns 6. The model assumes each call needs its own frame. That frame stores the argument and the place to return to.",
        "Stack space is limited. A recursion a million levels deep may overflow, even when each frame is small. Every open call costs memory while it waits. Some languages reuse the frame for a call in tail position. An assumption that this always happens is wrong. A learner should count depth as part of the cost. Time is not the only measure, because memory matters too.",
        "A trace shows the two phases plainly. The left column lists calls as they go down. The right column lists the value handed back on the way up. Read the returned values from the bottom upward. That is the order in which the multiplications really happen. A trace also shows where a base case failed to appear. The repeated call line gives the fault away at once.",
      ],
    },
    {
      heading: "Recursion and iteration are two shapes for repetition",
      paragraphs: [
        "Anything written with recursion can also be written with a loop and an explicit stack. Many simple cases shrink to a loop with an accumulator variable. A loop normally needs a constant amount of extra memory. It also skips the work of calling a function. Recursion shines when a task splits into copies of itself, as divide and conquer does. Sorting two halves and merging them is the classic example. The stack then mirrors the shape of the problem.",
        "A tree walk fits recursion naturally. Visit a node, then visit each child the same way. The code follows the shape of the data. That does not make recursion the better choice everywhere. A factorial is easy to read as a plain loop. A parser for nested brackets is far clearer as recursive calls. Ask whether the natural shape earns its depth. If the depth grows with input from a user, an explicit stack may be safer.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "n is the input whole number; factorial is the function returning the product of 1 to n. It calls itself with n − 1 until n is 0 and returns 1; factorial(4) prints 24.",
      notation:
        "def factorial(n):\n    if n < 0:\n        raise ValueError(\"n must be non-negative\")\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(4))",
      caption:
        "The first check rejects negative numbers, which would never reach 0. Each call uses n − 1, so the chain moves toward 0, and factorial(0) returns 1 to stop it.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "factorial is the recursive function; the trace shows calls down from 4 to 0, then multiplies back up. The result returns 1, then 2, 6 and 24.",
      notation:
        "call factorial(4) -> pending 4 * ?\ncall factorial(3) -> pending 3 * ?\ncall factorial(2) -> pending 2 * ?\ncall factorial(1) -> pending 1 * ?\ncall factorial(0) -> return 1\nunwind: 1 * 1 = 1; 2 * 1 = 2; 3 * 2 = 6; 4 * 6 = 24",
      caption:
        "The multiplication waits until the smaller call returns. At the deepest point four multiplications are waiting; they are applied from the bottom up, so 4 × 6 gives 24.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "factorial is the function being tested; the tests check 0 giving 1, 5 giving 120, 1 giving 1, and a negative input raising ValueError. Without the negative check, the function would recurse forever instead of failing clearly.",
      notation:
        "assert factorial(0) == 1\nassert factorial(5) == 120\nassert factorial(1) == 1\ntry:\n    factorial(-1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError(\"negative input must be refused\")",
      caption:
        "A stopping rule at 0 does not protect negative inputs. The negative check is a second boundary: without it, −1 steps to −2 and never stops.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt: "Trace factorial(3) and state the value returned at each level.",
      steps: [
        {
          move: "factorial(3) calls factorial(2) and keeps a pending multiplication by 3.",
          why:
            "The function cannot finish until the smaller result arrives. The pending work waits on the call stack.",
        },
        {
          move: "factorial(2) calls factorial(1), which calls factorial(0).",
          why:
            "Each call lowers n by one. The chain reaches zero, and the base case returns the first real value.",
        },
        {
          move: "The unwind gives 1, then 2, then 6.",
          why:
            "Each pending multiplication applies as its call resumes. The final 6 is the product of 1, 2 and 3.",
        },
      ],
      answer: "factorial(3) returns 6; the intermediate returns are 1, 1, 2 and 6.",
    },
    {
      id: "w2",
      prompt:
        "A recursive directory walk visits a folder, then each child folder. Explain why it stops and why a very deep tree can still fail.",
      steps: [
        {
          move: "The base case is a folder with no child folders.",
          why:
            "A leaf has no smaller directory to open. That branch finishes and returns to its parent.",
        },
        {
          move: "Every call moves one level down a finite tree.",
          why:
            "The input is structurally smaller at each call, so the base case is reached.",
        },
        {
          move: "A very deep tree can still exhaust the call stack.",
          why:
            "Stopping and resource use are separate. A finite recursion can still need more frames than the runtime allows.",
        },
      ],
      answer:
        "It stops at leaf folders; a deep tree can overflow the stack because each level keeps a pending frame.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "A recursive function is just a function that calls itself.",
      whyItFails:
        "A self-call alone is only the mechanism. The definition also needs a smaller instance and a reachable base case. Without both, the call runs until the stack overflows.",
      correction:
        "Check two things. Every path must move toward a base case. The base case must return without another call. Then check that the depth is safe.",
      contrast: {
        wrong: "def count(n): return count(n + 1)",
        right: "def count(n): return 0 if n == 0 else 1 + count(n - 1)",
      },
    },
    {
      id: "m2",
      belief: "Recursion is always slower, so a loop is always better.",
      whyItFails:
        "Recursion pays call overhead and stack memory, so a simple linear repeat can be slower. A recursive tree walk can still be clearer and less error-prone. The depth may also be small.",
      correction:
        "Compare three things: depth, readability and memory. Use a loop for a long linear repeat. Use recursion when the data is nested and the depth is bounded.",
      contrast: {
        wrong: "Never use recursion; a loop is always better.",
        right: "Use a loop for a million-step count; use recursion for a shallow tree whose structure mirrors the call.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "What is the base case of a recursive sum of a list?",
      hint: "What is the sum of an empty list?",
      answer: "The empty list has sum 0; that case returns without another call.",
      feedback: {
        correct: "You chose the smallest instance with a known answer.",
        incorrect:
          "The base case is the empty list, whose sum is zero. A one-item list can be a base too. The empty list is the natural boundary.",
      },
    },
    {
      id: "p2",
      prompt: "Why does factorial(-1) need an explicit guard?",
      hint: "Subtracting one from a negative number moves away from zero.",
      answer:
        "Without a guard, n − 1 becomes more negative and never reaches the base case, so the calls continue until the stack overflows.",
      feedback: {
        correct: "You checked that the input moves toward the base case. A base case alone is not enough.",
        incorrect:
          "The base case is n = 0, but −1 steps to −2 and then −3. The guard refuses an input that can never reach zero.",
      },
    },
    {
      id: "p3",
      prompt:
        "A file system may nest 10,000 folders deep. Would you use recursion or an explicit stack, and why?",
      hint: "Each call keeps a frame until its children finish.",
      answer:
        "Use an explicit stack or an iterative walk. The logical recursion is finite, but 10,000 pending frames may exceed the runtime's stack; an explicit structure puts the depth in heap memory and can be bounded.",
      feedback: {
        correct: "You separated logical termination from the runtime's stack limit.",
        incorrect:
          "A finite tree can still be too deep for the call stack. An explicit stack makes the depth something you can measure.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Trace factorial(4) from the first call to the base case and back. Record each pending multiplication, the value returned at each level, and the final result.",
      modelAnswer:
        "factorial(4) calls factorial(3) with pending 4 × ?; factorial(3) calls factorial(2) with pending 3 × ?; factorial(2) calls factorial(1) with pending 2 × ?; factorial(1) calls factorial(0) with pending 1 × ?; factorial(0) returns 1. The unwind is 1 × 1 = 1, 2 × 1 = 2, 3 × 2 = 6, 4 × 6 = 24. The final result is 24.",
      marking: [
        "Records the descent to factorial(0) and the pending multiplication at each level.",
        "Unwinds in the correct order: 1, 1, 2, 6, 24.",
        "States that the final result is 24, not merely the last intermediate value.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "What part of a recursive function stops the chain of calls?",
      modelAnswer: "base case",
      marking: [
        "Names the case that returns without another recursive call.",
        "Recognises that every path must reach it.",
      ],
      check: { accepted: ["base case", "the base case", "stopping case"] },
    },
    {
      id: "a3",
      kind: "code",
      prompt:
        "Complete the recursive factorial function. It must return 1 for n = 0, multiply n by the factorial of n − 1 for positive n, and refuse a negative input with ValueError.",
      modelAnswer:
        "Check for a negative input first, return 1 at zero, otherwise return n multiplied by the recursive call on n minus one so each level moves toward the base case.",
      marking: [
        "Includes a reachable base case and a recursive step that reduces n.",
        "Refuses negative input instead of recursing away from zero.",
      ],
      code: {
        starterCode:
          "def factorial(n):\n    # Add the guard, base case and recursive step.\n    return 1\n\nprint(factorial(5))\n",
        tests: [
          { name: "factorial of five", expectedStdout: "120" },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A program must process 2,000,000 log lines one after another. Would you use recursion or iteration? Justify the choice using stack depth, memory and readability.",
      modelAnswer:
        "Use iteration. A recursive call for every line would create up to 2,000,000 pending frames, which can exhaust the call stack; a loop keeps one frame and constant stack space. The data is a flat sequence, so recursion adds no structural clarity here. Recursion would be reasonable only for a naturally nested structure with bounded depth.",
      marking: [
        "Chooses iteration for the long linear sequence.",
        "Explains stack depth or memory as the reason, not simply that loops are faster.",
        "Contrasts this with a nested or bounded-depth problem where recursion could be clearer.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A parser reads nested brackets such as “(a + (b × c))”. Explain why recursion fits the structure. State the base case. Give one input that could exhaust the stack without a depth limit.",
      whyItTransfers:
        "The lesson uses factorial and a directory tree. A parser adds grammar and adversarial input, so the learner must identify the nested substructure and a depth guard rather than repeat a numeric example.",
      answer:
        "A bracketed expression contains a smaller expression, so parsing the inside is the same problem on a smaller input; a token or a parenthesised group with no nested brackets is the base case. An attacker can send thousands of opening brackets, creating a deep chain of pending calls; a depth limit or an explicit stack prevents a stack overflow.",
      marking: [
        "Identifies the nested subexpression as the smaller instance of the same problem.",
        "Names a base case that returns without another parse call.",
        "Explains that adversarial nesting can exhaust the call stack without a depth limit.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does a base case return?",
      answer:
        "The known answer for the smallest instance, without making another recursive call.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does the call stack store during recursion?",
      answer:
        "The active calls and the point each must return to, including pending work such as a multiplication still to be applied.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Give one reason to prefer iteration over recursion.",
      answer:
        "A long linear repetition would create many pending frames; a loop uses constant stack space and avoids call overhead.",
      when: "month-later",
    },
  ],
  summary: [
    "A recursive function solves a smaller instance of the same problem and combines the returned result.",
    "A reachable base case stops the calls; the call stack holds the unfinished work until each call returns.",
    "Depth is a resource: a logically finite recursion can still overflow the stack.",
    "Use iteration for long linear repetition and recursion when the data is naturally nested and shallow enough.",
  ],
});

export const COMPUTING_STATISTICS_DATA = defineGapLesson({
  conceptId: "statistics-data",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, data analysis and statistics",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for data representation, analysis and drawing conclusions. The data sets and programs are original.",
  },
  objectives: [
    {
      statement:
        "Compute and interpret mean, median, range and an outlier for a small data set, choosing the summary that answers the question.",
      evidence:
        "For a set with one extreme value, the learner explains why the median is more representative than the mean and names the outlier.",
    },
    {
      statement:
        "Write a program that loads a list of records, filters them and computes a summary without hard-coding the answer.",
      evidence:
        "The learner writes a loop that accumulates a count and a total, then divides by the count while handling the empty case.",
    },
    {
      statement:
        "Identify a sampling bias or a misleading chart and explain how it could change a conclusion.",
      evidence:
        "The learner explains that a survey of one club cannot support a claim about a whole school and that a truncated axis exaggerates a small difference.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["averages", "lists-arrays"],
    check: [
      {
        id: "d1",
        question: "How is the mean of a list calculated, and what happens if the list is empty?",
        answer:
          "Add the values and divide by how many there are; an empty list has no mean, so the code must return a defined result rather than divide by zero.",
        targets: ["averages"],
      },
      {
        id: "d2",
        question: "How do you traverse every item in a list?",
        answer:
          "Use a loop over the list, either directly over the items or over their indices, and process one item per iteration.",
        targets: ["lists-arrays"],
      },
    ],
  },
  introduction: {
    hook:
      "Two classes both average 60% on a test. In one, every pupil scored between 55 and 65. In the other, half scored 90 and half scored 30. The mean is the same, and the two experiences were not. A single average has thrown away the shape.",
    why:
      "Data analysis is not a hunt for one number. Ask what is typical, how far the values spread, and who was measured. A short program computes a mean in one line. It computes a misleading mean just as quickly. This lesson puts the calculation beside the judgement. A precise output is not a sound conclusion.",
  },
  explanation: [
    {
      heading: "Mean, median and range answer different questions",
      paragraphs: [
        "The mean adds every value, then divides by the count. It uses all the data. One extreme value can pull it far. The median puts the values in order. Then it takes the middle one. With an even count, the median is the mean of the two middle values. So a distant outlier moves the mean and leaves the median alone. The mode is the value that appears most often. The range is the largest value minus the smallest. It describes the whole spread, and one extreme value makes it large.",
        "Start with the question, then choose the summary. With one very high earner, the median describes a typical worker. The mean describes the whole payroll. For a quality check, the range matters most. A value past the limit is a fault, not a surprise. Report all three values and say why you chose one. A single number called \"the average\" hides that argument. A frequency table counts how often each value appears. Take the mean from the table by multiplying each value by its frequency. A mode answers a categorical question, such as the most common colour. It is useless when every value appears once.",
      ],
    },
    {
      heading: "The shape of the data changes the conclusion",
      paragraphs: [
        "The interquartile range covers the middle half of the values. It ignores both tails, so one extreme value does not move it. The range is quicker to work out and tells you less. A histogram groups values into bins. It shows where the values cluster. A box plot marks the median and the quartiles. Skew is then visible at a glance. A line chart claims an order over time. On unordered categories it invents a trend that is not there. A vertical axis that starts above zero exaggerates a small gap.",
        "An outlier is a value far from the rest. \"Far\" needs a reason, not a feeling. It may be a typing error. It may come from a different population. It may be a real, rare event. Removing it without a word edits the evidence. Name the value and find its source. Then report the summary with it and without it. Do that whenever the choice changes the conclusion. Say which version you would defend. Keep the record of that decision beside the figure. A reader can then see the evidence you used.",
      ],
    },
    {
      heading: "Sampling decides what the number can support",
      paragraphs: [
        "A sample that is not representative cannot be repaired by size. A survey of the chess club may collect ten thousand replies. That still says nothing about the favourite sport of the school. Random selection lets a sample speak for a wider group. A named population helps too, and so does a check for non-response. Write down who was asked and who answered. A low response rate can bias a careful random sample. A school survey needs a list of year groups before names are drawn. Otherwise whole groups can be left out by accident.",
        "Correlation is not causation. Two quantities can rise together because a third factor drives both. Ice-cream sales and drowning both rise in summer, and heat is the common cause. Before you claim a cause, ask what comparison produced the data. Ask whether the order of events is known. Ask what else was measured at the same time. A pattern in the data is a question to test, not an answer. A chart that shows both is a start, not a proof. Test the cause with a comparison that holds the third factor fixed.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "summarise is the function; ordered is the sorted list; middle is the middle index; median is the middle value number returned by summarise. The function returns count, mean and median for a list, or None for an empty list.",
      notation:
        "def summarise(values):\n    if not values:\n        return {\"count\": 0, \"mean\": None, \"median\": None}\n    ordered = sorted(values)\n    middle = len(ordered) // 2\n    median = ordered[middle] if len(ordered) % 2 else (ordered[middle - 1] + ordered[middle]) / 2\n    return {\"count\": len(ordered), \"mean\": sum(ordered) / len(ordered), \"median\": median}\n\nprint(summarise([4, 6, 8, 10]))",
      caption:
        "Sorting is needed only for the median; the mean uses the original values. An empty list returns None for each summary, which avoids dividing by zero and crashing.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "data is the five-value list; count is the value count; average value (mean) is a number; median is the middle sorted value; outlier is the extreme value 100. The trace shows outlier pulling mean to 29.6 while median stays 12.",
      notation:
        "data = [10, 12, 12, 14, 100]\nsum = 148; count = 5; mean = 29.6\nsorted = [10, 12, 12, 14, 100]; median = 12\nwithout outlier: mean = 12; median = 12\noutlier = 100; range = 90",
      caption:
        "The mean moves from 12 to 29.6 when the 100 is included, while the median stays at 12. One unusual value changes the mean but does not move the median.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "summarise returns count, mean (average) and median (middle value) for a list; tests check empty, median 3 for 3 items, median 2.5 for 4 items, and mean 29.6 with an extreme value. The even case averages the two middle values.",
      notation:
        "assert summarise([]) == {\"count\": 0, \"mean\": None, \"median\": None}\nassert summarise([1, 3, 5])[\"median\"] == 3\nassert summarise([1, 2, 3, 4])[\"median\"] == 2.5\nassert summarise([10, 12, 12, 14, 100])[\"mean\"] == 29.6",
      caption:
        "The even-count median is 2.5, not 2 or 3. The extreme-value case shows the mean being pulled while the median stays at 12.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Find the mean and median of [4, 6, 8, 10] and explain which better represents a typical value.",
      steps: [
        {
          move: "Add the values: 4 + 6 + 8 + 10 = 28. Divide by 4 to get a mean of 7.",
          why:
            "The mean uses every value and the count. It is the balance point of the data, and it need not be a value in the list.",
        },
        {
          move: "Sort the values and average the middle two: (6 + 8) / 2 = 7.",
          why:
            "An even count leaves no single middle item. The median is the midpoint of the two central values.",
        },
        {
          move: "Both summaries are 7, so this set is symmetric enough that the choice changes nothing.",
          why:
            "The mean and the median agree when the data is balanced around its centre. Comparing them is a quick check for skew or an outlier.",
        },
      ],
      answer: "Mean 7 and median 7; either represents this symmetric set.",
    },
    {
      id: "w2",
      prompt:
        "The values [10, 12, 12, 14, 100] have a mean of 29.6 and a median of 12. Which is more representative, and what should be investigated?",
      steps: [
        {
          move: "Compare the two: 29.6 sits far above 12, which signals a right-skewed set.",
          why:
            "The mean is pulled toward the large value and the median counts positions. A wide gap is evidence of skew, not a reason to pick the friendlier number.",
        },
        {
          move: "Treat 100 as the extreme value and ask whether it is a data error or a real case.",
          why:
            "An outlier can be a typo, a different population or a rare event. Its source decides whether you correct it, keep it or report it apart.",
        },
        {
          move: "Report 12 as the typical value and the mean beside a note about the outlier.",
          why:
            "The median answers what is typical and the mean answers what each item gets of the total. Naming both stops the summary hiding the spread.",
        },
      ],
      answer:
        "The median, 12, is more representative; investigate the 100 and report the mean alongside the outlier.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The mean is always the best average, because it uses every value.",
      whyItFails:
        "Using every value also lets one extreme value pull the mean from the typical case. A salary list can hold a few very large values. Its mean can then sit where almost nobody earns. The median can describe the typical case better.",
      correction:
        "Choose the summary that matches the question, and report the shape. Use the mean when the total matters. Use the median for a typical case when the data is skewed. Show the spread as well.",
      contrast: {
        wrong: "The average salary is 80,000, so most staff earn around that.",
        right: "The median salary is 32,000; the mean is 80,000 because a few senior salaries pull it up.",
      },
    },
    {
      id: "m2",
      belief: "A larger sample is always more trustworthy, even from one group.",
      whyItFails:
        "Size reduces random noise and does nothing about bias. A huge sample from a chess club is still a chess-club sample. It cannot estimate the favourite sport of the whole school. The selection decides what the data can represent.",
      correction:
        "Describe the population and how the sample was chosen. A smaller random sample with a known response rate can support a wider claim. A huge convenience sample often cannot.",
      contrast: {
        wrong: "We surveyed 5,000 chess-club members, so this is the school's favourite sport.",
        right: "The sample is large but selected from one club, so it describes that club, not the whole school.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the median of [3, 7, 9, 12].",
      hint: "Sort the values first. With an even count, average the two middle values.",
      answer: "The middle pair is 7 and 9, so the median is 8.",
      feedback: {
        correct: "You handled the even count by averaging the two central values.",
        incorrect:
          "Four values leave no single middle item. The median is (7 + 9) / 2 = 8, not 7 or 9.",
      },
    },
    {
      id: "p2",
      prompt: "A list has mean 20 and median 12. What does the difference suggest?",
      hint: "Ask which summary a few large values pull upward.",
      answer:
        "The data is likely right-skewed or contains a high outlier, because the mean is above the median. Inspect the largest values before choosing a summary.",
      feedback: {
        correct: "You read the gap as a clue about shape, not as two interchangeable numbers.",
        incorrect:
          "A mean above the median usually means a long right tail. The median resists that pull, so inspect the largest values.",
      },
    },
    {
      id: "p3",
      prompt:
        "A bar chart starts its vertical axis at 90 instead of 0, and two bars are 92 and 96. What impression does the chart create?",
      hint: "Compare the visible heights with the real difference.",
      answer:
        "The 96 bar appears several times taller than the 92 bar even though the values differ by four. A truncated axis exaggerates a small difference and should be labelled clearly.",
      feedback: {
        correct: "You separated the visual ratio from the numeric difference.",
        incorrect:
          "A baseline of 90 cuts off the common start, so a small gap looks large. The chart overstates what the data supports.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "What is the mean of 5, 9, 11 and 15?",
      modelAnswer: "10",
      marking: [
        "Adds the values to 40 and divides by 4.",
        "Reports the mean, not the median or the range.",
      ],
      check: { accepted: ["10", "ten"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "What is the range of 3, 7, 9 and 12?",
      modelAnswer: "9",
      marking: [
        "Subtracts the smallest value from the largest: 12 − 3.",
        "Reports a spread, not a middle value.",
      ],
      check: { accepted: ["9", "nine"] },
    },
    {
      id: "a3",
      kind: "code",
      prompt:
        "Complete summarise(values) for a new data set. It must return the count, mean, median and range. Return None for mean, median and range when the list is empty, and average the two middle values for an even count. Print the result for [3, 5, 8, 10, 40].",
      modelAnswer:
        "Handle the empty list first. For a non-empty list, count the values, sum them for the mean, sort a copy for the median, choose the middle item or average the two middle items, and subtract the smallest from the largest for the range. The result for [3, 5, 8, 10, 40] is count 5, mean 13.2, median 8 and range 37.",
      marking: [
        "Handles the empty list without dividing by zero or subtracting from None.",
        "Computes the median correctly for both odd and even counts.",
        "Computes the range as the largest minus the smallest, not as the mean deviation.",
        "Returns count 5, mean 13.2, median 8 and range 37 for the stated data set.",
      ],
      code: {
        starterCode:
          "def summarise(values):\n    # Return count, mean, median and range.\n    return {\"count\": 0, \"mean\": None, \"median\": None, \"range\": None}\n\nprint(summarise([3, 5, 8, 10, 40]))\n",
        tests: [
          {
            name: "new data set has mean 13.2, median 8 and range 37",
            expectedStdout: "{'count': 5, 'mean': 13.2, 'median': 8, 'range': 37}",
          },
        ],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A bar chart of average salaries starts its vertical axis at £20,000. Two bars are labelled £24,000 and £28,000. Explain what the chart exaggerates. Calculate the true percentage difference between the salaries. Say how the chart could mislead a reader.",
      modelAnswer:
        "The bars are drawn 4,000 and 8,000 units tall above the baseline, so the second looks twice as tall as the first. The true difference is 28,000 − 24,000 = 4,000, which is 4,000 ÷ 24,000 × 100 = 16.7% of the lower salary, not 100%. A reader compares the bar lengths rather than the printed values, so a 16.7% difference looks like a doubling; starting the axis at zero would show the true proportion.",
      marking: [
        "Reads the drawn heights as 4,000 and 8,000, or states that the second bar looks twice as tall.",
        "Calculates the true difference as 4,000 and the percentage as 16.7% of 24,000.",
        "Explains that the truncated axis makes a 16.7% difference look like a doubling because readers compare bar lengths.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "For the data set 3, 5, 8, 10, 40, identify the outlier. Choose the mean or the median. Say which summarises a typical value better. Justify the choice using the effect of the outlier.",
      modelAnswer:
        "The value 40 is an outlier: it is far above the other four values. The mean is (3 + 5 + 8 + 10 + 40) ÷ 5 = 66 ÷ 5 = 13.2, which is larger than four of the five values because the outlier pulls it up. The median is the middle value, 8, which is not pulled by the extreme value. The median is therefore the better summary of a typical value here, although the outlier should be investigated rather than deleted; the mean is still useful when the total matters.",
      marking: [
        "Identifies 40 as the outlier and explains that it is far above the rest.",
        "Computes the mean 13.2 and the median 8.",
        "Chooses the median as the better typical value because the mean is pulled up by the outlier.",
        "Does not recommend silently deleting the outlier.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A school reports that the average score in a revision app is 78% and concludes the app is effective. The data comes from pupils who chose to use the app and completed at least ten sessions. Explain two reasons the conclusion is unsafe. Name one measurement that would strengthen it.",
      whyItTransfers:
        "The lesson computes summaries on clean lists. The school claim adds self-selection and a causal conclusion, so the learner must question who is in the data and what comparison is missing rather than only recompute the mean.",
      answer:
        "The sample is self-selected: pupils who choose to revise and persist may already be more motivated or stronger. Completing ten sessions also selects survivors, so pupils who struggled and stopped are absent. The 78% has no comparison group. Measure a comparable group that did not use the app, or a before-and-after assessment with the same pupils, and report who was excluded.",
      marking: [
        "Names self-selection or survivor bias in the sample.",
        "Explains that an average without a comparison cannot establish effectiveness.",
        "Proposes a comparison group or a before-and-after measure and names who is missing.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "When is the median more representative than the mean?",
      answer:
        "When the data is skewed or has an extreme value that pulls the mean away from the typical case.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does the range measure?",
      answer:
        "The distance between the largest and smallest values, a simple measure of total spread.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Why can a large sample still be biased?",
      answer:
        "Its selection mechanism can over-represent one group, so size reduces random noise but not systematic bias.",
      when: "month-later",
    },
  ],
  summary: [
    "Mean uses every value and is pulled by extremes; median is positional and resists outliers.",
    "Range and charts describe spread and shape, which a single average hides.",
    "An outlier should be investigated, not silently deleted; report its effect on the summary.",
    "Sample selection limits the claims a data set can support, and correlation alone does not establish causation.",
  ],
});

export const COMPUTING_WEB_STACK = defineGapLesson({
  conceptId: "web-stack",
  subject: "computing",
  curriculum: {
    reference: "GCSE Computer Science, web technologies and client-server systems",
    level: "Key Stage 4",
    note:
      "Scope cites the published computing subject content for HTML, CSS, JavaScript and client-server architecture. The example page and program are original.",
  },
  objectives: [
    {
      statement:
        "Separate a web page's structure, presentation and behaviour, and name which language owns each.",
      evidence:
        "Given a page with a heading, a styled button and a click handler, the learner assigns each part to HTML, CSS or JavaScript.",
    },
    {
      statement:
        "Trace an HTTP request and response from a browser to a server, including the client-server boundary and the status code.",
      evidence:
        "The learner orders the request, server processing, response and rendering, and explains that the browser does not see the server's database query.",
    },
    {
      statement:
        "Explain why validation on the client improves feedback but cannot replace validation on the server.",
      evidence:
        "The learner states that a browser check can be bypassed or disabled, so the server must validate every submitted value again.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["networks"],
    check: [
      {
        id: "d1",
        question: "What does an HTTP request travel over, and what does the server return?",
        answer:
          "It travels over a network connection to a server, which returns a response with a status code, headers and a body such as HTML or JSON.",
        targets: ["networks"],
      },
      {
        id: "d2",
        question: "Why does a browser need a server's IP address?",
        answer:
          "The address identifies where to send the request; the domain name is resolved to it by DNS.",
        targets: ["networks"],
      },
    ],
  },
  introduction: {
    hook:
      "A shop page shows a button that says Add to basket. HTML makes the button. CSS makes it look pressable. JavaScript sends the request when you click. If the basket is still there after a refresh, a server kept it. If it vanishes, the count lived only in the browser.",
    why:
      "The web is often taught as three separate syntax courses. A learner can write a heading and still not say where the data goes. This lesson keeps the boundary in view. Structure, style and behaviour are separate jobs. The client and the server trust different things. A request is a message with a method, a path, headers and a body. That model makes a bug easier to place. A layout fault, a failed request and a rejected password sit in different layers.",
  },
  explanation: [
    {
      heading: "Structure, presentation and behaviour are separate jobs",
      paragraphs: [
        "Every web page does three jobs at once. HTML gives the page its structure and meaning. Headings, lists, links and forms are all HTML. CSS decides how those pieces look. Colour, spacing and layout belong to the stylesheet. JavaScript adds behaviour. It reacts when someone clicks, types or scrolls. When the three stay apart, each can change without disturbing the others.",
        "A simple rule keeps that boundary clear. The markup states what a thing is. The stylesheet states how it should appear. The script attaches to the markup and acts only when something happens. A new colour then means one edit in one file. The written content stays untouched. Screen readers and search engines also read the structure. Good markup helps people and machines alike.",
        "The DOM is the browser's working copy of the page. While it reads the HTML, the browser builds a tree of elements. The CSS rules are applied to that tree. JavaScript can inspect or rewrite any node in it. The picture assumes one thing. The file stored on the server is not the page on screen. Scripts edit the live tree, not the saved file. That explains why view source can differ from the display. It also explains a half-drawn page after a script error.",
      ],
    },
    {
      heading: "A request is a message with a method and a path",
      paragraphs: [
        "The browser asks the server for things using HTTP. Every request carries a method. GET asks for a resource and should never change anything. POST sends data and may create or update a record. A request also carries a path, some headers and sometimes a body. This model assumes a working network link between the two machines. The reply brings back a status code. Code 200 means success. Code 404 means not found. Code 401 means not signed in. Code 403 means refused. Code 500 means a server fault. The code is part of the answer, not decoration.",
        "Some methods can safely be repeated. Sending the same GET twice wastes time but changes nothing. A POST repeated by accident can create two records. That is why a payment page warns before a refresh. Designers pick a method that matches the job. The method tells the server what kind of action to expect.",
        "The line between client and server is a line of trust. The browser runs on a machine the learner controls. JavaScript checks can be turned off, edited or sent again by hand. A request can even arrive with no browser at all. So the server repeats every check and enforces who may do what. A client check is a convenience. It gives quick feedback and avoids wasted round trips. It is never a security control.",
      ],
    },
    {
      heading: "The back end owns data and authority",
      paragraphs: [
        "A back end receives a request and works out who is calling. It applies the rules of the service. Then it reads or writes its database and sends a reply. The browser never needs the database password. It needs no SQL and no access to the tables. It only receives the fields the server decides to reveal. That limit is what makes a hostile client harmless. A request can ask for anything, and the server chooses what to grant.",
        "Caching and rendering decide how fresh and how quick a page feels. A fixed file can be cached for a long time. Its URL changes when its content changes. A data answer may need a short life or a fresh check each time. Rendering happens on the server, in the browser or in both. That choice changes the first paint and the scripts the device must run. Caching assumes the stored copy is still accurate. The assumption is safe only while the URL or the check keeps stale content acceptable.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "computing.code",
      body:
        "count is a number storing the number of topics shown; the script starts it at 0 and adds 1 on each button click. HTML gives the page structure, CSS the look, and JavaScript updates the count text on the page.",
      notation:
        "<main>\n  <h1>Revision planner</h1>\n  <p id=\"count\">0 topics</p>\n  <button id=\"add\">Add topic</button>\n</main>\n<style>\n  button { padding: 0.6rem 1rem; }\n</style>\n<script>\n  let count = 0;\n  document.querySelector(\"#add\").addEventListener(\"click\", () => {\n    count += 1;\n    document.querySelector(\"#count\").textContent = count + \" topics\";\n  });\n</script>",
      caption:
        "HTML sets the page structure, CSS sets the button's look, and JavaScript handles the click. The script changes the displayed text in the page structure, the DOM, not the source file.",
    },
    {
      id: "r2",
      kind: "computing.trace",
      body:
        "body is the request data; email is the address text; the trace follows a sign-up. The browser checks email, but the server checks again because a changed request can skip the browser check.",
      notation:
        "browser: user submits email=\"ada@example.com\"\nclient: check contains @ -> pass\nPOST /api/signup  body={\"email\":\"ada@example.com\"}\nserver: validate again -> insert row -> 201 Created\nbrowser: receive 201 -> show confirmation\n# A modified request can skip the client check; the server still validates.",
      caption:
        "POST is the request type that sends data, /api/signup is the server address, and 201 Created means a new row was stored. The server check protects the database, because a changed request can skip the browser check.",
    },
    {
      id: "r3",
      kind: "computing.test",
      body:
        "rows is the list of pairs; name and score are the text and number for one row; html is the page text; render_rows is the function returning html. The test checks the escaped HTML contains Ada and Ben.",
      notation:
        "from html import escape\n\ndef render_rows(rows):\n    items = \"\".join(\"<li>\" + escape(name) + \": \" + str(score) + \"</li>\" for name, score in rows)\n    return \"<ul>\" + items + \"</ul>\"\n\nrows = [(\"Ada\", 82), (\"Ben\", 79)]\nhtml = render_rows(rows)\nassert \"<li>Ada: 82</li>\" in html\nassert \"<li>Ben: 79</li>\" in html\nassert html.count(\"<li>\") == 2\n# A name containing < is escaped by escape() before it reaches the page.",
      caption:
        "The count proves the loop rendered every row. Escaping replaces characters like < with safe text, so a name holding a bracket cannot become page markup.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A page shows a list of topics from a server. Explain which parts run in the browser and which run on the server when the page loads.",
      steps: [
        {
          move: "The browser sends GET /topics. The server signs the caller in and reads its database.",
          why:
            "The database password and the query stay on the server. The browser asks only for a resource it may see.",
        },
        {
          move: "The server returns a response with a status code and a body.",
          why:
            "The response is the object that crosses the boundary. A 200 with data and a 401 without data act differently on the client.",
        },
        {
          move: "The browser parses the response, updates the DOM and applies the CSS.",
          why:
            "Drawing is a client job. The server may send HTML or data. The browser decides how this device shows it.",
        },
      ],
      answer:
        "The server authenticates and queries; the browser requests, receives and renders.",
    },
    {
      id: "w2",
      prompt:
        "A sign-up form checks that an email contains “@” in JavaScript. Explain why the server must check it again.",
      steps: [
        {
          move: "The JavaScript runs on the user's device. The user can edit it or switch it off. The user can also send a request by hand.",
          why:
            "The client is not a trusted place. A check that lives only there can be skipped without opening the page.",
        },
        {
          move: "The server reads the request body and checks its shape and its meaning.",
          why:
            "The server is the authority for stored data. It cannot assume the request came from its own page.",
        },
        {
          move: "Return a clear 400 for bad input, and keep the client check for fast feedback.",
          why:
            "The two checks do different jobs. One gives speed to an honest user. The other guards the data and the permissions.",
        },
      ],
      answer:
        "The client check is usability; the server check is the actual validation because the client can be bypassed.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "HTML, CSS and JavaScript do the same job, so any of them can do anything.",
      whyItFails:
        "The three have separate work. HTML gives structure and meaning, CSS gives appearance and JavaScript gives behaviour. A page can be forced across those lines. That makes the page harder to keep. It also makes it harder to read with a screen reader and to secure. A div with a click handler replaces a button and loses keyboard behaviour.",
      correction:
        "Keep the three jobs separate: HTML gives structure and meaning, CSS gives presentation, and JavaScript attaches behaviour to the DOM. Use a real button element for a clickable control so it stays focusable and is announced as a button.",
      contrast: {
        wrong: "A clickable div with an onclick handler looks like a button, but it is not focusable and is not announced as a button.",
        right: "A real button element with a click handler is focusable and is announced as a button.",
      },
    },
    {
      id: "m2",
      belief: "A check in the browser is enough, because users cannot get past the page.",
      whyItFails:
        "A user can turn off JavaScript or edit the page. A user can also send an HTTP request with no browser at all. An attacker will do exactly that. If the server trusts the browser check, bad data reaches the database. It can then harm other users.",
      correction:
        "Treat every request as untrusted. Check and authorise on the server. Use the browser check only to give honest users a faster answer.",
      contrast: {
        wrong: "The form checks the email, so the API can trust it.",
        right: "The form checks for speed; the API validates again because the request may not come from the form.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "Which language should define a page's heading and paragraph structure?",
      hint: "It is the language of meaning, not of look or action.",
      answer: "HTML defines the heading and paragraph structure; CSS and JavaScript should not be the source of that meaning.",
      feedback: {
        correct: "You named the language whose job is structure and meaning.",
        incorrect:
          "HTML gives headings, paragraphs and the rest of the structure. CSS changes the look and JavaScript changes the behaviour.",
      },
    },
    {
      id: "p2",
      prompt: "What does an HTTP 404 status mean, and whose responsibility is it?",
      hint: "The request reached a server, but no resource sits at that path.",
      answer:
        "404 means the server could not find the requested resource. It is a server-side response about the request path, not a network failure.",
      feedback: {
        correct: "You told a server answer apart from a failed connection.",
        incorrect:
          "A 404 is an HTTP answer. The server was reached and found nothing at that path. A DNS or connection fault happens earlier.",
      },
    },
    {
      id: "p3",
      prompt:
        "Why is a button element better than a clickable div for an action?",
      hint: "Think of focus, the Enter key and what a screen reader says.",
      answer:
        "A button is focusable, activates with the keyboard and is announced as a button; a div needs those behaviours recreated and is usually inaccessible without extra work.",
      feedback: {
        correct: "You tied semantic HTML to behaviour that users and assistive tools depend on.",
        incorrect:
          "A div has no button role, no focus and no key to press. The button supplies all three, so the markup carries behaviour.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "Which language provides the structure and meaning of a web page's headings and paragraphs?",
      modelAnswer: "HTML",
      marking: [
        "Names the markup language rather than CSS or JavaScript.",
        "Connects it to structure and meaning, not appearance.",
      ],
      check: { accepted: ["HTML", "html", "HyperText Markup Language"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "In a client-server web app, which side owns the database and enforces permissions?",
      modelAnswer: "server",
      marking: [
        "Names the back-end server, not the browser.",
        "Recognises that the client is untrusted for authority.",
      ],
      check: { accepted: ["server", "the server", "back end", "backend"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A pupil submits a sign-up form. Put these events in order. Name where the client-server boundary is crossed. The events are: browser sends POST /api/signup, client checks the email format, server validates and inserts the row, server returns 201 Created, browser updates the DOM to show confirmation.",
      modelAnswer:
        "The client checks the email format first for fast feedback, then the browser sends POST /api/signup with the body. The boundary is crossed when that request leaves the browser and reaches the server. The server validates again, inserts the row and returns 201 Created; the browser receives the response and updates the DOM. The client check is not the authority because the request can be edited or sent without the page.",
      marking: [
        "Orders client check, POST request, server validation/insert, 201 response, DOM update.",
        "Places the client-server boundary at the request leaving the browser and reaching the server.",
        "Explains that the server repeats validation because the client can be bypassed.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A developer removes the server-side email check because the browser already validates the form. Explain the security consequence and name one server-side check that must remain.",
      modelAnswer:
        "The browser check can be disabled, edited or bypassed by sending an HTTP request directly, so removing the server check lets invalid or malicious values reach the database. The server must validate the email format and the request body before inserting, and it must also authenticate the caller and enforce permissions. Client validation is only a usability shortcut; the server remains the authority for stored data.",
      marking: [
        "Explains that client validation can be bypassed or skipped.",
        "Names server-side validation of the submitted value as a required check.",
        "Recognises that validation is separate from authentication/authorisation and that the server owns stored data.",
      ],
    },
    {
      id: "a5",
      kind: "code",
      prompt:
        "Complete escape_html(text). It encodes &, < and > before text is inserted into a page. Print the escaped form of <b>Ada & Ben</b>.",
      modelAnswer:
        "Replace & with &amp; first, then < with &lt; and > with &gt;. The order matters: replacing < first and then replacing & would double-encode the ampersand in &lt;. The result is &lt;b&gt;Ada &amp; Ben&lt;/b&gt;.",
      marking: [
        "Escapes & first, then < and >, avoiding double-encoding.",
        "Produces the expected escaped string for the stated input.",
        "Connects output encoding to preventing markup injection, not merely formatting.",
      ],
      code: {
        starterCode:
          "def escape_html(text):\n    # Encode &, < and >, taking care with the order.\n    return text\n\nprint(escape_html(\"<b>Ada & Ben</b>\"))\n",
        tests: [
          { name: "markup and ampersand are escaped", expectedStdout: "&lt;b&gt;Ada &amp; Ben&lt;/b&gt;" },
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A school builds a results page that fetches marks from an API and renders them in the browser. A pupil changes the JavaScript to show 100% and screenshots it. Explain why the school's database is unaffected. Say why the screenshot is not evidence of a changed mark. Say what the server must check when a teacher edits a mark.",
      whyItTransfers:
        "The lesson separates structure, style and behaviour on a static page. The results page adds authority and evidence, so the learner must apply the client-server trust boundary to a claim about data rather than repeat an HTML definition.",
      answer:
        "The browser only displays data the server returned; editing the DOM changes the local page, not the stored record. A screenshot is therefore evidence of what the browser rendered, not of the database. When a teacher edits a mark, the server must authenticate the teacher, check that they are allowed to change that pupil's result, validate the value, write it transactionally and record an audit entry.",
      marking: [
        "Explains that client-side changes do not alter server data.",
        "Distinguishes a rendered screenshot from authoritative stored evidence.",
        "Requires authentication, authorisation and server-side validation for the edit.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the DOM?",
      answer:
        "The browser's live tree of the page, which scripts can read and modify after the HTML is parsed.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Why must a server repeat client-side validation?",
      answer:
        "The client can be bypassed or modified, so the server cannot trust that its own page performed the check.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What does an HTTP 401 status mean?",
      answer:
        "The request is unauthenticated: the server does not know who the caller is, or the supplied credentials are missing or invalid.",
      when: "month-later",
    },
  ],
  summary: [
    "HTML gives structure and meaning, CSS gives presentation, and JavaScript gives behaviour over the live DOM.",
    "An HTTP request carries a method, path, headers and optional body; the response carries a status and a representation.",
    "The client is untrusted for authority; the server authenticates, authorises, validates and owns the database.",
    "Client-side validation improves feedback, but server-side validation is the control that protects stored data.",
  ],
});
