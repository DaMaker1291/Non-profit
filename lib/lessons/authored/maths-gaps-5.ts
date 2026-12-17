import { defineGapLesson } from "./_gap-lesson";

// MATHS GAP BATCH 5 — loci, navigation and proportion graphs.

export const MATHS_LOCI_CONSTRUCTIONS = defineGapLesson({
  conceptId: "loci-constructions",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, geometry: loci and standard compass-and-straight-edge constructions",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for loci and constructions. The scenarios and explanations are original.",
  },
  objectives: [
    {
      statement:
        "Describe the locus of points at a fixed distance from a point, a line or two points.",
      evidence:
        "The learner states that a fixed distance from a point gives a circle and a fixed distance from a line gives a pair of parallel lines, and draws the boundary accurately.",
    },
    {
      statement:
        "Construct the perpendicular bisector of a segment and the angle bisector of an angle with compasses and a straight edge.",
      evidence:
        "The learner describes the equal-radius arcs from both endpoints and the line through their intersections, and verifies that points on it are equidistant.",
    },
    {
      statement:
        "Combine two loci to solve a region problem and describe the boundary of the solution.",
      evidence:
        "For a point 5 m from a hedge and 3 m from a tap, the learner intersects the parallel line and circle and describes the feasible region.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["area-perimeter", "angles-lines"],
    check: [
      {
        id: "d1",
        question:
          "A rectangular garden is 8 m long and 5 m wide. What is its area, and what is its perimeter?",
        answer:
          "Area = 8 × 5 = 40 m². Perimeter = 2(8 + 5) = 26 m.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question:
          "Two straight lines cross. One of the four angles is 40°. What are the other three angles, and why?",
        answer:
          "The vertically opposite angle is 40°. The other two are 140° each, because angles on a straight line add to 180°.",
        targets: ["angles-lines"],
      },
    ],
  },
  introduction: {
    hook:
      "A gardener wants a tree 5 metres from a wall. The tree must also be 3 metres from a tap. The wall rule alone gives two parallel lines, one on each side. The tap rule gives a circle around the tap. The tree can stand only where the circle meets those lines. A locus is the set of points that fit a rule.",
    why:
      "Loci are often taught as a list of shapes to learn. The reasoning matters more, because it carries over to new problems. A fixed distance from a point gives a circle, since every radius is equal. A fixed distance from two points gives the perpendicular bisector of the two points. Every point on that line is equally far from both. The constructions build those shapes exactly, which is why compasses beat rulers here.",
  },
  explanation: [
    {
      heading: "A locus is a set defined by a condition",
      paragraphs: [
        "A locus is the collection of every point that obeys one rule. It is never a single point, unless the rule leaves only one. The wording of the rule decides the shape you draw. Take a fixed point A. All points exactly 4 cm from A form a circle with radius 4 cm. Now change the wording to no more than 4 cm. The locus becomes the whole filled disc, edge included. Draw the boundary first, then decide whether the inside belongs. Read carefully for words such as exactly, at least and at most.",
        "Distance from a straight line is always measured at right angles. Points a set distance from a line form two parallel lines, one on either side. A line segment has two ends, and past each end the nearest point changes. Beyond an endpoint, the closest part of the segment is that endpoint. So around each end the locus is a semicircle. The full locus is therefore two parallel lines joined by two semicircles. This model assumes the distance is measured perpendicular to the line. It also assumes the segment is straight and has a constant length.",
      ],
    },
    {
      heading: "Equal distances produce bisectors",
      paragraphs: [
        "Two points A and B can be equally far from a third point P. Every point with PA equal to PB lies on one special line. That line is called the perpendicular bisector of AB. It crosses AB at the midpoint, and it meets AB at 90°. To construct it, set a compass wider than half of AB. Draw arcs of the same radius from A, above and below the segment. Do the same from B with the radius unchanged. The two crossing points are now marked. Join them with a straight edge. Each crossing point is equally far from A and from B. So the line holds every such point.",
        "An angle can also be cut into two equal halves. The line that does this is called the angle bisector. Any point on that line has the same perpendicular distance to each arm. Start with an arc centred on the corner, cutting both arms. Call those two points D and E. From D, draw an arc inside the angle. With the same radius, draw an arc from E. The two arcs meet at a point we call F. A straight line from the corner through F divides the angle equally. If you own a protractor, use it to check both halves. The construction assumes the arcs keep one fixed radius. It also assumes the arms meet at a single corner point.",
      ],
    },
    {
      heading: "Combine loci by intersecting their boundaries",
      paragraphs: [
        "Some questions give a point two conditions at the same time. Draw the locus for each condition separately. The answer is found where the two drawings meet. A tree five metres from a wall lies on two parallel lines. A tree three metres from a tap lies on a circle. Places that fit both rules sit where the circle cuts the lines. Count those crossing points before you write the answer. A circle might cut a line twice, once, or not at all. That count is part of what the question asks for.",
        "Sometimes the rule uses inequalities rather than one exact distance. Then each condition describes a region instead of a curve. The solution is the overlap, which is the area satisfying both conditions. Its border is built from parts of the two loci. Say which arcs and line pieces make the boundary. Say also which side of each boundary counts. A useful check is to pick one test point inside your region. Test it against both conditions. If both hold, the shading matches the rule.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "O is the centre point (no unit); P is a point (no unit); r is the radius in cm. The rule says the locus is every point P with OP = r, which draws a circle centred on O.",
      notation: "locus = {P : OP = r}",
      caption:
        "For r = 3 cm, every point on the circle is exactly 3 cm from O. The inside of the circle is not part of the locus. Only a rule of “at most” includes it.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A and B are fixed points (no unit); P is a point (no unit). The rule says PA = PB makes P equally far from A and B: the perpendicular bisector of AB cuts AB in half at 90°.",
      notation: "locus = {P : PA = PB}",
      caption:
        "Every point on the perpendicular bisector of AB is equally far from A. It is equally far from B too. The line crosses AB at its midpoint, and it meets AB at a right angle.",
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "Points 5 m from a straight wall make two parallel lines; points 3 m from a tap make a circle. The diagram shows the solution is where they meet, because both distances must hold at once.",
      notation: "5 m from a wall: two parallel lines; 3 m from a tap: a circle; solution = intersections",
      caption:
        "The circle may meet each parallel line twice, once or not at all. The number of meeting points is part of the answer. Count them before you shade.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "A and B are the two endpoints of segment AB (no unit); X and Y are the two arc-crossing points (no unit). The construction shows equal-radius arcs from A and B crossing at X and Y; joining X and Y builds the perpendicular bisector.",
      notation:
        "1. Open the compass to more than half of AB.\n2. With the point on A, draw an arc above and below AB.\n3. With the same radius and the point on B, draw arcs cutting the first pair at X and Y.\n4. Draw the straight line through X and Y.\n5. Check: XA = XB and YA = YB; the line meets AB at its midpoint at 90°.",
      caption:
        "The equal radius is what makes XA = XB and YA = YB. The straight edge only joins the two crossing points, and it does not measure anything. A learner without a compass can follow the same equal-distance argument in words.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "Describe and construct the locus of points equidistant from two points A and B.",
      steps: [
        {
          move: "Open the compass to more than half of AB. Draw arcs of the same radius from A and from B. Draw them above and below the segment.",
          why:
            "Equal radii make each crossing point the same distance from A and from B. The radius must be long enough for the arcs to meet.",
        },
        {
          move: "Join the two crossing points with a straight line.",
          why:
            "Both crossing points satisfy PA = PB. The line through them is the perpendicular bisector of AB.",
        },
        {
          move: "Check a point on the line. Its distances to A and to B are equal. The line also meets AB at 90° at the midpoint.",
          why:
            "The construction is exact because it uses equal distances, not measurement. The check confirms the equal distances and the right angle.",
        },
      ],
      answer:
        "The perpendicular bisector of AB, constructed from equal-radius arcs and checked at the midpoint.",
    },
    {
      id: "w2",
      prompt:
        "A point must be 5 m from a straight hedge and 3 m from a tap. Describe the possible positions.",
      steps: [
        {
          move: "The hedge rule gives two parallel lines 5 m from the hedge, one on each side.",
          why:
            "Distance from a line is measured at right angles. So every point on either line is exactly 5 m away.",
        },
        {
          move: "The tap rule gives a circle of radius 3 m, centred on the tap.",
          why:
            "A fixed distance from a point is the definition of a circle. The circle is the boundary, not the filled disc.",
        },
        {
          move: "The possible positions are where the circle meets the two parallel lines.",
          why:
            "Both conditions must hold, so the answer is the meeting points. The circle may meet each line twice, once or not at all.",
        },
      ],
      answer:
        "The intersection points of the 3 m circle with the two lines 5 m from the hedge.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The locus of points 3 cm from a point is a filled circle of radius 3 cm.",
      whyItFails:
        "“Exactly 3 cm” describes the boundary, not the inside. A point 1 cm from the centre is not 3 cm away, so it fails the rule. The filled disc answers “at most 3 cm” instead.",
      correction:
        "Decide whether the rule is an equality or an inequality. Draw the circle for “exactly”. Shade the disc only for “at most” or “within”.",
      contrast: {
        wrong: "Shade the whole disc for “3 cm from A”.",
        right: "Draw the circle of radius 3 cm for “exactly 3 cm from A”.",
      },
    },
    {
      id: "m2",
      belief: "The perpendicular bisector is any line through the midpoint of AB.",
      whyItFails:
        "Many lines pass through the midpoint, and only one is perpendicular to AB. A slanted line through the midpoint gives different distances. Most of its points are not equally far from A and B. It fails the equal-distance rule.",
      correction:
        "Draw arcs of equal radius from both endpoints. Join the two crossing points. The line you get is perpendicular to AB and passes through its midpoint.",
      contrast: {
        wrong: "Draw any line through the midpoint.",
        right: "Draw the line through the two arc intersections, perpendicular to AB.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "What is the locus of points exactly 4 cm from a point P?",
      hint: "A fixed distance from one point traces a familiar curve. Which one?",
      answer: "A circle of radius 4 cm centred on P.",
      feedback: {
        correct: "You described the boundary, not the filled region.",
        incorrect:
          "Every point the same distance from a centre lies on a circle. The locus is the circle of radius 4 cm.",
      },
    },
    {
      id: "p2",
      prompt: "What is the locus of points equidistant from two intersecting lines?",
      hint: "Think about the angle between the lines. Which line splits that angle in half?",
      answer: "The two angle bisectors of the angles formed by the lines.",
      feedback: {
        correct: "You included both bisectors, not only one.",
        incorrect:
          "Two crossing lines form four angles. The points equally far from both lines lie on the two angle bisectors.",
      },
    },
    {
      id: "p3",
      prompt:
        "A point must be within 2 m of a wall and within 3 m of a post. Describe the region.",
      hint: "Each “within” gives a region, not a line. The answer is their overlap.",
      answer:
        "The strip within 2 m of the wall intersected with the disc of radius 3 m around the post.",
      feedback: {
        correct: "You intersected the two regions rather than adding their boundaries.",
        incorrect:
          "Both conditions must hold. The answer is the overlap of the strip and the disc. It is not the union of the two shapes.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A point is exactly 6 cm from a fixed point P. Describe its locus. Say whether the point 3 cm from P is included.",
      modelAnswer:
        "A circle of radius 6 cm centred on P. The point 3 cm from P is not included, because it is not exactly 6 cm away.",
      marking: [
        "Names a circle centred on P.",
        "Uses radius 6 cm and distinguishes exactly from within.",
        "Rejects the 3 cm point because it does not satisfy the equality.",
      ],
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A point is equidistant from two intersecting lines. How many locus lines are there, and what are they called?",
      modelAnswer:
        "Two angle bisectors: one for each pair of vertically opposite angles formed by the lines.",
      marking: [
        "States that there are two locus lines.",
        "Names them as angle bisectors.",
        "Connects each bisector to equal perpendicular distances from the two lines.",
      ],
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain why the perpendicular bisector is equidistant from A and B. Say why equal-radius arcs produce that line.",
      modelAnswer:
        "A point on the perpendicular bisector forms two right triangles with the midpoint of AB; the triangles have equal legs and share the perpendicular, so their hypotenuses are equal. The compass construction draws equal-radius arcs from A and B, so each intersection is the same distance from both endpoints. Joining the two intersections gives the line of all such points.",
      marking: [
        "Explains the equal distances using the midpoint and right triangles.",
        "Describes the equal-radius arcs from both endpoints.",
        "Connects the two arc intersections to the perpendicular bisector.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A point must be within 3 m of a straight wall and within 4 m of a post. Describe the region and name both boundary loci.",
      modelAnswer:
        "The wall condition gives the strip within 3 m of the wall, bounded by two parallel lines. The post condition gives the disc of radius 4 m around the post, bounded by a circle. The region is the overlap of the strip and the disc. Its boundary is the parts of the two parallel lines that lie inside the disc, together with the circle arc that lies inside the strip.",
      marking: [
        "Names the two parallel lines for the wall condition.",
        "Names the circle of radius 4 m as the boundary of the post condition.",
        "Intersects the strip with the disc and describes which boundary pieces remain.",
      ],
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "Describe how to construct the angle bisector of ∠ABC. Work step by step, with compasses and a straight edge. Explain why the same radius must be used from D and E. Explain why the ray BF bisects the angle.",
      modelAnswer:
        "Step 1: place the compass point at B and draw an arc that cuts BA at D and BC at E. Step 2: with the compass point at D, draw an arc inside the angle; with the same radius and the compass point at E, draw a second arc that cuts the first at F. Step 3: draw the ray BF. The same radius from D and E makes DF = EF, while BD = BE because they are radii of the first arc. Triangles BDF and BEF therefore have three pairs of equal sides, so they are congruent and the angles at B are equal. BF is the angle bisector. Every point on BF is equidistant from the two arms of the angle.",
      marking: [
        "Draws an arc from B cutting both arms at D and E.",
        "Draws equal-radius arcs from D and E intersecting at F.",
        "Draws BF and states that it is the bisector.",
        "Explains congruence or equal distances to justify why the angles are equal.",
      ],
    },
    {
      id: "a6",
      kind: "short-answer",
      prompt:
        "A point moves so that it is always exactly 4 cm from a fixed point Q. Name the shape of its locus.",
      modelAnswer: "A circle of radius 4 cm centred on Q.",
      marking: [
        "Names a circle centred on Q, not a disc, a square or a straight line.",
        "Keeps the radius at 4 cm, because the condition is exactly 4 cm rather than within 4 cm.",
      ],
      check: {
        accepted: [
          "circle",
          "a circle",
          "the circle",
          "circumference",
          "a circle of radius 4 cm",
          "a circle of radius 4 cm centred on q",
          "a circle of radius 4 cm centered on q",
        ],
      },
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A drone must stay at least 50 m from a building and at most 120 m from its controller. Describe the feasible region. Name the two boundary loci. Explain how to test whether a point is allowed.",
      whyItTransfers:
        "The lesson combines exact-distance loci. The drone uses inequalities and a safety region, so the learner must distinguish boundaries from shaded areas and test a point against both conditions.",
      answer:
        "The building condition gives the region outside a 50 m boundary around the building; the controller condition gives the disc of radius 120 m around the controller. The feasible region is the overlap: inside the controller's circle but outside the building's exclusion zone. Test a point by measuring its shortest distance to the building (at least 50 m) and its distance to the controller (at most 120 m); both must hold.",
      marking: [
        "Names the exclusion boundary around the building and the circle around the controller.",
        "Intersects the two regions rather than adding them.",
        "Tests a point against both inequalities, including the boundary conditions.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What is the locus of points 5 cm from a straight line?",
      answer: "Two parallel lines, one on each side, 5 cm from the line.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What does the perpendicular bisector of AB contain?",
      answer:
        "Every point equidistant from A and B; it crosses AB at its midpoint at a right angle.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "How do you combine two loci when both conditions must hold?",
      answer:
        "Intersect them; the solution is the set of points satisfying both conditions.",
      when: "month-later",
    },
  ],
  summary: [
    "A locus is the set of points satisfying a rule; an equality gives a boundary, an inequality gives a region.",
    "A fixed distance from a point is a circle; from a line it is two parallel lines.",
    "Equidistance from two points gives the perpendicular bisector; from two lines, the angle bisectors.",
    "Combine loci by intersecting them and test a point to confirm the shading.",
  ],
});

export const MATHS_BEARINGS = defineGapLesson({
  conceptId: "bearings",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, geometry: bearings and navigation",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for bearings and scale drawings. The journeys and examples are original.",
  },
  objectives: [
    {
      statement:
        "Measure a bearing. Write it as a three-digit angle from north, clockwise.",
      evidence:
        "The learner writes a bearing of 45° as 045° and explains that it is measured from north, not from the horizontal.",
    },
    {
      statement:
        "Find the back bearing. Add or subtract 180°. Say why the return journey faces the other way.",
      evidence:
        "The learner converts a bearing of 060° from A to B into 240° from B to A.",
    },
    {
      statement:
        "Use a bearing with the sine or cosine rule to solve a journey.",
      evidence:
        "Given two sides and the included angle from a port, the learner uses the cosine rule to find the distance and interprets the result.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["trig-rule"],
    check: [
      {
        id: "d1",
        question: "When do you use the cosine rule instead of the sine rule?",
        answer:
          "Use the cosine rule when you know two sides and the angle between them. Use it when you know all three sides and need an angle.",
        targets: ["trig-rule"],
      },
      {
        id: "d2",
        question:
          "A triangle has sides 8 cm and 5 cm. The angle between them is 60°. Which rule finds the third side, and why?",
        answer:
          "Use the cosine rule. c² = a² + b² − 2ab cos C. You know two sides and the angle between them.",
        targets: ["trig-rule"],
      },
    ],
  },
  introduction: {
    hook:
      "A ship leaves port on a bearing of 060°. To go home, it cannot steer 060° again. That would take it further out. The way back is 240°, the opposite direction. A bearing is a turn clockwise from north. It is not a slope. It is not an angle from the flat edge of the page. Write three digits, and nobody can read it two ways.",
    why:
      "A bearing is one rule plus some geometry. The rule is easy to state and easy to break. Clockwise, from north, three digits. The geometry is what travels to new problems. A journey there and back turns the direction by a half turn. A journey between two places makes a triangle. The sine rule or the cosine rule solves that triangle. This lesson keeps the rule visible at every step. A correct triangle with the wrong heading is still wrong.",
  },
  explanation: [
    {
      heading: "North is the reference line",
      paragraphs: [
        "A bearing tells you which way to face. It is an angle, counted clockwise, starting at north. Draw a short line pointing up and call it north. Zero sits on that line. Turn to the right and the numbers grow. East is 090°, south is 180°, and west is 270°. The flat edge of the paper never matters. Only the north line is the starting point. A whole turn reaches 360°, which points north again.",
        "Bearings are written with three digits, so they always look the same. The angle 45° becomes 045°. The angle 5° becomes 005°. This habit stops a reader confusing a bearing with a slope. It also marks the value as a bearing at a glance. Keep the answer from 000° up to but not including 360°. A full turn counts as 000°, not 360°. Any larger number has gone round the full circle. Some questions give a turn anticlockwise. To convert it, subtract that angle from 360°. A bearing of that size is still read clockwise from north.",
      ],
    },
    {
      heading: "The back bearing is a half turn",
      paragraphs: [
        "Suppose a boat leaves A on a bearing and reaches B. The direction from B back to A is the back bearing. It looks back along the same straight line. The two directions differ by exactly half a turn. So add 180° to the outward bearing. If the total reaches 360° or more, subtract 360°. Try 060°: adding 180° gives 240°. Try 310°: adding 180° gives 490°, then subtracting 360° gives 130°. The pair of bearings always points in opposite directions.",
        "Every separate leg of a journey has its own bearing. Turning a corner starts a new bearing from the new point. Never add a back bearing to the next leg. Instead, draw a fresh north line at every station. Sketch the points roughly to scale before you calculate anything. A sketch with those parallel north lines keeps each angle honest. The drawing assumes every north line points in the same direction across the page. That is a good model for a small area of the Earth. On a globe, meridians do converge.",
      ],
    },
    {
      heading: "Bearings turn into triangle problems",
      paragraphs: [
        "Two routes leaving one point form the arms of an angle. Subtract the smaller bearing from the larger one. If the difference is more than 180°, subtract it from 360°. That result is the angle inside the triangle. It is the included angle between the two sides. Now pick the right rule. If you know two sides and the angle between them, use the cosine rule. If you know a matching side and angle pair, the sine rule fits. The bearings help you build the triangle. Work through the triangle to find lengths or missing angles. Label each side with its length before you calculate. Keep the units in the final answer. The cosine rule assumes a flat triangle with straight sides. It also assumes the two side lengths stay constant along the legs.",
        "An angle found by a rule is not yet a heading. Turn it back into a bearing and think about direction. The same sized angle could point towards many headings. A sketch shows which side of north your answer lies on. Draw north, then the direction, then mark the angle. Write the answer with three digits, just as the question expects. If a total passes 360°, subtract 360° to bring it back. For example, an angle of 40° east of north is 040°. An angle of 40° west of north is 320°. The sketch and the number should tell one story. A quick drawing catches an answer that points the wrong way.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "θ is the forward bearing in degrees, measured clockwise from north. The rule says the reverse bearing is θ + 180°, and if the answer passes 360° you subtract 360° to stay from 000° up to but not including 360°.",
      notation: "reverse bearing = θ + 180° (mod 360°)",
      caption:
        "For 060° the back bearing is 240°. For 310°, add 180° to get 490°. Then subtract 360° to get 130°.",
    },
    {
      id: "r2",
      kind: "maths.graph",
      body:
        "Both bearings start from the same north line, so the diagram shows the angle inside the triangle is 110° − 30° = 80°; if the difference is more than 180°, subtract it from 360°.",
      notation: "bearing 030° and bearing 110° ⇒ included angle = 80°",
      caption:
        "Both bearings start at the same north line. Subtract the smaller from the larger; if the difference is more than 180°, subtract it from 360°. The triangle uses that angle, not the bearings.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "a, b and c are side lengths in km; C is the angle opposite c in degrees. Cosine is adjacent ÷ hypotenuse; squared means times itself; the rule says c² = a² + b² − 2ab cos C.",
      notation: "c² = a² + b² − 2ab cos C",
      caption:
        "For sides of 8 km and 5 km with 60° between them. c² = 64 + 25 − 40 = 49. So the distance is 7 km.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "The steps show a physical method: draw a vertical north line through the point, put the protractor centre on the point with 0° on north, and read clockwise from north. Write the angle with three digits from 000° up to but not including 360°.",
      notation:
        "1. Draw a vertical north line through the point.\n2. Place the protractor centre on the point, with 0° on the north line.\n3. Read clockwise from north.\n4. Write the angle with three digits, from 000° up to but not including 360°.",
      caption:
        "A measured 45° is written 045°. A protractor read anticlockwise gives the wrong direction. The number can still look sensible.",
      // THE DRAWING OF A BEARING IS A RAY FROM NORTH. It used to be a scatter
      // with a gradient line through it, which draws a SLOPE: a 35° bearing and a
      // line of gradient 0.7 look the same and mean different things. The ray
      // kind owns the angle, and the arc from north makes clockwise visible.
      figure: {
        spec: { kind: "ray", bearing: 35, label: "5 km" },
        caption:
          "A is at the origin and B is 5 km away. The dashed north line is where the angle starts. The bearing 035° is counted clockwise from it. The solid leg is the direction, not the whole line. Two labels sit on the drawing: the angle in three digits and the distance.",
      },
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "A ship sails from A to B on a bearing of 060°. What is the bearing of A from B?",
      steps: [
        {
          move: "The way back is a half turn from the way out.",
          why:
            "Coming back means facing the other way along the same line. That is 180°.",
        },
        {
          move: "Add 180° to 060° to get 240°.",
          why:
            "The answer is in the range 000° up to but not including 360°. So no adjustment is needed.",
        },
        {
          move: "Write the answer with three digits: 240°.",
          why:
            "Three digits keep it a bearing. It is not an ordinary angle.",
        },
      ],
      answer: "The bearing of A from B is 240°.",
    },
    {
      id: "w2",
      prompt:
        "Two ships leave a port. One sails 8 km on a bearing of 030°. The other sails 5 km on a bearing of 090°. How far apart are they?",
      steps: [
        {
          move: "Find the angle between the two bearings: 090° − 030° = 60°.",
          why:
            "Both bearings start at the same north line. Their difference is the angle at the port.",
        },
        {
          move: "Cosine rule: c² = 64 + 25 − 2 × 8 × 5 × 0.5.",
          why:
            "The two routes are two sides of a triangle. The angle between them is known.",
        },
        {
          move: "So c² = 89 − 40 = 49, and c = 7 km.",
          why:
            "The distance is the positive root. It lies between 3 and 13, so it passes the triangle check.",
        },
      ],
      answer: "The ships are 7 km apart.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "The back bearing of 060° is 120°, because you add 60° twice.",
      whyItFails:
        "Doubling a bearing does not reverse it. The opposite direction is a half turn, 180°. So 060° goes to 240°. Adding 60° turns 60° further round. It does not face the way back.",
      correction:
        "Add or subtract 180°. Keep the answer from 000° up to but not including 360°. Draw both north lines to see the two directions.",
      contrast: {
        wrong: "060° back is 120°",
        right: "060° back is 240°",
      },
    },
    {
      id: "m2",
      belief: "You may measure a bearing anticlockwise from north if that angle is smaller.",
      whyItFails:
        "The rule fixes the direction. A bearing turns clockwise from north. An anticlockwise angle points somewhere else until you convert it. Two people can draw one number in opposite directions.",
      correction:
        "Always measure clockwise from north. If you get an anticlockwise angle, subtract it from 360°.",
      contrast: {
        wrong: "30° anticlockwise from north is 030°.",
        right: "30° anticlockwise from north is 330°.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "What is the bearing of east?",
      hint: "East is a quarter turn clockwise from north.",
      answer: "090°.",
      feedback: {
        correct: "You used a quarter turn clockwise and wrote three digits.",
        incorrect:
          "East is 90° clockwise from north, written as 090° to show it is a bearing.",
      },
    },
    {
      id: "p2",
      prompt: "A bearing from A to B is 135°. What is the bearing from B to A?",
      hint: "Add 180° and adjust if the result exceeds 360°.",
      answer: "315°.",
      feedback: {
        correct: "You added a half turn to get the opposite direction.",
        incorrect:
          "135° + 180° = 315°, which is already in the range 000° up to but not including 360°. The reverse bearing is 315°.",
      },
    },
    {
      id: "p3",
      prompt:
        "Two bearings from the same point are 040° and 120°. What is the angle between the routes?",
      hint: "Subtract the smaller bearing from the larger; if the difference is more than 180°, subtract it from 360°.",
      answer: "80°.",
      feedback: {
        correct: "You used the difference of the bearings as the included angle.",
        incorrect:
          "Both are measured from the same north line, so the angle between them is 120° − 40° = 80°.",
      },
    },
    {
      id: "p4",
      prompt:
        "On paper, draw a point A and a north line through it. Draw a ray 35° clockwise from north. Measure the angle with a protractor. Write the bearing.",
      hint: "Place the protractor centre on A and its 0° mark on the north line, then read clockwise.",
      answer:
        "The ray is 35° clockwise from north, so the bearing is 035°. The leading zero keeps the three-digit bearing format.",
      feedback: {
        correct: "You measured from north, clockwise, and wrote three digits.",
        incorrect:
          "The angle is 35°, but a bearing is written 035° to show that it is measured clockwise from north. Starting from the horizontal would give a different direction.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "A direction is 45° clockwise from north. What is its bearing?",
      modelAnswer: "045°",
      marking: [
        "Measures clockwise from north.",
        "Writes the angle with three digits.",
      ],
      check: { accepted: ["045", "045°"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "A ship sails from A to B on a bearing of 130°. What is the bearing from B to A?",
      modelAnswer: "310°",
      marking: [
        "Adds 180° for the reverse direction.",
        "Keeps the result from 000° up to but not including 360°.",
      ],
      check: { accepted: ["310", "310°"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how to find the angle between two routes from their bearings. Explain why that angle is not yet a bearing.",
      modelAnswer:
        "Both bearings start at the same north line. The angle between the routes is the difference between them; if that difference is more than 180°, subtract it from 360°. That result is an angle inside the triangle. It is not a direction from north. After the sine or cosine rule, convert the angle back. Sketch the north line. Write the clockwise angle with three digits.",
      marking: [
        "Uses the difference of the bearings as the included angle, adjusting by 360° when the difference exceeds 180°.",
        "Distinguishes an interior triangle angle from a bearing.",
        "Converts the result back using the north line and clockwise direction.",
      ],
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "Two boats leave the same port. One travels 10 km on a bearing of 040°. The other travels 7 km on a bearing of 100°. Find the distance between them.",
      modelAnswer:
        "The angle between them is 100° − 40° = 60°. c² = 10² + 7² − 2(10)(7) cos 60°. That gives 100 + 49 − 70 = 79. So c = √79 ≈ 8.89 km.",
      marking: [
        "Uses the difference of the bearings as the included angle, adjusting by 360° when the difference exceeds 180°.",
        "Applies the cosine rule with sides 10 and 7 and angle 60°.",
        "Gives the positive square root, about 8.89 km.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A lifeboat leaves a harbour on a bearing of 110° and travels 12 km. A second boat leaves the same harbour on a bearing of 050° and travels 9 km. Find the distance between them. Find the bearing of the second boat from the first. Explain each conversion.",
      whyItTransfers:
        "The lesson uses a simple two-bearing triangle. The lifeboat problem asks for both a distance and a return bearing, so the learner must use the cosine rule and then convert an interior angle back to a compass direction.",
      answer:
        "The included angle is 110° − 50° = 60°. The distance squared is 12² + 9² − 2 × 12 × 9 × cos 60° = 144 + 81 − 108 = 117, so the distance is √117 ≈ 10.8 km. To find the bearing from the first boat to the second, use the sine rule for the angle at the first boat: sin θ / 9 = sin 60° / 10.8, so θ ≈ 46°. The first boat's direction back to the harbour is the reverse of 110°, which is 290°. The second boat lies 46° clockwise from that return direction, so the bearing is 290° + 46° = 336°, not 110° − 46°. A sketch with north lines at both boats confirms that the second boat is west of north from the first.",
      marking: [
        "Uses the difference of bearings as the included angle, adjusting by 360° when the difference exceeds 180°.",
        "Applies the cosine rule and gets about 10.8 km.",
        "Uses the sine rule, then adds the angle to the reverse bearing 290° to get about 336°.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What are the three rules for writing a bearing?",
      answer: "Measure clockwise, from north, and write three digits.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "How do you find the reverse bearing?",
      answer: "Add 180° and subtract 360° if the result is 360° or more.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "How do you find the angle between two routes from the same point?",
      answer: "Subtract the smaller bearing from the larger; if the difference is more than 180°, subtract it from 360°.",
      when: "month-later",
    },
  ],
  summary: [
    "A bearing is measured clockwise from north and written with three digits.",
    "The back bearing differs by 180°. Adjust it into the range 000° up to but not including 360°.",
    "The angle between two routes from one point is the difference of their bearings, adjusted by 360° if the difference exceeds 180°.",
    "After the triangle, convert the angle back to a bearing. Use a north-line sketch.",
  ],
});

export const MATHS_PROPORTIONAL_GRAPHS = defineGapLesson({
  conceptId: "proportional-graphs",
  subject: "maths",
  curriculum: {
    reference: "GCSE Mathematics, ratio and proportion: direct and inverse proportion graphs",
    level: "Key Stage 4",
    note:
      "Scope cites the published GCSE mathematics subject content for direct and inverse proportion. The examples are original.",
  },
  objectives: [
    {
      statement:
        "Recognise a direct-proportion graph. It is a straight line through the origin. Use its constant of proportionality.",
      evidence:
        "For y proportional to x with y = 6 when x = 4, the learner finds k = 1.5 and predicts y = 15 when x = 10.",
    },
    {
      statement:
        "Recognise an inverse-proportion graph. It curves towards both axes. Use y = k/x to find an unknown.",
      evidence:
        "For y inversely proportional to x with y = 6 when x = 4, the learner finds k = 24 and y = 3 when x = 8.",
    },
    {
      statement:
        "Choose between the two models from how the quantities change together.",
      evidence:
        "The learner explains that speed and time for a fixed distance are inversely proportional while cost and quantity at a fixed price are directly proportional.",
    },
  ],
  priorKnowledge: {
    conceptIds: ["proportion", "straight-lines"],
    check: [
      {
        id: "d1",
        question: "What does it mean when y is directly proportional to x?",
        answer:
          "It means y = kx for some constant k. Double x and y doubles. The graph is a straight line through the origin.",
        targets: ["proportion"],
      },
      {
        id: "d2",
        question: "What is the gradient of a straight line through the origin?",
        answer:
          "It is the constant ratio y/x. That ratio is the same at every point on the line.",
        targets: ["straight-lines"],
      },
    ],
  },
  introduction: {
    hook:
      "A shop sells notebooks at one price. Twice as many notebooks cost twice as much. The graph of cost against number is straight, and it starts at zero. A car on a fixed journey behaves differently. Twice the speed means half the time. That graph curves towards the axes. Both are proportional. One multiplies. The other divides.",
    why:
      "Direct and inverse proportion are often two formulas to memorise. The graph tells you which one fits. A straight line through the origin is direct. A curve that never touches an axis is inverse. The constant of proportionality links the two quantities. One known pair gives every other pair. This lesson reads the graph first. Then it uses the constant.",
  },
  explanation: [
    {
      heading: "Direct proportion keeps the ratio fixed",
      paragraphs: [
        "In direct proportion, y divided by x never changes. Call that fixed value k. Then the rule is y = kx. Every pair on the line gives the same ratio. The ratio is the same at every point on the line. The graph is a straight line, and it passes through the origin. Zero of x gives zero of y. The gradient of that line is k. So the steepness of the line is the constant. Double x and y doubles. Triple x and y triples. That is the whole meaning of direct proportion.",
        "A straight line that misses the origin is not direct proportion. It may have a fixed starting cost. Then the ratio y/x changes as x grows. The origin is part of the definition, not a drawing detail. Check two points on the line before you name the model. Read the axes before you decide. A taxi fare with a fixed charge is one example. Its graph starts above zero, so cost is not proportional to distance. The 5 in y = 2x + 5 is that starting charge. At x = 0 the fare is already 5.",
      ],
    },
    {
      heading: "Inverse proportion keeps the product fixed",
      paragraphs: [
        "Inverse proportion keeps a product fixed, not a ratio. Multiply the two quantities and the answer never changes. Call that product k. Then the rule is y = k/x. The graph is a curve that bends towards both axes. It never touches an axis, because y can never be zero. As x grows, y shrinks. As x gets close to zero, y grows without limit. Doubling x halves y. A curve that halves when x doubles is inverse. That is the pattern to look for.",
        "A falling straight line is not inverse proportion. That line also drops as x rises, so the pattern looks similar. But a straight line crosses an axis in the end. Its product xy is not constant. Multiply a few pairs on y = 10 − x and see the product change. Inverse proportion keeps xy at 24 in every pair. A subtraction pattern would fall by a fixed amount instead. A fixed journey is the everyday example. Twice the speed takes half the time, so speed times time stays the same.",
      ],
    },
    {
      heading: "Choose the model from the relationship",
      paragraphs: [
        "Two points can fit more than one model, so test both. Direct proportion needs a constant ratio. Inverse proportion needs a constant product. With several pairs, work out both values in a table. The one that stays steady is the model. A steady difference means neither model fits. With a description, reason about the cause instead. A fixed distance makes speed and time inverse. A fixed price makes cost and quantity direct. Ask what happens when one quantity doubles. The answer names the model.",
        "The constant carries units, and the units say what it means. In a direct model, k is the amount of y for each unit of x. In an inverse model, k is a product, so its units are multiplied. Units tell a rate from a total. Units also catch an upside-down model. A tidy number with the wrong units is still wrong. Suppose 4 pens cost £6. Then k is £1.50 for each pen. Suppose 6 painters take 4 days. Then k is 24 painter-days. Read the units before you trust the number.",
      ],
    },
  ],
  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "k is the constant of proportionality (no unit); x and y are quantities in matching units. The equation says y = kx, so y ÷ x = k, and the graph is a straight line through the origin.",
      notation: "y = kx; y/x = k",
      caption:
        "When y = 6 and x = 4, k = 1.5. The point (10, 15) sits on the same line. The plotted points are (0, 0), (2, 3), (4, 6), (6, 9) and (10, 15).",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: 16,
          points: [
            { x: 0, y: 0 },
            { x: 2, y: 3 },
            { x: 4, y: 6 },
            { x: 6, y: 9 },
            { x: 10, y: 15 },
          ],
          line: { gradient: 1.5, intercept: 0 },
        },
        caption:
          "A straight line through the origin. Every plotted point has y/x = 1.5. So doubling x doubles y. A fixed starting cost would move the line off the origin.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "k is the constant product, with no unit; x and y are quantities in matching units. The equation says y = k/x, so x times y always equals k, and the graph curves towards both axes without touching them.",
      notation: "y = k/x; xy = k",
      caption:
        "When y = 6 and x = 4, k = 24. Then x = 8 gives y = 3. The plotted points are (1, 24), (2, 12), (3, 8) and (4, 6). They continue as (6, 4), (8, 3) and (12, 2).",
      figure: {
        spec: {
          kind: "scatter",
          xLabel: "x",
          yLabel: "y",
          xMin: 0,
          xMax: 12,
          yMin: 0,
          yMax: 25,
          points: [
            { x: 1, y: 24 },
            { x: 2, y: 12 },
            { x: 3, y: 8 },
            { x: 4, y: 6 },
            { x: 6, y: 4 },
            { x: 8, y: 3 },
            { x: 12, y: 2 },
          ],
        },
        caption:
          "The points curve towards both axes and never reach either. As x grows, y shrinks, and xy stays 24. A falling straight line would cross an axis. It would not keep a constant product.",
      },
    },
    {
      id: "r3",
      kind: "maths.graph",
      body:
        "x and y are the two plotted quantities in matching units. The graph shows direct proportion is a straight line from the origin where y = 1.5x, while inverse proportion is a curve where y = 24/x.",
      notation: "direct: y = 1.5x; inverse: y = 24/x",
      caption:
        "The direct line doubles both coordinates together. The inverse curve halves the height when the width doubles.",
    },
  ],
  workedExamples: [
    {
      id: "w1",
      prompt:
        "y is directly proportional to x. y = 6 when x = 4. Find k, then find y when x = 10.",
      steps: [
        {
          move: "Write y = kx. Put in the known pair: 6 = 4k.",
          why:
            "Direct proportion means y/x is constant. One pair finds the constant.",
        },
        {
          move: "Solve: k = 6/4 = 1.5.",
          why:
            "The constant is the y for one unit of x. It is also the gradient.",
        },
        {
          move: "Put x = 10 in: y = 1.5 × 10 = 15.",
          why:
            "The same constant works for every pair. (10, 15) is on the line.",
        },
      ],
      answer: "k = 1.5, and y = 15 when x = 10.",
    },
    {
      id: "w2",
      prompt:
        "y is inversely proportional to x. y = 6 when x = 4. Find k, then find y when x = 8.",
      steps: [
        {
          move: "Write y = k/x. Put in the pair: 6 = k/4.",
          why:
            "Inverse proportion means xy is constant. The pair gives it.",
        },
        {
          move: "Multiply by 4: k = 24.",
          why:
            "The constant is the product, not the ratio. The ratio here is 1.5.",
        },
        {
          move: "Put x = 8 in: y = 24/8 = 3.",
          why:
            "Doubling x from 4 to 8 halves y from 6 to 3. That is inverse proportion.",
        },
      ],
      answer: "k = 24, and y = 3 when x = 8.",
    },
  ],
  misconceptions: [
    {
      id: "m1",
      belief: "Every straight-line graph shows direct proportion.",
      whyItFails:
        "Direct proportion needs the line to pass through the origin. Take y = 2x + 5. It is straight, but y/x changes with x. At x = 0 it gives 5, not 0. That 5 is a starting cost.",
      correction:
        "Check the line is straight and passes (0, 0). If it misses the origin, it is linear, not proportional.",
      contrast: {
        wrong: "y = 2x + 5 is direct proportion.",
        right: "y = 2x is direct proportion; y = 2x + 5 is only linear.",
      },
    },
    {
      id: "m2",
      belief: "Inverse proportion means y falls as x rises, so any falling graph is inverse.",
      whyItFails:
        "A straight line with a negative gradient also falls. It crosses the axes in the end. Its product xy is not constant. Inverse proportion has a fixed product and a curve.",
      correction:
        "Multiply each pair. If xy stays the same, the model is inverse. A steady difference or ratio means another model.",
      contrast: {
        wrong: "y = 10 − x is inverse proportion.",
        right: "y = 10/x is inverse proportion.",
      },
    },
  ],
  guidedPractice: [
    {
      id: "p1",
      prompt: "If y is directly proportional to x and y = 12 when x = 3, find k.",
      hint: "Divide y by x, because direct proportion has a constant ratio.",
      answer: "k = 12/3 = 4.",
      feedback: {
        correct: "You divided y by x for the constant ratio.",
        incorrect:
          "Direct proportion gives k = y/x, so k = 4, not 36.",
      },
    },
    {
      id: "p2",
      prompt: "If y is inversely proportional to x and y = 8 when x = 2, find y when x = 4.",
      hint: "Find the constant product first, then divide by the new x.",
      answer: "k = 16, so y = 16/4 = 4.",
      feedback: {
        correct: "You used the constant product and halved y when x doubled.",
        incorrect:
          "The constant is 2 × 8 = 16. At x = 4, y = 16/4 = 4, not 16.",
      },
    },
    {
      id: "p3",
      prompt:
        "A car travels a fixed 120 km. Are speed and time directly or inversely proportional? Explain.",
      hint: "At double the speed, what happens to the time for the same distance?",
      answer:
        "Inversely proportional: speed × time = 120, so doubling the speed halves the time.",
      feedback: {
        correct: "You identified the constant product and the halving behaviour.",
        incorrect:
          "The distance is fixed, so speed and time multiply to 120. That constant product makes them inversely proportional.",
      },
    },
  ],
  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "y is directly proportional to x. y = 8 when x = 5. What is the constant of proportionality?",
      modelAnswer: "1.6",
      marking: [
        "Uses k = y/x.",
        "Divides 8 by 5 to get 1.6.",
      ],
      check: { accepted: ["1.6", "8/5"] },
    },
    {
      id: "a2",
      kind: "short-answer",
      prompt:
        "y is inversely proportional to x. y = 10 when x = 3. What is y when x = 5?",
      modelAnswer: "6",
      marking: [
        "Finds the constant product 30.",
        "Divides 30 by 5 to get 6.",
      ],
      check: { accepted: ["6", "six"] },
    },
    {
      id: "a3",
      kind: "constructed-response",
      prompt:
        "Explain how the two graphs differ. Say how a table of values shows which model fits.",
      modelAnswer:
        "A direct graph is a straight line through the origin. Its ratio y/x is constant. An inverse graph is a curve that bends towards both axes. Its product xy is constant. From a table, work out y/x and xy for each pair. Equal ratios mean direct. Equal products mean inverse.",
      marking: [
        "Describes the direct graph as a straight line through the origin.",
        "Describes the inverse graph as a curve with a constant product.",
        "Uses the ratio and product tests on a table to choose the model.",
      ],
    },
  ],
  transfer: [
    {
      id: "t1",
      prompt:
        "A factory's output is directly proportional to the number of machines, and the time to complete an order is inversely proportional to the number of machines. With 6 machines, the factory produces 180 units per hour and takes 10 hours for an order. Find the output and time with 9 machines. Explain why the answers move in opposite directions.",
      whyItTransfers:
        "The lesson treats direct and inverse models separately. The factory combines them in one scenario, so the learner must identify which quantity is direct and which is inverse, then apply the correct constant to each.",
      answer:
        "Output: 180/6 = 30 units per machine per hour, so 9 machines produce 270 units per hour. Time: 6 × 10 = 60 machine-hours, so 9 machines take 60/9 ≈ 6.67 hours. Output rises with machines because it is direct; time falls because the same total work is shared among more machines.",
      marking: [
        "Finds the direct constant 30 units per machine per hour.",
        "Finds the inverse constant 60 machine-hours and divides by 9.",
        "Explains why output increases while time decreases.",
      ],
    },
  ],
  retrieval: [
    {
      id: "x1",
      prompt: "What does the graph of direct proportion look like?",
      answer: "A straight line through the origin.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "What is constant in inverse proportion?",
      answer: "The product of the two quantities, xy = k.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "How can a table distinguish direct from inverse proportion?",
      answer:
        "Check whether y/x is constant (direct) or xy is constant (inverse).",
      when: "month-later",
    },
  ],
  summary: [
    "Direct proportion has a fixed ratio, y = kx, and a line through the origin.",
    "Inverse proportion has a fixed product, y = k/x. Its curve misses both axes.",
    "A straight line with an intercept is linear, not directly proportional.",
    "Use the cause or a table of ratios and products to choose the model.",
  ],
});
