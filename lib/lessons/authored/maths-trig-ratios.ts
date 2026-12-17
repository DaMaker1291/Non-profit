import type { AuthoredLesson } from "../../lesson-contract";

// A TRIG RATIO IS A PROPERTY OF THE ANGLE, NOT OF THE TRIANGLE'S SIZE.
//
// The lesson starts from similar triangles and proportion, because that is why
// sin, cos and tan are constant for a given angle at all: enlarge the triangle
// and every side grows together, so the ratio does not move. The three ratios are
// then a labelling problem before they are a calculator problem. Most errors a
// learner makes here are not arithmetic errors — they are choosing the wrong
// pair of sides, treating sin⁻¹ as a reciprocal, or leaving the calculator in the
// wrong angle mode. Those three are taught as misconceptions with a contrast
// pair, and the worked examples rearrange the ratio BEFORE substituting so the
// unknown is isolated rather than moved by guesswork.
export const MATHS_TRIG_RATIOS: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "trig-ratios",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, geometry and measures: trigonometric ratios in right-angled triangles; angles of elevation and depression",
    level: "Key Stage 4 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the surveyor transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Label the opposite, adjacent and hypotenuse sides of a right triangle relative to a chosen acute angle.",
      evidence:
        "Given a right triangle with the angle marked at a different vertex, the learner names the three sides from that angle and explains why the hypotenuse does not change.",
    },
    {
      statement:
        "Choose sine, cosine or tangent from the pair of sides a question connects, using SOH-CAH-TOA as three ratios rather than three formulas to memorise.",
      evidence:
        "The learner selects sin for opposite and hypotenuse, cos for adjacent and hypotenuse, and tan for opposite and adjacent, and rejects a ratio that uses a side the question does not involve.",
    },
    {
      statement:
        "Rearrange a trig ratio before substituting so the unknown is isolated, then evaluate with the calculator in the correct angle mode.",
      evidence:
        "For sin 35° = x/12 the learner writes x = 12 sin 35° and obtains about 6.88 cm, rather than dividing by sin 35° or using radian mode.",
    },
    {
      statement:
        "Use an inverse trig function to find an angle from two sides, and check that the result is plausible.",
      evidence:
        "For opposite 7 and adjacent 10, the learner writes tan θ = 0.7 and obtains θ ≈ 35.0°, then checks that an acute angle near 35° is consistent with the side lengths.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["straight-lines", "proportion"],
    check: [
      {
        id: "d1",
        question: "A map uses the scale 1 : 25,000. What real distance does 4 cm represent?",
        answer:
          "4 cm × 25,000 = 100,000 cm = 1,000 m = 1 km. The scale multiplies every length by the same factor, so the shape stays the same.",
        targets: ["proportion"],
      },
      {
        id: "d2",
        question: "Find the gradient of the straight line through (1, 2) and (5, 10).",
        answer:
          "Gradient = change in y ÷ change in x = (10 − 2)/(5 − 1) = 8/4 = 2. The gradient compares a vertical change with a horizontal change.",
        targets: ["straight-lines"],
      },
      {
        id: "d3",
        question: "Solve x/12 = 0.6.",
        answer:
          "Multiply both sides by 12: x = 12 × 0.6 = 7.2. The fraction bar means division, so undoing it uses multiplication.",
        targets: ["proportion"],
      },
    ],
  },

  introduction: {
    hook:
      "A ladder leans on a wall. Its foot is 2.1 m from the wall. The ladder is 6 m long. How high does it reach, and how steep is it? You could draw the triangle to scale. There is a faster way. The angle at the ground fixes one ratio: 2.1/6 = 0.35. That ratio belongs to an angle of about 69.5°. The angle then gives the height. Trigonometry is the set of three ratios that links an angle to two sides.",
    why:
      "Right triangles show up wherever you measure a height from a distance. That covers ramps, roofs, trees, cliffs and satellite dishes. The three ratios also lead on to waves and circles. The key idea is not the sin button on a calculator. It is this. For a fixed angle, every right triangle is a scaled copy of the others. So a ratio of two sides depends only on the angle. That is why a surveyor can find a tower's height without climbing it.",
  },

  explanation: [
    {
      heading: "Similar triangles make the ratios constant",
      paragraphs: [
        "Two right triangles with the same acute angle are similar. One is an enlargement of the other. Each side of the large triangle is the same multiple of the small one. That multiplier cancels inside a ratio. Take sides 3, 4, 5 and sides 6, 8, 10. Opposite over hypotenuse is 3/5 in the first. It is 6/10 = 3/5 in the second. So the ratio depends on the angle, not on the size.",
        "This is the proportion idea applied to a shape. A scale factor changes lengths but not the comparisons between them. Double every side and the sine, cosine and tangent stay the same. So one table of trig values can serve every triangle. It records a property of the angle, not of one drawing.",
        "Each ratio comes from a right triangle and one acute angle. The hypotenuse is opposite the right angle. It is always the longest side. The opposite side faces the chosen angle and does not touch it. The adjacent side touches the angle but is not the hypotenuse. Mark the angle first, then name the sides from it.",
      ],
    },
    {
      heading: "SOH-CAH-TOA picks one of three side pairs",
      paragraphs: [
        "Sine compares the opposite side with the hypotenuse: sin θ = opposite/hypotenuse. Cosine compares the adjacent side with the hypotenuse: cos θ = adjacent/hypotenuse. Tangent compares opposite with adjacent: tan θ = opposite/adjacent. SOH-CAH-TOA names those three pairs in order. Use it to ask which two sides the question connects.",
        "Mark the side you know and the side you need. Opposite and hypotenuse means sine. Adjacent and hypotenuse means cosine. Opposite and adjacent means tangent. A ratio that uses a side the question never mentions is the wrong choice. The arithmetic can be right and the answer still wrong. Suppose the question gives the angle and the hypotenuse, then asks for the adjacent side. Cosine is the direct route, and sine would bring in the opposite side.",
        "The angle must be an acute angle, not the right angle. The side opposite the right angle is the hypotenuse. The other two sides are the legs. If the marked angle sits at the top, the labels move with it. Redraw the triangle with the angle marked. That is usually quicker than remembering the old picture.",
      ],
    },
    {
      heading: "Rearrange before you substitute",
      paragraphs: [
        "A trig equation is an equation like any other. Take sin 35° = x/12. Multiply both sides by 12, and x = 12 sin 35°. Now take cos 62° = 15/x. The unknown is underneath, so multiply by x and divide by cos 62°. That gives x = 15/cos 62°. For tan 40° = 7/x, the same steps give x = 7/tan 40°. Isolate the unknown first and the calculator work is one step.",
        "Putting numbers in before rearranging hides mistakes. One learner writes x = sin 35°/12. They divided when they should multiply, so the answer is far too small. Another multiplies when the unknown was dividing. The rearrangement line is where such errors show. Write it down instead of doing it in your head.",
        "Keep the full calculator value until the last rounding. Round sin 35° to 0.57 and you get 6.84 instead of 6.88. The gap is small here, but it grows in a longer problem. Round the final answer to a sensible number of figures. State the unit. Both lengths must use the same unit before you form the ratio.",
      ],
    },
    {
      heading: "An inverse trig function returns an angle",
      paragraphs: [
        "Two sides are known and the angle is not. The ratio gives a number. The inverse function turns that number back into an angle. If sin θ = 5/13, then θ = sin⁻¹(5/13) ≈ 22.6°. The symbol sin⁻¹ means “the angle whose sine is”. It does not mean 1 divided by sin. Undoing and taking the reciprocal are different operations.",
        "Inverse sine and inverse cosine take values from −1 to 1. A side ratio in a right triangle cannot pass 1. So sin θ = 1.2 is impossible. The mistake is in the labels or the arithmetic, not in the button. Inverse tangent takes any number, because the two legs can be in any proportion. Check the result against the diagram. An acute angle lies between 0° and 90°.",
        "The inverse also recovers an angle from a gradient. A line's gradient is rise over run, which is opposite over adjacent. So tan θ is the gradient. A line with gradient 0.7 makes an angle of tan⁻¹(0.7) ≈ 35° with the horizontal. This is the triangle ratio read on a graph.",
      ],
    },
    {
      heading: "The calculator's angle mode is part of the answer",
      paragraphs: [
        "Sine, cosine and tangent work in degrees or in radians. The two are units for angle, like centimetres and inches for length. In degree mode, sin 30° = 0.5. In radian mode the calculator reads 30 as 30 radians, which is many turns. It returns about −0.988. That is right for 30 radians and wrong for the angle the question asked about.",
        "Check the mode before you evaluate. The mode is a setting, not a fact of mathematics. A quick test is sin 30° = 0.5. A value near −0.988 means radian mode. Use degree mode for a question in degrees. Use radian mode for a question in radians. Do not mix the two in one calculation.",
        "The mode is not the only assumption to check. SOH-CAH-TOA works in right triangles only. A triangle without a right angle needs the sine rule or the cosine rule. Those tools come later. A question may give three sides and no angle. Do not force a right-triangle ratio onto it. Ask first whether there is a right angle, and from which angle you label.",
      ],
    },
    {
      heading: "Check the answer against the triangle",
      paragraphs: [
        "The hypotenuse is longer than either leg. A calculated hypotenuse shorter than a leg means the ratio was upside down. Sine and cosine of an acute angle lie between 0 and 1. A result outside that range cannot be a side ratio. Tangent can be any positive number. A large tangent means a long opposite side, and the picture should show that.",
        "The angles of a triangle add to 180°, and the right angle takes 90°. So the two acute angles add to 90°. If one is 35°, the other is 55°. That gives a second check. The side opposite 55° is the side adjacent to 35°. An angle of 100° in a right triangle is an error. The calculator may still accept the input.",
        "Check the units and the wording at the end. A height is a length. An angle is in degrees or radians. A ratio has no unit. If the question asks for the angle, do not stop at the side. If it asks for a side, do not stop at the ratio. Name what the answer is, add the unit, and round sensibly.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "θ is the angle in degrees; sine is opposite ÷ hypotenuse, cosine is adjacent ÷ hypotenuse, and tangent is opposite ÷ adjacent. The ratios say sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.",
      notation:
        "sin θ = opposite/hypotenuse   ·   cos θ = adjacent/hypotenuse   ·   tan θ = opposite/adjacent",
      caption:
        "SOH-CAH-TOA is a memory aid: Sine uses Opposite over Hypotenuse, Cosine uses Adjacent over Hypotenuse, Tangent uses Opposite over Adjacent.",
      figure: {
        spec: { kind: "right-triangle" },
        caption:
          "The marked acute angle is θ. The hypotenuse is the side opposite the right angle and is always the longest side. The opposite side faces θ and does not touch it. The adjacent side touches θ but is not the hypotenuse. If you marked the other acute angle, opposite and adjacent would swap. The hypotenuse stays where it is.",
      },
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "x is the unknown side length in cm; sine is opposite ÷ hypotenuse for an angle, cosine is adjacent ÷ hypotenuse. The formulas say x = 12 sin 35° ≈ 6.88 and x = 15/cos 62° ≈ 31.95.",
      notation:
        "sin 35° = x/12  →  x = 12 sin 35° ≈ 6.88   ·   cos 62° = 15/x  →  x = 15/cos 62° ≈ 31.95",
      caption:
        "In the first equation the unknown is divided by 12. Multiply both sides by 12. In the second the unknown is underneath. Multiply by x, then divide by cos 62°.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "θ is the angle in degrees; tangent is opposite ÷ adjacent for an angle; sine is opposite ÷ hypotenuse. The inverse rule says tan θ = 0.7 gives θ = tan⁻¹(0.7) ≈ 35.0°, and sin⁻¹(0.5) = 30°.",
      notation:
        "tan θ = 7/10 = 0.7  →  θ = tan⁻¹(0.7) ≈ 35.0°   ·   sin⁻¹(0.5) = 30°",
      caption:
        "tan⁻¹(0.7) asks which angle has tangent 0.7; it is the inverse tangent, which returns an angle. One divided by tan(0.7) is a different number, a ratio. Check with sin⁻¹(0.5) = 30°.",
    },
    {
      id: "r4",
      kind: "maths.graph",
      body:
        "θ is the angle a line makes with the horizontal, in degrees. The tangent of θ is the gradient: rise ÷ run equals opposite ÷ adjacent, so tan θ = 1 gives θ = 45°.",
      notation:
        "gradient = rise/run = opposite/adjacent = tan θ   ·   a line of gradient 1 makes a 45° angle with the horizontal",
      caption:
        "This connects the straight-line gradient to the triangle. A gradient of 1 means equal rise and run. So tan θ = 1 and θ = 45°. A steeper line has a larger gradient and a larger angle.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A right triangle has an angle of 35° and a hypotenuse of 12 cm. Find the side opposite the 35° angle and the side adjacent to it.",
      steps: [
        {
          move: "Label the sides from the 35° angle. The hypotenuse is 12 cm. The opposite side is x and the adjacent side is y.",
          why:
            "The hypotenuse faces the right angle. The opposite side faces the 35° angle. The adjacent side touches it but is not the hypotenuse.",
        },
        {
          move: "Use sine for the opposite side. Sine links opposite and hypotenuse: sin 35° = x/12.",
          why:
            "The question links the unknown opposite side to the known hypotenuse. That is the SOH pair. Cosine would link the adjacent side instead.",
        },
        {
          move: "Multiply both sides by 12 before substituting: x = 12 sin 35° ≈ 6.88 cm.",
          why:
            "The unknown is divided by 12, so multiplication undoes it. Rearranging first keeps the calculator work to one step.",
        },
        {
          move: "Use cosine for the adjacent side: cos 35° = y/12. So y = 12 cos 35° ≈ 9.83 cm.",
          why:
            "The adjacent side and the hypotenuse are the CAH pair. The side adjacent to 35° is opposite the 55° angle.",
        },
        {
          move: "Check: 6.88² + 9.83² ≈ 47.33 + 96.63 = 143.96 ≈ 144 = 12². Both legs are under 12.",
          why:
            "The legs must be shorter than the hypotenuse. Their squares must add to the square of the hypotenuse. The check catches a swapped ratio or a mode error.",
        },
      ],
      answer: "opposite ≈ 6.88 cm and adjacent ≈ 9.83 cm",
    },
    {
      id: "w2",
      prompt:
        "A right triangle has an opposite side of 7 cm and an adjacent side of 10 cm to an unknown acute angle θ. Find θ.",
      steps: [
        {
          move: "The known sides are opposite and adjacent. Use tangent: tan θ = 7/10 = 0.7.",
          why:
            "Tangent is the only ratio that uses these two sides. Sine would need the hypotenuse, which is not given.",
        },
        {
          move: "Apply the inverse tangent: θ = tan⁻¹(0.7).",
          why:
            "0.7 is the tangent of the angle. The inverse function returns the angle with that tangent.",
        },
        {
          move: "In degree mode, θ ≈ 34.99°, which rounds to 35.0°.",
          why:
            "The inverse gives an angle in the mode the calculator uses. The question is in degrees, and the angle must be acute.",
        },
        {
          move: "Check: tan 35° ≈ 0.700. Also 0.7 × 10 = 7, which matches the given sides.",
          why:
            "Putting the angle back into the ratio confirms that the sides and the angle agree.",
        },
      ],
      answer: "θ ≈ 35.0°",
    },
    {
      id: "w3",
      prompt:
        "A tree casts a shadow 14 m long on level ground. The angle of elevation of the sun is 38°. Find the height of the tree.",
      steps: [
        {
          move: "Draw the right triangle. The shadow is the adjacent side, 14 m. The tree is the opposite side, h. The angle at the ground is 38°.",
          why:
            "The angle of elevation is measured upward from the horizontal. The height is opposite it, and the shadow lies along the adjacent side.",
        },
        {
          move: "Use tangent for the height and the shadow: tan 38° = h/14.",
          why:
            "The hypotenuse is not known or needed. TOA is the direct ratio for opposite and adjacent.",
        },
        {
          move: "Rearrange: h = 14 tan 38°.",
          why:
            "The height is divided by 14, so multiplying both sides by 14 isolates it.",
        },
        {
          move: "Evaluate in degree mode: h ≈ 14 × 0.7813 = 10.94 m. So the tree is about 10.9 m tall.",
          why:
            "The answer is a length, so it carries metres. Three significant figures match the given measurements.",
        },
        {
          move: "Check: 10.9/14 ≈ 0.78, close to tan 38° ≈ 0.781. The tree is shorter than the shadow.",
          why:
            "Below 45°, tan θ is under 1. So the opposite side is shorter than the adjacent side. The picture and the ratio agree.",
        },
      ],
      answer: "about 10.9 m",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "The trig ratios work in every triangle. So I can use SOH-CAH-TOA with any two sides.",
      whyItFails:
        "The ratios are defined from a right triangle. Without a right angle there is no hypotenuse in the needed sense. The opposite and adjacent labels do not fix one pair. A triangle with sides 7, 8 and 12 has no right angle. The ratios do not apply.",
      correction:
        "Look for a right angle first. If there is one, label from an acute angle and use SOH-CAH-TOA. If there is not, use the sine rule or the cosine rule.",
      contrast: {
        wrong: "Use sin θ = opposite/hypotenuse in any triangle.",
        right: "Use SOH-CAH-TOA only after identifying a right angle; otherwise use the sine or cosine rule.",
      },
    },
    {
      id: "m2",
      belief: "sin⁻¹(x) means 1/sin(x), so I divide by the sine value.",
      whyItFails:
        "The inverse and the reciprocal are different operations. If sin 30° = 0.5, then sin⁻¹(0.5) = 30°, which is an angle. The reciprocal 1/sin 30° = 2 is not an angle. It does not undo the sine. The number has the wrong meaning.",
      correction:
        "Read sin⁻¹ as “the angle whose sine is”. Use it when two sides are known and the angle is wanted. Use a reciprocal only when the mathematics calls for 1/sin θ.",
      contrast: {
        wrong: "sin⁻¹(0.5) = 1/0.5 = 2",
        right: "sin⁻¹(0.5) = 30°, because sin 30° = 0.5",
      },
    },
    {
      id: "m3",
      belief: "The adjacent side is always horizontal, and the opposite side is always vertical.",
      whyItFails:
        "Opposite and adjacent depend on the chosen angle, not on the page. Turn the triangle, or pick the other acute angle, and the labels swap. A side adjacent to one angle is opposite the other acute angle.",
      correction:
        "Mark the chosen angle first. The opposite side faces it. The adjacent side touches it and is not the hypotenuse. Redraw the triangle so the angle is easy to see, then label.",
      contrast: {
        wrong: "The bottom side is always adjacent and the upright side is always opposite.",
        right: "The labels depend on the marked angle; rotating the triangle rotates the labels with it.",
      },
    },
    {
      id: "m4",
      belief: "The degree or radian setting does not matter if I press the right buttons.",
      whyItFails:
        "Degrees and radians are different units. In degree mode sin 30° = 0.5. In radian mode the same keys give sin 30 radians ≈ −0.988. The calculator answers a different question. So the ratio, the angle and every later step are wrong.",
      correction:
        "Check the mode before evaluating. Use degree mode for a question in degrees. Use radian mode for a question in radians. A quick test is sin 30° = 0.5; a value near −0.988 means radians.",
      contrast: {
        wrong: "sin 30 = −0.988, so the side is negative",
        right: "sin 30° = 0.5 in degree mode; the same number in radian mode is a different angle",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt:
        "A right triangle has a 40° angle and a hypotenuse of 10 cm. Find the side opposite the 40° angle.",
      hint:
        "The hypotenuse and the wanted opposite side form the SOH pair. Rearrange sin 40° = x/10 before you substitute.",
      answer: "x = 10 sin 40° ≈ 6.43 cm",
      feedback: {
        correct:
          "sin 40° = x/10, so x = 10 sin 40° ≈ 6.43 cm. The opposite side is shorter than the hypotenuse, as it must be.",
        incorrect:
          "Use sine for the opposite side and the hypotenuse: sin 40° = x/10. Multiply by 10 to get x = 10 sin 40° ≈ 6.43 cm. Do not divide by sin 40°.",
      },
    },
    {
      id: "p2",
      prompt:
        "A right triangle has a 62° angle and an adjacent side of 15 cm. Find the hypotenuse.",
      hint:
        "The adjacent side and the hypotenuse form the CAH pair. The unknown sits under the line in cos 62° = 15/x.",
      answer: "x = 15/cos 62° ≈ 31.95 cm",
      feedback: {
        correct:
          "cos 62° = 15/x. Multiply by x and divide by cos 62°: x = 15/cos 62° ≈ 31.95 cm. The hypotenuse is longer than the adjacent side.",
        incorrect:
          "The ratio is cos 62° = 15/x. Rearrange to x = 15/cos 62° ≈ 31.95 cm. Multiplying by cos 62° would make the hypotenuse shorter than a leg.",
      },
    },
    {
      id: "p3",
      prompt:
        "A right triangle has an opposite side of 5 cm and a hypotenuse of 13 cm. Find the acute angle θ opposite the 5 cm side.",
      hint:
        "Opposite and hypotenuse form the SOH pair. Use sin θ = 5/13, then the inverse sine.",
      answer: "θ = sin⁻¹(5/13) ≈ 22.62°",
      feedback: {
        correct:
          "sin θ = 5/13 ≈ 0.3846, so θ = sin⁻¹(0.3846) ≈ 22.62°. The angle is acute and the opposite side is the shorter leg.",
        incorrect:
          "Use sine for opposite and hypotenuse: sin θ = 5/13. Then θ = sin⁻¹(5/13) ≈ 22.62°. Do not use 1/sin(5/13); the inverse returns the angle.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt:
        "A right triangle has a 28° angle and a hypotenuse of 20 cm. Find the opposite and adjacent sides, to 2 decimal places.",
      modelAnswer: "opposite ≈ 9.39 cm and adjacent ≈ 17.66 cm",
      marking: [
        "Uses sine for the opposite side: sin 28° = opposite/20, so opposite = 20 sin 28°.",
        "Uses cosine for the adjacent side: cos 28° = adjacent/20, so adjacent = 20 cos 28°.",
        "Evaluates in degree mode and rounds both lengths to 2 decimal places with centimetres.",
      ],
      check: {
        accepted: [
          "opposite ≈ 9.39 cm and adjacent ≈ 17.66 cm",
          "opposite = 9.39 cm, adjacent = 17.66 cm",
          "9.39 cm and 17.66 cm",
          "9.39 and 17.66",
        ],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A learner writes tan 35° = x/12 and then concludes x = tan 35°/12 ≈ 0.058. Explain the rearrangement error. Give the correct value of x. State one check that would have caught it.",
      modelAnswer:
        "The learner divided by 12 when the equation has x divided by 12. Multiplying both sides by 12 gives x = 12 tan 35° ≈ 8.40, not tan 35°/12. A check would notice that the opposite side should be comparable to the adjacent side: tan 35° is about 0.7, so x should be about 12 × 0.7 = 8.4, not 0.058. The units and the size of the triangle make 0.058 cm implausible.",
      marking: [
        "Identifies that both sides must be multiplied by 12, not divided.",
        "Obtains x = 12 tan 35° ≈ 8.40.",
        "Gives a plausibility check, such as tan 35° ≈ 0.7 so x ≈ 8.4, or notes that 0.058 cm is far too small for the given triangle.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A right triangle has an opposite side of 9 cm and an adjacent side of 40 cm to an acute angle θ. Find tan θ and θ, to 2 decimal places.",
      modelAnswer: "tan θ = 9/40 = 0.225, so θ ≈ 12.68°",
      marking: [
        "Forms the tangent ratio from opposite and adjacent: tan θ = 9/40.",
        "Evaluates the ratio as 0.225 and applies the inverse tangent.",
        "Gives θ ≈ 12.68° in degree mode, an acute angle consistent with a small opposite side.",
      ],
      check: {
        accepted: [
          "tan θ = 9/40 = 0.225, so θ ≈ 12.68°",
          "tan θ = 0.225 and θ ≈ 12.68°",
          "0.225; 12.68°",
          "12.68°",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A surveyor measures the angle of elevation to the top of a tower from two points on level ground. From 30 m away the angle is 40°; from 40 m away it is 32°. Calculate the height implied by each measurement. Do the two values agree? Explain what the comparison does and does not prove.",
      whyItTransfers:
        "The learner must set up two different right triangles from a described physical situation, choose tangent both times because the height is opposite and the ground distance is adjacent, and then compare the results rather than treating one calculation as the answer. The final question asks about measurement and model assumptions, which is a different demand from finding a side.",
      answer:
        "From 30 m: h = 30 tan 40° ≈ 25.17 m. From 40 m: h = 40 tan 32° ≈ 24.99 m. The two values agree to about 0.18 m, which is strong evidence that the same height is being measured and that the ground is approximately level. It does not prove the height exactly: the angles are rounded, the ground may not be perfectly horizontal, and the tower may not be vertical. A third measurement or a stated uncertainty would strengthen the conclusion.",
      marking: [
        "Uses tangent for both triangles: h = 30 tan 40° and h = 40 tan 32°.",
        "Obtains approximately 25.17 m and 24.99 m, with the same unit.",
        "Compares the two values and states that they agree to within a small rounding/measurement difference.",
        "Explains that agreement supports the model but does not prove it, naming at least one assumption such as level ground, a vertical tower or rounded angles.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt:
        "A right triangle has a 30° angle and a hypotenuse of 14 cm. Find the opposite side and the adjacent side.",
      answer:
        "opposite = 14 sin 30° = 7 cm; adjacent = 14 cos 30° ≈ 12.12 cm. The side opposite 30° is half the hypotenuse, which is the exact value sin 30° = 1/2.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt:
        "A right triangle has an opposite side of 9 cm and an adjacent side of 12 cm. Find the acute angle θ.",
      answer:
        "tan θ = 9/12 = 0.75, so θ = tan⁻¹(0.75) ≈ 36.87°. The angle is acute and tan θ is less than 1, consistent with the opposite side being shorter than the adjacent side.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "Explain why sin θ cannot equal 1.2 for an acute angle in a right triangle. What would you check if a calculator showed sin 30° ≈ −0.988?",
      answer:
        "Sine is opposite/hypotenuse, and the hypotenuse is the longest side, so the ratio must be between 0 and 1 for an acute angle. A value of 1.2 would mean the opposite side is longer than the hypotenuse, which is impossible. A calculator showing sin 30° ≈ −0.988 is in radian mode; it is evaluating 30 radians, not 30 degrees. Switch to degree mode.",
      when: "month-later",
    },
  ],

  summary: [
    "For a fixed acute angle, every right triangle is a scaled copy, so opposite/hypotenuse, adjacent/hypotenuse and opposite/adjacent depend only on the angle.",
    "Label the sides from the chosen angle: the hypotenuse is opposite the right angle, the opposite faces the angle, and the adjacent touches it but is not the hypotenuse.",
    "SOH-CAH-TOA chooses the ratio from the pair of sides the question connects: sine uses opposite and hypotenuse, cosine uses adjacent and hypotenuse, tangent uses opposite and adjacent.",
    "Rearrange the ratio before substituting, especially when the unknown is in the denominator; then evaluate in the correct angle mode.",
    "An inverse trig function returns an angle from a ratio; sin⁻¹(x) is not 1/sin(x).",
    "SOH-CAH-TOA applies to right triangles only. Check the mode, the side lengths and the size of the angle against the picture before accepting an answer.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "θ is read as “theta”, sin as “sine”, cos as “cosine” and tan as “tangent”. Each ratio is read as a sentence, for example “sine of theta equals opposite divided by hypotenuse”, so the formula is not a string of letters.",
    },
    {
      need: "dyslexia",
      alternative:
        "The side labels are written in words before the symbols, and every rearrangement is on its own line with the operation named: “multiply both sides by 12”. The lesson avoids dense inline chains of algebra.",
    },
    {
      need: "cognitive",
      alternative:
        "Every example follows the same four steps: label the sides, choose the ratio, rearrange, evaluate and check. The repeated routine reduces the number of decisions held at once.",
    },
    {
      need: "colour-vision",
      alternative:
        "Sides are identified by name and position, never by colour. Any diagram described in the text names the opposite, adjacent and hypotenuse explicitly.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no dragging, measuring or interactive triangle construction is required.",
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
        "All teaching prose, examples, practice, assessment and the surveyor transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for trigonometric ratios in right-angled triangles and angles of elevation and depression.",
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
