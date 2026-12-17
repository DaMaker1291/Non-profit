import type { AuthoredLesson } from "../../lesson-contract";

// A CIRCLE THEOREM IS A RELATIONSHIP BETWEEN TWO ANGLES, AND THE ARC IS THE
// OBJECT THAT DECIDES WHICH RELATIONSHIP APPLIES.
//
// The lesson is deliberately text-first: the lesson-figure system has no circle
// drawing, and a generated circle that placed the points for the learner would
// remove the very act the theorem needs — mark the arc, identify the two angles
// that stand on it, and only then choose a rule. Each theorem is therefore
// presented with a precise construction in words, a statement in notation, and a
// worked calculation that names the theorem as its reason. The advanced circle
// theorems (alternate segment, intersecting chords, two tangents) are left to the
// later concept and are not assumed here.
export const MATHS_CIRCLE_THEOREMS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "circle-theorems",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, geometry and measures: circle theorems — angle at the centre, angle in a semicircle, angles in the same segment, cyclic quadrilaterals and the tangent–radius property",
    level: "Key Stage 4 to GCSE Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, constructions, examples, practice, assessment and the Ferris-wheel transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Identify the arc an angle stands on and distinguish angles on the same arc from angles on different arcs.",
      evidence:
        "Given a circle with several marked angles, the learner states which pairs subtend the same arc and explains why two angles on opposite sides of a chord are not automatically equal.",
    },
    {
      statement:
        "Apply the centre–circumference theorem and the angle-in-a-semicircle theorem with a stated reason.",
      evidence:
        "The learner finds a circumference angle of 65° from a centre angle of 130°, and proves that an angle in a semicircle is 90° by using a centre angle of 180°.",
    },
    {
      statement:
        "Apply the same-segment and cyclic-quadrilateral theorems, forming and solving an equation where the angles are given algebraically.",
      evidence:
        "The learner solves x + (2x + 30) = 180 for a cyclic quadrilateral and obtains opposite angles 50° and 130°, naming the theorem each time.",
    },
    {
      statement:
        "Use the tangent–radius property and the isosceles triangle formed by two radii to complete a multi-step angle calculation.",
      evidence:
        "Given a tangent at A, centre O and angle APO = 32°, the learner uses the right angle at A to obtain angle AOP = 58° and states why OA is perpendicular to PA.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["angles-lines"],
    check: [
      {
        id: "d1",
        question: "Two angles lie on a straight line and one is 115°. What is the other?",
        answer:
          "Angles on a straight line add to 180°, so the other angle is 180° − 115° = 65°.",
        targets: ["angles-lines"],
      },
      {
        id: "d2",
        question: "Two angles of a triangle are 48° and 67°. Find the third angle.",
        answer:
          "The angles of a triangle add to 180°, so the third is 180° − 48° − 67° = 65°.",
        targets: ["angles-lines"],
      },
      {
        id: "d3",
        question: "A triangle has two equal sides. What is true about the angles opposite them?",
        answer:
          "The base angles are equal. An isosceles triangle has two equal angles opposite its two equal sides.",
        targets: ["angles-lines"],
      },
    ],
  },

  introduction: {
    hook:
      "A circle has a chord AB. Put a point C on the far arc and join C to A and B. Move C along that arc. The angle ACB does not change. Put a point D on the other arc. Then angle ADB is different. It adds to ACB to make 180°. The chord and the arc decide which angles are linked. Circle theorems are not a list of shapes to spot. They are statements about the arc an angle stands on.",
    why:
      "Circle theorems turn a diagram that looks impossible into a short chain of reasons. A surveyor can find an angle from a curved boundary. A designer can prove that a joint is square. A learner can justify a step instead of guessing from the picture. The same four steps work every time. Mark the arc, name the theorem, calculate, then state the reason. An examiner rewards that habit. The advanced circle theorems build on it. So the first five facts must be secure before you meet them.",
  },

  explanation: [
    {
      heading: "The arc decides which angles are linked",
      paragraphs: [
        "An arc is a part of a circle. A chord is the straight line between the two ends of an arc. An angle subtends an arc when its arms pass through the ends of that arc. The angle at the centre has its vertex at O. An angle at the circumference has its vertex on the circle. Two angles can look alike and still stand on different arcs. So the first step is to mark the arc, not to pick a formula.",
        "A chord AB splits the circle into two arcs. They are the major and the minor arc, unless they are equal. A point on one arc sees the chord from one side. A point on the other arc sees it from the opposite side. Angles with vertices on the same arc are in the same segment. Angles with vertices on opposite arcs are in opposite segments. The same-segment theorem applies only to the first group.",
        "Use the word subtend with care. Angle AOB subtends arc AB at the centre. Angle ACB subtends the same arc, when C is on the other arc. A question can give two angles. If you cannot say which arc each subtends, stop and mark the ends. A theorem on the wrong arc gives a number that looks right. It is wrong.",
      ],
    },
    {
      heading: "The centre angle is twice the edge angle on the same arc",
      paragraphs: [
        "Take an arc AB and a point C on the rest of the circle. The angle at the centre, AOB, is twice the angle at the edge, ACB. So ∠AOB = 2∠ACB. The reason is a pair of isosceles triangles. Join C to O. OA, OB and OC are radii, so they are equal in length. The two base angles of each isosceles triangle are equal. Adding the two outside angles gives the centre angle as twice the angle at C.",
        "The theorem often runs one way only. The centre angle is given and the edge angle is wanted, so divide by two. If ∠AOB = 130°, then ∠ACB = 65°. It can also run the other way. If ∠ACB = 41°, the centre angle on the same arc is 82°. The result is an angle, so the unit stays degrees. The factor of two is not a unit change.",
        "The same-arc condition is the whole theorem. Take C and D on opposite arcs. Their angles do not both equal half the same centre angle. They add to 180° instead. A learner may use “centre is double” on the other arc. That is not a sum slip. It is the wrong arc.",
      ],
    },
    {
      heading: "A semicircle and a shared segment are two results",
      paragraphs: [
        "If AB is a diameter, the centre angle AOB is a straight angle of 180°. The centre–edge theorem then gives ∠ACB = 90°. This holds for any point C on the circle, other than A or B. This is the angle-in-a-semicircle theorem. The triangle need not be isosceles. The right angle is fixed. The other two angles can vary and still add to 90°.",
        "Angles in the same segment are equal. Take C and D on the same arc. Join both to the ends of chord AB. Then ∠ACB = ∠ADB. Each angle is half the same centre angle, so they match. This helps when a diagram gives one edge angle. It may ask for another on the same chord, from the same side.",
        "Angles in opposite segments add to 180°, and they are not equal. If C and D are on opposite arcs, the quadrilateral ACBD is cyclic. Its opposite angles at C and D add to 180°. This is the cyclic-quadrilateral theorem in another wording. The gap between “same segment” and “opposite segments” causes most wrong answers here.",
      ],
    },
    {
      heading: "A cyclic quadrilateral has opposite angles adding to 180°",
      paragraphs: [
        "A cyclic quadrilateral has four corners, all on one circle. Its opposite angles add to 180°. So ∠A + ∠C = 180° and ∠B + ∠D = 180°. For the proof, join two opposite corners to the centre. The two centre angles on the two arcs add to 360°. So the two edge angles add to 180°.",
        "The theorem covers both pairs of opposite angles. It is not just the pair that looks widest. If one angle is 110°, the angle opposite it is 70°. The other two angles form a second pair and must also add to 180°. So a full quadrilateral has two pairs that each add to 180°. That gives a strong check. Once three angles are known, the fourth is fixed.",
        "An angle written with x is still an angle. Opposite angles may be x and 2x + 30. Then the equation is x + (2x + 30) = 180. It is not x + 2x + 30 = 90. Solving gives 3x = 150, so x = 50. The angles are 50° and 130°. Put both back: 50 + 130 = 180. The reason is the cyclic-quadrilateral theorem, not the look of the shape.",
      ],
    },
    {
      heading: "A tangent meets the radius at a right angle",
      paragraphs: [
        "A tangent is a line that touches a circle at one point. That point is the point of contact. At that point, the radius to the contact point is perpendicular to the tangent. Let PA be a tangent at A, with centre O. Then OA ⟂ PA and ∠OAP = 90°. The right angle is at the contact point A, not at the outside point P.",
        "This right angle often makes a right triangle. In triangle OAP, the angle at A is 90°. If ∠APO = 32°, then ∠AOP = 180° − 90° − 32° = 58°. The working uses the triangle angle sum. But the reason the triangle is right-angled is the tangent–radius theorem. Both reasons belong in the written answer.",
        "A line from the centre to another point on the tangent is not usually perpendicular. Only the radius to the contact point is. The tangent also does not pass through the centre. If it did, it would cut the circle twice and be a secant. These points matter when a diagram shows several lines from an outside point.",
      ],
    },
    {
      heading: "Build a chain of reasons, not a chain of guesses",
      paragraphs: [
        "Most circle questions need more than one fact. A reliable routine works every time. Mark the arc or the contact point. Write the theorem that links the known and unknown angles. Put in the numbers. Solve. Then write the reason beside the answer. If the diagram has a radius and a tangent, look for the right angle. If it has a diameter, look for a right angle at the edge. If it has four points on a circle, look for a cyclic quadrilateral.",
        "A triangle with two radii is isosceles. If OA and OB are radii, then OA = OB. So the angles opposite them are equal. This is not a circle theorem in its own right. But it is often the bridge between a centre angle and an edge angle. It also explains the centre–edge proof. Two isosceles triangles share the radius OC.",
        "Last, check the answer against the diagram. An angle in a triangle must be positive. The three angles must add to 180°. Both opposite pairs of a cyclic quadrilateral must add to 180°. A tangent–radius angle must be exactly 90°. A calculated angle may break one of these. Then the theorem went on the wrong arc or the wrong pair.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.proof",
      body:
        "A, B, C and O are points on the circle and its centre, with no unit. The theorem shows angle AOB at the centre is twice angle ACB at the edge, both on arc AB.",
      notation:
        "∠AOB = 2 × ∠ACB   ·   centre 130° → edge 65°   ·   edge 41° → centre 82°",
      caption:
        "The point C must sit on the arc opposite AB. That is the arc used for the centre angle. Mark the arc before you apply the factor of two.",
    },
    {
      id: "r2",
      kind: "maths.proof",
      body:
        "A, B, C and D are points on a circle, with no unit. The theorem shows that if AB is a diameter, angle ACB is 90°, and angles ACB and ADB in the same segment are equal.",
      notation:
        "AB diameter → ∠ACB = 90°   ·   C and D in the same segment → ∠ACB = ∠ADB",
      caption:
        "A diameter makes a centre angle of 180°, so the edge angle is 90°; this is the angle-in-a-semicircle theorem. Points C and D on the same arc on the same side of AB give equal angles ACB and ADB.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "A, B, C, D and x are cyclic quadrilateral vertices and an unknown angle, all in degrees. The rule says opposite angles add to 180°, so x + (2x + 30) = 180 gives x = 50.",
      notation:
        "∠A + ∠C = 180°   ·   ∠B + ∠D = 180°   ·   x + (2x + 30) = 180 → x = 50",
      caption:
        "The angles are opposite, not next to each other. Solving gives 50° and 130°. Putting both back confirms that the pair adds to 180°. Check the sum before you write the answer down.",
    },
    {
      id: "r4",
      kind: "maths.proof",
      body:
        "A, O and P are the contact point, circle centre and outside point, with no unit. The theorem shows OA is perpendicular to PA, so angle OAP is 90° and angle AOP is 58°.",
      notation:
        "OA ⟂ PA at A   ·   ∠OAP = 90°   ·   ∠APO = 32° → ∠AOP = 180° − 90° − 32° = 58°",
      caption:
        "The right angle is at the point of contact A. The outside point P is not the right angle. The tangent does not pass through the centre of the circle.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A, B and C lie on a circle with centre O. The angle at the centre, ∠AOB, is 130°. C is on the major arc. Find the angle at the circumference, ∠ACB.",
      steps: [
        {
          move: "Mark the arc AB that the centre angle stands on. The angle at C uses the same ends A and B, so it stands on the same arc.",
          why:
            "The centre–edge theorem needs both angles on the same arc. Marking the arc first stops a wrong angle being used from the other side of the chord.",
        },
        {
          move: "Write the theorem: ∠AOB = 2 × ∠ACB.",
          why:
            "The centre angle is twice the edge angle on the same arc. This is the link, not a formula to rearrange by habit.",
        },
        {
          move: "Put in the number: 130° = 2 × ∠ACB.",
          why:
            "The centre angle is known and the edge angle is wanted. Putting the number in first makes the division clear.",
        },
        {
          move: "Divide both sides by 2: ∠ACB = 65°.",
          why:
            "The unknown was multiplied by 2, so dividing by 2 undoes it. The answer is an angle, so it stays in degrees.",
        },
        {
          move: "Check: 2 × 65° = 130°, so the edge angle is 65°.",
          why:
            "The check runs the theorem backwards. It confirms that the centre angle is double the edge angle.",
        },
      ],
      answer: "∠ACB = 65°",
    },
    {
      id: "w2",
      prompt:
        "ABCD is a cyclic quadrilateral. The angle at A is x and the opposite angle at C is 2x + 30. Find both angles.",
      steps: [
        {
          move: "Spot the opposite pair: A and C are opposite corners of the cyclic quadrilateral.",
          why:
            "The theorem uses opposite angles. A and C are not next to each other. B and D sit between them on the circle.",
        },
        {
          move: "Write the theorem as an equation: x + (2x + 30) = 180.",
          why:
            "Opposite angles of a cyclic quadrilateral add to 180°. Both expressions go on the same side, because they are the two angles being added.",
        },
        {
          move: "Collect like terms: 3x + 30 = 180. Then take away 30: 3x = 150.",
          why:
            "The equation is linear in x. Taking 30 from both sides leaves the x-term on its own.",
        },
        {
          move: "Divide by 3: x = 50.",
          why:
            "Dividing by 3 undoes the times 3. This is the value of x, not yet the two angles.",
        },
        {
          move: "Put x back: ∠A = 50° and ∠C = 2(50) + 30 = 130°. Check 50° + 130° = 180°.",
          why:
            "Both angles must be stated, and the pair must add to 180°. The check catches a slip before it becomes the answer.",
        },
      ],
      answer: "∠A = 50° and ∠C = 130°",
    },
    {
      id: "w3",
      prompt:
        "PA is a tangent to a circle at A. O is the centre and P is an external point. Angle APO = 32°. Find angle AOP.",
      steps: [
        {
          move: "Draw OA, the radius to the contact point A.",
          why:
            "The tangent–radius theorem needs the radius at the contact point. Without OA there is no right angle to use.",
        },
        {
          move: "State the tangent–radius theorem: OA ⟂ PA, so ∠OAP = 90°.",
          why:
            "A tangent is perpendicular to the radius where it touches the circle. The right angle is at A, not at P.",
        },
        {
          move: "In triangle OAP the angles add to 180°: ∠AOP + 90° + 32° = 180°.",
          why:
            "The triangle angle sum works on triangle OAP once the right angle at A is known.",
        },
        {
          move: "Take away: ∠AOP = 180° − 90° − 32° = 58°.",
          why:
            "The two known angles come off 180° and leave the angle at the centre.",
        },
        {
          move: "Check: 90° + 32° + 58° = 180°, so ∠AOP = 58°.",
          why:
            "The three angles of triangle OAP must add to 180°. The check also shows the right angle was placed at A.",
        },
      ],
      answer: "∠AOP = 58°",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The centre angle is twice any edge angle in the same circle.",
      whyItFails:
        "The theorem compares two angles on the same arc. Take the edge angle on the other arc. Then it is not half the same centre angle. The two angles add to 180° instead. The factor of two on the wrong arc gives a value that looks right. It is false.",
      correction:
        "Mark the ends of the chord and the arc first. Use ∠AOB = 2∠ACB only when both angles stand on arc AB. If the points are on opposite arcs, use the cyclic-quadrilateral rule.",
      contrast: {
        wrong: "Any centre angle is twice any circumference angle.",
        right: "The centre angle is twice the circumference angle on the SAME arc.",
      },
    },
    {
      id: "m2",
      belief: "Angles in the same segment can have their points on opposite sides of the chord.",
      whyItFails:
        "A segment is the region between the chord and one arc. Points on opposite sides of the chord are in opposite segments. Their angles add to 180°, and they are not equal. The equality needs both angles on the same arc, from the same side.",
      correction:
        "Shade the segment that holds the two points. If both are in the shaded part, the angles are equal. If they are in opposite parts, use the cyclic-quadrilateral theorem.",
      contrast: {
        wrong: "∠ACB = ∠ADB for any C and D on the circle",
        right: "∠ACB = ∠ADB when C and D are in the same segment; on opposite sides they are supplementary",
      },
    },
    {
      id: "m3",
      belief: "The angle in a semicircle is 90° only when the triangle is isosceles.",
      whyItFails:
        "The right angle comes from the diameter, not from equal sides. The centre angle on a diameter is 180°. So every edge angle on that arc is 90°. The other two angles can be any pair that adds to 90°. So the triangle is usually not isosceles.",
      correction:
        "Look for a diameter, not for equal marks. Let AB be a diameter and C any other point on the circle. Then ∠ACB = 90°. The place of C does not matter.",
      contrast: {
        wrong: "The angle is 90° only if CA = CB",
        right: "Any angle subtended by a diameter is 90°",
      },
    },
    {
      id: "m4",
      belief: "A tangent is perpendicular to every radius. The right angle is at the outside point P.",
      whyItFails:
        "The perpendicularity is only at the contact point. A radius to any other point of the tangent is not usually perpendicular. The right angle is between the tangent and OA at A. It is not between the tangent and the line OP at P.",
      correction:
        "Draw the radius to the point where the tangent touches the circle. Mark the right angle there. Then use triangle OAP with the right angle at A. The angle at P is one of the small angles.",
      contrast: {
        wrong: "∠OPA = 90° because PA is a tangent",
        right: "∠OAP = 90° at the point of contact A",
      },
    },
    {
      id: "m5",
      belief: "Opposite angles of a cyclic quadrilateral are equal.",
      whyItFails:
        "They add to 180° instead. Each pair sums to 180°. They are equal only in the special case where both are 90°. That is not true for a general cyclic quadrilateral. Using equality halves or doubles the wrong angle.",
      correction:
        "Write the pair sum as an equation: ∠A + ∠C = 180°. Put in the expressions, solve, then check that both angles add to 180°.",
      contrast: {
        wrong: "∠A = ∠C for a cyclic quadrilateral",
        right: "∠A + ∠C = 180°",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A, B and C lie on a circle with centre O. ∠AOB = 84° and C is on the major arc. Find ∠ACB.",
      hint:
        "Both angles stand on arc AB. Use the centre–edge theorem and divide by 2.",
      answer: "∠ACB = 42°",
      feedback: {
        correct:
          "∠AOB = 2∠ACB, so 84° = 2∠ACB and ∠ACB = 42°. The check is 2 × 42° = 84°.",
        incorrect:
          "The centre angle is double the edge angle on the same arc. Divide 84° by 2 to get 42°. Do not multiply by 2.",
      },
    },
    {
      id: "p2",
      prompt:
        "AB is a diameter of a circle and C is a point on the circle. Angle ABC = 28°. Find angle ACB and angle BAC.",
      hint:
        "A diameter makes the angle at C a right angle. Then use the triangle angle sum.",
      answer: "∠ACB = 90° and ∠BAC = 62°",
      feedback: {
        correct:
          "The angle in a semicircle is 90°, so ∠ACB = 90°. Then ∠BAC = 180° − 90° − 28° = 62°.",
        incorrect:
          "Start with the diameter: the angle at C is 90°. The other two angles add to 90°, so ∠BAC = 62°. It is not 28°.",
      },
    },
    {
      id: "p3",
      prompt:
        "PQRS is a cyclic quadrilateral. Opposite angles at P and R are 3x and x + 20. Find x and both angles.",
      hint:
        "Opposite angles of a cyclic quadrilateral add to 180°. Form an equation and solve it.",
      answer: "x = 40, so the angles are 120° and 60°",
      feedback: {
        correct:
          "3x + (x + 20) = 180, so 4x = 160 and x = 40. The angles are 120° and 60°, which add to 180°.",
        incorrect:
          "The opposite angles add to 180°, and they are not equal: 3x + x + 20 = 180. Solve 4x = 160 to get x = 40. Then put x back for 120° and 60°.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A, B and C lie on a circle with centre O. ∠AOB = 146° and C is on the major arc. Find ∠ACB.",
      modelAnswer: "∠ACB = 73°",
      marking: [
        "States the centre–circumference theorem: the centre angle is twice the circumference angle on the same arc.",
        "Forms 146° = 2∠ACB and divides by 2.",
        "Gives ∠ACB = 73° with degrees.",
      ],
      check: {
        accepted: ["∠ACB = 73°", "73°", "73"],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "AB is a diameter of a circle with centre O and C is another point on the circle. Explain why ∠ACB = 90°. Then explain why two angles in the same segment are equal.",
      modelAnswer:
        "AB is a diameter, so the centre angle ∠AOB is 180°, a straight angle. The angle at the centre is twice the angle at the circumference on the same arc, so ∠ACB = 180°/2 = 90°. For two points C and D in the same segment, both angles ∠ACB and ∠ADB stand on the same arc AB. Each is half the same centre angle, so they are equal. The same-arc condition is essential: points on opposite sides of the chord would be in opposite segments and their angles would be supplementary, not equal.",
      marking: [
        "States that a diameter gives a centre angle of 180°.",
        "Applies the centre–circumference theorem to obtain 90°.",
        "Explains that same-segment angles stand on the same arc and are each half the same centre angle.",
        "Distinguishes same-segment from opposite-segment angles.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "In a cyclic quadrilateral, one pair of opposite angles is 4x and 2x + 30. Find x and both angles.",
      modelAnswer: "x = 25°, so the angles are 100° and 80°",
      marking: [
        "Forms the equation 4x + (2x + 30) = 180 from the cyclic-quadrilateral theorem.",
        "Solves 6x = 150 to obtain x = 25.",
        "Substitutes to get 100° and 80°, and checks that they sum to 180°.",
      ],
      check: {
        accepted: [
          "x = 25°, so the angles are 100° and 80°",
          "x = 25; 100° and 80°",
          "25, 100, 80",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A Ferris wheel has a circular rim with diameter AB. A cabin at point C on the rim is connected to A and B by straight support cables. Explain why triangle ACB is right-angled. If angle ABC is 35°, find angle BAC. The wheel's lowest point has a horizontal tangent; explain why the radius to that point is vertical.",
      whyItTransfers:
        "The learner must transfer the semicircle and tangent–radius theorems from an abstract circle diagram to a physical structure. The diameter is the wheel's rim, the cabin is a point on the circumference, and the tangent is the ground-level platform. The final part asks for the geometric reason behind a familiar horizontal/vertical relationship, not a calculation.",
      answer:
        "AB is a diameter, so the angle at C in the semicircle is 90°. Triangle ACB therefore has a right angle at C. Its angles sum to 180°, so ∠BAC = 180° − 90° − 35° = 55°. At the lowest point, the tangent is horizontal; the radius to the point of contact is perpendicular to the tangent, so that radius is vertical.",
      marking: [
        "Identifies AB as a diameter and applies the angle-in-a-semicircle theorem.",
        "States ∠ACB = 90° and uses the triangle angle sum to obtain ∠BAC = 55°.",
        "States that the tangent at the lowest point is horizontal.",
        "Uses the tangent–radius theorem to conclude that the radius at that point is vertical.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "State the centre–circumference theorem in your own words. If the centre angle is 110°, what is the circumference angle on the same arc?",
      answer:
        "The angle at the centre is twice the angle at the circumference standing on the same arc. The circumference angle is 110°/2 = 55°. The two angles must use the same arc.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "In a cyclic quadrilateral, opposite angles are 4x and 5x. Find x and both angles.",
      answer:
        "Opposite angles sum to 180°, so 4x + 5x = 180, 9x = 180 and x = 20. The angles are 80° and 100°, which sum to 180°.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explain the difference between angles in the same segment and angles in opposite segments. What is special about an angle in a semicircle, and where is the right angle formed by a tangent and a radius?",
      answer:
        "Angles in the same segment have vertices on the same side of the chord and are equal; angles in opposite segments are supplementary. An angle in a semicircle is 90° because the diameter gives a centre angle of 180°. A tangent is perpendicular to the radius at the point of contact, so the right angle is at that point.",
      when: "month-later",
    },
  ],

  summary: [
    "An angle subtends an arc; mark the arc before choosing a theorem.",
    "The angle at the centre is twice the angle at the circumference on the same arc.",
    "An angle in a semicircle is 90° because the diameter gives a centre angle of 180°.",
    "Angles in the same segment are equal; angles in opposite segments are supplementary.",
    "Opposite angles of a cyclic quadrilateral sum to 180°.",
    "A tangent is perpendicular to the radius at the point of contact, creating a right angle there.",
    "Write the theorem as the reason beside each calculated angle; a correct number without a reason is not a complete solution.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Each theorem is read as a sentence with its arc named, for example “angle A O B equals two times angle A C B on the same arc”. The construction is described in words before the notation, so the diagram is not required to follow the argument.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each calculation is on its own line with the reason written in words. The lesson avoids long chains of symbols and names the angle pair before substituting.",
    },
    {
      need: "cognitive",
      alternative:
        "Every example uses the same four-step routine: mark the arc or point of contact, name the theorem, substitute, solve and check. The routine is repeated across the worked examples, practice and assessment.",
    },
    {
      need: "colour-vision",
      alternative:
        "Angles and arcs are identified by their letter names and positions, not by colour. The same-segment distinction is stated in words as “same side of the chord”.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no dragging, measuring or interactive circle construction is required. A learner can draw the construction on paper if they choose.",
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
        "All teaching prose, constructions, examples, practice, assessment and the Ferris-wheel transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for circle theorems.",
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
