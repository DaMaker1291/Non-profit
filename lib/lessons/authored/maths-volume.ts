import type { AuthoredLesson } from "../../lesson-contract";

// FILLING AND WRAPPING ARE TWO DIFFERENT MEASUREMENTS.
//
// The reported error in this topic is almost never arithmetic: a learner
// multiplies three lengths and calls the answer "area", or wraps a box and
// reports square centimetres as if they were millilitres. The lesson therefore
// opens with a tank that asks both questions about the same dimensions, keeps
// cubic and square units visible in every line, and treats the scale factor as
// a statement about DIMENSIONS — lengths once, area twice, volume three times.
// Capacity is included because a volume in cm³ and a bottle in litres are the
// same quantity in two languages, and the conversion is where mixed units hide.
export const MATHS_VOLUME: AuthoredLesson = {
  contract: "openmind.lesson/1.0",
  conceptId: "volume",
  version: "1.0.0",
  subject: "maths",
  curriculum: {
    reference:
      "GCSE Mathematics, geometry and measures: volume and surface area of cuboids, prisms and cylinders, and capacity in cubic units",
    level: "Key Stage 3 to GCSE Foundation and Higher",
    note:
      "Scope cited against the published GCSE mathematics subject content. All explanations, examples, practice, assessment and the fish-tank transfer are original. No specification, textbook or examination text is reproduced.",
  },
  declaredStatus: "draft",

  objectives: [
    {
      statement:
        "Explain volume as the number of unit cubes a solid contains, and give a volume in cubic units rather than square units.",
      evidence:
        "The learner explains why a 3 cm by 4 cm by 5 cm cuboid holds 60 centimetre cubes and writes the result as 60 cm³, not 60 cm².",
    },
    {
      statement:
        "Calculate the volume of a cuboid, a prism and a cylinder using the area of the cross-section times the length or height.",
      evidence:
        "The learner finds a cuboid volume from lwh, a prism volume from cross-section area times length, and a cylinder volume from πr²h, choosing the radius rather than the diameter.",
    },
    {
      statement:
        "Calculate surface area from a net, keeping square units distinct from the volume's cubic units.",
      evidence:
        "The learner finds the surface area of a 3 cm by 4 cm by 5 cm cuboid as 94 cm² by adding all six faces, and does not report it in cm³.",
    },
    {
      statement:
        "Use the scaling laws: multiplying every length by k multiplies area by k² and volume by k³.",
      evidence:
        "The learner explains why doubling a cube's side multiplies its volume by 8 and its surface area by 4, and applies the same rule to a cylinder.",
    },
    {
      statement:
        "Convert between cubic centimetres, millilitres, litres and cubic metres in a practical capacity problem.",
      evidence:
        "The learner converts 72,000 cm³ to 72 L and 2.5 L to 2,500 cm³, and does not use 100 cm³ for 1 m³.",
    },
  ],

  priorKnowledge: {
    conceptIds: ["area-perimeter"],
    check: [
      {
        id: "d1",
        question: "Find the area of a rectangle 7 cm by 4 cm.",
        answer:
          "A = 7 × 4 = 28 cm². Area is measured in square units because it counts unit squares.",
        targets: ["area-perimeter"],
      },
      {
        id: "d2",
        question: "Find the area of a triangle with base 10 cm and perpendicular height 6 cm.",
        answer:
          "A = ½ × 10 × 6 = 30 cm². The height must be perpendicular to the base.",
        targets: ["area-perimeter"],
      },
      {
        id: "d3",
        question: "Find the area of a circle with radius 3 cm, leaving π in the answer.",
        answer:
          "A = πr² = π × 3² = 9π cm², approximately 28.3 cm². The radius is squared, not doubled.",
        targets: ["area-perimeter"],
      },
      {
        id: "d4",
        question: "How many square centimetres are in 1 m²?",
        answer:
          "1 m = 100 cm, so 1 m² = 100 × 100 = 10,000 cm². A length factor of 100 becomes 100² for area.",
        targets: ["area-perimeter"],
      },
    ],
  },

  introduction: {
    hook:
      "A fish tank is 60 cm long, 30 cm wide and 40 cm high. Two questions use the same three lengths. How much water fills the tank? How much glass makes its sides? The water is 72,000 cm³, which is 72 litres. The glass is 9,000 cm². One answer counts cubes inside the tank. The other counts squares on its surface. Mixing them up is the main error here, and the unit shows which is which.",
    why:
      "Volume and surface area describe two jobs of a container. It holds something, and it is made of something. Builders order concrete by the cubic metre and paint by the square metre. Cooks change millilitres into cubic centimetres. Biologists use the surface-to-volume ratio to explain why cells stay small. The formulas are short. The thinking is what transfers. Choose the face, keep the unit, and scale by the right power.",
  },

  explanation: [
    {
      heading: "Volume counts unit cubes",
      paragraphs: [
        "A cubic centimetre is a cube with 1 cm edges. A cuboid 3 cm by 4 cm by 5 cm packs in layers. One layer holds 3 × 4 = 12 cubes. There are 5 layers, so it holds 12 × 5 = 60 cubes. Its volume is 60 cm³. The rule l × w × h is that count in short form.",
        "Measure every length in the same unit first. A box 1 m by 40 cm by 30 cm needs one unit. In centimetres it is 100 × 40 × 30 = 120,000 cm³. Multiplying 1 × 40 × 30 gives 1,200, but the unit is mixed. A mixed-unit answer is not a volume.",
        "The answer is always in cubic units: cm³, m³ or mm³. A volume cannot be 60 cm². The index counts the dimensions you multiplied. That index is the fastest check on the quantity.",
      ],
    },
    {
      heading: "A prism is a constant cross-section pushed through a length",
      paragraphs: [
        "A prism has the same cross-section all the way along. A chocolate box, a tent and a pipe are prisms. Multiply the cross-section area by the length. V = A × l. The face can be a triangle, a trapezium or a circle. The rule does not change.",
        "A cylinder is the circular case. Its face area is πr², so V = πr²h. Take radius 2 cm and height 10 cm. Then V = π × 2² × 10 = 40π cm³, about 125.7 cm³. The radius is 2 cm, not the diameter 4 cm. Using the diameter gives 160π cm³, four times too large.",
        "The height must be perpendicular to the face. A slanted cylinder has a longer slant edge. The volume uses the perpendicular height between the two faces. The same rule holds for a slanted prism.",
      ],
    },
    {
      heading: "Surface area wraps every face",
      paragraphs: [
        "Surface area is the total area of the outside. Cut a box along its edges and unfold it. A cuboid's net has six rectangles. The area is 2lw + 2lh + 2wh, or 2(lw + lh + wh). The 2 covers each opposite pair.",
        "For the 3 cm by 4 cm by 5 cm cuboid, the faces are 12, 15 and 20 cm². Each appears twice, so the area is 2(12 + 15 + 20) = 94 cm². The volume is 3 × 4 × 5 = 60 cm³. The two numbers answer different questions. They have no reason to match.",
        "A closed cylinder has two circles and one curved rectangle. The rectangle is 2πr wide and h tall, so its area is 2πrh. The total is 2πr² + 2πrh. With r = 2 cm and h = 10 cm that is 8π + 40π = 48π cm², about 150.8 cm². An open end removes one circle.",
      ],
    },
    {
      heading: "Scaling: lengths once, area twice, volume three times",
      paragraphs: [
        "Multiply every length by k. Then area becomes k² times larger and volume k³. A 3 cm cube has volume 27 cm³ and surface area 54 cm². A 6 cm cube has 216 cm³ and 216 cm². The side doubled, so volume grew 8 times and area 4 times.",
        "The rule follows from the formulas. Volume multiplies three lengths, so each k counts once: k × k × k = k³. Area multiplies two lengths, so it gets k². A single length gets just k. The rule is about dimensions, so it fits every solid.",
        "The same rule explains the surface-to-volume ratio. A small object has much surface for its volume. A large one of the same shape has less. Volume grows as k³ and surface area only as k². That is why a cell cannot grow forever: its surface cannot feed its volume.",
      ],
    },
    {
      heading: "Capacity is volume in everyday units",
      paragraphs: [
        "One cubic centimetre holds one millilitre: 1 cm³ = 1 mL. A litre is 1,000 millilitres, so 1 L = 1,000 cm³. A cubic metre is 100 cm on each edge. So 1 m³ = 100 × 100 × 100 = 1,000,000 cm³ = 1,000 L. A cubic metre is a thousand litres, not a hundred.",
        "The fish tank holds 60 × 30 × 40 = 72,000 cm³. Divide by 1,000 to get 72 L. A 2.5 L bottle holds 2,500 cm³. The sum is the same volume calculation. The conversion only changes the unit to one you can picture.",
        "Capacity usually means the space inside a container. Volume usually means the space a solid takes. The quantity underneath is the same. A tank that holds 72 L has 72,000 cm³ inside. With thick walls, the outside dimensions give a larger volume than the capacity.",
      ],
    },
    {
      heading: "Check the quantity, the units and the size",
      paragraphs: [
        "Name what is wanted before you calculate. Filling means volume, and wrapping means surface area. A length is neither. Water, concrete and air ask for volume. Paint, glass and wrapping paper ask for surface area. How long asks for a length.",
        "Check the unit and the size after you calculate. Volume is in cubic units and surface area in square units. A 3 cm by 4 cm by 5 cm box holds 60 cm³. A claim of 94 cm³ or 60 cm² is wrong, even with correct multiplication. A cylinder's volume is about three times a matching cuboid, because π is a little over 3.",
        "Keep exact values until the end. Write 40π cm³, then round to 125.7 cm³. Rounding π first carries the error through every step. Say when an answer is rounded, and keep the same precision as the measurements. The check catches a diameter used as a radius or a missing factor of 2.",
      ],
    },
  ],

  representations: [
    {
      id: "r1",
      kind: "maths.expression",
      body:
        "l, w and h are length, width and height in cm; V is volume in cm³, with cubed meaning multiplied three times. The formula V = lwh gives 3 × 4 × 5 = 60 cm³.",
      notation:
        "V = lwh   ·   3 cm × 4 cm × 5 cm → V = 60 cm³",
      caption:
        "Three lengths are multiplied, so the unit is cubed. One layer holds 12 unit cubes and the box has 5 layers. That gives 60 cm³ in total, which is a count of cubes.",
    },
    {
      id: "r2",
      kind: "maths.expression",
      body:
        "A, V, h, r and π are area in cm², volume in cm³, height in cm, radius in cm and pi (circle ratio), no unit. Squared means times itself; formulas give V = A × h and V = πr²h.",
      notation:
        "V = A × h   ·   cylinder: V = πr²h   ·   r = 2 cm, h = 10 cm → V = 40π ≈ 125.7 cm³",
      caption:
        "The radius is 2 cm and the diameter is 4 cm. The formulas use the radius. Squaring the diameter instead makes the volume four times too large. Check the answer against three times the matching cuboid.",
    },
    {
      id: "r3",
      kind: "maths.expression",
      body:
        "S is surface area in cm²; l, w, h, r are length, width, height, radius in cm; π is pi, circle ratio, no unit. Squared means times itself; formulas give cuboid and cylinder surface area.",
      notation:
        "cuboid: S = 2(lw + lh + wh)   ·   2(12 + 15 + 20) = 94 cm²   ·   cylinder: S = 2πr² + 2πrh",
      caption:
        "Surface area is measured in square units. The same 3 cm by 4 cm by 5 cm cuboid has volume 60 cm³ and surface area 94 cm². The two numbers answer different questions, so they need not match.",
    },
    {
      id: "r4",
      kind: "maths.expression",
      body:
        "k is the scale factor, with no unit. The rule shows each length × k, each area × k² and each volume × k³: squared means k × k and cubed means k × k × k, so doubling gives area × 4 and volume × 8.",
      notation:
        "k = 2: length × 2   ·   area × 4   ·   volume × 8   ·   cube 3 cm → 6 cm: 27 cm³ → 216 cm³",
      caption:
        "The volume factor is 2 × 2 × 2, which is 8, and not 2. The surface area factor is 2 × 2, which is 4. A doubled cube goes from 27 cm³ to 216 cm³, and from 54 cm² to 216 cm².",
    },
    {
      id: "r5",
      kind: "maths.expression",
      body:
        "Capacity changes a volume into litres or millilitres; cubed means a unit multiplied by itself three times. The conversions show 1 cm³ = 1 mL, 1 L = 1,000 cm³ and 1 m³ = 1,000,000 cm³ = 1,000 L.",
      notation:
        "1 cm³ = 1 mL   ·   1 L = 1,000 cm³   ·   1 m³ = 1,000,000 cm³ = 1,000 L   ·   72,000 cm³ = 72 L",
      caption:
        "A cubic metre is 100 cm on every edge, so the factor is 100³ = 1,000,000 and not 100. One litre is 1,000 cm³, so 72,000 cm³ is 72 litres of water in the tank.",
    },
  ],

  workedExamples: [
    {
      id: "w1",
      prompt:
        "A cuboid is 3 cm long, 4 cm wide and 5 cm high. Find its volume and its surface area.",
      steps: [
        {
          move:
            "Name both quantities first. Volume is the filling and surface area is the wrapping. They need separate sums, even with the same three lengths.",
          why:
            "Naming the quantity first stops a volume formula being used for area. It also stops a square unit being reported for a volume.",
        },
        {
          move:
            "Volume: multiply the three lengths, 3 × 4 × 5 = 60. The unit is cm³ because three lengths are multiplied.",
          why:
            "The sum counts a 3-by-4 layer of cubes 5 times. The cubic unit records those three lengths.",
        },
        {
          move:
            "Surface area: list the faces, 3 × 4 = 12, 3 × 5 = 15 and 4 × 5 = 20 cm². Each face appears twice.",
          why:
            "A cuboid has six faces in three matching pairs. A missing factor of 2 is the usual surface-area error.",
        },
        {
          move:
            "Add one of each pair and double the total: 2 × (12 + 15 + 20) = 2 × 47 = 94 cm².",
          why:
            "The bracket is three different faces. Doubling adds the opposite face of each pair. The unit is square because area multiplies two lengths.",
        },
        {
          move:
            "The volume is 60 cm³ and the surface area is 94 cm². Check: 60 counts cubes and 94 counts squares, so the numbers need not match.",
          why:
            "The last line names both quantities with their own units. Writing 94 cm³ would mix the wrapping with the filling.",
        },
      ],
      answer: "Volume 60 cm³; surface area 94 cm²",
    },
    {
      id: "w2",
      prompt:
        "A closed cylinder has radius 2 cm and height 10 cm. Find its volume and total surface area, leaving π in the answer and then giving a decimal approximation.",
      steps: [
        {
          move:
            "Find the radius and the height: r = 2 cm and h = 10 cm. The diameter is 4 cm, but the formulas use the radius.",
          why:
            "The radius is the distance from the centre to the edge. Using the diameter would make each circular area four times too large.",
        },
        {
          move:
            "Volume: V = πr²h = π × 2² × 10 = π × 4 × 10 = 40π cm³.",
          why:
            "The circular face has area πr² = 4π cm². The cylinder is that face pushed through 10 cm.",
        },
        {
          move:
            "Surface area: two ends give 2πr² = 2π × 4 = 8π cm². The curved part is 2πr wide and 10 cm tall, so 40π cm².",
          why:
            "Unrolling the curved surface gives a rectangle. Its width is the distance round the circle, not the diameter.",
        },
        {
          move:
            "Add the parts: 8π + 40π = 48π cm². The exact volume is 40π cm³ and the exact area is 48π cm².",
          why:
            "The units differ. Volume is cubic because it fills space. Surface area is square because it covers the outside.",
        },
        {
          move:
            "Use π ≈ 3.14159: the volume is about 125.7 cm³ and the area about 150.8 cm². Check the volume against 3 × 4 × 10 = 120 cm³.",
          why:
            "That rough cuboid comparison catches a missing π or a diameter used as a radius. The decimals keep their units.",
        },
      ],
      answer: "Volume 40π ≈ 125.7 cm³; surface area 48π ≈ 150.8 cm²",
    },
    {
      id: "w3",
      prompt:
        "A cube has side 3 cm. Its side is then doubled to 6 cm. By what factors do its volume and surface area change?",
      steps: [
        {
          move:
            "Start with the small cube: volume = 3³ = 27 cm³ and surface area = 6 × 3² = 6 × 9 = 54 cm².",
          why:
            "A cube is a cuboid with three equal lengths. Its six faces are matching squares.",
        },
        {
          move:
            "Do the larger cube: volume = 6³ = 216 cm³ and surface area = 6 × 6² = 6 × 36 = 216 cm².",
          why:
            "The side has doubled, so each length is replaced by 2 × 3. The arithmetic gives the new totals at once.",
        },
        {
          move:
            "Compare the volumes: 216 ÷ 27 = 8. The volume has multiplied by 8.",
          why:
            "Three lengths each double, so the factor is 2 × 2 × 2 = 2³ = 8. It is not 2.",
        },
        {
          move:
            "Compare the areas: 216 ÷ 54 = 4. The surface area has multiplied by 4.",
          why:
            "Area multiplies two lengths, so its factor is 2 × 2 = 2² = 4. Area grows, but slower than volume.",
        },
        {
          move:
            "Volume changes by 8 and area by 4: 27 → 216 cm³ and 54 → 216 cm². With k = 2, k³ = 8 and k² = 4.",
          why:
            "The last line states the general rule beside this example. The larger cube holds eight times more and needs only four times the wrapping.",
        },
      ],
      answer: "Volume ×8 (27 cm³ → 216 cm³); surface area ×4 (54 cm² → 216 cm²)",
    },
  ],

  misconceptions: [
    {
      id: "m1",
      belief: "Volume and surface area are the same sum, so either number will do.",
      whyItFails:
        "Volume counts unit cubes inside a solid. Surface area counts unit squares on its outside. A 3 cm by 4 cm by 5 cm cuboid has volume 60 cm³ and surface area 94 cm². They are different quantities with different units.",
      correction:
        "Decide first whether the question is filling or wrapping. Use lwh or cross-section × length for volume. Add every face for surface area. Keep cm³ for volume and cm² for area.",
      contrast: {
        wrong: "The box holds 94 cm³ because 2(12 + 15 + 20) = 94",
        right: "The box holds 60 cm³ (3 × 4 × 5); its surface area is 94 cm²",
      },
    },
    {
      id: "m2",
      belief: "If every length doubles, the volume doubles too.",
      whyItFails:
        "Volume multiplies three lengths. Doubling each one multiplies the volume by 2 × 2 × 2 = 8. A 3 cm cube holds 27 cm³ and a 6 cm cube holds 216 cm³. Surface area grows by only 4.",
      correction:
        "Count the dimensions: length × k, area × k², volume × k³. For k = 2, volume ×8 and area ×4. Test the rule on a simple cube first.",
      contrast: {
        wrong: "Double the sides, so double the volume",
        right: "Double the sides, so volume ×2³ = ×8 and surface area ×2² = ×4",
      },
    },
    {
      id: "m3",
      belief: "1 m³ is 100 cm³, because 1 m is 100 cm.",
      whyItFails:
        "A cubic metre is 100 cm long, wide and high. So it holds 100 × 100 × 100 = 1,000,000 cm³. The length factor is 100, but volume uses its cube. In the same way, 1 m² is 10,000 cm².",
      correction:
        "Change every length to one unit before multiplying. Or raise the factor to the power of the dimension: 100² for area and 100³ for volume. Then 1 m³ = 1,000,000 cm³ = 1,000 L.",
      contrast: {
        wrong: "1 m³ = 100 cm³ = 0.1 L",
        right: "1 m³ = 1,000,000 cm³ = 1,000 L",
      },
    },
    {
      id: "m4",
      belief: "A cylinder's volume is πrh, or πd²h using the diameter.",
      whyItFails:
        "The circular face has area πr², not πr. Using πrh loses one r and gives the wrong dimension. Using the diameter makes the area four times too large. The reason is that d = 2r and d² = 4r².",
      correction:
        "Write the face area first: A = πr². Then multiply by the height: V = πr²h. Find the radius before you substitute, and halve a diameter first.",
      contrast: {
        wrong: "r = 2, h = 10, so V = π × 2 × 10 = 20π",
        right: "r = 2, h = 10, so V = π × 2² × 10 = 40π cm³",
      },
    },
    {
      id: "m5",
      belief: "The surface area of a cuboid is the sum of its three different faces.",
      whyItFails:
        "A cuboid has six faces, not three. Each of the three rectangles has an opposite face of the same area. Adding 12 + 15 + 20 = 47 cm² gives half the true surface area.",
      correction:
        "Use the net or the rule 2(lw + lh + wh). The 2 adds the matching opposite face of each pair. For an open box, remove only the faces that are missing.",
      contrast: {
        wrong: "Surface area = 12 + 15 + 20 = 47 cm²",
        right: "Surface area = 2(12 + 15 + 20) = 94 cm²",
      },
    },
  ],

  guidedPractice: [
    {
      id: "p1",
      prompt: "A cuboid is 2 cm by 7 cm by 10 cm. Find its volume.",
      hint: "Multiply the three lengths, then write cubic units.",
      answer: "140 cm³",
      feedback: {
        correct:
          "V = 2 × 7 × 10 = 140 cm³. Three lengths are multiplied, so the unit is cubed.",
        incorrect:
          "Multiply all three lengths: 2 × 7 = 14, then 14 × 10 = 140. The answer is 140 cm³, not 140 cm².",
      },
    },
    {
      id: "p2",
      prompt: "A cylinder has radius 3 cm and height 5 cm. Find its volume, leaving π in the answer.",
      hint: "The circular face has area πr². Multiply that by the height.",
      answer: "45π cm³",
      feedback: {
        correct:
          "V = πr²h = π × 3² × 5 = 45π cm³, about 141.4 cm³. Square the radius before you multiply by the height.",
        incorrect:
          "Square the radius first: 3² = 9. Then V = π × 9 × 5 = 45π cm³. Using 3 × 5 alone gives 15π, which is not a volume.",
      },
    },
    {
      id: "p3",
      prompt: "A cube has side 4 cm. Find its total surface area.",
      hint: "A cube has six matching square faces.",
      answer: "96 cm²",
      feedback: {
        correct:
          "Each face is 4 × 4 = 16 cm². Six faces give 6 × 16 = 96 cm².",
        incorrect:
          "Find one face first: 4² = 16 cm². A cube has six faces, so the area is 6 × 16 = 96 cm². The 64 cm² is the volume.",
      },
    },
    {
      id: "p4",
      prompt:
        "Every length of a solid is multiplied by 3. By what factors do its surface area and volume change?",
      hint: "Area uses two lengths and volume uses three.",
      answer: "Surface area ×9; volume ×27",
      feedback: {
        correct:
          "k = 3, so area ×k² = ×9 and volume ×k³ = ×27. Volume grows three times faster than area in factor terms.",
        incorrect:
          "Use the powers of 3: area ×3² = ×9 and volume ×3³ = ×27. Multiplying both by 3 ignores the dimensions.",
      },
    },
    {
      id: "p5",
      prompt:
        "A tank is 50 cm long, 20 cm wide and 30 cm high. Find its capacity in litres.",
      hint: "Find the volume in cm³ first, then divide by 1,000.",
      answer: "30 L",
      feedback: {
        correct:
          "V = 50 × 20 × 30 = 30,000 cm³. Since 1 L = 1,000 cm³, the capacity is 30,000 ÷ 1,000 = 30 L.",
        incorrect:
          "The volume is 30,000 cm³. A litre is 1,000 cm³, so divide by 1,000 to get 30 L. Do not divide by 100.",
      },
    },
  ],

  assessment: [
    {
      id: "a1",
      kind: "short-answer",
      prompt: "A cuboid is 6 cm long, 4 cm wide and 2.5 cm high. Find its volume.",
      modelAnswer: "60 cm³",
      marking: [
        "Multiplies the three lengths: 6 × 4 × 2.5.",
        "Obtains 60 and gives the unit as cm³.",
      ],
      check: {
        accepted: ["60 cm³", "60 cm3", "60"],
      },
    },
    {
      id: "a2",
      kind: "constructed-response",
      prompt:
        "A closed cylinder has radius 5 cm and height 12 cm. Find its volume and total surface area, leaving π in the answers. Explain why volume is in cm³ and surface area in cm².",
      modelAnswer:
        "Volume: V = πr²h = π × 5² × 12 = 300π cm³, approximately 942.5 cm³. Surface area: two ends give 2πr² = 2π × 25 = 50π cm²; the curved surface gives 2πrh = 2π × 5 × 12 = 120π cm²; total 170π cm², approximately 534.1 cm². The volume multiplies three lengths, so its unit is cubed; the surface area adds areas, each of which multiplies two lengths, so its unit is squared. They are different quantities and need not be numerically equal.",
      marking: [
        "Uses the radius 5, not the diameter 10, and squares it in the volume.",
        "Obtains 300π cm³ for the volume.",
        "Adds two circular ends and the curved surface to obtain 170π cm².",
        "Explains the cubic unit by three multiplied lengths and the square unit by area.",
      ],
    },
    {
      id: "a3",
      kind: "short-answer",
      prompt:
        "A container has a rectangular base 25 cm by 10 cm and holds 2.5 litres. Find the height of the water when the container is full.",
      modelAnswer: "10 cm",
      marking: [
        "Converts 2.5 L to 2,500 cm³.",
        "Divides by the base area 250 cm² to obtain 10 cm.",
      ],
      check: {
        accepted: ["10 cm", "10"],
      },
    },
    {
      id: "a4",
      kind: "short-answer",
      prompt:
        "A cube has side 5 cm. Find its volume and its total surface area.",
      modelAnswer: "Volume 125 cm³; surface area 150 cm²",
      marking: [
        "Cubes the side for volume: 5³ = 125 cm³.",
        "Multiplies one face by six for surface area: 6 × 25 = 150 cm².",
      ],
      check: {
        accepted: [
          "Volume 125 cm³; surface area 150 cm²",
          "125 cm³ and 150 cm²",
          "125 cm3 and 150 cm2",
          "volume 125, surface area 150",
        ],
      },
    },
  ],

  transfer: [
    {
      id: "t1",
      prompt:
        "A rectangular fish tank is 60 cm long, 30 cm wide and 40 cm high and has no lid. Find how many litres of water fill it. Find the glass area for its base and four sides. Then every length doubles. Explain how the capacity and glass area change. Do this without recalculating each face.",
      whyItTransfers:
        "The learner must separate filling from wrapping in one object, handle an open top rather than a closed cuboid, convert cm³ to litres, and then reason with k² and k³ instead of repeating the arithmetic. The open top is the detail that stops a memorised six-face formula from being applied without reading the object.",
      answer:
        "Volume = 60 × 30 × 40 = 72,000 cm³ = 72 L. The base is 60 × 30 = 1,800 cm²; the two long sides are each 60 × 40 = 2,400 cm²; the two short sides are each 30 × 40 = 1,200 cm². Glass area = 1,800 + 2 × 2,400 + 2 × 1,200 = 1,800 + 4,800 + 2,400 = 9,000 cm². If every length doubles, k = 2, so the capacity is multiplied by k³ = 8 and becomes 576 L, while the glass area is multiplied by k² = 4 and becomes 36,000 cm². The tank holds eight times as much but needs only four times the glass, because volume uses three lengths and area uses two.",
      marking: [
        "Calculates 72,000 cm³ and converts it to 72 L.",
        "Uses the base and four sides, not six faces, for the open tank.",
        "Obtains 9,000 cm² for the glass.",
        "Applies k³ = 8 for capacity and k² = 4 for area, with an explanation in terms of dimensions.",
      ],
    },
  ],

  retrieval: [
    {
      id: "x1",
      prompt: "A cuboid is 4 cm by 5 cm by 6 cm. Find its volume.",
      answer:
        "V = 4 × 5 × 6 = 120 cm³. Three lengths are multiplied, so the unit is cubic.",
      when: "next-day",
    },
    {
      id: "x2",
      prompt: "A cube has side 5 cm. Find its total surface area.",
      answer:
        "One face is 5² = 25 cm², and a cube has six faces, so the surface area is 6 × 25 = 150 cm². The volume would be 125 cm³.",
      when: "week-later",
    },
    {
      id: "x3",
      prompt:
        "A cylinder has radius 2 cm and height 9 cm. Find its volume in terms of π.",
      answer:
        "V = πr²h = π × 2² × 9 = 36π cm³, approximately 113.1 cm³. The radius is squared, not doubled.",
      when: "month-later",
    },
    {
      id: "x4",
      prompt:
        "Both the radius and the height of a cylinder are doubled. By what factor does its volume change?",
      answer:
        "The volume is πr²h. Doubling r multiplies r² by 4, and doubling h multiplies the height by 2, so the volume is multiplied by 4 × 2 = 8. This is k³ with k = 2, because all three lengths in the volume are doubled.",
      when: "month-later",
    },
  ],

  summary: [
    "Volume counts unit cubes and is measured in cubic units; surface area counts unit squares and is measured in square units.",
    "A cuboid's volume is lwh; a prism's volume is cross-section area × length; a cylinder's volume is πr²h.",
    "Surface area is the area of the net: a cuboid has three pairs of faces, and a closed cylinder has two circles plus a curved rectangle.",
    "Use the radius, not the diameter, in πr²; the diameter is twice the radius and squaring it makes the area four times too large.",
    "Under a scale factor k, lengths ×k, areas ×k² and volumes ×k³. Doubling every length multiplies volume by 8 and surface area by 4.",
    "1 cm³ = 1 mL, 1 L = 1,000 cm³, and 1 m³ = 1,000,000 cm³ = 1,000 L.",
    "Convert every length to the same unit before multiplying; a mixed-unit product is not a volume.",
    "Decide whether the question is about filling or wrapping before choosing a formula, and check the unit at the end.",
  ],

  accessibility: [
    {
      need: "screen-reader",
      alternative:
        "Every formula is read aloud in words as well as symbols: “volume equals length times width times height”, “surface area equals two times the sum of length-times-width, length-times-height and width-times-height”. The shape is described by its faces, not only by a diagram.",
    },
    {
      need: "dyslexia",
      alternative:
        "Each calculation is on its own line, with the quantity named before the numbers. Volume and surface area are separated into their own worked examples so the two routines are not interleaved.",
    },
    {
      need: "cognitive",
      alternative:
        "The lesson uses one repeated routine: name the quantity, choose the formula, substitute one unit, calculate, check the unit and the size. The fish-tank transfer is broken into capacity, glass and scaling rather than one multi-part question.",
    },
    {
      need: "colour-vision",
      alternative:
        "Faces and dimensions are labelled with words and numbers, not distinguished by colour. The net is described as six rectangles in three congruent pairs, so the meaning survives without seeing the drawing.",
    },
    {
      need: "motor",
      alternative:
        "All answers are typed or selected; no measuring, dragging or physical model is required. A learner may sketch a net on paper, but the lesson supplies the face list in words.",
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
        "All teaching prose, examples, practice, assessment and the fish-tank transfer are original to OpenMind.",
    },
    {
      sourceId: "gcse-mathematics-subject-content",
      basis: "curriculum-citation",
      licence: "official-reference",
      attribution:
        "Scope cited against the published GCSE mathematics subject content for volume and surface area of cuboids, prisms and cylinders.",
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
