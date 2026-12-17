import type { AuthoredLesson } from "../../lesson-contract";

// THE PAIR IS AN ADDRESS, NOT TWO NUMBERS THAT HAPPEN TO SIT TOGETHER.
//
// The reported failure is not "cannot plot a point". It is that (2, 5) and
// (5, 2) are treated as the same place, that a zero is read as "on the axis it
// names", and that an equation is treated as a label for a picture rather than
// a rule every point on the line must satisfy. This lesson makes the pair a
// journey — along, then up — makes substitution the test of membership, and
// makes "which coordinate is fixed?" the question that tells a horizontal line
// from a vertical one. The plan beside it already draws y = 2x + 1; this lesson
// teaches what that drawing means and how to check a point against it.
export const MATHS_COORDINATES: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "coordinates",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, algebra and graphs: coordinates in all four quadrants, straight-line graphs, and the intersection of two lines",
    level: "Key Stage 3 to GCSE Foundation",
    note:
      "Scope cited against the published GCSE mathematics subject content. No specification, textbook or commercial lesson text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Plot and read an ordered pair in any of the four quadrants. This includes negative coordinates. Explain why the order of the two numbers is part of the address.",
      evidence:
        "The learner places (3, -2) three right and two down, distinguishes it from (-3, 2) and from (2, 3), names the quadrant, and says that a coordinate of zero means no movement along that axis.",
    },
    {
      statement:
        "Use an equation as a rule. Build a table of values. Plot the points and join them. Decide by substitution whether a given point lies on the line.",
      evidence:
        "For y = 2x + 1 the learner produces the pairs (-1, -1), (0, 1), (1, 3) and (2, 5), and rejects (2, 4) because 2(2) + 1 = 5 rather than 4.",
    },
    {
      statement:
        "Distinguish a horizontal line from a vertical one. Ask which coordinate its equation fixes. Read where two lines meet.",
      evidence:
        "The learner describes y = 3 as horizontal at height 3 and x = -2 as vertical at -2, gives their intersection as (-2, 3), and explains that the crossing is the pair satisfying both equations.",
    },
  ],

  priorKnowledge: {
    // The genome declares `negatives` as the only prerequisite. Both checks
    // probe it in the form this lesson actually uses: a move along an axis, and
    // a substitution that multiplies a negative.
    conceptIds: ["negatives"],
    check: [
      {
        id: "d1",
        question: "Work out -3 + 5.",
        answer:
          "2. Start three places left of zero. Move five places right. You end two places right of zero. Plotting a negative coordinate is the same move along an axis.",
        targets: ["negatives"],
      },
      {
        id: "d2",
        question: "Work out 2 × (-3) + 1.",
        answer:
          "-5. Doubling three to the left gives six to the left. Adding one moves one place back towards zero. That is exactly how a negative x goes into y = 2x + 1.",
        targets: ["negatives"],
      },
    ],
  },

  introduction: {
    hook:
      "A city is laid out on a grid. The railway station sits at the centre. A friend texts 'meet me at (3, 2)'. Three blocks east and two north is a café. Two blocks east and three north is the canal. The same two numbers name two different places. Coordinates are an address. The order is the part that says which street you turn onto first.",
    why:
      "A grid turns a pair of numbers into a place. It turns an equation into a set of places. That is why graphs are useful. The picture is not decoration. It holds every pair that obeys a rule. Three questions make every later graph readable. Which number is horizontal, and which is vertical? What does a zero coordinate mean? Which quantity does the equation fix? A learner who can answer those three can plot a point. That learner can test whether a point lies on a line. That learner can tell a horizontal line from a vertical one. And that learner can read where two lines cross. The crossing is the same as solving two equations at once.",
  },

  explanation: [
    {
      heading: "A pair is a journey: along first, then up",
      paragraphs: [
        "The first number in (x, y) is the horizontal coordinate. The second is the vertical one. Start at the origin (0, 0). Then (3, -2) means move three places right and two places down. The order follows the alphabet: x before y. It also follows the way a map reference is spoken. Easting comes before northing. Along the corridor comes before up the stairs. The two axes divide the plane into four quadrants. In the top-right, both coordinates are positive. In the top-left, x is negative and y is positive. In the bottom-left, both are negative. In the bottom-right, x is positive and y is negative.",
        "A zero coordinate is information, not a missing number. (0, 3) means no horizontal movement at all. So the point sits on the vertical axis, three up. (4, 0) means no vertical movement, so it sits on the horizontal axis, four right. That is why the axes are the lines x = 0 and y = 0. Swapping the two numbers reflects the point in the line y = x. (2, 5) is two right and five up. (5, 2) is five right and two up. They are different places, unless the two numbers are equal. A gradient or distance read from the wrong one will be wrong too.",
      ],
    },
    {
      heading: "An equation is a rule for which points belong",
      paragraphs: [
        "y = 2x + 1 does not name a picture. It states a relationship. Choose an x, double it, add one. The result is the y that belongs with it. Choose x = -1, 0, 1 and 2. Then y = -1, 1, 3 and 5. So all four pairs satisfy the rule. They are (-1, -1), (0, 1), (1, 3) and (2, 5). Plot those pairs and join them. You get a straight line. The straightness is a fact about the rule. Each step of 1 in x adds a constant 2 to y. A curve through points from a linear rule shows an arithmetic slip in the table. It is not a discovery about the rule.",
        "A point lies on the line exactly when its two coordinates satisfy the equation. Test (2, 4). Substitute x = 2: 2(2) + 1 = 5. The point's y is 4. So (2, 4) is not on the line. It sits one unit below (2, 5). The test is not optional. A graph read by eye can be one square out. A table can hold a slip, and the picture then draws it faithfully. The intercept is the point where x = 0. Here it is (0, 1). The line crosses the horizontal axis where y = 0. Find that by solving 2x + 1 = 0. Do not read it off the table.",
      ],
    },
    {
      heading: "Horizontal and vertical lines fix one coordinate",
      paragraphs: [
        "A line whose equation contains only y fixes the height. Every point on y = 3 has y = 3, whatever its x. So (0, 3), (2, 3) and (-1, 3) are all on it. The line runs horizontally. A line whose equation contains only x fixes the horizontal position. Every point on x = -2 has x = -2. So (-2, 0), (-2, 3) and (-2, -1) are on it. The line runs vertically. The equation's letter tells you which coordinate is pinned. The pinned coordinate decides the direction. A pinned y means a horizontal line. A pinned x means a vertical line.",
        "This is also why the axes have those equations. The horizontal axis is y = 0. The vertical axis is x = 0. They are not two more lines to memorise. The axes are the lines where one coordinate is always zero. A line such as y = 2x passes through the origin. Substituting x = 0 gives y = 0. A line such as y = 2x + 1 does not. Its intercept is 1. Reading an intercept off a graph is a substitution in disguise. Checking it that way protects you from a mislabelled axis. It also protects you from an uneven scale.",
      ],
    },
    {
      heading: "A crossing is a pair that satisfies both rules",
      paragraphs: [
        "Where two lines cross, the same point lies on both. So its coordinates satisfy both equations at once. Suppose y = x + 3 and y = 2x + 1 meet. Then at the crossing x + 3 = 2x + 1. That gives x = 2, and then y = 5. The point (2, 5) satisfies the first rule, because 5 = 2 + 3. It satisfies the second, because 5 = 2(2) + 1. That is what solving a pair of simultaneous equations means. The graph is a picture of the answer. It is not a different method.",
        "A graph is only as honest as its axes. Suppose the horizontal and vertical scales differ. Then a line with gradient 1 can look steeper than a line with gradient 2. Angles read off the picture are not trustworthy. Coordinates read against the labels still are. Always name the axes. Check the scale before you describe a shape. The arithmetic test settles a claim about a point, a line or a crossing. Substitute and compare. That works whatever the picture appears to show.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "Each coordinate pair is a journey: the first number moves horizontally and the second vertically, with signs showing direction. The diagram shows (3, −2) is three right and two down, while (−3, 2) is three left and two up.",
      notation:
        "(3, -2) = 3 right, 2 down   ·   (-3, 2) = 3 left, 2 up   ·   (0, -4) = no horizontal move, 4 down",
      caption:
        "Swapping the numbers swaps the journey. (3, -2) is bottom-right and (-3, 2) is top-left. A zero means no movement along that axis. That is why (0, -4) sits on the vertical axis, not in a quadrant.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the horizontal input, with no unit; y is the vertical output, with no unit. The rule says y = 2x + 1, so x = 2 gives y = 5, not 4.",
      notation:
        "y = 2x + 1   ·   x = -1, 0, 1, 2   ·   y = -1, 1, 3, 5   ·   test (2, 4): 2(2) + 1 = 5, not 4",
      caption:
        "The point (2, 5) is on the line. The rule produces 5 from x = 2. (2, 4) is one unit below it and fails the same test. The intercept (0, 1) is the row of the table where x = 0.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x is the horizontal coordinate (no unit); y is the vertical coordinate (no unit). The equations say y = 3 is a horizontal line and x = −2 is a vertical line, so they meet at (−2, 3).",
      notation:
        "y = 3: (0, 3), (2, 3), (-1, 3)   ·   x = -2: (-2, 0), (-2, 3), (-2, -1)   ·   intersection (-2, 3)",
      caption:
        "Every point on y = 3 has height 3, whatever its x. That makes a horizontal line. Every point on x = -2 has x = -2, whatever its height. They meet once, at (-2, 3). That is the one pair that satisfies both.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Plot A(3, -2), B(-3, 2) and C(0, -4) on one grid. Describe the journey to each point. Name where each one lies.",
      steps: [
        {
          move: "For A(3, -2), move 3 right from the origin. Then move 2 down. A is in the bottom-right quadrant.",
          why:
            "The first number is horizontal and the second is vertical. The minus on the 2 sends the vertical move down. It does not send it left.",
        },
        {
          move: "For B(-3, 2), move 3 left and then 2 up. B is in the top-left quadrant.",
          why:
            "The minus belongs to the x coordinate. So it reverses the horizontal move only. B is not A with the signs changed.",
        },
        {
          move: "For C(0, -4), make no horizontal move. Go 4 down. C lies on the vertical axis, not in a quadrant.",
          why:
            "A zero coordinate means the point never leaves that axis. C is on the y-axis because x = 0. It would be on the x-axis only if its y were 0.",
        },
        {
          move: "Check the order. A is (3, -2), not (-2, 3). Reading the pair backwards would put A in the top-left, where B is.",
          why:
            "Reversing the pair is not a small slip. It moves the point to a different quadrant. Say the journey aloud as your check: 'three right, two down'.",
        },
      ],
      answer:
        "A is 3 right and 2 down, in the bottom-right. B is 3 left and 2 up, in the top-left. C is 4 down, on the vertical axis.",
    },
    {
      id: "w2",
      prompt:
        "Complete a table for y = 2x - 1. Use x = -1, 0, 1 and 2. Plot the points and join them. Then decide whether (3, 4) lies on the line.",
      steps: [
        {
          move: "Substitute each x. 2(-1) - 1 = -3. 2(0) - 1 = -1. 2(1) - 1 = 1. 2(2) - 1 = 3.",
          why:
            "The table is the rule applied four times. Handle the negative x first. Doubling -1 gives -2, not +2, and that keeps the first row right.",
        },
        {
          move: "The pairs are (-1, -3), (0, -1), (1, 1) and (2, 3). Plot them. Join them with a straight line.",
          why:
            "Each pair is (x, y), in that order. The points are collinear because each step of 1 in x adds 2 to y. A wobble would mean a row is wrong.",
        },
        {
          move: "The line crosses the vertical axis at (0, -1). That is the value of y when x = 0.",
          why:
            "The intercept is a table entry, not a separate fact. The equation and the table should give the same point.",
        },
        {
          move: "Test (3, 4). Substitute x = 3 into the rule: 2(3) - 1 = 5. The point's y is 4. So (3, 4) is not on the line. (3, 5) is.",
          why:
            "A point belongs only when both coordinates satisfy the equation. Substitution is the test. A graph read by eye can easily be one square out.",
        },
      ],
      answer:
        "Table: -3, -1, 1, 3 for x = -1, 0, 1, 2. Intercept (0, -1). (3, 4) is not on the line. The rule gives 5 at x = 3.",
    },
    {
      id: "w3",
      prompt:
        "On one grid, describe the lines y = 3 and x = -2. Give the point where they meet.",
      steps: [
        {
          move: "y = 3 fixes the height at 3. Points such as (0, 3), (2, 3) and (-1, 3) all satisfy it. So the line is horizontal.",
          why:
            "The equation contains only y, so x is free. A free horizontal coordinate with a fixed height gives a left-to-right line.",
        },
        {
          move: "x = -2 fixes the horizontal position at -2. Points such as (-2, 0), (-2, 3) and (-2, -1) all satisfy it. So the line is vertical.",
          why:
            "Here y is free and x is pinned. The letter in the equation is the coordinate that cannot change. That is what decides the direction.",
        },
        {
          move: "The crossing must satisfy both. Its x is -2 and its y is 3. So it is (-2, 3).",
          why:
            "A point on both lines must obey both equations at once. Read the crossing off the picture. Then check it by substitution. Both routes give the same answer.",
        },
      ],
      answer: "y = 3 is horizontal at height 3. x = -2 is vertical at -2. They meet at (-2, 3).",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief:
        "(2, 5) and (5, 2) name the same point. Both use the numbers 2 and 5.",
      whyItFails:
        "The order is the address. (2, 5) is two right and five up. (5, 2) is five right and two up. Swapping the pair reflects the point in the line y = x. So the two points are different places, unless the numbers are equal. Every later read of a gradient or an intersection inherits the error.",
      correction:
        "Say the journey aloud before you plot: 'two right, five up'. Write x before y every time. On a map, use easting before northing. If a point looks wrong, check its order first. Then check the arithmetic.",
      contrast: {
        wrong: "(2, 5) and (5, 2) are the same place",
        right: "(2, 5) is 2 right and 5 up; (5, 2) is 5 right and 2 up",
      },
    },
    {
      id: "m2",
      belief: "(0, 3) lies on the x-axis, because the first coordinate is 0.",
      whyItFails:
        "A zero x means no horizontal movement. So the point never leaves the vertical axis. It is 3 up, on the y-axis. The x-axis is the set of points with y = 0, such as (4, 0). It is not the set of points with x = 0.",
      correction:
        "Ask which coordinate is fixed at zero. Then name the other axis. The vertical axis is x = 0. The horizontal axis is y = 0. Plot the point and look at the axis it sits on. Do not reason from the number's position in the pair.",
      contrast: {
        wrong: "(0, 3) is on the x-axis",
        right: "(0, 3) is on the y-axis; (3, 0) is on the x-axis",
      },
    },
    {
      id: "m3",
      belief: "y = 3 is a vertical line, because the equation starts with y.",
      whyItFails:
        "The equation fixes y, which is the height, for every point. x is free. A fixed height with a free horizontal position draws a horizontal line. The line x = 3 does the opposite. It fixes the horizontal position, so that line is vertical.",
      correction:
        "Pick two points that satisfy the equation. If they share a y and differ in x, the line is horizontal. If they share an x and differ in y, it is vertical. The letter present is the coordinate pinned. The pinned coordinate decides the direction.",
      contrast: {
        wrong: "y = 3 is vertical",
        right: "y = 3 is horizontal at height 3; x = 3 is vertical at 3",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A point is 4 places left and 3 places down from the origin. Write its coordinates and name the quadrant it lies in.",
      hint:
        "Left is the negative horizontal direction and down is the negative vertical direction. Write the horizontal move first.",
      answer:
        "The point is (-4, -3). Both coordinates are negative, so it lies in the bottom-left quadrant, the third quadrant.",
      feedback: {
        correct:
          "You kept the horizontal move first and gave both negatives their direction, rather than treating the signs as decoration.",
        incorrect:
          "Left makes the x negative and down makes the y negative, so the pair is (-4, -3) in that order. Writing (-3, -4) would be 3 left and 4 down, a different point.",
      },
    },
    {
      id: "p2",
      prompt:
        "Complete the table of values for x = 0, 1 and 2. Use y = 3x - 2. Then decide whether (2, 5) lies on the line.",
      hint:
        "Substitute each x into the rule. For the last part, compare the y the rule produces with the y in the pair, not just the x.",
      answer:
        "The table is y = -2, 1 and 4 for x = 0, 1 and 2. At x = 2 the rule gives 3(2) - 2 = 4, but the point has y = 5, so (2, 5) is not on the line; (2, 4) is.",
      feedback: {
        correct:
          "You used the rule to generate the table and used it again to test the point, which is the same operation in two directions.",
        incorrect:
          "The rule gives 4 when x = 2, not 5, so (2, 5) is one unit above the line. A point is on the line only when the rule produces its y from its x.",
      },
    },
    {
      id: "p3",
      prompt: "Describe the lines y = -1 and x = 4. Give the point where they meet.",
      hint:
        "Ask which coordinate each equation fixes. A fixed y gives a horizontal line; a fixed x gives a vertical line.",
      answer:
        "y = -1 is horizontal at height -1; x = 4 is vertical at 4. They meet at (4, -1), the one pair whose x is 4 and whose y is -1.",
      feedback: {
        correct:
          "You named the direction from the coordinate each equation fixes, then combined the two fixed values to find the crossing.",
        incorrect:
          "y = -1 fixes the height, so it is horizontal; x = 4 fixes the horizontal position, so it is vertical. The crossing is (4, -1), not (-1, 4).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "constructed-response",
      prompt:
        "A point P is 2 places left and 5 places up from the origin. Write P's coordinates. Name its quadrant. Say why (2, 5) is a different point. A learner says (0, 3) lies on the x-axis. Correct them. Test (4, 7) by substitution in y = 2x - 1.",
      modelAnswer:
        "P is (-2, 5), in the top-left quadrant. (2, 5) is 2 right and 5 up. (-2, 5) is 2 left and 5 up. The sign of the x coordinate moves the point across the vertical axis. So the two are different places. (0, 3) has no horizontal movement. So it lies on the y-axis, three up. A point on the x-axis has y = 0, such as (3, 0). Now test (4, 7). Substitute x = 4 into y = 2x - 1: 2(4) - 1 = 7. That equals the point's y. So (4, 7) does lie on the line. The substitution checks both coordinates at once. Reading it off a graph could be one square out.",
      marking: [
        "Writes P as (-2, 5) and names the top-left, second quadrant.",
        "Explains that the sign of the x coordinate, not merely the size, distinguishes (2, 5) from (-2, 5).",
        "Corrects (0, 3) to the y-axis and gives an example of a point on the x-axis with y = 0.",
        "Substitutes x = 4 into the rule, obtains 7, and concludes that (4, 7) is on the line.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt: "A point is 3 places right and 4 places down from the origin. Write its coordinates.",
      modelAnswer: "(3, -4)",
      marking: [
        "Writes the horizontal move first: 3.",
        "Uses a negative for the downward move: -4, giving (3, -4).",
      ],
      check: { accepted: ["(3, -4)", "(3,-4)", "3, -4", "3,-4"] },
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Where does the line x = -2 cross the x-axis? Give the coordinates of the crossing.",
      modelAnswer: "(-2, 0)",
      marking: [
        "Uses x = -2 for the vertical line.",
        "Sets y = 0 on the x-axis, giving (-2, 0).",
      ],
      check: { accepted: ["(-2, 0)", "(-2,0)", "-2, 0", "-2,0"] },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "A table gives y = 2x − 1. The x values are −1, 0, 1 and 2. Complete the table. Plot the points and join them. Read the value of y when x = 1.5. Explain why the point (2, 3) lies on the line.",
      modelAnswer:
        "The y-values are −3, −1, 1 and 3. Plotted and joined, they form a straight line. At x = 1.5 the line sits halfway. It is between y = 1 and y = 3. So y = 2. The point (2, 3) lies on the line. Substituting x = 2 gives 2 × 2 − 1 = 3. That matches its y-coordinate.",
      marking: [
        "Completes the table with −3, −1, 1 and 3.",
        "Plots and joins the points, and reads y = 2 at x = 1.5.",
        "Substitutes x = 2 into y = 2x − 1 and shows the result is 3, so (2, 3) belongs.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A walking app shows two straight paths across a park: path A is y = x + 3 and path B is y = 2x + 1. Two checkpoints are marked at (-2, 1) and (2, 5). Show that both checkpoints lie on path A. Decide which one also lies on path B. Find where the paths cross without drawing them. Explain what the crossing means. Say why a picture could mislead about steepness.",
      whyItTransfers:
        "The lesson plots a table, tests one point against one rule, and reads one crossing. Here the learner must test two points against two rules, use the shared point as the crossing, solve the pair algebraically without a grid, and then reason about what a shared solution means and what a distorted scale can and cannot show. The arithmetic is familiar; the decision about which facts are being compared is new.",
      answer:
        "For path A, (-2, 1) gives -2 + 3 = 1 and (2, 5) gives 2 + 3 = 5, so both checkpoints lie on it. For path B, (-2, 1) gives 2(-2) + 1 = -3, not 1, so it is not on B; (2, 5) gives 2(2) + 1 = 5, so it is. The crossing is the point satisfying both rules: x + 3 = 2x + 1, so x = 2 and then y = 5, which is (2, 5), the checkpoint both paths share. That crossing is the solution of the pair of equations: it is the one pair of values that makes both statements true at once. Comparing steepness by eye is unreliable when the axes have different scales, because equal steps on the two axes are then different distances on the page; coordinates read against the labels remain correct, but the apparent angle does not.",
      marking: [
        "Substitutes both checkpoints into y = x + 3 and shows that both satisfy it.",
        "Tests both checkpoints in y = 2x + 1 and identifies (2, 5) as the one on both paths.",
        "Solves x + 3 = 2x + 1 to obtain x = 2, then y = 5, and names (2, 5) as the crossing.",
        "Explains that the crossing is the pair satisfying both equations, and that unequal axis scales make visual steepness an unreliable comparison.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Write the coordinates of the point 5 places left and 2 places up from the origin.",
      answer: "(-5, 2): the horizontal move is negative and comes first, the vertical move is positive and comes second.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Decide whether (3, 8) lies on the line y = 3x - 1, showing the substitution.",
      answer:
        "Substituting x = 3 gives 3(3) - 1 = 8, which equals the point's y, so (3, 8) is on the line.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Describe the lines y = -2 and x = 4, and give the point where they meet.",
      answer:
        "y = -2 fixes the height, so it is horizontal at -2; x = 4 fixes the horizontal position, so it is vertical at 4. They meet at (4, -2).",
      when: "month-later",
    },
  ],

  summary: [
    "A pair is (x, y). Move horizontally first, then vertically. The order is the address, and swapping the numbers moves the point.",
    "A zero coordinate means no movement along that axis. The vertical axis is x = 0. The horizontal axis is y = 0.",
    "An equation is a rule for which points belong. Build a table to plot the line. Substitute to decide whether a given point is on it.",
    "A fixed y gives a horizontal line. A fixed x gives a vertical line. The pinned coordinate decides the direction.",
    "Where two lines cross, the coordinates satisfy both equations at once. That is what solving them simultaneously means.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every point is described as a direction and a distance in words as well as a pair of numbers, and every table is written as a list of (x, y) pairs in order, so no answer depends on seeing the grid.",
    },
    {
      need: "low-vision",
      alternative:
        "Coordinates and equations are set in the reading text at the learner's chosen size. The drawing in the plan is described by its caption, and this lesson's answers name the point in words as well as symbols.",
    },
    {
      need: "dyslexia",
      alternative:
        "The horizontal move is always stated before the vertical one, and the rule is applied in four short numbered steps rather than a dense table, so a reader can track one operation at a time.",
    },
    {
      need: "colour-vision",
      alternative:
        "Quadrants and lines are named by their coordinates and by direction words — top-left, horizontal at height 3 — never by colour. Nothing in the lesson asks the learner to distinguish lines by hue.",
    },
    {
      need: "motor",
      alternative:
        "All practice and assessment answers are typed. No dragging points, drawing lines or clicking a grid is required to demonstrate the method.",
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
        "All explanations, examples, practice, assessments and the two-path park transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for algebra and graphs.",
      reproduction: "none",
    },
  ],

  authors: [
    {
      author: "OpenMind curriculum team",
      role: "instructional author",
      authoredAt: "2026-11-09",
      method: "ai-assisted-then-edited",
    },
  ],

  reviews: [],
  learnerTesting: [],
  translations: [],
};
