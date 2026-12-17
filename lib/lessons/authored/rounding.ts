import type { AuthoredLesson } from "../../lesson-contract";

// Foundation batch 4, concept 4 — replacing a number by a near one.
//
// WHY THIS CONCEPT. Rounding is the first place a learner is asked to give a
// DELIBERATELY imprecise answer, and the first place an answer can be wrong for a
// reason that is not arithmetic. Taught as "look at the next digit", it produces
// three habits that survive into GCSE: rounding the wrong place, treating the
// halfway case as a law of nature rather than a convention, and trusting an
// estimate as though it were the exact answer.
export const MATHS_ROUNDING: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "rounding",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, number: rounding, estimation and approximation",
    level: "Key Stage 2 to Key Stage 3",
    note: "Objective phrased against the published subject content; no specification text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Round a whole number to the nearest ten, hundred or thousand, and a decimal to a given number of places.",
      evidence:
        "The learner rounds 47 to 50 and 43 to 40, rounds 396 to 400 at the nearest hundred, and rounds 0.649 to 0.65 at two decimal places, each time naming the column that decided it.",
    },
    {
      statement: "Choose an accuracy that makes an estimate useful for the question being asked.",
      evidence:
        "Asked whether 198 multiplied by 41 could be 81,180, the learner estimates with 200 and 40 to get 8,000 and rejects the answer on size rather than by recomputing it.",
    },
    {
      statement: "Explain why rounding can change the value of a later calculation as well as a single number.",
      evidence:
        "The learner says that rounding both factors before multiplying can move the estimate away from the exact product, so an estimate checks size and does not replace the calculation.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["place-value"],
    check: [
      {
        id: "d1",
        question: "In 4,782, which column does the 7 sit in, and what is it worth?",
        answer: "The hundreds column, so the 7 is worth seven hundred.",
        targets: ["place-value"],
      },
      {
        id: "d2",
        question: "Which column is worth more, the tens or the hundreds?",
        answer: "The hundreds, because each column is ten times the one on its right.",
        targets: ["place-value"],
      },
    ],
  },

  introduction: {
    hook:
      "A stadium announces about forty-eight thousand people. The turnstiles counted 47,832. Nobody is lying and nobody gained 168 people. The number was replaced by a nearby round one. The exact figure is not what the announcement is for.",
    why:
      "Rounding replaces a number with a nearer number of a chosen size. That size is the accuracy. You choose it for the question, not for the number. Then the rule about which digit to read follows from the choice. It is not a fact to memorise. The halfway case is also visible as a convention.",
  },

  explanation: [
    {
      heading: "The place you round to decides which digit reports the distance",
      paragraphs: [
        "Rounding to the nearest ten means the answer must be a multiple of ten. The ones digit therefore goes. The number sits between the two tens either side of it. Forty-three is three from forty and seven from fifty. Forty is the nearer one, so 43 becomes 40. The ones digit, 3, is below the midpoint at 5.",
        "The reasoning repeats at every accuracy. Rounding to the nearest hundred keeps the hundreds column and clears the rest. Now the tens digit says how far the number sits from each neighbouring hundred. Rounding to two decimal places keeps the hundredths and clears the columns after it. The third decimal place then measures the distance. Exactly one digit decides the answer. All the digits below it are discarded without reading.",
        "The familiar rule 'five or more rounds up' rests on an assumption. It assumes the number is exactly halfway when the deciding digit is 5. Fifty-five lies equally close to fifty and sixty. The rule assumes we go up at a tie like this. Look also at what follows the deciding digit. With 4,749 the deciding digit is 4, so the answer is 4,700. With 4,751 the deciding digit is 5, so the answer is 4,800.",
        "Choosing the accuracy comes before any digit is read. The question decides what accuracy is useful. A crowd in a stadium is fine to the nearest thousand. A bank statement needs the exact penny. Once the accuracy is chosen, one digit reports the distance. That is how the accuracy controls the answer.",
      ],
    },
    {
      heading: "Halfway is a choice, so it has to be agreed",
      paragraphs: [
        "Some numbers lie exactly halfway between two candidates. Neither candidate is nearer, so a distance test cannot choose. People then agree a rule. In school mathematics a tie rounds up. Forty-five to the nearest ten becomes fifty. As another example, 0.65 to one decimal place becomes 0.7. This is a convention rather than a fact about numbers. Other conventions exist, and calculators may use one of them.",
        "A tie was settled by agreement, so any answer must say which rule applied. That also explains why rounding a list before adding can give a different total. Each tie decision nudges the running total one way. Many nudges in the same direction become visible. A careful answer states the rule used, and then the reader can follow the result.",
      ],
    },
    {
      heading: "Rounding cascades, and estimates are not answers",
      paragraphs: [
        "One rounded digit can force every digit above it to change. Take 9.96 rounded to one decimal place. The hundredths digit, 6, pushes the tenths column from nine up to ten. A ten in the tenths column carries into the ones column. The answer is therefore 10.0, not 9.10. The carry behaves exactly like column addition. That is why an answer can gain one more digit.",
        "An estimate made from rounded values gives only a size. It is never a substitute for the exact value. Two hundred times forty is eight thousand. A result like 81,180 is the wrong size, so an error occurred somewhere. Yet a result like 8,118 fits the same size too. Only the exact multiplication can decide between them. An estimate can reject an answer. It cannot confirm one.",
        "The same check works for a difference or a quotient. Round both numbers to a friendly size, then do the easy arithmetic. A shop uses this to spot a wrong till total in a second. Remember that the estimate only reports magnitude. Write the exact result as the answer.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body: "The list shows 47 rounded to 50, 396 rounded to 400, and 0.649 rounded to 0.65 to two decimal places, each to the nearest named place.",
      notation: "47 → 50 (nearest 10) · 396 → 400 (nearest 100) · 0.649 → 0.65 (2 d.p.)",
      caption:
        "The accuracy is chosen first. It decides which digit measures the distance to the two nearest values. Round 47 to the nearest ten and the ones digit decides. Round 0.649 to two decimal places and the third place decides.",
    },
    {
      id: "r2",
      kind: "maths.number-line",
      body: "The number line shows 47 between 40 and 50. It is nearer 50, so rounding to the nearest ten gives 50.",
      notation: "40 — 45 — 47 — 50",
      caption:
        "Forty-seven is three from fifty and seven from forty. The nearer ten is fifty, so it rounds up. The halfway tick at forty-five is the boundary the 5 rule names. A number left of that tick rounds down instead.",
      figure: {
        spec: {
          kind: "number-line",
          min: 40,
          max: 50,
          ticks: [{ value: 45, label: "45 halfway" }],
          marks: [
            { value: 40, label: "40", tone: "muted" },
            { value: 47, label: "47" },
            { value: 50, label: "50", tone: "muted" },
          ],
        },
        caption:
          "47 sits three steps from 50 and seven from 40, and the tick at 45 marks the halfway boundary the rule names. Because 47 lies to the right of that boundary it rounds up to 50, not down to 40; the distances to each end are what make the choice.",
      },
    },
    {
      id: "r3",
      kind: "maths.area-model",
      body:
        "The picture shows 4 tens and 7 loose counters. Seven is nearer a full row of ten, so rounding to the nearest ten gives 5 tens.",
      notation: "4 tens + 7 loose → 5 tens",
      caption:
        "Seven loose counters sit closer to a full row of ten. They are further from an empty row. That is the distance test drawn as a picture. Loose counters of 5 or more complete the next row, and 4 or fewer stay behind.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt: "Round 4,782 to the nearest hundred.",
      steps: [
        {
          move: "Name the column being rounded to. That is the hundreds column, where the 7 sits.",
          why:
            "The accuracy names the last column that survives. Every column to its right is dropped. So name the columns before you decide.",
        },
        {
          move: "Read the digit just to its right. That is the tens digit, which is 8.",
          why:
            "That digit reports the distance to the two neighbouring hundreds. It is the only digit that can change the answer.",
        },
        {
          move: "The 8 is five or more, so the hundreds go up and the rest clear. The answer is 4,800.",
          why:
            "4,782 is eighteen from 4,800 and eighty-two from 4,700. The 8 is what tells you 4,800 is nearer.",
        },
      ],
      answer: "4,800",
    },
    {
      id: "w2",
      prompt: "Round 0.649 to two decimal places, and say why the answer needs a third place.",
      steps: [
        {
          move: "Keep two columns after the point. The hundredths digit is the last one kept.",
          why:
            "Two decimal places means tenths and hundredths. Naming the surviving column stops the rounding landing on the wrong digit.",
        },
        {
          move: "Read the third decimal place, which is 9. That is five or more, so the hundredths go up by one.",
          why:
            "The 9 measures the distance to the neighbouring hundredths. The number is closer to 0.65 than to 0.64.",
        },
        {
          move: "Write 0.65, with two decimal places and no extra digits.",
          why:
            "A third place would claim an accuracy the rounding just removed. The answer gives only the precision asked for.",
        },
      ],
      answer: "0.65",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The last digit of the number decides whether to round up.",
      whyItFails:
        "The last digit only measures distance for the column on its left. Round 4,782 to the nearest hundred by reading the 2 and you get 4,700. That is eighty-two away. The 4,800 is only eighteen away. The digit that matters sits just right of the accuracy. The end digit never is.",
      correction:
        "Name the column you are rounding to first. Then read the one digit to its right. Every digit further right is dropped without a look. None of them can change which neighbour is nearer.",
      contrast: {
        wrong: "4,782 to the nearest hundred is 4,700, decided by the final 2",
        right: "4,782 to the nearest hundred is 4,800, decided by the 8 in the tens column",
      },
    },
    {
      id: "m2",
      belief: "An estimate close to your answer proves the answer is right.",
      whyItFails:
        "Rounding changes the numbers before the calculation. So an estimate states a size, not a digit check. Two hundred times forty is eight thousand. Both 8,118 and 7,940 fit that size, and at most one is the product. An estimate can reject a wrong size. It cannot confirm a right one.",
      correction:
        "Use the estimate to reject answers of the wrong size. Then do the exact calculation. Check it another way, by a second method or by working backwards. Agreement in size is needed, and it is not enough.",
      contrast: {
        wrong: "198 × 41 ≈ 8,000, so 8,118 must be correct",
        right: "198 × 41 ≈ 8,000, which rules out 81,180 but leaves the digits to the exact calculation",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Round 3,951 to the nearest hundred.",
      hint: "Find the hundreds digit first. Then read only the digit to its right.",
      answer: "4,000, because the tens digit 5 rounds the hundreds up and the carry reaches the thousands",
      feedback: {
        correct: "You followed the carry through. That is where this kind of item usually goes wrong.",
        incorrect: "The hundreds digit is 9. Rounding it up makes ten hundreds, and that carries into the thousands.",
      },
    },
    {
      id: "p2",
      prompt: "Round 6.487 to two decimal places.",
      hint: "Name the column that survives. Then read the digit straight after it.",
      answer: "6.49, because the third decimal place is 7",
      feedback: {
        correct: "Two places are kept, and the third one decided the answer.",
        incorrect: "The hundredths digit is 8 and the next digit is 7. So the hundredths go up to 9.",
      },
    },
    {
      id: "p3",
      prompt: "Estimate 397 × 21. Say whether 8,337 is plausible.",
      hint: "Round 397 to 400 and 21 to 20. Multiply those instead.",
      answer: "About 8,000, so 8,337 is plausible but the estimate cannot confirm it",
      feedback: {
        correct: "You used the estimate for what it can do, and no more.",
        incorrect: "Four hundred times twenty is eight thousand. An answer near eight thousand is plausible, and it is not proven.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Round 0.649 to two decimal places.",
      modelAnswer: "0.65",
      marking: [
        "Keeps exactly two decimal places in the answer.",
        "Rounds the hundredths up because the third decimal place is 9.",
        "Rejects 0.650 as a three-decimal-place answer, even though it has the same value as 0.65, because it does not show the accuracy asked for.",
      ],
      check: { accepted: ["0.65", ".65"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner rounds 4,782 to the nearest hundred and writes 4,700, explaining that the last digit is a 2 so the number rounds down. Explain what has gone wrong.",
      modelAnswer:
        "They looked at the last digit rather than at the digit immediately right of the hundreds column. Rounding to the nearest hundred keeps the hundreds and clears the tens and ones, so the tens digit, which is 8, decides: 4,782 is eighteen from 4,800 and eighty-two from 4,700, so 4,800 is nearer. The 2 is discarded and never consulted.",
      marking: [
        "Identifies that the wrong digit was used to decide.",
        "Names the tens digit as the one that reports the distance.",
        "Gives 4,800 and supports it with the distances to each neighbouring hundred.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "A pupil wants a quick estimate of 48 × 21. Should the pupil round both numbers to the nearest ten or to the nearest hundred? Explain which choice gives a more useful estimate and why.",
      modelAnswer:
        "Round both to the nearest ten: 48 becomes 50 and 21 becomes 20, giving 50 × 20 = 1,000. This is close to the exact 1,008 and keeps the size of both factors. Rounding to the nearest hundred would give 0 × 0 = 0 for 48 and 21, which destroys the estimate. The accuracy must match the size of the numbers and the purpose of the estimate.",
      marking: [
        "Chooses the nearest ten rather than the nearest hundred.",
        "Gives the estimate 50 × 20 = 1,000 (or a correct equivalent).",
        "Explains that rounding these numbers to hundreds loses their size and makes the estimate useless.",
      ],
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A pupil rounds 2.49 to 2.5 and then multiplies by 4, getting 10. The exact product is 9.96. Explain why the rounded calculation is larger. State whether the estimate is still useful.",
      modelAnswer:
        "2.49 was rounded up to 2.5, so the rounded factor is larger than the exact factor. Multiplying by 4 keeps that increase, giving 10 instead of 9.96. The difference is 0.04, which is small, so the estimate is useful for checking the size of the answer, but it must not be reported as the exact product. Rounding changes the value of the later calculation, not only the look of the number.",
      marking: [
        "Identifies that 2.49 was rounded up, so the rounded factor is larger.",
        "Explains that the increase is carried into the product, giving 10 rather than 9.96.",
        "States that the estimate is useful for a size check but is not the exact answer.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A charity reports that 12,847 people attended an event, and a newspaper prints 'about 13,000'. A second paper prints 'about 12,800'. Both are rounded from the same count. Explain what accuracy each paper chose. Say which is more useful for a reader checking a 13,000-seat stadium.",
      whyItTransfers:
        "The learner has to choose an accuracy for a purpose rather than for a number, and to justify one rounding as more useful than another. That judgement is the skill, and it is not visible in a rounding exercise.",
      answer:
        "The first paper rounded to the nearest thousand and the second to the nearest hundred. For the stadium question the nearest thousand is more useful, because the comparison is against a capacity of about thirteen thousand and 13,000 answers it directly.",
      marking: [
        "Names the accuracy each paper used.",
        "Connects the choice of accuracy to the question the reader is asking.",
        "Justifies one choice rather than declaring both equally good.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Round 47 to the nearest ten.",
      answer: "50, because it is three from fifty and seven from forty.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Round 9.96 to one decimal place.",
      answer: "10.0, because rounding the tenths up carries into the ones.",
      when: "month-later",
    },
    {
      id: "x3",
      prompt: "Round 3,847 to the nearest hundred and to the nearest ten. Explain why the answers differ.",
      answer:
        "To the nearest hundred it is 3,800, because the tens digit is 4. To the nearest ten it is 3,850, because the ones digit is 7. The accuracy changes which digit decides.",
      when: "week-later",
    },
  ],

  summary: [
    "Rounding replaces a number by the nearest number of a chosen size; the size is the accuracy.",
    "The digit immediately right of the accuracy measures the distance; every digit below it is discarded.",
    "Exactly halfway is a convention, not a fact, so the rule used has to be stated.",
    "An estimate can reject a wrong-sized answer, and cannot confirm a right-sized one.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "The rounded column and the deciding digit are announced by name, so the decision is available without seeing which digit is adjacent.",
    },
    {
      need: "dyslexia",
      alternative:
        "Numbers are shown with column headings and the deciding digit is boxed, so the position being read is visible rather than inferred.",
    },
    {
      need: "colour-vision",
      alternative:
        "The deciding digit is marked with a box and a label, never by colour alone.",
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
