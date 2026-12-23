import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 4: computing and biology items. */
export const ASSESSMENT_FEEDBACK_4: Record<string, FeedbackPair> = {
  "loops:a5": [
    "(a) for: a list of 30 names is a known sequence processed once each. (b) while: the number of password attempts is unknown and the loop stops only when the input matches.",
    "Use for when the number of repeats or the sequence is known in advance (30 names). Use while when the loop must continue until a condition becomes false (correct password entered). Choosing while for the list, or for for the password, ignores whether the count is known before the loop starts.",
  ],
  "respiration:a2": [
    "The word equation is glucose + oxygen → carbon dioxide + water.",
    "Aerobic respiration uses glucose and oxygen and makes carbon dioxide and water. Swapping reactants and products, or writing only glucose → carbon dioxide, gives the wrong equation; oxygen is a reactant and water is a product.",
  ],
  "respiration:a3": [
    "Most aerobic respiration happens in the mitochondria (singular: mitochondrion).",
    "The mitochondrion is the site of the later stages of aerobic respiration. The nucleus stores genetic material and the cytoplasm alone is not the main site; naming either mixes up the organelle's job.",
  ],
  "respiration:a4": [
    "The smell comes from ethanol, the alcohol made in anaerobic respiration in yeast.",
    "Yeast fermentation produces ethanol and carbon dioxide; ethanol is the smelly product. Lactic acid is made in animal muscle, not yeast. Carbon dioxide is also produced but it has no smell.",
  ],
  "breathing-gas:a2": [
    "The diaphragm is the dome-shaped muscle that contracts and flattens during inhalation.",
    "The diaphragm contracts and flattens, increasing the volume of the thorax so air moves in. The intercostal muscles move the ribs; the lungs are not muscles, so they cannot be the answer.",
  ],
  "breathing-gas:a3": [
    "Carbon dioxide diffuses from the blood, where it is at higher concentration, into the alveolar air, where it is lower.",
    "Diffusion always moves from higher to lower concentration. Blood arriving at the alveoli has more carbon dioxide than the air, so it moves from blood into the alveolar air. Saying air to blood reverses the gradient.",
  ],
  "breathing-gas:a4": [
    "Minute ventilation = breathing rate × tidal volume = 18 × 0.45 = 8.1 litres per minute.",
    "Multiply the rate by the volume per breath: 18 × 0.45 = 8.1, and the unit is litres per minute. Writing 8.1 litres gives the volume of one breath flow, not the volume per minute; the unit must match the quantity asked.",
  ],
  "digestion:a2": [
    "Amylase digests starch into sugars.",
    "Amylase is a carbohydrase that digests starch. Protease digests protein and lipase digests fats, so either answer names an enzyme for the wrong food type.",
  ],
  "digestion:a3": [
    "Lipase digests fats into fatty acids and glycerol.",
    "Lipase breaks fat down into fatty acids and glycerol. Giving only glucose or fat does not name the products; both fatty acids and glycerol are needed for the full answer.",
  ],
  "digestion:a4": [
    "Peristalsis moves food along the oesophagus: waves of muscle contraction squeeze the food along.",
    "Peristalsis is the wave of muscle contraction in the gut wall that pushes food along. Diffusion or absorption moves nutrients, not the food mass; naming them confuses transport of the bolus with uptake of small molecules.",
  ],
  "digestion:a5": [
    "One 1 mm cube has surface area 6 × 1 × 1 = 6 mm². There are 27 cubes, so the total surface area is 27 × 6 = 162 mm².",
    "Find the surface area of one small cube first: 6 × 1² = 6 mm². Then multiply by 27: 162 mm², which is greater than the original 54 mm² because cutting exposes more surface. Giving 54 again ignores the new surfaces; giving 27 confuses volume with area.",
  ],
  "microscopy:a2": [
    "Convert 75 mm to 75,000 µm, then divide image size by actual size: 75,000 ÷ 25 = 3,000.",
    "Magnification = image size ÷ actual size, and both sizes must use the same unit. 75 mm = 75,000 µm, so 75,000 ÷ 25 = 3,000. Dividing the other way gives 0.00033; forgetting to convert the units gives 3.",
  ],
  "microscopy:a3": [
    "An electron microscope uses a beam of electrons (a light microscope uses visible light).",
    "The electron microscope uses electrons instead of light. Naming a light microscope describes the other type; the beam mentioned in the question is the clue.",
  ],
  "microscopy:a4": [
    "A light microscope can view living specimens. Electron microscopes need a vacuum and dead specimens.",
    "Living specimens can be viewed with a light microscope because it works in air and does not need a vacuum. Claiming a higher resolution than an electron microscope is wrong: electron microscopes resolve finer detail. Name a genuine advantage, such as viewing living cells.",
  ],
  "microscopy:a5": [
    "Image size = magnification × actual size = 400 × 12 = 4,800 µm. Divide by 1,000 to convert to millimetres: 4.8 mm.",
    "Multiply rather than divide when finding the image size: 400 × 12 = 4,800 µm. Then convert µm to mm by dividing by 1,000: 4.8 mm. Dividing by 400 gives the actual size, not the image size.",
  ],
  "microscopy:a6": [
    "Convert 36 mm to 36,000 µm. Actual size = image size ÷ magnification = 36,000 ÷ 1,200 = 30 µm.",
    "Rearrange magnification = image ÷ actual to actual = image ÷ magnification, and convert the image to µm first: 36 mm = 36,000 µm, then 36,000 ÷ 1,200 = 30 µm. Multiplying by 1,200 or leaving the answer in mm gives the wrong size or unit.",
  ],
  "conditionals:a2": [
    "n = 20: n > 20 is false, so the elif is tested; n == 20 is true, so the program prints exactly and skips the else.",
    "Check the conditions in order: n > 20 is false for 20, so the elif is tested; n == 20 is true, so 'exactly' prints and the else is skipped. Printing 'under' applies the wrong branch; 'over' treats 20 as greater than 20.",
  ],
  "conditionals:a3": [
    "elif is checked only if all earlier conditions were false, but a second if is a fresh test that runs even after an earlier branch ran. When one value meets both conditions, two ifs print two labels and elif prints one.",
    "An elif chain skips the rest once a branch runs; a separate if is always tested. If a value makes both conditions true, the chain prints one label and two ifs print both, so the control flow changes the output even though the conditions are identical. Saying the conditions differ misses the point.",
  ],
};
