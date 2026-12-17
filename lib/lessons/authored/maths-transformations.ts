import type { AuthoredLesson } from "../../lesson-contract";

// A TRANSFORMATION IS A RULE APPLIED TO EVERY POINT, NOT A PICTURE THAT LOOKS RIGHT.
//
// The common errors in this topic are description errors: a rotation given
// without its centre, a reflection described as a translation, an enlargement
// whose area is said to double when its lengths do. The lesson therefore makes
// the complete description the object of study — vector, mirror line, centre
// with angle and direction, centre with scale factor — and checks each image by
// applying the rule to coordinates rather than by matching a shape by eye.
// Congruence and similarity are kept separate: the first three transformations
// preserve both length and angle, while an enlargement preserves angle and
// multiplies every length by the same factor.
export const MATHS_TRANSFORMATIONS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "transformations",
  version: "1.1.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, geometry and measures: translation, rotation, reflection and enlargement on a coordinate grid, including fractional and negative scale factors",
    level: "Key Stage 4, GCSE Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the design-transfer task are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Describe a translation completely with a column vector and apply it to every vertex of a shape.",
      evidence:
        "The learner translates a triangle by the vector (4, −1), gives all three image coordinates, and states that the shape's size and orientation are unchanged.",
    },
    {
      statement:
        "Reflect a shape in a given horizontal, vertical or diagonal mirror line and identify the invariant line.",
      evidence:
        "The learner reflects (1, 2), (3, 2) and (2, 4) in y = x to obtain (2, 1), (2, 3) and (4, 2), and explains that points on y = x do not move.",
    },
    {
      statement:
        "Rotate a shape about a stated centre by 90°, 180° or 270°, clockwise or anticlockwise, and describe the rotation fully.",
      evidence:
        "The learner rotates a triangle 90° clockwise about the origin, gives the image coordinates, and names the angle, direction and centre in a complete description.",
    },
    {
      statement:
        "Enlarge a shape from a stated centre by a positive, fractional or negative scale factor, and distinguish the length factor from the area factor.",
      evidence:
        "The learner enlarges a 3 cm by 2 cm rectangle by scale factor 3 to obtain lengths three times as long and an area 9 times as large, and explains why the area factor is 9 rather than 3.",
    },
    {
      statement:
        "Distinguish congruence from similarity and recognise when a single transformation can replace a sequence.",
      evidence:
        "The learner states that translations, reflections and rotations produce congruent images, that an enlargement produces a similar image, and that a 180° rotation about the origin followed by a reflection in the x-axis is the same as a reflection in the y-axis.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["coordinates"],
    check: [
      {
        id: "d1",
        question: "Plot the point (3, −2) and state which axis each coordinate refers to.",
        answer:
          "The first coordinate, 3, is the horizontal x-value; the second, −2, is the vertical y-value. Start at the origin, move 3 right and 2 down.",
        targets: ["coordinates"],
      },
      {
        id: "d2",
        question: "Find the midpoint of the segment joining (1, 1) and (5, 3).",
        answer:
          "The midpoint is ((1 + 5)/2, (1 + 3)/2) = (3, 2). Average each coordinate separately.",
        targets: ["coordinates"],
      },
      {
        id: "d3",
        question: "A point moves 4 units right and 1 unit down. Write this as a column vector.",
        answer:
          "The horizontal change is +4 and the vertical change is −1, so the column vector is (4 over −1). Right and up are positive; left and down are negative.",
        targets: ["coordinates"],
      },
      {
        id: "d4",
        question: "How many units are between (2, 5) and (2, −1)?",
        answer:
          "The x-coordinates are equal, so the distance is the difference of the y-coordinates: 5 − (−1) = 6 units.",
        targets: ["coordinates"],
      },
    ],
  },

  introduction: {
    hook:
      "A logo is a triangle with corners at (1, 1), (3, 1) and (1, 2). A designer slides it, flips it, turns it and enlarges it. Each move needs a full description. A slide needs a vector. A flip needs the mirror line. A turn needs a centre, an angle and a direction. An enlargement needs a centre and a scale factor. A picture alone does not say which move was made. Two turns with different centres can give the same picture. A flip can look like a slide at a glance. The coordinates make the description testable.",
    why:
      "Transformations describe how shapes repeat and how screens move. They also carry two big ideas. One is invariance: what stays the same. The other is similarity: what changes by a common factor. A learner who can name the points that move can reason about patterns and scale. That learner does not depend on a picture that happens to look right.",
  },

  explanation: [
    {
      heading: "A transformation is a rule for every point",
      paragraphs: [
        "A transformation maps each point of a shape to an image point. The original is the object and the result is the image. A prime mark tells them apart: A maps to A′. Apply the rule to every vertex, not just the easy ones. Once the vertices sit in place, the sides follow.",
        "A translation, a reflection and a rotation are rigid moves. They keep every length and every angle, so the image is congruent. An enlargement keeps every angle and multiplies every length by the same factor. So its image is similar, not congruent, unless the factor is 1 or −1. A different size rules out a rigid move.",
        "Orientation is the second check. A translation keeps the shape facing the same way. A reflection reverses the vertex order, so a clockwise triangle becomes anticlockwise. That is why a reflected word reads backwards. A rotation keeps the order and turns the shape. A negative scale factor places the image on the opposite side of the centre and turns the shape through 180°, but it keeps the vertex order.",
      ],
    },
    {
      heading: "Translation: add the same vector to every point",
      paragraphs: [
        "A translation slides a shape. It does not turn it or flip it. A column vector describes it. The top number is the horizontal change and the bottom number the vertical change. Right and up are positive, and left and down are negative. The vector (4, −1) means 4 right and 1 down.",
        "To translate a point, add the vector to its coordinates. Take A(1, 2), B(3, 2) and C(2, 4) and the vector (4, −1). The images are A′(5, 1), B′(7, 1) and C′(6, 3). Every vertex moves the same distance in the same direction. So the sides stay parallel and equal, and the angles do not change.",
        "A translation has no fixed points unless the vector is zero. Every point moves. The vector makes the description complete. “It moved right” is not enough. The distance and the vertical change are part of the rule. A translation never changes the size, the facing or the vertex order.",
      ],
    },
    {
      heading: "Reflection: each point crosses the line at the same distance",
      paragraphs: [
        "A reflection flips a shape across a mirror line. A point and its image sit on opposite sides. Each is the same perpendicular distance from the line. Points on the line do not move, so the line is fixed. A reflection reverses the order of the vertices: a clockwise label becomes anticlockwise.",
        "Each mirror line has a coordinate rule. For the vertical line x = a, y stays and x becomes 2a − x. For the horizontal line y = b, x stays and y becomes 2b − y. For y = x the coordinates swap, so (x, y) becomes (y, x). For y = −x, (x, y) becomes (−y, −x). These rules are shortcuts for the same construction.",
        "Reflect A(1, 2), B(3, 2) and C(2, 4) in y = x. The images are A′(2, 1), B′(2, 3) and C′(4, 2). The side AB was horizontal. Its image is vertical, because the mirror line is diagonal. Lengths and angles stay the same and the vertex order reverses. A point on the line, such as (5, 5), maps to itself.",
      ],
    },
    {
      heading: "Rotation: turn about a centre through a stated angle",
      paragraphs: [
        "A rotation turns a shape about a fixed centre. A full description needs three things: the angle, the direction and the centre. The centre is a point, not a shape. Without it, the same angle gives a different image. A rotation keeps lengths, angles and order, but the shape faces a new way.",
        "About the origin, the common turns have simple rules. A 90° clockwise turn maps (x, y) to (y, −x). A 180° turn maps (x, y) to (−x, −y). A 90° anticlockwise turn maps (x, y) to (−y, x). A 270° clockwise turn is the same as a 90° anticlockwise turn. For another centre, subtract it, apply the rule, then add it back.",
        "Turn A(1, 1), B(3, 1) and C(1, 2) by 90° clockwise about the origin. The images are A′(1, −1), B′(1, −3) and C′(2, −1). The right angle at A is still a right angle and the sides are unchanged. The shape has turned, not flipped, so the order A, B, C still runs clockwise. A 180° turn gives (−1, −1), (−3, −1) and (−1, −2). That matches a factor of −1 from the origin.",
      ],
    },
    {
      heading: "Enlargement: multiply the distance from the centre",
      paragraphs: [
        "An enlargement needs a centre and a scale factor. Draw a ray from the centre through each vertex and measure its distance. The image sits on the same ray at the factor times that distance. A factor above 1 enlarges and a factor between 0 and 1 shrinks. A factor of 1 changes nothing, and the centre is fixed.",
        "From the origin with factor k, (x, y) maps to (kx, ky). With k = 2 the rule gives A′(2, 2), B′(6, 2) and C′(2, 4). Every side is twice as long, so the perimeter doubles. Every angle is unchanged, so the image is similar and not congruent. Area is multiplied by k²: with k = 2 the area is 4 times as large.",
        "A negative factor puts the image on the opposite ray. A factor of −1 maps (x, y) to (−x, −y). The size stays and the shape turns 180°. A factor of −2 also turns it 180° and doubles every length. A negative enlargement is not a reflection. It is a 180° turn plus a scaling. The area factor is k², so it stays positive.",
      ],
    },
    {
      heading: "Describe fully, then check the invariants",
      paragraphs: [
        "Each transformation has its own full description. Give the vector for a translation, and the mirror line for a reflection. Give the angle, the direction and the centre for a rotation. Give the centre and the factor for an enlargement. “It turned” is not a description. The marks need the values that fix the image.",
        "Check size and order first. Equal lengths and angles with the same order mean a translation or a rotation. Equal lengths and angles with a reversed order mean a reflection. Lengths changed by a common factor, with angles unchanged, mean an enlargement. A size change with reversed order means a reflection combined with an enlargement.",
        "Then test one point. Apply the rule to a vertex and see where it lands. For a rotation, the distance from the centre must not change. For a reflection, the mirror line halves the segment between the point and its image. For an enlargement, the centre, the point and the image lie on one line. These checks catch a wrong centre, a sign slip or a swap.",
      ],
    },
    {
      heading: "Sequences and a single equal transformation",
      paragraphs: [
        "Two transformations in a row can match one single transformation. A 180° turn about the origin maps (x, y) to (−x, −y). A reflection in the x-axis then maps that to (−x, y). That is exactly a reflection in the y-axis. Both routes move every point the same way, so they are equivalent.",
        "Not every pair reduces to one basic move. A reflection followed by a slide along its own line is a glide reflection. That is not a translation, a reflection, a rotation or an enlargement. The safe claim is narrower. Test whether the coordinates match a single rule. If they do not, describe the pair.",
        "Order matters. A rotation then a translation usually differs from the translation then the rotation. When a question asks for a sequence, apply the moves in order. Track each vertex. When it asks for one equal move, test a candidate on all vertices. Do not test only the vertex that gave you the idea.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "A, B and C are vertices of the shape, with no unit. The translation adds the vector (4, −1) to every vertex, giving A′(5, 1), B′(7, 1) and C′(6, 3), so size and orientation stay the same.",
      notation:
        "A(1, 2) + (4, −1) = A′(5, 1)   ·   B(3, 2) → B′(7, 1)   ·   C(2, 4) → C′(6, 3)",
      caption:
        "The top number of the vector is the horizontal change. The bottom number is the vertical change. Right and up are positive. Every vertex moves the same way, so the image stays congruent to the object.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x and y are coordinates, with no unit. The rule shows reflection in y = x swaps coordinates as (x, y) → (y, x), and in y = −x as (−y, −x).",
      notation:
        "in y = x: (x, y) → (y, x)   ·   (1, 2) → (2, 1)   ·   in y = −x: (x, y) → (−y, −x)",
      caption:
        "The mirror line cuts every segment between a point and its image. The cut is at a right angle, in the middle. Points on the line stay where they are. A reflection reverses the order of the vertices.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "x and y are coordinates, with no unit. The rule shows 90° clockwise as (x, y) → (y, −x), 180° as (−x, −y), and 90° anticlockwise as (−y, x).",
      notation:
        "90° clockwise: (x, y) → (y, −x)   ·   180°: (x, y) → (−x, −y)   ·   90° anticlockwise: (x, y) → (−y, x)",
      caption:
        "For another centre, subtract the centre. Apply the rule, then add the centre back. A rotation keeps the vertex order and turns the shape through the stated angle.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "k is the scale factor, with no unit; x and y are coordinates, with no unit. The rule shows enlargement: (x, y) → (2x, 2y) when k = 2, with lengths × k and area × k squared.",
      notation:
        "k = 2: (x, y) → (2x, 2y)   ·   lengths ×2   ·   area ×4   ·   k = −1: (x, y) → (−x, −y)",
      caption:
        "The image is similar, not congruent, unless |k| = 1. A negative factor puts the image on the opposite ray. It also turns the shape through 180° about the centre.",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body:
        "k is the scale factor, with no unit. The list shows what each transformation preserves: lengths × k and area × k squared under enlargement, with right angles unchanged; rigid moves keep lengths.",
      notation:
        "translation/rotation: lengths and orientation preserved   ·   reflection: lengths preserved, orientation reversed   ·   enlargement: angles preserved, lengths ×k, area ×k²",
      caption:
        "If the image is a different size, the move is not rigid. If the vertex order reverses with no size change, a reflection is involved. A translation and a rotation keep both.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A triangle has vertices A(1, 2), B(3, 2) and C(2, 4). Translate it by the vector (4, −1) and give the image coordinates.",
      steps: [
        {
          move:
            "Read the vector: 4 right and 1 down. A translation adds the same vector to every vertex.",
          why:
            "The top number is horizontal and the bottom is vertical. The signs say right and down.",
        },
        {
          move: "A′ = (1 + 4, 2 − 1) = (5, 1).",
          why:
            "Add the horizontal part to x and the vertical part to y. The prime marks the image point.",
        },
        {
          move: "B′ = (3 + 4, 2 − 1) = (7, 1).",
          why:
            "Every vertex moves by the same vector. So AB stays horizontal and the same length.",
        },
        {
          move: "C′ = (2 + 4, 4 − 1) = (6, 3).",
          why:
            "Rule every vertex, or you may draw the right size in the wrong place.",
        },
        {
          move:
            "The images are A′(5, 1), B′(7, 1) and C′(6, 3). The image is congruent and faces the same way.",
          why:
            "A translation keeps the lengths, the angles and the facing. That is the check.",
        },
      ],
      answer: "A′(5, 1), B′(7, 1), C′(6, 3)",
    },
    {
      id: "w2",
      prompt:
        "Reflect the triangle A(1, 2), B(3, 2), C(2, 4) in the line y = x. Give the image coordinates and state what stays fixed.",
      steps: [
        {
          move:
            "For a reflection in y = x, swap the coordinates: (x, y) → (y, x).",
          why:
            "Every point on y = x has equal coordinates, so a flip swaps the two distances.",
        },
        {
          move: "A′ = (2, 1) and B′ = (2, 3).",
          why:
            "Each swap puts the image across y = x at the same perpendicular distance.",
        },
        {
          move: "C′ = (4, 2).",
          why:
            "Every vertex follows the same rule. The vertical side AC becomes horizontal.",
        },
        {
          move:
            "The line y = x is fixed. A point such as (5, 5) maps to itself.",
          why:
            "A point on the mirror line has no distance from it, so it cannot move.",
        },
        {
          move:
            "The images are A′(2, 1), B′(2, 3) and C′(4, 2). The order of the vertices is reversed.",
          why:
            "Equal lengths with a reversed order is the mark of a reflection.",
        },
      ],
      answer: "A′(2, 1), B′(2, 3), C′(4, 2); the line y = x is fixed",
    },
    {
      id: "w3",
      prompt:
        "Rotate the triangle A(1, 1), B(3, 1), C(1, 2) through 90° clockwise about the origin. Give the image coordinates and describe the rotation fully.",
      steps: [
        {
          move:
            "For a 90° clockwise turn about the origin, use (x, y) → (y, −x).",
          why:
            "A quarter turn clockwise sends the positive x-direction to the negative y-direction.",
        },
        {
          move: "A′ = (1, −1) and B′ = (1, −3).",
          why:
            "The old y becomes the new x. The old x becomes the new y with its sign changed.",
        },
        {
          move: "C′ = (2, −1).",
          why:
            "C sat above A, and after the turn it sits right of A′. A sketch confirms the quarter turn.",
        },
        {
          move:
            "The full description is a 90° clockwise rotation about the origin (0, 0).",
          why:
            "Angle, direction and centre are all needed. “90°” alone leaves the image open.",
        },
        {
          move:
            "The images are A′(1, −1), B′(1, −3) and C′(2, −1). The vertex order still turns the same way.",
          why:
            "A rotation keeps orientation, so the image is congruent. The distance from the origin does not change.",
        },
      ],
      answer: "A′(1, −1), B′(1, −3), C′(2, −1); 90° clockwise about the origin",
    },
    {
      id: "w4",
      prompt:
        "Enlarge the triangle A(1, 1), B(3, 1), C(1, 2) by scale factor 2 from the origin. Give the image coordinates and state the effect on area.",
      steps: [
        {
          move:
            "For an enlargement from the origin, use (x, y) → (2x, 2y).",
          why:
            "Each coordinate is a distance from the origin. Doubling both puts every point twice as far away.",
        },
        {
          move: "A′ = (2, 2), B′ = (6, 2) and C′ = (2, 4).",
          why:
            "Every vertex is doubled. The image sides stay parallel to the object sides.",
        },
        {
          move:
            "The object area is ½ × 2 × 1 = 1 square unit. The image area is ½ × 4 × 2 = 4 square units.",
          why:
            "The base and the height both double, so the area grows by 2 × 2. A grid count confirms 4.",
        },
        {
          move:
            "The length factor is 2 and the area factor is 2² = 4. The image is similar, not congruent.",
          why:
            "An enlargement keeps the angles, so the shape is the same in form. It changes lengths by k and area by k².",
        },
        {
          move:
            "The images are A′(2, 2), B′(6, 2) and C′(2, 4). Every length doubles and the area is 4 times as large.",
          why:
            "Both factors belong in the answer. “Area doubles” confuses the length factor with the area factor.",
        },
      ],
      answer: "A′(2, 2), B′(6, 2), C′(2, 4); area ×4",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "A reflection in the x-axis changes the x-coordinate, because the mirror is horizontal.",
      whyItFails:
        "A reflection in the x-axis keeps the horizontal position and flips the vertical distance: (x, y) → (x, −y). Changing x would be a reflection in the y-axis. The axis in the name is the line the point moves across, so the other coordinate stays.",
      correction:
        "Reflect (3, 4) in the x-axis and you get (3, −4). Reflect it in the y-axis and you get (−3, 4). Sketch the mirror line and see which coordinate is perpendicular to it.",
      contrast: {
        wrong: "Reflect (3, 4) in the x-axis → (−3, 4)",
        right: "Reflect (3, 4) in the x-axis → (3, −4)",
      },
    },
    {
      id: "m2",
      belief: "A rotation is fully described by its angle.",
      whyItFails:
        "The same angle about different centres gives different images. A 90° clockwise turn about the origin differs from the same turn about (5, 0). The direction matters too, unless the angle is 180°.",
      correction:
        "Give three facts: the angle, the direction and the centre. Then turn one vertex and check that its distance from the centre is the same.",
      contrast: {
        wrong: "Rotate 90°",
        right: "Rotate 90° clockwise about the origin (0, 0)",
      },
    },
    {
      id: "m3",
      belief: "An enlargement by scale factor 2 doubles the area.",
      whyItFails:
        "A factor of k multiplies every length by k, so it multiplies area by k². A 3 cm by 2 cm rectangle has area 6 cm². Its image with k = 2 is 6 cm by 4 cm. The area is 24 cm², which is 4 times as large. Doubling the area would need a length factor of √2.",
      correction:
        "Keep the two factors apart: lengths ×k and area ×k². For k = 3 the lengths are ×3 and the area is ×9. For k = 1/2 the lengths are ×1/2 and the area is ×1/4.",
      contrast: {
        wrong: "k = 2, so the area doubles from 6 cm² to 12 cm²",
        right: "k = 2, so the area is 4 × 6 = 24 cm²",
      },
    },
    {
      id: "m4",
      belief: "A negative scale factor is impossible, or it gives the same image.",
      whyItFails:
        "A negative factor puts the image on the opposite ray from the centre. With k = −1, (x, y) maps to (−x, −y). The size is the same and the shape turns 180°. With k = −2 it is also twice as large. The area factor is k², so it is positive.",
      correction:
        "Plot the centre, the object point and the image point. With a negative factor the centre sits between them. A factor of −1 is a half-turn, not a reflection.",
      contrast: {
        wrong: "k = −1 gives the same image as k = 1",
        right: "k = −1 gives (−x, −y), a half-turn about the centre",
      },
    },
    {
      id: "m5",
      belief: "A translation changes the shape's size or turns it around.",
      whyItFails:
        "A translation only slides. Every point moves by the same vector, so lengths, angles and order stay. A size change means an enlargement. A turn means a rotation, and a reversal means a reflection.",
      correction:
        "Compare one side and one angle before and after. If both match and the shape faces the same way, the move is a translation. Then find the vector by subtracting the object from the image.",
      contrast: {
        wrong: "The triangle got bigger, so it was translated",
        right: "The triangle kept its size and orientation, so it was translated; its vector is image − object",
      },
    },
    {
      id: "m6",
      belief: "Any two transformations together equal one of the four basic moves.",
      whyItFails:
        "A reflection followed by a slide along its own line is a glide reflection. That is not a translation, reflection, rotation or enlargement. Even when one move is equivalent, the order matters. A rotation then a slide differs from the slide then the rotation.",
      correction:
        "Test a candidate single rule on every vertex. If the coordinates disagree, keep the sequence in the answer. Do not force a pair into a name just because the picture looks familiar.",
      contrast: {
        wrong: "Reflect then slide is just a translation",
        right: "Reflect in a line then slide along it is a glide reflection, not one of the four basic moves",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "Translate the point (−2, 3) by the vector (5, −4).",
      hint: "Add the horizontal part to x and the vertical part to y.",
      answer: "(3, −1)",
      feedback: {
        correct:
          "(−2 + 5, 3 − 4) = (3, −1). The point moves 5 right and 4 down.",
        incorrect:
          "Add each part on its own: x = −2 + 5 = 3 and y = 3 − 4 = −1. The image is (3, −1), not (7, −1) or (3, 7).",
      },
    },
    {
      id: "p2",
      prompt: "Reflect the point (4, −1) in the x-axis.",
      hint: "The x-axis is horizontal, so x stays and y changes sign.",
      answer: "(4, 1)",
      feedback: {
        correct:
          "(4, −1) → (4, 1). The point crosses the x-axis and stays the same distance from it.",
        incorrect:
          "A reflection in the x-axis changes only the sign of y: (4, −1) → (4, 1). Changing x would be a reflection in the y-axis.",
      },
    },
    {
      id: "p3",
      prompt: "Rotate the point (2, 5) through 180° about the origin.",
      hint: "A half-turn about the origin changes the sign of both coordinates.",
      answer: "(−2, −5)",
      feedback: {
        correct:
          "(2, 5) → (−2, −5). The point lands opposite the origin, the same distance away.",
        incorrect:
          "For 180° about the origin, both signs change: (−2, −5). One sign alone would be a reflection, not a half-turn.",
      },
    },
    {
      id: "p4",
      prompt:
        "Enlarge the point (3, −2) by scale factor 3 from the origin. Give the image and the area factor.",
      hint: "Multiply both coordinates by 3. The area factor is the square of the length factor.",
      answer: "(9, −6); area ×9",
      feedback: {
        correct:
          "(3 × 3, −2 × 3) = (9, −6). Lengths are 3 times as long, so the area is 3² = 9 times as large.",
        incorrect:
          "Multiply each coordinate by the factor: (9, −6). The area factor is 9, not 3, because area has two dimensions.",
      },
    },
    {
      id: "p5",
      prompt: "Reflect the point (2, 5) in the line y = x.",
      hint: "Reflection in y = x swaps the coordinates.",
      answer: "(5, 2)",
      feedback: {
        correct:
          "(2, 5) → (5, 2). The point and its image sit the same perpendicular distance from the diagonal.",
        incorrect:
          "Swap the coordinates for y = x: (5, 2). Changing the signs would be a reflection in y = −x.",
      },
    },
    {
      id: "p6",
      prompt: "Rotate the point (3, 1) through 90° anticlockwise about the origin.",
      hint: "A 90° anticlockwise turn maps (x, y) to (−y, x).",
      answer: "(−1, 3)",
      feedback: {
        correct:
          "(−1, 3). The old y becomes the new negative x. The old x becomes the new y.",
        incorrect:
          "Use (x, y) → (−y, x): (3, 1) → (−1, 3). The clockwise rule gives (1, −3), a different quarter turn.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "Translate the point (1, −2) by the vector (−3, 5).",
      modelAnswer: "(−2, 3)",
      marking: [
        "Adds the horizontal component: 1 + (−3) = −2.",
        "Adds the vertical component: −2 + 5 = 3.",
      ],
      check: {
        accepted: ["(−2, 3)", "(-2, 3)", "−2, 3", "-2, 3"],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "Triangle ABC has vertices A(1, 1), B(3, 1) and C(1, 2). Its image has vertices A′(1, −1), B′(1, −3) and C′(2, −1). Describe fully the single transformation that maps ABC to A′B′C′. Explain how your description accounts for every vertex.",
      modelAnswer:
        "The transformation is a rotation of 90° clockwise about the origin (0, 0). The rule (x, y) → (y, −x) gives A(1, 1) → (1, −1), B(3, 1) → (1, −3) and C(1, 2) → (2, −1), which are exactly A′, B′ and C′. Lengths and angles are unchanged and the order of the vertices still turns the same way, so it is a rotation rather than a reflection. The distances from the origin are unchanged: A and A′ are both √2 from the origin.",
      marking: [
        "Names a rotation, not a reflection or translation.",
        "Gives the angle 90° and the direction clockwise.",
        "Gives the centre as the origin (0, 0).",
        "Applies the rule (x, y) → (y, −x) to all three vertices or otherwise verifies all three images.",
        "Explains that lengths and orientation are preserved, so the image is congruent.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A rectangle is 3 cm by 2 cm. It is enlarged by scale factor 3. Find the area of the image.",
      modelAnswer: "54 cm²",
      marking: [
        "Finds the original area: 3 × 2 = 6 cm².",
        "Uses the area factor k² = 9, not k = 3, to obtain 54 cm².",
      ],
      check: {
        accepted: ["54 cm²", "54 cm2", "54"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt: "Reflect the point (3, −4) in the line y = x.",
      modelAnswer: "(−4, 3)",
      marking: [
        "Swaps the coordinates for reflection in y = x.",
        "Obtains (−4, 3), keeping both signs correctly.",
      ],
      check: {
        accepted: ["(−4, 3)", "(-4, 3)", "−4, 3", "-4, 3"],
      },
    },
    {
      id: "a5",
      kind: "constructed-response",
      prompt:
        "A shape is enlarged by scale factor −1 about the origin. Describe the image and explain why this is not a reflection.",
      modelAnswer:
        "The rule is (x, y) → (−x, −y): every point moves to the opposite side of the origin, the same distance away. The image is the same size as the object, so the area factor is (−1)² = 1. The shape is rotated through 180° about the origin, so its orientation is preserved; a reflection would reverse the order of the vertices. A negative scale factor is therefore a half-turn combined with a scaling, not a mirror image.",
      marking: [
        "Gives the coordinate rule (x, y) → (−x, −y).",
        "States that the image is the same size and the area factor is 1.",
        "Identifies the half-turn about the origin.",
        "Distinguishes rotation, which preserves orientation, from reflection, which reverses it.",
      ],
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A rectangle 3 cm by 2 cm is enlarged by scale factor 2 about the origin, and its image is then enlarged by scale factor 3 about the origin. Find the single enlargement from the original rectangle to the final image. Give the final area. Then a point (2, 3) is rotated 180° about the origin and reflected in the x-axis. Show that this equals a reflection in the y-axis. Explain why the order of two moves matters in general.",
      whyItTransfers:
        "The learner must compose two enlargements into one scale factor, distinguish the length factor from the area factor, track a point through two different transformations, and justify an equivalence by coordinates rather than by appearance. The final explanation tests whether the learner understands that transformations are functions applied in order.",
      answer:
        "The combined enlargement has scale factor 2 × 3 = 6 about the origin. The original area is 3 × 2 = 6 cm²; the final area is 6 × 6² = 216 cm². For the point: a 180° rotation about the origin maps (2, 3) to (−2, −3); reflection in the x-axis maps that to (−2, 3), which is the reflection of (2, 3) in the y-axis. The two-step sequence is therefore equivalent to that single reflection. In general the order matters: a rotation followed by a translation usually gives a different image from the translation followed by the rotation, because the translation moves the centre the second transformation acts about.",
      marking: [
        "Multiplies the scale factors to obtain 6, not adds them to obtain 5.",
        "Uses the area factor 6² = 36 and obtains 216 cm².",
        "Tracks (2, 3) through the half-turn to (−2, −3) and the reflection to (−2, 3).",
        "Recognises (−2, 3) as the reflection of (2, 3) in the y-axis.",
        "Explains that order matters because the second transformation acts on the image, including its centre.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "Translate (2, −3) by the vector (−4, 1).",
      answer:
        "(2 − 4, −3 + 1) = (−2, −2). The point moves 4 left and 1 up.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "Reflect (−3, 5) in the y-axis.",
      answer:
        "Reflection in the y-axis changes the sign of x: (−3, 5) → (3, 5). The y-coordinate stays the same.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt: "Rotate (4, −2) through 90° clockwise about the origin.",
      answer:
        "Use (x, y) → (y, −x): (4, −2) → (−2, −4). The point is a quarter turn clockwise from its original position.",
      when: "week-later",
    },
    {
      id: "x4",
      prompt:
        "A shape of area 20 cm² is enlarged by scale factor 1/2. Find the image area.",
      answer:
        "The area factor is (1/2)² = 1/4, so the image area is 20 ÷ 4 = 5 cm². The lengths are halved, but the area is quartered.",
      when: "month-later",
    },
    {
      id: "x5",
      prompt: "Enlarge (−2, 3) by scale factor −1 about the origin.",
      answer:
        "(−2, 3) → (2, −3). A negative factor of −1 is a half-turn about the origin: both coordinates change sign, and the size is unchanged.",
      when: "month-later",
    },
  ],

  summary: [
    "A transformation is a rule applied to every point; the image is marked with primes, A → A′.",
    "Translation: add the same column vector to every vertex; lengths, angles and orientation are unchanged.",
    "Reflection: each point crosses the mirror line at the same perpendicular distance; points on the line are fixed and orientation is reversed.",
    "Rotation: give the angle, the direction and the centre. About the origin, 90° clockwise is (x, y) → (y, −x) and 180° is (x, y) → (−x, −y).",
    "Enlargement: give the centre and scale factor; lengths ×k, area ×k², angles unchanged. A negative k places the image on the opposite ray and turns it 180°.",
    "Translations, reflections and rotations produce congruent images; an enlargement produces a similar image unless |k| = 1.",
    "A complete description names every parameter: vector, mirror line, angle with direction and centre, or centre and scale factor.",
    "Check a proposed rule on all vertices, and check the invariants — size, angle and orientation — before accepting the description.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every transformation is described in words and coordinates: “A prime is at five, one”, “reflect in the line y equals x”, “rotate ninety degrees clockwise about the origin”. The rule is stated before the picture, so the diagram is not required to follow the reasoning.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each transformation has its own section and its own worked example. Coordinate pairs are written with the x-value first and the y-value second, consistently, and the direction words are kept beside the numbers rather than replaced by arrows.",
    },
    {
      need: "cognitive",
      alternative:
        "The lesson uses one description frame for each move: translation → vector; reflection → line; rotation → angle, direction, centre; enlargement → centre, factor. The invariant check is the same three questions every time: same size, same angles, same orientation?",
    },
    {
      need: "colour-vision",
      alternative:
        "Object and image are distinguished by prime labels and coordinates, not by colour. The mirror line is named by its equation, and the centre of rotation or enlargement is named by its coordinates.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no dragging, tracing or interactive rotation is required. A learner may use tracing paper or a sketch, but the coordinate rules provide a complete non-manipulative route.",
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
        "All teaching prose, examples, practice, assessment and the design-transfer task are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for translations, reflections, rotations and enlargements.",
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
