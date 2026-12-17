import type { AuthoredLesson } from "../../lesson-contract";
import { TREE_DIAGRAMS_TREE } from "../../probability-activities";

// A TREE IS A PICTURE OF THE SAMPLE SPACE, NOT A DECORATION BESIDE IT.
//
// The concept has two independent ideas that learners collapse into one rule:
// multiply along a path, and add the paths that satisfy an event. The lesson
// keeps them separate, checks that a complete set of paths sums to 1, and makes
// "without replacement" visible by changing the second-stage denominator. The
// spinner tree is also the lesson's interactive activity, so the same tree the
// prose explains is the one the learner completes and has marked.
export const MATHS_TREE_DIAGRAMS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "tree-diagrams",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, probability: tree diagrams for independent and dependent combined events, the multiplication rule and the addition rule for mutually exclusive paths",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the transfer task are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Draw a tree diagram for two-stage combined events and multiply along each complete path.",
      evidence:
        "The learner draws a spinner tree with first branches 1/3 and 2/3, repeats them on the second stage, and obtains path probabilities 1/9, 2/9, 2/9 and 4/9.",
    },
    {
      statement:
        "Add the probabilities of distinct paths that satisfy the same event, and check that all complete paths total 1.",
      evidence:
        "The learner obtains P(exactly one red) = 2/9 + 2/9 = 4/9 and shows that 1/9 + 2/9 + 2/9 + 4/9 = 1.",
    },
    {
      statement:
        "Use a complement to find 'at least one' without listing every successful path.",
      evidence:
        "The learner finds P(at least one head in three flips) = 1 − (1/2)³ = 7/8 and explains why the complement is a single path.",
    },
    {
      statement:
        "Change the second-stage denominator when an item is not replaced, and distinguish dependent from independent events.",
      evidence:
        "The learner draws a bag tree with first branch 5/8 and second branch 4/7 after a red, and states that the draws are dependent because the first draw changes what remains.",
    },
    {
      statement:
        "Interpret a completed tree as a sample space and use it to compare combined events.",
      evidence:
        "The learner explains why the four spinner paths are equally structured but not equally likely, and why the two paths for 'exactly one red' must be added rather than multiplied.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["probability-basics"],
    check: [
      {
        id: "d1",
        question: "A fair coin is flipped once. What is P(heads)?",
        answer:
          "There are two equally likely outcomes, heads and tails, so P(heads) = 1/2. A probability is a number from 0 to 1.",
        targets: ["probability-basics"],
      },
      {
        id: "d2",
        question: "A bag has 5 red and 3 blue counters. What is P(red)?",
        answer:
          "There are 5 + 3 = 8 counters, of which 5 are red, so P(red) = 5/8. The denominator is the whole sample space, not the number of colours.",
        targets: ["probability-basics"],
      },
      {
        id: "d3",
        question: "What is 1 − 3/8?",
        answer:
          "Write 1 as 8/8, then subtract: 8/8 − 3/8 = 5/8. The complement of an event with probability 3/8 is 5/8.",
        targets: ["probability-basics"],
      },
      {
        id: "d4",
        question: "Are the probabilities of all mutually exclusive outcomes allowed to total more than 1?",
        answer:
          "No. A complete set of mutually exclusive outcomes covers the whole sample space exactly once, so the probabilities total 1. A total above 1 means something has been counted twice.",
        targets: ["probability-basics"],
      },
    ],
  },

  introduction: {
    hook:
      "A spinner lands on red with probability 1/3 and blue with probability 2/3. Spin it twice. There are four ordered results: red-red, red-blue, blue-red and blue-blue. The tree draws the first spin as two branches. It then repeats the same two branches from each result. Multiply along a path to get its chance. Add the paths that answer the question. Red then red is 1/3 × 1/3 = 1/9. Exactly one red is 2/9 + 2/9 = 4/9. At least one red is 1 − 4/9 = 5/9. The four paths add to 1.",
    why:
      "A tree turns a compound event into a chain of simple choices. It makes the sample space visible, which matters when events are not independent. A second draw from a bag without replacement has a different denominator. A tree shows that change instead of hiding it. The same structure models medical tests, games and quality checks. The two rules are not tricks to memorise. Along a path for 'and', multiply. Across paths for 'or', add.",
  },

  explanation: [
    {
      heading: "A tree lists the order of events",
      paragraphs: [
        "A tree diagram shows a sequence of stages. The first branches are the results of the first stage. From each of those, a second set shows the second stage. One path from start to tip is one ordered outcome, such as red then blue. The order matters here. Red then blue and blue then red are different paths.",
        "A branch chance depends on reaching that point. The first branch uses the whole sample space. A second branch uses what is left after the first result. Independent stages repeat the same second branches. Dependent stages change them. The tree shows this because the numbers sit on the branches.",
        "The number of paths is the product of the choices at each stage. Two stages with two choices give four paths. Three coin flips give 2 × 2 × 2 = 8 paths. Count the paths as a check on the tree. A wrong count means a branch is missing or doubled.",
      ],
    },
    {
      heading: "Multiply along a path for 'and'",
      paragraphs: [
        "A path means the first result and the second both happen. To find its chance, multiply the branches on it. For the spinner, red then red is 1/3 × 1/3 = 1/9. Red then blue is 1/3 × 2/3 = 2/9. Blue then red is 2/3 × 1/3 = 2/9. Blue then blue is 2/3 × 2/3 = 4/9.",
        "Multiplying is not adding the branches. Adding 1/3 + 1/3 gives 2/3, which is far too large. A product is smaller than either factor, because both conditions must hold. A path chance cannot exceed the chance of any branch on it. Use that as a quick check.",
        "The four spinner paths add to 1/9 + 2/9 + 2/9 + 4/9 = 9/9 = 1. That is not luck. The paths are separate and cover every pair of spins. If the total is not 1, a path is missing, doubled or mislabelled.",
      ],
    },
    {
      heading: "Add across paths for 'or'",
      paragraphs: [
        "Complete paths are separate outcomes. The spinner cannot land red-red and blue-blue on the same two spins. When an event has more than one path, add those paths. Exactly one red comes from red-blue or blue-red. So the chance is 2/9 + 2/9 = 4/9.",
        "Do not add branches inside one path. Red then blue is one sequence, so multiply 1/3 × 2/3. Addition works between whole paths, never between stages. Keep the sentence: 'and' multiplies along a path, 'or' adds between paths.",
        "Paths that fit an event need not be equally likely. The two 'exactly one red' paths match here only because the spinner is symmetric. A bag with uneven counts gives different path chances. Add the real chances, not a count of paths.",
      ],
    },
    {
      heading: "Without replacement changes the second denominator",
      paragraphs: [
        "Not putting a counter back changes the next draw. Start with 5 red and 3 blue, so the first denominator is 8. If that counter is red, 4 red and 3 blue remain, over 7. If it is blue, 5 red and 2 blue remain, again over 7. The stages are dependent.",
        "Red then red is 5/8 × 4/7 = 20/56 = 5/14. Blue then blue is 3/8 × 2/7 = 6/56 = 3/28. The mixed paths are 5/8 × 3/7 = 15/56 and 3/8 × 5/7 = 15/56. All four add to 56/56 = 1.",
        "With replacement the counter goes back, so the second denominator stays 8. The stages are then independent. The words 'without replacement' are the signal to change the denominator. A tree that keeps 8 after a removal models a different experiment.",
      ],
    },
    {
      heading: "'At least one' is usually a complement",
      paragraphs: [
        "For four coin flips, 'at least one head' covers one, two, three and four heads. Listing those paths means adding fifteen of the sixteen outcomes. The complement is 'no heads', the single path tails-tails-tails-tails. Its chance is (1/2)⁴ = 1/16, so the answer is 15/16.",
        "The complement works because an event and its complement split the sample space. Every outcome sits in exactly one of them, so the two chances add to 1. Pick the smaller side. 'At least one' pairs with 'none'. 'At most one' pairs with 'two or more'.",
        "For the spinner, at least one red is 1 − P(blue-blue) = 1 − 4/9 = 5/9. Adding red-red, red-blue and blue-red gives 1/9 + 2/9 + 2/9 = 5/9. The two methods must agree. If they differ, a path has been misread.",
      ],
    },
    {
      heading: "Independent and dependent trees look different",
      paragraphs: [
        "In an independent tree, the second branches repeat after every first result. A coin has no memory, and a spinner does not change. In a dependent tree, the second branches depend on the first result. A bag without replacement is the standard case.",
        "Test independence with numbers. If P(A and B) = P(A) × P(B), the events are independent. For the spinner, 1/9 = 1/3 × 1/3, so the spins are independent. For the bag, 5/14 is not 5/8 × 5/8 = 25/64, so the draws are dependent.",
        "Independence belongs to the events, not to the drawing. A two-stage tree can be either kind. The numbers on the second branches tell you which. Do not assume independence just because the branches look tidy.",
      ],
    },
    {
      heading: "Read a tree backwards and check the answer",
      paragraphs: [
        "A finished tree answers questions both ways. A path chance points to its sequence. A sequence gives its path chance. Suppose a question gives P(red then blue) and asks for a branch. Divide by the known branch. That is the multiplication rule rearranged.",
        "Run three checks. Every branch chance lies between 0 and 1. The branches leaving one node add to 1. All complete paths add to 1. These catch a missing branch, an old denominator and a path added instead of multiplied.",
        "A tree is a picture, not the answer. The last sentence must name the event and its order. '4/9' is a number. 'The chance of exactly one red in two spins is 4/9' is an answer. Write the event beside the number.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "The tree shows two identical spinner stages: red 1/3 and blue 2/3 each time. Multiplying along paths gives probabilities 1/9, 2/9, 2/9 and 4/9.",
      notation:
        "first: red 1/3, blue 2/3   ·   second: red 1/3, blue 2/3   ·   paths: 1/9, 2/9, 2/9, 4/9",
      caption:
        "The four ordered paths are red-red, red-blue, blue-red and blue-blue. Their chances are 1/9, 2/9, 2/9 and 4/9. These four chances add to 1, and that total is the check on the tree.",
      figure: {
        spec: TREE_DIAGRAMS_TREE,
        caption:
          "A two-stage probability tree for two independent spins. The first branches are red with probability one third and blue with probability two thirds. The same pair repeats on the second stage. The four complete paths have probabilities one ninth, two ninths, two ninths and four ninths.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "P is probability, a number with no unit from 0 to 1. The tree rule says multiply along a path for 'and' and add complete paths for 'or': P(red then blue) = 1/3 × 2/3 = 2/9.",
      notation:
        "P(red then blue) = 1/3 × 2/3 = 2/9   ·   P(exactly one red) = 2/9 + 2/9 = 4/9",
      caption:
        "The two exactly-one-red paths are different orders, red-blue and blue-red. Either order satisfies the event, so both chances are added rather than multiplied together. The two orders are never multiplied.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "P is probability, a number with no unit from 0 to 1. The rule shows P(red then red) = 5/8 × 4/7 = 5/14: without replacement, the second denominator is one smaller.",
      notation:
        "bag 5 red, 3 blue: P(red then red) = 5/8 × 4/7 = 20/56 = 5/14",
      caption:
        "After a red, 4 red and 3 blue remain out of 7. After a blue, 5 red and 2 blue remain out of 7. The second draw depends on the first, so the stages are dependent.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "P is probability, a number with no unit. The rule shows P(at least one head) = 1 − (1/2)³ = 7/8: cubed means three halves multiplied together, the chance of no head.",
      notation:
        "P(at least one head in 3 flips) = 1 − (1/2)³ = 1 − 1/8 = 7/8",
      caption:
        "The complement of at least one head is no head. That is the single path tails-tails-tails. The eight equally likely outcomes split between the event and its complement. So their chances add to 1.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A spinner lands on red with probability 1/3 and blue with probability 2/3. It is spun twice. Draw the tree and find the probability of each ordered result.",
      steps: [
        {
          move:
            "Draw two first branches. Red has chance 1/3 and blue has chance 2/3.",
          why:
            "The first spin must give one of these two results. Their chances add to 1.",
        },
        {
          move:
            "From each first branch, draw the same two second branches: red 1/3 and blue 2/3.",
          why:
            "The spinner does not change between spins, so the second spin is independent. Repeating the branches shows that.",
        },
        {
          move:
            "Multiply along each path. Red-red is 1/3 × 1/3 = 1/9. Red-blue is 1/3 × 2/3 = 2/9. Blue-red is 2/3 × 1/3 = 2/9. Blue-blue is 2/3 × 2/3 = 4/9.",
          why:
            "A path means both results happen in order, so the branches multiply. Red-blue is a different order from blue-red.",
        },
        {
          move:
            "Check the total: 1/9 + 2/9 + 2/9 + 4/9 = 9/9 = 1.",
          why:
            "The four paths are separate and cover every pair of spins. They must add to 1, or a path is missing or doubled.",
        },
      ],
      answer: "red-red 1/9, red-blue 2/9, blue-red 2/9, blue-blue 4/9",
    },
    {
      id: "w2",
      prompt:
        "A bag has 5 red and 3 blue counters. Two are drawn without replacement. Find P(red then red) and P(at least one red).",
      steps: [
        {
          move:
            "The first draw is from 8 counters. Red is 5/8 and blue is 3/8.",
          why:
            "The denominator counts every counter before anything is removed. The numerators count each colour.",
        },
        {
          move:
            "After a red, 4 red and 3 blue remain, so the second red is 4/7. After a blue, 5 red and 2 blue remain, so red is 5/7.",
          why:
            "The first counter is gone. Both the colour count and the total fall by one.",
        },
        {
          move:
            "Multiply the red-red path: 5/8 × 4/7 = 20/56 = 5/14.",
          why:
            "The path means red on the first draw and red on the second. Those two chances multiply.",
        },
        {
          move:
            "Use the complement for at least one red. No red is blue-blue: 3/8 × 2/7 = 6/56 = 3/28. So the answer is 1 − 3/28 = 25/28.",
          why:
            "No red is one path. The event and its complement cover the sample space, so their chances add to 1.",
        },
        {
          move:
            "The answers are 5/14 for red then red and 25/28 for at least one red.",
          why:
            "The second denominator changed from 8 to 7. That change is what makes the draws dependent.",
        },
      ],
      answer: "P(red then red) = 5/14; P(at least one red) = 25/28; the draws are dependent",
    },
    {
      id: "w3",
      prompt:
        "A fair coin is flipped three times. Find the probability of at least one head, and explain why the complement is shorter than listing the successful paths.",
      steps: [
        {
          move:
            "Each flip has two results, so the tree has 2 × 2 × 2 = 8 paths. Each path has chance 1/8.",
          why:
            "The flips are independent, so each path multiplies three factors of 1/2. There are eight ordered sequences.",
        },
        {
          move:
            "The complement of at least one head is no head. That is the single path TTT.",
          why:
            "Every sequence either holds a head or holds none. Those two cases split the eight paths.",
        },
        {
          move:
            "P(TTT) = 1/2 × 1/2 × 1/2 = 1/8. So at least one head is 1 − 1/8 = 7/8.",
          why:
            "The complement has one path and the event has seven. Counting the smaller side is quicker.",
        },
        {
          move:
            "The answer is 7/8.",
          why:
            "The method chooses which side of the split to count. The tree still holds all eight paths.",
        },
      ],
      answer: "P(at least one head) = 7/8",
    },
    {
      id: "w4",
      prompt:
        "For the two-spin spinner, find P(exactly one red) by adding paths, then check it against the complement of 'no red' or 'two reds'.",
      steps: [
        {
          move:
            "The paths with exactly one red are red-blue and blue-red. Their chances are 2/9 and 2/9.",
          why:
            "Exactly one red can come in two orders. The paths differ because the order differs.",
        },
        {
          move:
            "Add the two paths: 2/9 + 2/9 = 4/9.",
          why:
            "The two orders are separate ways for one event to happen. So their chances add.",
        },
        {
          move:
            "Check with the complement: 1 − 1/9 − 4/9 = 4/9.",
          why:
            "The sample space splits into no red, exactly one red and two reds. Taking away the other two paths leaves the same answer.",
        },
        {
          move:
            "The answer is 4/9. The two orders are added, not multiplied.",
          why:
            "Multiplying 2/9 by 2/9 would ask both orders to happen at once. On one pair of spins that cannot occur.",
        },
      ],
      answer: "P(exactly one red) = 4/9",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The second branch is the same as the first, even when nothing is replaced.",
      whyItFails:
        "Without replacement the bag shrinks before the second draw. In a bag of 5 red and 3 blue, the first red is 5/8. The second red is 4/7, because one red has gone. Using 5/8 twice models replacement, which is a different experiment.",
      correction:
        "Change the numerator and the denominator on the second branch. After a red, 4 red and 3 blue remain out of 7. After a blue, 5 red and 2 blue remain out of 7. Write the remaining counts beside the branches.",
      contrast: {
        wrong: "P(red then red) = 5/8 × 5/8 = 25/64",
        right: "P(red then red) = 5/8 × 4/7 = 20/56 = 5/14",
      },
    },
    {
      id: "m2",
      belief: "Add the branches along a path to find the chance that both happen.",
      whyItFails:
        "A path means both events happen, so the chances multiply. Adding 1/3 + 1/3 gives 2/3 for two reds in a row. That is larger than one red, and it cannot describe a more specific event.",
      correction:
        "Keep the sentence 'and multiplies along a path, or adds between paths'. Red then red is 1/3 × 1/3 = 1/9. Red-red or blue-blue adds two finished paths.",
      contrast: {
        wrong: "P(red then red) = 1/3 + 1/3 = 2/3",
        right: "P(red then red) = 1/3 × 1/3 = 1/9",
      },
    },
    {
      id: "m3",
      belief: "For exactly one red, multiply the two orders together.",
      whyItFails:
        "Red-blue and blue-red are two alternative orders. They do not both happen on one pair of spins. Multiplying gives the chance of both orders at once, which cannot occur.",
      correction:
        "Add the separate paths that fit the event: 2/9 + 2/9 = 4/9. Multiply inside one path and add between paths.",
      contrast: {
        wrong: "P(exactly one red) = 2/9 × 2/9 = 4/81",
        right: "P(exactly one red) = 2/9 + 2/9 = 4/9",
      },
    },
    {
      id: "m4",
      belief: "Every tree shows independent events, because the branches look separate.",
      whyItFails:
        "Independence asks whether the first event changes the second one's sample space. A tree can show either kind. The bag without replacement has different second branches after red and after blue. So the draws are dependent.",
      correction:
        "Compare the second branches after each first result. Same branches mean independence. Different branches mean dependence. The number test is P(A and B) = P(A) × P(B).",
      contrast: {
        wrong: "It is a tree, so the two draws are independent",
        right: "The second branches differ after red and blue, so the draws are dependent",
      },
    },
    {
      id: "m5",
      belief: "'At least one' is the single-event chance multiplied by the number of stages.",
      whyItFails:
        "Multiplying 1/3 by 2 gives 2/3, but at least one red is 5/9. That product counts red-red twice and treats overlapping events as separate. The number of stages is not the number of paths.",
      correction:
        "Use the complement of none: 1 − P(blue-blue) = 1 − 4/9 = 5/9. Or add the three paths that hold a red and check that the total matches.",
      contrast: {
        wrong: "P(at least one red) = 2 × 1/3 = 2/3",
        right: "P(at least one red) = 1 − 4/9 = 5/9",
      },
    },
    {
      id: "m6",
      belief: "The second-stage branches should add to 1 as one set.",
      whyItFails:
        "The branches leaving one node add to 1. Branches at different nodes are separate sets. In a two-stage tree the four second branches are two pairs. Each pair is tied to a different first result. Adding all four can exceed 1 with nothing wrong.",
      correction:
        "Check totals at each node, then check the complete paths. Each pair of second branches adds to 1. All complete paths add to 1.",
      contrast: {
        wrong: "The four second branches add to 2, so the tree is wrong",
        right: "Each pair of second branches totals 1; the four complete paths total 1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "For the spinner with P(red) = 1/3 and P(blue) = 2/3, find P(red then red) in two spins.",
      hint: "The spins are independent, so multiply red by itself.",
      answer: "1/9",
      feedback: {
        correct:
          "1/3 × 1/3 = 1/9. The path means red on the first spin and red on the second.",
        incorrect:
          "Multiply along the path: 1/3 × 1/3 = 1/9. Adding gives 2/3, which is the chance of one red, not two.",
      },
    },
    {
      id: "p2",
      prompt:
        "For the same spinner, find P(exactly one red) in two spins.",
      hint: "Two orders fit: red-blue and blue-red. Find each, then add.",
      answer: "4/9",
      feedback: {
        correct:
          "2/9 + 2/9 = 4/9. The two orders are separate paths, so their chances add.",
        incorrect:
          "Red-blue is 1/3 × 2/3 = 2/9. Blue-red is 2/3 × 1/3 = 2/9. Add them: 4/9. Do not multiply them.",
      },
    },
    {
      id: "p3",
      prompt:
        "A bag has 5 red and 3 blue counters. Two are drawn without replacement. Find P(red then red).",
      hint: "After one red, 4 red and 3 blue remain out of 7.",
      answer: "5/14",
      feedback: {
        correct:
          "5/8 × 4/7 = 20/56 = 5/14. The red count and the total both fall by one.",
        incorrect:
          "The first red is 5/8. The second is 4/7, because one red has gone. Multiply to get 20/56 = 5/14. Using 5/8 twice models replacement.",
      },
    },
    {
      id: "p4",
      prompt:
        "For the same bag, find P(at least one red) in two draws without replacement.",
      hint: "The complement is blue-blue: 3/8 × 2/7.",
      answer: "25/28",
      feedback: {
        correct:
          "Blue-blue is 3/8 × 2/7 = 6/56 = 3/28. So at least one red is 1 − 3/28 = 25/28.",
        incorrect:
          "Use the complement: blue-blue = 6/56. Then 1 − 6/56 = 50/56 = 25/28. Adding 5/8 and 4/7 would count red-red twice.",
      },
    },
    {
      id: "p5",
      prompt:
        "A fair coin is flipped three times. Find P(at least one head).",
      hint: "The complement is three tails, each with chance 1/2.",
      answer: "7/8",
      feedback: {
        correct:
          "P(TTT) = 1/2 × 1/2 × 1/2 = 1/8. So at least one head is 1 − 1/8 = 7/8.",
        incorrect:
          "The complement is TTT with chance 1/8. Subtract from 1 to get 7/8. Multiplying 1/2 by 3 gives 3/2, which cannot be a chance.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "For the spinner with P(red) = 1/3 and P(blue) = 2/3, find P(blue then blue) in two independent spins.",
      modelAnswer: "4/9",
      marking: [
        "Recognises that the spins are independent and the second branch is unchanged.",
        "Multiplies along the path: 2/3 × 2/3 = 4/9.",
      ],
      check: {
        accepted: ["4/9", "8/18"],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A bag contains 5 red and 3 blue counters. Two counters are drawn without replacement. Draw or describe the tree. Find P(red then red) and P(at least one red). Explain why the second denominator is not 8.",
      modelAnswer:
        "The first draw is from 8 counters: P(red) = 5/8 and P(blue) = 3/8. After a red, 4 red and 3 blue remain, so the second draw is from 7: P(red) = 4/7 and P(blue) = 3/7. After a blue, 5 red and 2 blue remain, so P(red) = 5/7 and P(blue) = 2/7. The red-red path is 5/8 × 4/7 = 20/56 = 5/14. The only path with no red is blue-blue, 3/8 × 2/7 = 6/56 = 3/28, so P(at least one red) = 1 − 3/28 = 25/28. The second denominator is 7 because the first counter is not put back: the sample space has one fewer counter, and the counts of the remaining colours depend on which colour was removed.",
      marking: [
        "Uses first-draw probabilities 5/8 for red and 3/8 for blue.",
        "Changes the second denominator to 7.",
        "Uses 4/7 for a second red after a red, and 5/7 for a red after a blue.",
        "Calculates P(red then red) = 20/56 = 5/14.",
        "Uses the blue-blue complement 6/56 to obtain P(at least one red) = 25/28.",
        "Explains that without replacement the first counter is removed, so both the total and the colour counts change.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A fair coin is flipped three times. Find the probability of exactly two heads.",
      modelAnswer: "3/8",
      marking: [
        "Identifies the three orders: HHT, HTH, THH.",
        "Adds their equal probabilities: 3 × 1/8 = 3/8.",
      ],
      check: {
        accepted: ["3/8", "0.375", "6/16"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Explain the difference between an independent and a dependent tree. Use one example of each. State what changes on the second branches.",
      modelAnswer:
        "In an independent tree, the second-stage branches are identical after every first result because the first event does not change the second event's sample space. Two spins of the same spinner are independent: each spin still has P(red) = 1/3 and P(blue) = 2/3, so P(red then red) = 1/9. In a dependent tree, the second branches differ because the first event removes something. Drawing two counters from a bag of 5 red and 3 blue without replacement is dependent: after a red, 4 red and 3 blue remain out of 7, while after a blue, 5 red and 2 blue remain out of 7. The second denominator and the colour counts change. Independence can be checked by testing whether P(A and B) = P(A) × P(B).",
      marking: [
        "Defines independence as the first event not changing the second event's probabilities.",
        "Gives the spinner as an independent example with unchanged second branches.",
        "Gives the bag without replacement as a dependent example.",
        "States that the second denominator changes from 8 to 7.",
        "States that the remaining colour counts change according to what was removed.",
        "Mentions the numerical test P(A and B) = P(A) × P(B).",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "For the spinner, find P(red then blue) in that order.",
      modelAnswer: "2/9",
      marking: [
        "Multiplies the first red 1/3 by the second blue 2/3.",
        "Obtains 2/9 and keeps the order red then blue.",
      ],
      check: {
        accepted: ["2/9", "4/18"],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "Two fair dice are rolled. Draw a tree for both dice. Find P(at least one six) and P(exactly one six). Explain why the two answers differ. Say why the complement is useful for the first.",
      whyItTransfers:
        "The learner must apply the same multiplication and addition rules to a six-branch tree, distinguish 'at least one' from 'exactly one', and choose the complement rather than listing eleven successful ordered pairs. The final explanation tests whether the learner understands the event structure rather than only the arithmetic.",
      answer:
        "Each die is independent, with P(six) = 1/6 and P(not six) = 5/6. For at least one six, use the complement: P(no six) = 5/6 × 5/6 = 25/36, so P(at least one six) = 1 − 25/36 = 11/36. For exactly one six, the two orders are six-then-not-six and not-six-then-six: 1/6 × 5/6 + 5/6 × 1/6 = 5/36 + 5/36 = 10/36 = 5/18. The answers differ because 'at least one' also includes the double-six path (1/36); 10/36 + 1/36 = 11/36. The complement is useful because 'no six' is a single path, while 'at least one six' has eleven ordered paths.",
      marking: [
        "Uses P(six) = 1/6 and P(not six) = 5/6.",
        "Forms the no-six path as 5/6 × 5/6 = 25/36.",
        "Obtains P(at least one six) = 11/36 by complement.",
        "Forms both exactly-one-six orders and adds them to obtain 10/36 = 5/18.",
        "Explains that at least one also includes double six, so it is larger by 1/36.",
        "Explains why the complement is shorter: one path versus eleven ordered paths.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "A fair coin is flipped twice. Find P(heads then heads).",
      answer:
        "The flips are independent: 1/2 × 1/2 = 1/4. There are four equally likely ordered paths.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "A bag has 4 red and 2 blue counters. One red is removed. What fraction of the remaining counters is red?",
      answer:
        "After removing a red, 3 red and 2 blue remain, so 5 counters remain and 3/5 are red. The denominator has changed from 6 to 5.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A fair coin is flipped three times. Find P(no heads).",
      answer:
        "The only path is tails-tails-tails: 1/2 × 1/2 × 1/2 = 1/8.",
      when: "week-later",
    },
    {
      id: "x4",
      prompt:
        "For two independent spins with P(red) = 1/4, find P(at least one red) in two spins.",
      answer:
        "P(no red) = 3/4 × 3/4 = 9/16, so P(at least one red) = 1 − 9/16 = 7/16.",
      when: "month-later",
    },
    {
      id: "x5",
      prompt:
        "A bag has 3 red and 2 blue counters. Two are drawn without replacement. Find P(blue then blue).",
      answer:
        "P(first blue) = 2/5. After a blue is removed, 1 blue and 3 red remain out of 4, so P(second blue) = 1/4. The product is 2/5 × 1/4 = 2/20 = 1/10.",
      when: "month-later",
    },
  ],

  summary: [
    "A tree lists stages in order. Each complete path is one ordered outcome.",
    "Multiply along a path for 'and'; add between distinct paths for 'or'.",
    "Every complete set of paths totals 1, and the branches leaving any one node total 1.",
    "Without replacement, the second denominator shrinks and the remaining colour counts change; the stages are dependent.",
    "With replacement, the second branches repeat and the stages are independent.",
    "For 'at least one', use the complement of 'none'; for 'exactly one', add the distinct orders.",
    "Independence can be tested numerically with P(A and B) = P(A) × P(B).",
    "State the event beside the probability, not just the fraction, and check the total before finishing.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "The tree is described stage by stage in the caption and in words before the numbers: first red one third and blue two thirds; after either result the same pair repeats. Every branch is named with its result and probability, so the SVG is not required.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each path is written as an ordered sentence, 'red then blue', before its fraction. The multiplication is set out as one line per path, and the addition of paths is kept separate from the multiplication along a path.",
    },
    {
      need: "cognitive",
      alternative:
        "The lesson uses one routine: draw the stages, multiply along a path, add the paths that answer the question, check the total. The same four checks are repeated for the spinner, the bag and the coin.",
    },
    {
      need: "colour-vision",
      alternative:
        "Branches are labelled 'red' and 'blue' in text as well as by colour, and path probabilities are written as fractions rather than shown only by line thickness or shading.",
    },
    {
      need: "motor",
      alternative:
        "The interactive tree uses typed values and a select box, with no dragging or drawing required. The prose tree can be reproduced on paper or followed entirely from the branch table.",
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
        "All teaching prose, examples, practice, assessment and the two-dice transfer task are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for tree diagrams and combined events.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-12",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
