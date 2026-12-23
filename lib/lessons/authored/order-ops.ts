import type { AuthoredLesson } from "../../lesson-contract";

// Batch 6 — order of operations, the convention every later expression stands on.
//
// `algebra-expressions` and `indices-intro` both declare this concept as a
// prerequisite, and both fail for the same reason when it is missing: a learner
// who reads an expression left to right will evaluate 2x + 3 at x = 4 as 20, and
// will read a power as if it were a multiplication written carelessly.
//
// The lesson does not present the order as a rule to memorise. It shows why the
// convention exists (an expression has to mean one thing), why multiplication
// binds tighter (it is already a grouped amount), and that brackets are a tool a
// learner can ADD to say which amount they mean — which is the step that turns
// the rule into reasoning, and the step exam questions actually test.
export const MATHS_ORDER_OPS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "order-ops",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: order of operations, brackets and powers",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Work out an expression with several operations. Say why the multiplication runs before the addition.",
      evidence:
        "The learner works out 2 + 3 × 4 as 14 and says that the product is one amount of twelve to which the two is added, rather than reading the three as a separate number to add.",
    },
    {
      statement:
        "Use the order of operations, including brackets. Multiplication and division have equal rank, so work left to right.",
      evidence:
        "The learner evaluates 12 ÷ 3 × 2 as 8, not 2, and says that the division runs first because it stands to the left at the same rank.",
    },
    {
      statement: "Add brackets to an expression so that it takes a required value.",
      evidence:
        "The learner brackets 3 + 4 × 5 as (3 + 4) × 5 to make 35, and can say why the unbracketed form gives 23 instead.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value", "multiplication"],
    check: [
      {
        id: "o1",
        question: "What is 3 × 4, and how many groups of three is it?",
        answer: "Twelve, made of four groups of three.",
        targets: ["multiplication"],
      },
      {
        id: "o2",
        question: "In 156, what is the 5 worth?",
        answer: "Fifty, because it sits in the tens column.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "Two people read the same three numbers. One gets twenty. The other gets fourteen. Neither made an arithmetic slip. They disagree about which operation comes first. A written expression has no tone of voice to settle it.",
    why:
      "So we use an agreed order. It is called the order of operations. It is published, and everyone shares it. Its job is to make an expression mean one thing. The order is not arbitrary. Multiplication stays as one amount because that is what it already describes. Brackets let a problem say which amount it means. Learn the reasons, and the rule needs less memory.",
  },

  explanation: [
    {
      heading: "An expression must mean one thing",
      paragraphs: [
        "An expression can hold more than one operation. To evaluate it, everyone must read it the same way. So the order is an agreed rule. It is a convention, not a personal choice. Without it, two people can honestly disagree. One reads two plus three times four from left to right and gets twenty. The other multiplies first and gets fourteen. An agreed order removes that doubt. Every calculator and spreadsheet obeys the same order.",
        "Multiplication binds tighter for a reason. Three times four is one amount. It is twelve, made of four groups of three. The two in front is added to that amount once. Reading left to right treats the three as something to add. Then the sum counts more than it should. The convention protects the grouping that multiplication already means.",
      ],
    },
    {
      heading: "Brackets, then powers, then multiply and divide",
      paragraphs: [
        "Here is the order. Brackets come first. Then powers, which are also called indices. Then multiplication and division. Then addition and subtraction. Work inside the innermost brackets first. A bracket exists to say that this part is one amount. Powers come next, because a power is a short way to write equal factors. Multiplication and division share the same rank. Addition and subtraction share the rank below. When two operations share a rank, work from left to right.",
        "A power is a short way to write repeated multiplication. Two cubed means two times two times two. That is eight. The power is one amount, so work it out before the multiplication around it. In three plus two cubed times two, the power gives eight. Then eight times two is sixteen. Then add the three once, and you get nineteen. The power applies only to the number just below it. That number is called the base. The exponent applies to the base alone, not to the whole expression.",
        "Sharing a rank matters more than it looks. Twelve divided by three times two is eight. It is not two. The division runs first, then the multiplication. The two is not under the division sign. Subtraction works the same way. Ten minus three minus two is five. The first subtraction leaves seven. The second takes two from that. Read the expression as a series of steps at each rank. Do not read it as a list of symbols.",
      ],
    },
    {
      heading: "You can add brackets, not only obey them",
      paragraphs: [
        "Brackets are not only there to be obeyed. You can write them. Two, three and four make fourteen when the multiplication runs first. They make twenty when you bracket the addition. So the same numbers can carry different values. Writing a bracket is how a problem says which amount it means. Substitute the numbers back in after bracketing. To substitute is to put the numbers back in. That is how you check you did not change the value.",
        "So brackets are a tool for solving, not a rule to survive. You can start from a target value. Then ask which grouping produces it. Suppose three plus four times five must equal thirty-five. Then the addition must be bracketed. Only the bracketed form adds first. Working back from the target is the reasoning a bracket question needs. It is also the step most often skipped.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The expression has two plus three times four with no brackets. The rule shows multiplication happens first, so three times four is twelve and two plus twelve is fourteen.",
      notation: "2 + 3 × 4 = 14",
      caption:
        "The product is a single amount. So the two is added once to twelve. It is not added to the three.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body: "The brackets group two plus three into one amount, five. The brackets show that five is then multiplied by four, giving twenty.",
      notation: "(2 + 3) × 4 = 20",
      caption:
        "The bracket changes which quantity is a group. The value changes with it. Neither form is wrong. They answer different questions.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body: "Division and multiplication have equal rank, so the rule reads left to right. The equation shows twelve divided by three is four, then four times two is eight.",
      notation: "12 ÷ 3 × 2 = 8",
      caption:
        "Four comes from the division. The two multiplies that four. Reading the two as part of the divisor would give two.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Work out 2 + 3 × 4.",
      steps: [
        {
          move: "Find the multiplication first: 3 × 4 = 12. It is one grouped amount.",
          why:
            "Multiplication binds tighter than addition. So the product is one quantity. It is not two numbers handled in turn.",
        },
        {
          move: "Add the 2 to that amount: 2 + 12 = 14.",
          why:
            "Only one addition remains. It applies to the whole product. It does not apply to the three on its own.",
        },
        {
          move: "Try the other reading: (2 + 3) × 4 = 20. A bracket has to be written when that value is meant. Unbracketed, the value is 14.",
          why:
            "Seeing both values shows what a bracket does. It is a claim about grouping. It is not decoration for tidiness.",
        },
      ],
      answer: "14",
    },
    {
      id: "w2",
      prompt: "Work out 36 ÷ (2 + 4) × 3.",
      steps: [
        {
          move: "Work out the bracket first: 2 + 4 = 6.",
          why:
            "The bracket says the sum is one amount. That amount is what gets divided.",
        },
        {
          move: "Divide: 36 ÷ 6 = 6.",
          why:
            "Division and multiplication share a rank. The division on the left runs before the multiplication on the right.",
        },
        {
          move: "Multiply the result by 3: 6 × 3 = 18. Check by reversing: 18 ÷ 3 × 6 = 36.",
          why:
            "The reverse returns the starting number. That confirms the rank order and the bracket together.",
        },
      ],
      answer: "18",
    },
    {
      id: "w3",
      prompt: "Work out 3 + 2³ × 2.",
      steps: [
        {
          move: "Work out the power first: 2³ = 2 × 2 × 2 = 8.",
          why:
            "A power is a compact multiplication. So it is one amount, and it outranks the operations around it.",
        },
        {
          move: "Multiply the 8 by 2: 8 × 2 = 16.",
          why:
            "Multiplication outranks addition. So finish the product before adding the 3.",
        },
        {
          move: "Add the 3 to the product: 3 + 16 = 19.",
          why:
            "The 3 is outside the product. It is added once to the whole amount, not to the base of the power.",
        },
      ],
      answer: "19",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Work left to right through any expression, so 2 + 3 × 4 = 20.",
      whyItFails:
        "Left to right settles a tie. It only applies to operations of the same rank. Multiplication outranks addition, because the product is already a group of twelve. The two is added to that once. Using the tie-break too early adds the two to the three. That is a different expression from the one written.",
      correction:
        "Scan the expression for the highest rank first. Brackets come first. Then powers. Then multiplication and division. Use left to right only when two operations share that rank.",
      contrast: {
        wrong: "2 + 3 × 4 = 20, adding first because the two is on the left",
        right: "2 + 3 × 4 = 14, because 3 × 4 is one amount of twelve",
      },
    },
    {
      id: "m2",
      belief: "Division outranks multiplication, so 12 ÷ 3 × 2 = 2.",
      whyItFails:
        "Division and multiplication share the same rank. Neither one is stronger. Twelve divided by three is four. Multiplying that four by two gives eight. Reading the two as part of the divisor makes the expression twelve divided by six. That is a different question, with a different answer.",
      correction:
        "Treat multiplication and division as one rank. Within that rank, work from left to right. A division sign applies only to the number just after it. It never grabs a following multiplication.",
      contrast: {
        wrong: "12 ÷ 3 × 2 = 2, multiplying the divisor by two first",
        right: "12 ÷ 3 × 2 = 8, dividing first because the division is on the left",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Work out 5 + 2 × 6.",
      hint: "Find the highest rank in the expression before doing any arithmetic.",
      answer: "17, because 2 × 6 is twelve and five more makes seventeen",
      feedback: {
        correct: "The multiplication was treated as one amount and added once.",
        incorrect:
          "Two times six is twelve, and the five is added to that twelve rather than to the two.",
      },
    },
    {
      id: "p2",
      prompt: "Work out (8 − 3) × 4.",
      hint: "The bracket says which part is a single amount.",
      answer: "20, because the bracket makes five and five times four is twenty",
      feedback: {
        correct: "The bracket was evaluated first, so the multiplication applied to the whole difference.",
        incorrect:
          "Eight minus three is five, and the bracket makes that difference the amount being multiplied.",
      },
    },
    {
      id: "p3",
      prompt: "Insert brackets so that 3 + 4 × 5 equals 35.",
      hint: "Work backwards from the target: which amount must be multiplied by five?",
      answer: "(3 + 4) × 5 = 35",
      feedback: {
        correct: "The bracket made the sum the amount multiplied, which is what the target required.",
        incorrect:
          "For the answer to be thirty-five, seven must be multiplied by five, so the addition has to be bracketed.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Work out 4 + 6 ÷ 2.",
      modelAnswer: "7",
      marking: [
        "Carries out the division before the addition, because division outranks addition.",
        "Gives the result as 7.",
      ],
      check: { accepted: ["7"] },
      feedback: {
        correct: "Division comes before addition, so 6 ÷ 2 = 3 and 4 + 3 = 7.",
        incorrect:
          "Do the division first: 6 ÷ 2 = 3, then 4 + 3 = 7. Adding first gives 10 ÷ 2 = 5, which breaks the order of operations.",
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner writes 3 + 4 × 5 = 35 and says they added first because the addition comes first in the expression. Explain what is wrong. Give the correct value. Say what would make 35 right.",
      modelAnswer:
        "Addition does not outrank multiplication; the position of a symbol in the expression does not decide its rank. Four times five is a single amount of twenty, and adding three gives 23. For the value to be 35, seven would have to be multiplied by five, which requires the addition to be bracketed: (3 + 4) × 5 = 35. The learner has used left-to-right order where it does not apply.",
      marking: [
        "States that multiplication outranks addition regardless of position.",
        "Gives the correct value, 23.",
        "Writes the bracketed form (3 + 4) × 5 and explains that it changes which amount is multiplied.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Work out 5 + 3 × 2².",
      modelAnswer: "17",
      marking: [
        "Evaluates the power 2² as 4 before multiplying.",
        "Multiplies 3 × 4 = 12, then adds 5 to the product to get 17.",
      ],
      check: { accepted: ["17"] },
      feedback: {
        correct: "The power comes first: 2² = 4, then 3 × 4 = 12, then 5 + 12 = 17.",
        incorrect:
          "Apply the order: powers, then multiplication, then addition. 2² = 4, 3 × 4 = 12, 5 + 12 = 17. Doing 5 + 3 first gives 8 × 4 = 32, and doing 3 × 2 first gives 6² = 36.",
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A taxi charges a fixed £3 plus £2 for each kilometre travelled. A pupil works out the fare for seven kilometres as (3 + 2) × 7 = 35 and says the bracket makes no difference. Give the correct fare and explain which quantity the bracket has changed.",
      whyItTransfers:
        "The learner has to read a written rule, decide which quantity is fixed and which is per kilometre, and express that decision in the order of operations. No calculation on the page shows whether that reading was made.",
      answer:
        "The fare is £17, because 3 + 2 × 7 multiplies the two by seven kilometres and then adds the fixed three. The bracket turns five into a per-kilometre rate, charging the fixed amount seven times; the fixed £3 is charged once, so it must stay outside the multiplication.",
      marking: [
        "Gives £17.",
        "Explains that only the £2 is multiplied by the seven kilometres.",
        "Names what the bracket changed: it made the fixed charge part of the rate.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Work out 24 ÷ 4 + 2.",
      answer: "8, because the division gives six and two more makes eight.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Work out 2 × (7 − 3) + 5.",
      answer: "13, because the bracket gives four, twice four is eight, and five more is thirteen.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Work out 5 + 3 × (8 − 2), naming the order in which you evaluated each part.",
      answer:
        "23. The bracket gives six, the multiplication gives eighteen, and the addition gives twenty-three; the multiplication happens before the addition outside the bracket.",
      when: "month-later",
    },
  ],

  summary: [
    "An expression has one agreed reading. Everyone who works it out gets the same value.",
    "Brackets come first. Then powers, also called indices. Then multiplication and division. Then addition and subtraction.",
    "Multiplication and division share a rank. So do addition and subtraction. Within a rank, work left to right.",
    "You can add brackets to say which amount you mean. Working back from a target shows where they belong.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each step is announced with the operation named and the amount it produced, so a rank is heard as a decision rather than as a symbol order.",
    },
    {
      need: "dyslexia",
      alternative:
        "Brackets are described in words beside the expression, and each worked example states which amount is being handled before the arithmetic appears.",
    },
    {
      need: "motor",
      alternative:
        "Answers are typed one value at a time, so an expression is evaluated step by step instead of in a single box that requires the whole chain.",
    },
  ],

  provenance: [
    {
      sourceId: "openmind-authored",
      basis: "openmind-authored",
      licence: "OpenMind internal",
      attribution: "Written for OpenMind.",
      reproduction: "none",
      note: "All explanations, examples, practice and assessments in this lesson are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution: "Scope cited against the published GCSE mathematics subject content for number.",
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
