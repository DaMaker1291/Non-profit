import type { AuthoredLesson } from "../../lesson-contract";

// A LINE IS A CONSTANT RATE WITH A STARTING VALUE.
//
// y = mx + c is often learned as a pair of letters to label on a graph. The
// lesson begins with a fare, because a fare is a number you can explain: a fixed
// charge to begin and a price for each unit travelled. The graph is then a record
// of that situation, not a separate topic. Gradient is rise over run and is
// computed from two points; the intercept is the value at x = 0. The lesson keeps
// those two questions separate because a line's steepness and its starting height
// are independent facts, and reading c as the x-intercept is the commonest way to
// collapse them.
//
// The lesson also treats the gradient as a rate that leaves mathematics. The same
// division appears in speed, cost per item and any quantity that changes by a
// fixed amount per unit. That is why the final task is a comparison of two
// tariffs rather than another sketch.
export const MATHS_STRAIGHT_LINES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "straight-lines",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra and graphs: straight-line graphs, gradient, intercept, equations of lines, parallel and perpendicular lines, and rates of change",
    level: "Key Stage 3 to GCSE",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the tariff comparison are original. No specification text or examination question is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Find the gradient of a line from its equation or from two points. Say what the gradient measures.",
      evidence:
        "The learner finds the gradient through (2, 5) and (6, 13) as 2, shows the division of the change in y by the change in x, and states that y rises two units for every one unit across.",
    },
    {
      statement:
        "Name the gradient and the y-intercept in y = mx + c. Keep the y-intercept apart from the x-intercept.",
      evidence:
        "For y = 3x − 4 the learner states that the gradient is 3 and the line crosses the vertical axis at −4, and solves 3x − 4 = 0 to find that it crosses the horizontal axis at 4/3.",
    },
    {
      statement:
        "Find the equation of a straight line through two points. Find it from one point and a given gradient.",
      evidence:
        "The learner finds the equation through (1, 3) and (4, 9) as y = 2x + 1, and checks that both points satisfy the equation.",
    },
    {
      statement:
        "Spot parallel and perpendicular gradients. Use them to solve a simple geometry or modelling problem.",
      evidence:
        "The learner states that a line perpendicular to y = 2x + 1 has gradient −1/2, and uses two cost equations to find where one tariff becomes cheaper.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates", "linear-equations"],
    check: [
      {
        id: "d1",
        question: "What does the point (4, −2) mean on a coordinate grid?",
        answer:
          "It is four units to the right of the origin. It is two units down. The first coordinate is across. The second is up and down. The minus sign puts the point below the flat axis.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Solve 3x − 5 = 10. Show each inverse operation.",
        answer:
          "Add 5 to both sides. Then 3x = 15. Divide both sides by 3. Then x = 5. Each step keeps the two sides equal.",
        targets: ["linear-equations"],
      },
      {
        id: "d3",
        question: "How is the x-axis different from the y-axis?",
        answer:
          "The x-axis is the flat number line. Every point on it has y = 0. The y-axis is the upright number line. Every point on it has x = 0. A point on the x-axis has a y-coordinate of zero. A point on the y-axis has an x-coordinate of zero.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "A taxi charges £3 to start and £2 for each kilometre. The fare for d kilometres is 3 + 2d. One kilometre costs £5. Two cost £7. Three cost £9. Those points sit on a straight line. The £3 is where the line starts at d = 0. The £2 is how much it climbs for each extra kilometre. Every straight-line equation carries these two facts. The situation need not be a taxi.",
    why:
      "A graph is a short record of a relationship. The equation is the rule that made it. A learner who only plots points can describe the line. That learner cannot say why the line crosses there. That learner cannot say where two lines meet. Keep the gradient and the intercept apart. A line then has two dials. One changes the steepness. The other lifts or lowers the line without tilting it. Use that split to compare a rate. Use it to model a cost. Use it to read a graph in science.",
  },

  explanation: [
    {
      heading: "The gradient is a rate, not a slant you guess by eye",
      paragraphs: [
        "The gradient measures how fast the line climbs. It is the change in y divided by the change in x. People also call it rise over run. Take the points (2, 5) and (6, 13). The change in y is 13 − 5 = 8. The change in x is 6 − 2 = 4. So the gradient is 8 ÷ 4 = 2. The line rises two units for every one unit right.",
        "The order of subtraction matters. Take the first point first in both differences. Then the answer matches the one from the second point first. Reverse only one difference and the sign flips. A line that falls left to right has a negative gradient. A flat line has a gradient of zero. The run of a vertical line is zero. So its gradient cannot be written. A vertical line is not a function of x. You cannot write it as y = mx + c.",
        "The gradient is a rate, so its units come from the axes. A distance–time graph has metres on one axis and seconds on the other. Its gradient is in metres per second. A cost–quantity graph has a gradient in pounds per item. A gradient without its units hides what the line claims about the real situation.",
      ],
    },
    {
      heading: "The intercept says where the line starts, not where it crosses the other axis",
      paragraphs: [
        "Put x = 0 into y = mx + c. The value you get is c. So the line crosses the upright axis at (0, c). Take y = 3x − 4. The line crosses the upright axis at −4. The other crossing is a different question. It is where y = 0. Solve 3x − 4 = 0 and you get x = 4/3. The two intercepts are usually different numbers. Calling both of them c is a reliable source of error.",
        "The value m is the gradient. It is the number in front of x. Add 1 to x and y changes by m. A positive m makes the line climb. A negative m makes it fall. Change c and the whole line moves up or down. Its steepness does not change. Change m and the line tilts about its intercept. Two lines with the same m and a different c are parallel. They climb at the same rate and never meet. If m and c are both the same, the two equations describe one line. Then every point is shared. That pair is coincident, not parallel.",
        "A flat line has equation y = c. That is the same as y = 0x + c. Its gradient is zero, because y does not change. An upright line has equation x = a. It has no gradient in the y = mx + c sense. Its slope is undefined, not infinite. Keep these two special cases apart. Then you will not use a formula where it does not work.",
      ],
    },
    {
      heading: "Two points fix the line, and so does one point plus a gradient",
      paragraphs: [
        "Find the gradient first. Then put it into y = mx + c with either point. To put a point in is to substitute it. Take (1, 3) and (4, 9). The gradient is (9 − 3) ÷ (4 − 1) = 2. Put x = 1 and y = 3 into y = 2x + c. Then 3 = 2 + c, so c = 1. The equation is y = 2x + 1. Check the other point: 2 × 4 + 1 = 9.",
        "Sometimes you know one point and the gradient. Then only the intercept is unknown. Take a line with gradient −3 through (2, 7). It satisfies 7 = −3 × 2 + c. So c = 13 and the equation is y = −3x + 13. Either point works in the same way. If two points give two values of c, the gradient is wrong.",
        "Parallel lines share a gradient. They climb at the same rate. Perpendicular lines have gradients that multiply to −1. So a line perpendicular to y = 2x + 1 has gradient −1/2. The minus turns the climb into a fall. The reciprocal turns the angle by a right angle. The line does not just become less steep. This is a fact about the geometry. It is not a rule to memorise on its own.",
      ],
    },
    {
      heading: "A graph is a comparison you can read",
      paragraphs: [
        "You can compare two lines by their equations. One tariff is 5 + 0.2d. Another is 2 + 0.5d. The first costs more to start and less per kilometre. Set them equal: 5 + 0.2d = 2 + 0.5d. Then 3 = 0.3d and d = 10. At 10 km the two tariffs cost the same. Below 10 km the second is cheaper. Above 10 km the first is cheaper. The crossing point answers a real question. It is not just a coordinate.",
        "You read science graphs the same way. On a distance–time graph the gradient is speed. A flat part means the object is still. On a velocity–time graph the gradient is acceleration. The area under it is displacement. The straight-line equation joins the picture to the quantities. So read the gradient and the intercept with their units and their meaning.",
        "A graph can mislead you if you do not read the axes. A steep-looking line may have a small gradient. That happens when the upright scale is squashed. A flat-looking line may have a large gradient. That happens when the flat scale is stretched. The numbers on the axes are part of the evidence. The equation does not depend on the drawing. So trust the equation when the two disagree.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "x and y are coordinates, with no unit; the line y = 2x + 1 has gradient 2 and y-intercept 1. The equation says the line rises 2 for each 1 across and crosses the y-axis at 1.",
      notation: "y = 2x + 1   ·   gradient 2   ·   y-intercept 1   ·   through (0, 1)",
      caption:
        "The line rises two units for every one unit across. It crosses the upright axis at 1. Find the other crossing separately. Solve 2x + 1 = 0 and x = −1/2.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "The triangle on the line has a rise of 6 and a run of 3 between (1, 3) and (4, 9). Dividing 6 by 3 gives a gradient of 2.",
      notation: "points (1, 3) and (4, 9)   ·   rise 6   ·   run 3   ·   gradient 6 ÷ 3 = 2",
      caption:
        "The triangle does not change the line. It makes the division easy to see. Six over three is the same gradient as two over one.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x and y are coordinates, with no unit; the line y = 2x + 1 has gradient 2. The equation says a perpendicular line has gradient −1/2, because one divided by the gradient with sign flipped gives the negative reciprocal.",
      notation: "y = 2x + 1   ·   perpendicular gradient = −1/2   ·   2 × (−1/2) = −1",
      caption:
        "The perpendicular line falls half a unit for every unit across. You need the minus sign and the reciprocal. Change only one and the angle is not a right angle.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "d is the distance in km. The equation solves where the two charges are equal: 5 + 0.2d = 2 + 0.5d gives d = 10 km.",
      notation: "5 + 0.2d = 2 + 0.5d   →   3 = 0.3d   →   d = 10",
      caption:
        "At 10 km both tariffs charge the same. Each equation is a claim about cost. The crossing is the distance where the two claims agree.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Find the equation of the straight line through (1, 3) and (4, 9).",
      steps: [
        {
          move: "Find the gradient. Then (9 − 3) ÷ (4 − 1) = 6 ÷ 3 = 2.",
          why:
            "The gradient is the change in y divided by the change in x. Use the points in the same order in both differences.",
        },
        {
          move: "Put the gradient and one point into y = 2x + c. Take (1, 3): 3 = 2 × 1 + c, so c = 1.",
          why:
            "The point is on the line, so its coordinates must fit the equation. Put them in and only the intercept is unknown.",
        },
        {
          move: "Write y = 2x + 1. Check the other point: 2 × 4 + 1 = 9.",
          why:
            "You did not use the second point to find c. So it is an independent check that the equation fits the same line.",
        },
      ],
      answer: "y = 2x + 1",
    },
    {
      id: "w2",
      prompt:
        "For the line y = −3x + 12, state the gradient and both intercepts. Say where the line crosses each axis.",
      steps: [
        {
          move: "Read the gradient from the number in front of x. The gradient is −3.",
          why:
            "In y = mx + c the number multiplying x is the gradient. The minus sign counts. It means the line falls from left to right.",
        },
        {
          move: "The y-intercept is 12. So the line crosses the upright axis at (0, 12).",
          why:
            "The constant is the value of y when x is zero. That is exactly the crossing on the upright axis.",
        },
        {
          move: "Solve −3x + 12 = 0. Then −3x = −12 and x = 4. The line crosses the flat axis at (4, 0).",
          why:
            "The crossing on the flat axis is where y is zero. You must solve for it. You cannot read it from the constant.",
        },
      ],
      answer: "gradient −3; y-intercept (0, 12); x-intercept (4, 0)",
    },
    {
      id: "w3",
      prompt:
        "A phone contract costs £12 a month plus £0.10 per gigabyte. A second costs £20 a month with no data charge. Write the monthly cost for g gigabytes. Say when the first contract is cheaper.",
      steps: [
        {
          move: "Write the first cost as 12 + 0.10g. Write the second as 20.",
          why:
            "The monthly charge is the intercept. The charge per gigabyte is the gradient. The second contract has a gradient of zero. Its cost does not change with data.",
        },
        {
          move: "Set them equal: 12 + 0.10g = 20. Then 0.10g = 8 and g = 80.",
          why:
            "The equal point is the use where both costs are the same. It is the border between one being cheaper and the other being cheaper.",
        },
        {
          move: "Test 50, below 80. The first costs 17 and the second 20. So the first is cheaper below 80 gigabytes. Above 80 the first costs more.",
          why:
            "Testing either side of the crossing shows which side is cheaper. Testing only the crossing does not tell you that.",
        },
      ],
      answer: "First: 12 + 0.10g. Second: 20. The first is cheaper for g under 80 gigabytes.",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The gradient is run divided by rise.",
      whyItFails:
        "Reversing the division flips every gradient. A steep line is then reported as shallow. A line through (0, 0) and (2, 6) rises six over a run of two. So its gradient is 3. Run divided by rise gives 1/3. That describes a much shallower line. The upright change must be on top. The gradient measures the change in y for one unit of x.",
      correction:
        "Write rise over run. Then put in the two differences. Check with one step. Move one unit right. y should change by the gradient. A line that climbs six over two climbs three over one.",
      contrast: {
        wrong: "the gradient through (0, 0) and (2, 6) is 2 ÷ 6 = 1/3",
        right: "the gradient through (0, 0) and (2, 6) is 6 ÷ 2 = 3",
      },
    },
    {
      id: "m2",
      belief: "The number c in y = mx + c is the x-intercept.",
      whyItFails:
        "The constant c is the value of y when x = 0. So it is the crossing on the upright axis. Take y = 2x + 4. The line crosses the upright axis at 4, not the flat axis. The flat-axis crossing is where y = 0. That solves to x = −2. Swap the two and the intercept sits on the wrong axis. Then every sketch is wrong.",
      correction:
        "Put x = 0 in to find the y-intercept. Put y = 0 in to find the x-intercept. The two questions give different equations and usually different numbers.",
      contrast: {
        wrong: "y = 2x + 4 crosses the horizontal axis at 4",
        right: "y = 2x + 4 crosses the vertical axis at 4 and the horizontal axis at −2",
      },
    },
    {
      id: "m3",
      belief: "A perpendicular line has the reciprocal gradient, and the sign stays the same.",
      whyItFails:
        "A reciprocal alone keeps the line climbing. It should fall. Then the angle is not a right angle. The gradients of perpendicular lines multiply to −1. You need the reciprocal and the sign change. A line perpendicular to y = 3x has gradient −1/3, not 1/3.",
      correction:
        "Flip the gradient and change its sign. Then check the product: 3 × (−1/3) = −1. If the product is not −1, the lines are not perpendicular.",
      contrast: {
        wrong: "a line perpendicular to y = 3x has gradient 1/3",
        right: "a line perpendicular to y = 3x has gradient −1/3, because 3 × (−1/3) = −1",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Find the gradient of the line through (2, 1) and (5, 10).",
      hint: "Subtract the y-coordinates and the x-coordinates in the same order, then divide the change in y by the change in x.",
      answer: "3, because (10 − 1) ÷ (5 − 2) = 9 ÷ 3 = 3.",
      feedback: {
        correct:
          "The vertical change is 9 and the horizontal change is 3, so the line rises three units for every one unit across.",
        incorrect:
          "The change in y is 10 − 1 = 9, not 5 − 2 = 3. Divide 9 by 3 to get the gradient 3; reversing the division would give 1/3.",
      },
    },
    {
      id: "p2",
      prompt: "State the gradient and y-intercept of y = −4x + 7.",
      hint: "Compare the equation with y = mx + c. The sign belongs to the coefficient of x.",
      answer: "gradient −4; y-intercept 7",
      feedback: {
        correct:
          "The coefficient of x is −4, so the line falls four units for each unit across, and the constant 7 is the value at x = 0.",
        incorrect:
          "The gradient is the whole coefficient −4, not 4. The y-intercept is the constant 7, which is the value when x = 0.",
      },
    },
    {
      id: "p3",
      prompt: "Find the equation of the line through (2, 11) with gradient 3.",
      hint: "Substitute x = 2 and y = 11 into y = 3x + c, then solve for c.",
      answer: "y = 3x + 5",
      feedback: {
        correct:
          "11 = 3 × 2 + c gives c = 5, and checking the point gives 3 × 2 + 5 = 11.",
        incorrect:
          "The point must satisfy the equation: 11 = 6 + c, so c = 5. The equation is y = 3x + 5, not y = 3x + 11.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Find the gradient of the line through (−1, 4) and (3, 12).",
      modelAnswer: "2",
      marking: [
        "Subtracts the coordinates in a consistent order: 12 − 4 = 8 and 3 − (−1) = 4.",
        "Divides the change in y by the change in x to obtain 2.",
      ],
      check: { accepted: ["2", "2/1"] },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A line has equation y = 4x − 8. A learner says its x-intercept is −8. Explain why this is wrong. Find the correct x-intercept. State the y-intercept.",
      modelAnswer:
        "The constant −8 is the y-intercept. It is the value of y when x = 0. So the line crosses the upright axis at (0, −8). The x-intercept is where y = 0. Solve 4x − 8 = 0. Then 4x = 8 and x = 2. The line crosses the flat axis at (2, 0). The learner read the constant as the wrong intercept. The two intercepts answer different questions. They are usually different points.",
      marking: [
        "Identifies −8 as the y-intercept and explains that it is the value at x = 0.",
        "Solves 4x − 8 = 0 correctly to obtain x = 2.",
        "States both intercepts as coordinates or clearly distinguishes the axes.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "A line is parallel to y = −2x + 5 and passes through (1, 1). Find its equation.",
      modelAnswer: "y = −2x + 3",
      marking: [
        "Uses the same gradient −2 because parallel lines share a gradient.",
        "Substitutes (1, 1) to find the intercept 3 and checks the point.",
      ],
      check: { accepted: ["y = −2x + 3", "y=-2x+3", "y = -2x + 3"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A graph shows the line y = 2x − 1. State its gradient and its y-intercept. Find its x-intercept. Say what the gradient means for each extra 1 unit of x.",
      modelAnswer:
        "The equation is in y = mx + c form. So the gradient is 2 and the y-intercept is (0, −1). The x-intercept is where y = 0. Then 0 = 2x − 1 gives x = 0.5. The line crosses at (0.5, 0). A gradient of 2 means y goes up by 2 when x goes up by 1. The line climbs twice as fast as it moves right.",
      marking: [
        "Reads the gradient as 2 and the y-intercept as (0, −1).",
        "Solves 2x − 1 = 0 to find the x-intercept 0.5.",
        "Explains the gradient as a change of +2 in y for each +1 in x.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A cyclist's distance from home after t hours is modelled by d = 18t + 5. A second cyclist starts 20 km from home and rides towards home at 12 km per hour, so their distance is d = 20 − 12t. Find when and where they meet. Explain what the gradients mean here.",
      whyItTransfers:
        "The learner must interpret two equations as journeys, recognise that one gradient is positive and the other negative, solve for the intersection, and then translate the coordinates back into time and distance. The algebra is the same comparison of two lines, but the signs and the physical meaning require a decision that a sketch alone does not supply.",
      answer:
        "Set 18t + 5 = 20 − 12t. Then 30t = 15, so t = 0.5 hours, or 30 minutes. Substitute to find d = 18 × 0.5 + 5 = 14 km from home. The first cyclist's gradient +18 means distance from home increases by 18 km each hour. The second gradient −12 means distance from home decreases by 12 km each hour, because the cyclist is riding towards home. The gradients have opposite signs because the distances are changing in opposite directions.",
      marking: [
        "Sets the two distance expressions equal and solves for t.",
        "Substitutes the time back into either equation to obtain the meeting distance.",
        "Explains the positive gradient as moving away and the negative gradient as moving towards home, with units of km per hour.",
        "States the meeting time as 0.5 hours or 30 minutes and the distance as 14 km.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "State the gradient and y-intercept of y = 5x − 2.",
      answer: "gradient 5; y-intercept −2, at the point (0, −2).",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Find the gradient of the line through (0, 4) and (3, 10).",
      answer: "2, because (10 − 4) ÷ (3 − 0) = 6 ÷ 3 = 2.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "What is the gradient of a line perpendicular to y = −1/2 x + 7?",
      answer: "2. The negative reciprocal of −1/2 is 2, and their product is −1.",
      when: "month-later",
    },
  ],

  summary: [
    "A straight line is a starting value plus a constant rate. It is y = mx + c. Here m is the gradient. c is the y-intercept.",
    "The gradient is the change in y divided by the change in x. It is a rate, so it carries the units of the axes.",
    "The y-intercept is the value at x = 0. Find the x-intercept by solving y = 0. It is usually a different point.",
    "Two points fix a line. Find the gradient first. Then put one point in to find the intercept.",
    "Parallel lines share a gradient. Perpendicular gradients multiply to −1. Two lines cross where their equations give the same y.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every line is described by its equation, its gradient and both intercepts in words, so the graph is not the only source of the relationship.",
    },
    {
      need: "low-vision",
      alternative:
        "The rise and run are stated as numerical differences before the division, and the equation is set in the same large text as the prose rather than as a small image.",
    },
    {
      need: "colour-vision",
      alternative:
        "The two lines in a comparison are distinguished by their equations and labels as well as by any visual style, so the cheaper tariff can be identified without relying on colour.",
    },
    {
      need: "motor",
      alternative:
        "The learner types gradients and equations; no dragging of points or drawing of lines is required.",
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
        "All teaching prose, examples, practice, assessments and the two-cyclist transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for straight-line graphs.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-11",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};