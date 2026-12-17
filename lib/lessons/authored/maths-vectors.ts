import type { AuthoredLesson } from "../../lesson-contract";

// A VECTOR IS A DISPLACEMENT, NOT A POSITION AND NOT A LENGTH.
//
// The errors in this topic cluster around three category mistakes: adding
// magnitudes instead of components, treating a vector as tied to one starting
// point, and calling any two arrows "parallel" without checking a common scale
// factor. The lesson therefore separates the displacement from the coordinates
// of its endpoints, makes the order of a subtraction visible, and tests
// parallelism by solving for one scalar rather than by comparing slopes.
// Vector proof is kept concrete: a midpoint result is first calculated from
// coordinates, then explained as half the corresponding side vector.
export const MATHS_VECTORS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "vectors",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, geometry and measures: vector notation, addition and subtraction of vectors, scalar multiplication, parallel vectors and vector proof",
    level: "GCSE Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. Vector proof, including the midpoint result, is Higher-tier content; this is not a Foundation route. All explanations, examples, practice, assessment and the transfer proof are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Represent a displacement as a column vector and distinguish a vector from the coordinates of a point.",
      evidence:
        "The learner writes the displacement from (1, 2) to (4, 0) as (3, −2), and explains why the same vector can be drawn starting at any point.",
    },
    {
      statement:
        "Add and subtract vectors component by component, including a journey with more than two legs.",
      evidence:
        "The learner combines (3, −2) and (−1, 4) to obtain (2, 2), and finds the reverse journey as (−2, −2).",
    },
    {
      statement:
        "Multiply a vector by a scalar and use a common scale factor to decide whether two vectors are parallel.",
      evidence:
        "The learner shows that (6, −9) and (−4, 6) are both scalar multiples of (2, −3), with factors 3 and −2, and states that they are parallel but not equal.",
    },
    {
      statement:
        "Use vector arithmetic to prove a simple geometric fact, including a midpoint result.",
      evidence:
        "The learner shows that the vector joining the midpoints of two sides of a triangle is half the third side vector, and therefore parallel to it.",
    },
    {
      statement:
        "Interpret a resultant and explain why adding magnitudes is not the same as adding vectors.",
      evidence:
        "The learner explains that two displacements of equal length can produce a zero resultant when they point in opposite directions, so their magnitudes alone do not determine the sum.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates"],
    check: [
      {
        id: "d1",
        question: "Plot the points A(1, 2) and B(4, 0).",
        answer:
          "A is 1 right and 2 up from the origin; B is 4 right and on the x-axis. The first coordinate is horizontal and the second is vertical.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "How do you find the horizontal change from A(1, 2) to B(4, 0)?",
        answer:
          "Subtract the starting x-coordinate from the finishing x-coordinate: 4 − 1 = 3. The change is positive, so the movement is to the right.",
        targets: ["coordinates"],
      },
      {
        id: "d3",
        question: "How do you find the vertical change from A(1, 2) to B(4, 0)?",
        answer:
          "Subtract the starting y-coordinate from the finishing y-coordinate: 0 − 2 = −2. The change is negative, so the movement is downwards.",
        targets: ["coordinates"],
      },
      {
        id: "d4",
        question: "What is the midpoint of the segment joining (0, 0) and (4, 2)?",
        answer:
          "Average each coordinate: ((0 + 4)/2, (0 + 2)/2) = (2, 1). The midpoint is halfway along in both the horizontal and vertical directions.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "A delivery drone leaves a depot. It flies 3 km east and 2 km south, then 1 km west and 4 km north. Where is it now? The two legs become one displacement: 2 km east and 2 km north. The drone flew further than that straight line. The single arrow with the same effect is the resultant. The journey and the resultant are not the same thing.",
    why:
      "Vectors describe size and direction together. Forces, velocities and displacements are vectors. Computer graphics moves objects with them. Vectors also turn geometry into algebra. You can show two sides are parallel without measuring them. You can prove a midpoint result in one line. The same part rules work in three dimensions.",
  },

  explanation: [
    {
      heading: "A vector is a change, not a place",
      paragraphs: [
        "A vector records a change. It says how far to move across and how far to move up. The top number is the horizontal part. The bottom number is the vertical part. So (3, −2) means 3 right and 2 down. Right and up are positive. Left and down are negative.",
        "The point (3, −2) is a position. The vector (3, −2) is a change of place. The point sits at the origin. The vector can start anywhere. The arrow from (1, 1) to (4, −1) has parts (3, −2). So does the arrow from (5, 5) to (8, 3). They are the same vector in two places.",
        "A question with two points uses one rule. The vector from A to B is B − A. The reverse, BA, is A − B, which is −AB. The two arrows have the same length and opposite directions. They are not the same vector.",
      ],
    },
    {
      heading: "Adding vectors: place them tip to tail",
      paragraphs: [
        "Add vectors part by part. Add the horizontal parts to each other. Then add the vertical parts. With a = (3, −2) and b = (−1, 4), a + b = (2, 2). Draw a first. Start b where a ends. The resultant runs from the start to the finish.",
        "The order of addition does not matter. a + b = b + a. The two vectors form a parallelogram. Both orders give the same diagonal. Two forces acting together add in the same way. The parts give the same answer as the drawing.",
        "The zero vector (0, 0) means no displacement. Adding it changes nothing. A journey back to the start has a zero resultant. Its distance is still not zero. Distance adds the lengths of the legs. Displacement adds the vectors.",
      ],
    },
    {
      heading: "Subtracting vectors: add the negative",
      paragraphs: [
        "Subtraction means adding the opposite. a − b = a + (−b). The opposite vector has both signs flipped. It points the other way. If b = (4, 1), then −b = (−4, −1).",
        "The vector from A to B is B − A. Take A(−2, 5) and B(4, 1). Then AB = (6, −4). Check by adding it to A. You get (4, 1), which is B. The reverse vector BA is (−6, 4). It is −AB.",
        "The finishing point comes first in the subtraction. Write the rule as end minus start. That keeps the order fixed. A quick check adds the result back to the start. It must give the finish.",
      ],
    },
    {
      heading: "Scalar multiples stretch, shrink or reverse",
      paragraphs: [
        "A scalar multiplies both parts. If a = (−2, 1), then 3a = (−6, 3). And −2a = (4, −2). A scalar above 1 stretches the vector. A scalar between 0 and 1 shrinks it. A negative scalar also reverses the arrow.",
        "Two vectors are parallel when one is a scalar multiple of the other. (6, −9) = 3(2, −3). And (−4, 6) = −2(2, −3). Both are parallel to (2, −3). They are not equal to each other. The first points the same way as (2, −3). The second points the opposite way.",
        "Test parallelism with one number k. It must work in both parts. For (4, −6) and (2, −3), k = 2 in both parts. So they are parallel. For (4, 6) and (2, −3), the parts give k = 2 and k = −2. No single k works, so they are not parallel.",
      ],
    },
    {
      heading: "Resultants and reverse journeys",
      paragraphs: [
        "A resultant replaces a sequence of legs. Add the legs in order. A drone that moves (3, −2), then (−1, 4), then (2, 1) ends at (4, 3). The resultant records the net change. It does not record the route.",
        "The reverse journey is the negative. An outward resultant of (4, 3) is undone by (−4, −3). The two add to (0, 0). This is the vector form of back to the start.",
        "Forces and velocities use the same rule. Add their vectors to get the resultant. A zero resultant means the forces balance. That is not the same as equal sizes. Two equal forces at right angles do not balance.",
      ],
    },
    {
      heading: "Vector proof: let the algebra do the geometry",
      paragraphs: [
        "Vector proof replaces measurement with calculation. For parallel segments, show one vector is a scalar multiple of the other. For equal segments, show their vectors are equal. For a midpoint, show its vector is half the side vector.",
        "Here is the midpoint proof. In triangle OAB, M is the midpoint of OA and N of OB. So OM = ½OA and ON = ½OB. Then MN = ON − OM = ½OB − ½OA = ½(OB − OA) = ½AB. So MN is parallel to AB and half as long.",
        "A proof names each vector and each rule. It looks half as long is not a proof. Each step above follows from a definition or a vector law. The same chain proves collinearity. Points P, Q and R are collinear when PQ is a scalar multiple of PR.",
      ],
    },
    {
      heading: "How to check a vector answer",
      paragraphs: [
        "Check the parts one at a time. For an addition, each part of the result is the sum of that part. For a subtraction, add the result back to recover the first vector. For a scalar multiple, divide each part by the scalar.",
        "Check the picture. A resultant should point where the arrows point. A reverse vector should point the other way. A parallel pair should have parts in the same ratio, signs included. A much longer sum suggests you added lengths, not parts.",
        "Check the notation. A vector can be a column, a bold letter or an arrow. A point uses brackets and is not a vector. AB with an arrow is a vector. AB without one is a length. This keeps a change apart from a place.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A and B are points on the grid (no unit); the pair (3, −2) means three right and two down. The diagram shows the vector from A(1, 2) to B(4, 0) is AB = (3, −2).",
      notation:
        "(3, −2) means 3 right and 2 down   ·   from A(1, 2) to B(4, 0): AB = (3, −2)",
      caption:
        "The top part is the horizontal change. The bottom part is the vertical change. Two arrows with the same parts are the same vector, wherever they are drawn. Position does not change the vector.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "a is the vector (3, −2) with no unit; b is the vector (−1, 4) with no unit. The rule says a + b adds matching parts: (3 + (−1), −2 + 4) = (2, 2).",
      notation:
        "a = (3, −2), b = (−1, 4)   ·   a + b = (3 + (−1), −2 + 4) = (2, 2)",
      caption:
        "Addition is commutative, so a + b = b + a. The two orders trace different sides of one parallelogram. Both finish on the same diagonal, which is the resultant. The parts give the same answer as the drawing.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "A and B are points on the grid (no unit); AB means the vector from A to B. The calculation shows B − A gives (6, −4), and reversing the arrow gives BA = −AB = (−6, 4).",
      notation:
        "A(−2, 5), B(4, 1)   ·   AB = B − A = (6, −4)   ·   BA = −AB = (−6, 4)",
      caption:
        "Add the result back to the start as a check on the working. With A(−2, 5), adding (6, −4) gives (4, 1), which is B. Reversing the arrow flips both signs, so BA is (−6, 4).",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "A scalar multiple stretches or reverses a vector by multiplying both parts. The calculation shows 3(−2, 1) = (−6, 3), −2(4, −3) = (−8, 6), and (6, −9) = 3(2, −3).",
      notation:
        "3(−2, 1) = (−6, 3)   ·   −2(4, −3) = (−8, 6)   ·   (6, −9) = 3(2, −3)",
      caption:
        "A positive scalar keeps the direction and changes the length. A negative scalar also reverses the arrow. Both cases count as parallel, because one vector is still a multiple of the other.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body:
        "A, B and C are points on the grid (no unit); AC is the direct vector from A to C. The rule says adding the moves A to B and B to C gives (4, −1) + (−2, 3) = (2, 2), so the direct move AC = (2, 2).",
      notation:
        "A(1, 2) → B(5, 1) by (4, −1) → C(3, 4) by (−2, 3)   ·   AC = (4, −1) + (−2, 3) = (2, 2)",
      caption:
        "The route through B and the direct move share both ends. Their parts agree, so the resultant is (2, 2). The reverse C to A is (−2, −2), which undoes the journey.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "Add the vectors a = (3, −2) and b = (−1, 4). Draw the tip-to-tail journey and state the resultant.",
      steps: [
        {
          move:
            "Add the horizontal parts: 3 + (−1) = 2. The resultant moves 2 right.",
          why:
            "The two horizontal changes act on their own. A move right and a move left partly cancel.",
        },
        {
          move:
            "Add the vertical parts: −2 + 4 = 2. The resultant moves 2 up.",
          why:
            "The vertical changes combine on the vertical axis. The signs carry the direction.",
        },
        {
          move:
            "The resultant is a + b = (2, 2). Draw a from any point. Draw b from the end of a. The resultant joins the start to the finish.",
          why:
            "The parts and the drawing add the same two changes. One vector has the same effect as the two legs.",
        },
        {
          move:
            "Check with the other order: b + a = (−1 + 3, 4 + (−2)) = (2, 2). The answer matches.",
          why:
            "Both orders trace two sides of one parallelogram. They share the same diagonal. A mismatch would mean a part was wrong.",
        },
      ],
      answer: "a + b = (2, 2)",
    },
    {
      id: "w2",
      prompt:
        "A(−2, 5) and B(4, 1) are two points. Find the vector AB and the vector BA.",
      steps: [
        {
          move:
            "Use AB = B − A. Subtract the start from the finish: (4 − (−2), 1 − 5).",
          why:
            "The vector records the change from A to B. B is the end and A is the start. The other order gives the opposite arrow.",
        },
        {
          move:
            "Work out the parts: 4 − (−2) = 6 and 1 − 5 = −4. So AB = (6, −4).",
          why:
            "Subtracting a negative is addition. The move is 6 right and 4 down.",
        },
        {
          move:
            "For BA, reverse the order: A − B = (−2 − 4, 5 − 1) = (−6, 4).",
          why:
            "BA is the same journey the other way. Each part changes sign, so BA = −AB.",
        },
        {
          move:
            "Check by adding AB to A: (−2 + 6, 5 + (−4)) = (4, 1) = B. So AB = (6, −4) and BA = (−6, 4).",
          why:
            "Adding a displacement to its start must give the finish. This catches a sign error that an arrow may hide.",
        },
      ],
      answer: "AB = (6, −4) and BA = (−6, 4)",
    },
    {
      id: "w3",
      prompt:
        "Let a = (−2, 1) and b = (4, −3). Find 3a and −2b, and state whether 3a and −2b are parallel.",
      steps: [
        {
          move:
            "Multiply each part of a by 3: 3a = (3 × (−2), 3 × 1) = (−6, 3).",
          why:
            "The scalar multiplies both parts. One part alone would change the direction, not just the length.",
        },
        {
          move:
            "Multiply each part of b by −2: −2b = (−2 × 4, −2 × (−3)) = (−8, 6).",
          why:
            "The negative sign reverses the arrow. The 2 doubles its length. Both parts get the same factor.",
        },
        {
          move:
            "Test for one shared scalar. For 3a = (−6, 3), 3 ÷ (−6) = −1/2. For −2b = (−8, 6), 6 ÷ (−8) = −3/4.",
          why:
            "Parallel vectors have parts in proportion. Comparing one part with the other is a quick test. It needs a non-zero horizontal part.",
        },
        {
          move:
            "The ratios −1/2 and −3/4 differ, so the two vectors are not parallel. They both lean up and left, at different slopes.",
          why:
            "A shared general direction is not enough. The parts must share one scale factor. Signs alone can look alike and still fail.",
        },
      ],
      answer: "3a = (−6, 3), −2b = (−8, 6); they are not parallel",
    },
    {
      id: "w4",
      prompt:
        "A point moves from A(1, 2) to B(5, 1) by the vector (4, −1), then from B to C(3, 4) by (−2, 3). Find the resultant AC and the reverse vector CA.",
      steps: [
        {
          move:
            "Add the two legs part by part: (4 + (−2), −1 + 3) = (2, 2).",
          why:
            "The resultant has the same net effect as the two legs. The middle point B drops out.",
        },
        {
          move:
            "Check with the endpoints: C − A = (3 − 1, 4 − 2) = (2, 2).",
          why:
            "The direct vector must equal the sum of the legs. Both routes agree, so the answer is right.",
        },
        {
          move:
            "Reverse it: CA = −AC = (−2, −2).",
          why:
            "The return journey undoes the outward one. AC plus CA gives (0, 0).",
        },
        {
          move:
            "So AC = (2, 2) and CA = (−2, −2). The drone ends 2 right and 2 up from its start.",
          why:
            "The answer is net displacement, not total distance. Long legs can give a short resultant. A full loop gives zero.",
        },
      ],
      answer: "AC = (2, 2), CA = (−2, −2)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "To add vectors, add their lengths and keep the direction of the larger one.",
      whyItFails:
        "Vectors carry direction as well as size. Their parts must be added, not their lengths. Two moves of length 5 can give a resultant from 0 to 10. The angle between them decides. Adding lengths ignores that angle.",
      correction:
        "Add the horizontal parts and the vertical parts. (3, 4) and (4, −3) give (7, 1). The length of (7, 1) is √50, not 10. A sketch shows the difference at once.",
      contrast: {
        wrong: "(3, 4) + (4, −3) has length 5 + 5 = 10",
        right: "(3, 4) + (4, −3) = (7, 1), whose length is √50, not 10",
      },
    },
    {
      id: "m2",
      belief: "The vector from A to B is A − B.",
      whyItFails:
        "The vector from A to B records the change from A to B. So it is B − A. A − B gives the arrow from B to A. The lengths match and the directions do not.",
      correction:
        "Use end minus start. For A(1, 2) and B(4, 0), AB = (4 − 1, 0 − 2) = (3, −2). Check by adding AB to A: (1 + 3, 2 − 2) = (4, 0) = B.",
      contrast: {
        wrong: "AB = A − B = (1 − 4, 2 − 0) = (−3, 2)",
        right: "AB = B − A = (4 − 1, 0 − 2) = (3, −2)",
      },
    },
    {
      id: "m3",
      belief: "Multiplying a vector by a scalar means multiplying only the top part.",
      whyItFails:
        "A scalar changes the whole displacement, across and up. Multiplying one part only tilts the vector. It no longer lies on the same line. For example, 3(2, 1) is (6, 3), not (6, 1).",
      correction:
        "Multiply every part by the scalar. To check, divide each part of the answer by the scalar. A part that does not return means the work is incomplete.",
      contrast: {
        wrong: "3(2, 1) = (6, 1)",
        right: "3(2, 1) = (6, 3)",
      },
    },
    {
      id: "m4",
      belief: "Parallel vectors must point in the same direction.",
      whyItFails:
        "Parallel lines never meet, and that includes lines that run opposite ways. A vector and its negative are parallel. One is the other times a negative scalar. They lie on the same line and point apart.",
      correction:
        "Find one scalar k with b = ka. Then the vectors are parallel. A positive k means the same way. A negative k means opposite ways. Both are parallel.",
      contrast: {
        wrong: "(2, 3) and (−4, −6) are not parallel because they point opposite ways",
        right: "(2, 3) and (−4, −6) are parallel: (−4, −6) = −2(2, 3)",
      },
    },
    {
      id: "m5",
      belief: "A vector's numbers depend on where the arrow starts.",
      whyItFails:
        "A vector records a change, not a place. The arrow from (1, 1) to (4, −1) has parts (3, −2). So does the arrow from (5, 5) to (8, 3). They are the same vector in two places. Only the endpoints differ.",
      correction:
        "Work out end minus start. Two arrows with the same part differences are the same vector. Sliding an arrow without turning or stretching it changes nothing.",
      contrast: {
        wrong: "The vector from (1, 1) to (4, −1) is (1, 1) because that is where it starts",
        right: "The vector is (4 − 1, −1 − 1) = (3, −2), wherever it is drawn",
      },
    },
    {
      id: "m6",
      belief: "If two vectors have proportional parts, they must be equal.",
      whyItFails:
        "Proportional parts show parallelism, not equality. (1, 1) and (2, 2) point the same way. Their lengths differ, so they are not equal. Equality needs both parts to match exactly.",
      correction:
        "Check equality part by part. If the parts differ but share a ratio, call them parallel. Give the scale factor. Only a factor of 1 makes them equal.",
      contrast: {
        wrong: "(1, 1) and (2, 2) are equal because they point the same way",
        right: "(2, 2) = 2(1, 1): parallel, but not equal",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Add the vectors (3, −2) and (1, 4).",
      hint: "Add the horizontal parts first. Then add the vertical parts.",
      answer: "(4, 2)",
      feedback: {
        correct:
          "(3 + 1, −2 + 4) = (4, 2). The resultant moves 4 right and 2 up.",
        incorrect:
          "Keep the parts apart. x = 3 + 1 = 4 and y = −2 + 4 = 2. The answer is (4, 2).",
      },
    },
    {
      id: "p2",
      prompt: "Subtract (4, 1) from (−2, 5).",
      hint: "Subtract part by part: (−2 − 4, 5 − 1).",
      answer: "(−6, 4)",
      feedback: {
        correct:
          "(−2 − 4, 5 − 1) = (−6, 4). This is the vector from (4, 1) to (−2, 5).",
        incorrect:
          "Subtract the second vector from the first. x = −2 − 4 = −6 and y = 5 − 1 = 4. The other order gives (6, −4).",
      },
    },
    {
      id: "p3",
      prompt: "Multiply the vector (2, −1) by the scalar 3.",
      hint: "Multiply both parts by 3.",
      answer: "(6, −3)",
      feedback: {
        correct:
          "3(2, −1) = (6, −3). The vector is three times as long and points the same way.",
        incorrect:
          "Multiply both parts: (3 × 2, 3 × (−1)) = (6, −3). One part alone gives (6, −1) and tilts the vector.",
      },
    },
    {
      id: "p4",
      prompt:
        "Find the scalar k such that (4, −6) = k(2, −3). What does this tell you about the two vectors?",
      hint: "Divide one part of (4, −6) by the matching part of (2, −3). Then check the other part.",
      answer: "k = 2; the vectors are parallel and point the same way",
      feedback: {
        correct:
          "4 ÷ 2 = 2 and −6 ÷ (−3) = 2, so k = 2. The vectors are parallel and (4, −6) is twice as long as (2, −3).",
        incorrect:
          "The same k must work in both parts: 4/2 = 2 and −6/(−3) = 2. So k = 2 and the vectors are parallel.",
      },
    },
    {
      id: "p5",
      prompt:
        "A point moves by (2, −3), then by (−1, 4). Find the resultant and the vector that reverses the whole journey.",
      hint: "Add the legs for the resultant; change both signs for the reverse.",
      answer: "resultant (1, 1); reverse (−1, −1)",
      feedback: {
        correct:
          "(2 − 1, −3 + 4) = (1, 1). The reverse journey is (−1, −1), which returns to the start.",
        incorrect:
          "Add part by part: (2 + (−1), −3 + 4) = (1, 1). The reverse is −(1, 1) = (−1, −1).",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Add the vectors (−2, 3) and (5, −4).",
      modelAnswer: "(3, −1)",
      marking: [
        "Adds the horizontal components: −2 + 5 = 3.",
        "Adds the vertical components: 3 + (−4) = −1.",
      ],
      check: {
        accepted: ["(3, −1)", "(3,-1)", "3, −1", "3, -1"],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A hiker walks 3 km east and 1 km south, then 1 km west and 4 km north. Find the resultant displacement. Explain why you cannot just add the distances walked.",
      modelAnswer:
        "The first leg is (3, −1) and the second is (−1, 4). Their resultant is (3 + (−1), −1 + 4) = (2, 3), so the hiker ends 2 km east and 3 km north of the start. The distances walked are 3 + 1 = 4 km and 1 + 4 = 5 km, a total of 9 km, but distance is a scalar and adds without direction. The displacement adds the component changes, so the northward and southward parts partially cancel. The resultant is not the sum of the distances; it is the single vector from the start to the finish.",
      marking: [
        "Writes the legs as vectors (3, −1) and (−1, 4).",
        "Adds the horizontal components to obtain 2.",
        "Adds the vertical components to obtain 3.",
        "States the resultant (2, 3) with its direction (2 km east, 3 km north).",
        "Distinguishes distance travelled (a scalar total of 9 km) from displacement (the resultant vector).",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt: "Multiply the vector (3, −2) by the scalar 2.",
      modelAnswer: "(6, −4)",
      marking: [
        "Multiplies the horizontal component: 2 × 3 = 6.",
        "Multiplies the vertical component: 2 × (−2) = −4.",
      ],
      check: {
        accepted: ["(6, −4)", "(6,-4)", "6, −4", "6, -4"],
      },
    },
    {
      id: "a4",
      kind: "constructed-response",
      prompt:
        "Are the vectors (6, −9) and (−4, 6) parallel? Justify your answer with multiples of one vector. State whether they point in the same direction.",
      modelAnswer:
        "Both vectors are multiples of (2, −3): (6, −9) = 3(2, −3) and (−4, 6) = −2(2, −3). Since each is a scalar multiple of the same vector, they are parallel. The scale factors 3 and −2 have opposite signs, so the vectors point in opposite directions. They are parallel but not equal, and their lengths are in the ratio 3 : 2.",
      marking: [
        "Finds a common direction vector, such as (2, −3).",
        "Shows (6, −9) = 3(2, −3).",
        "Shows (−4, 6) = −2(2, −3).",
        "Concludes that they are parallel because both are scalar multiples of the same vector.",
        "Distinguishes the opposite signs, so the vectors point in opposite directions rather than the same direction.",
      ],
    },
    {
      id: "a5",
      kind: "short-answer",
      prompt:
        "Find the vector from A(2, 3) to B(5, −2).",
      modelAnswer: "(3, −5)",
      marking: [
        "Subtracts the starting coordinates from the finishing coordinates: 5 − 2 = 3.",
        "Subtracts the vertical coordinates: −2 − 3 = −5.",
      ],
      check: {
        accepted: ["(3, −5)", "(3,-5)", "3, −5", "3, -5"],
      },
    },
    {
      id: "a6",
      kind: "constructed-response",
      prompt:
        "In any triangle OAB, M is the midpoint of OA and N is the midpoint of OB. Let OA = a and OB = b. Prove that MN is parallel to AB and half its length.",
      modelAnswer:
        "OM = ½a because M is the midpoint of OA, and ON = ½b because N is the midpoint of OB. Therefore MN = ON − OM = ½b − ½a = ½(b − a). But AB = OB − OA = b − a. So MN = ½AB. A scalar multiple of AB has the same direction (or the opposite direction for a negative scalar), so MN is parallel to AB, and its length is ½|AB|. The result uses only the midpoint definitions and the distributive law, so it holds for every triangle, not only one pair of coordinates.",
      marking: [
        "Writes OM = ½a and ON = ½b from the midpoint definitions.",
        "Forms MN = ON − OM rather than adding the position vectors.",
        "Simplifies to MN = ½(b − a) and identifies AB = b − a.",
        "Concludes MN = ½AB, so MN is parallel to AB and half its length.",
        "States that the argument is general because it uses a and b, not numerical coordinates.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "In triangle OAB, O is the origin, A is (4, 2) and B is (2, 6). M is the midpoint of OA and N is the midpoint of OB. Find MN and AB. Show that MN is parallel to AB and half its length. Explain why this holds for any triangle.",
      whyItTransfers:
        "The learner must calculate midpoints, form a vector between them, compare it with a side vector, and then move from a numerical example to a general argument. The final explanation tests whether the learner can use the distributive law with vectors rather than merely notice a pattern in one diagram.",
      answer:
        "M = ((0 + 4)/2, (0 + 2)/2) = (2, 1) and N = ((0 + 2)/2, (0 + 6)/2) = (1, 3). So MN = N − M = (1 − 2, 3 − 1) = (−1, 2). Also AB = B − A = (2 − 4, 6 − 2) = (−2, 4). Therefore MN = ½AB: the midpoint vector is half the side vector, so MN is parallel to AB and half as long. For any triangle, OM = ½OA and ON = ½OB, so MN = ON − OM = ½OB − ½OA = ½(OB − OA) = ½AB. The calculation uses only the midpoint definitions and the distributive rule, so it does not depend on the particular coordinates.",
      marking: [
        "Calculates M = (2, 1) and N = (1, 3).",
        "Forms MN = (−1, 2) by subtracting M from N.",
        "Forms AB = (−2, 4) by subtracting A from B.",
        "Shows MN = ½AB, not merely that the components look related.",
        "Concludes that MN is parallel to AB and half its length.",
        "Generalises using OM = ½OA and ON = ½OB to obtain MN = ½AB for any triangle.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Add (1, 2) and (−3, 5).",
      answer:
        "(1 + (−3), 2 + 5) = (−2, 7). The resultant moves 2 left and 7 up.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Subtract (2, −3) from (−4, 1).",
      answer:
        "(−4 − 2, 1 − (−3)) = (−6, 4). This is the vector from (2, −3) to (−4, 1).",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Multiply (3, −1) by −2.",
      answer:
        "−2(3, −1) = (−6, 2). The vector is twice as long and points in the opposite direction.",
      when: "week-later",
    },
    {
      id: "x4",
      prompt: "Find k such that (8, −4) = k(2, −1).",
      answer:
        "8 ÷ 2 = 4 and −4 ÷ (−1) = 4, so k = 4. The vectors are parallel and (8, −4) is four times as long.",
      when: "month-later",
    },
    {
      id: "x5",
      prompt:
        "A journey has legs (2, −1), (−1, 3) and (3, −2). Find the resultant and the reverse vector.",
      answer:
        "The resultant is (2 − 1 + 3, −1 + 3 − 2) = (4, 0). The reverse is (−4, 0), which returns to the start.",
      when: "month-later",
    },
  ],

  summary: [
    "A vector is a displacement with a horizontal component and a vertical component; it is not a point and not a length.",
    "The vector from A to B is B − A. Reversing the arrow changes both signs: BA = −AB.",
    "Add vectors component by component; tip to tail, the resultant runs from the start of the first to the end of the last.",
    "Subtract by adding the negative vector. A resultant of (0, 0) means the journey returns to its start, not that no distance was travelled.",
    "Multiplying by a scalar multiplies both components. A positive scalar keeps the direction; a negative scalar reverses it.",
    "Two vectors are parallel exactly when one is a scalar multiple of the other; the sign of the scalar distinguishes the same direction from the opposite direction.",
    "Vector proof replaces measurement with algebra: show a common scalar multiple for parallel lines, equal vectors for equal segments, or half a side vector for a midpoint.",
    "Check component sums, add a displacement back to its start, and test parallelism with one scalar in both components.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every vector is read as an ordered pair with its directions: “the vector three, negative two: three right, two down”. The rule is stated in words before it is used, so the column layout is not the only carrier of meaning.",
    },
    {
      need: "dyslexia",
      alternative:
        "Horizontal and vertical components are kept in the same order in every example. Direction words sit beside the signs, and subtraction is described as “end minus start” rather than relying on arrow notation alone.",
    },
    {
      need: "cognitive",
      alternative:
        "Each operation has one worked pattern: add components; subtract end minus start; multiply both components; test parallelism with one scalar. The same check — add the result back, or substitute into both components — is repeated.",
    },
    {
      need: "colour-vision",
      alternative:
        "Vectors are distinguished by labels and component values, not by colour. The tip-to-tail diagram is described in words, and the resultant is named by its endpoints.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no dragging of arrows is required. A learner may sketch the journey, but the component calculation provides a complete non-manipulative route.",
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
        "All teaching prose, examples, practice, assessment and the midpoint transfer proof are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for vector notation, vector arithmetic and vector proof.",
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
