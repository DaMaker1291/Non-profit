import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 7: biology and chemistry items. */
export const ASSESSMENT_FEEDBACK_7: Record<string, FeedbackPair> = {
  "circulation:a2": [
    "Rate = output ÷ stroke volume. Convert 5.2 L to 5,200 mL, then 5,200 ÷ 65 = 80 beats per minute.",
    "Rearrange cardiac output = stroke volume × heart rate to rate = output ÷ volume. Convert litres to millilitres first: 5,200 ÷ 65 = 80 bpm. Dividing the other way, or skipping the conversion, mixes units and gives the wrong rate.",
  ],
  "circulation:a3": [
    "The pulmonary artery carries deoxygenated blood from the heart to the lungs. Vessels are named by direction: arteries carry blood away from the heart.",
    "The pulmonary artery leaves the heart for the lungs and carries deoxygenated blood. Naming the pulmonary vein reverses the direction; the name artery or vein depends on direction from the heart, not on oxygen level.",
  ],
  "ecosystems:a2": [
    "Producers: 40,000 kJ. Primary consumers: 10% = 4,000 kJ. Secondary consumers: 10% of 4,000 = 400 kJ per m² per year.",
    "Apply the 10% rule twice: 40,000 → 4,000 (primary consumers) → 400 (secondary consumers). Taking 10% of 40,000 once gives 4,000, which is the primary-consumer level, not the secondary level.",
  ],
  "ecosystems:a3": [
    "Nitrogen-fixing bacteria (for example Rhizobium) turn nitrogen gas into a usable form, often in root nodules of legumes, or free in the soil.",
    "Nitrogen fixation is done by nitrogen-fixing bacteria such as Rhizobium, found in root nodules of pea and bean plants or in the soil. Naming decomposers or nitrifying bacteria confuses nitrogen fixation with recycling or nitrification.",
  ],
  "evolution:a2": [
    "Frequency = 400 ÷ 4,000 = 0.1.",
    "Allele frequency is the number of copies of the allele divided by the total number of alleles: 400 ÷ 4,000 = 0.1. Giving 400 is a count, and 10 is a percentage, not a decimal frequency.",
  ],
  "evolution:a3": [
    "The same underlying bone arrangement in different species with different functions is homologous structures.",
    "Homologous structures share a common origin even when their functions differ, as with the arm, wing and flipper. Analogous structures have the same function but different origins; picking analogous looks only at the shared function.",
  ],
  "hormones:a2": [
    "Insulin lowers glucose, so subtract: 5.0 − 1.5 = 3.5 mmol/L.",
    "Insulin lowers blood glucose, so the new level is 5.0 − 1.5 = 3.5 mmol/L. Adding gives 6.5, which describes a hormone that raises glucose, like glucagon.",
  ],
  "hormones:a3": [
    "ADH (antidiuretic hormone) increases water reabsorption in the kidney collecting ducts.",
    "ADH targets the collecting ducts and increases water reabsorption, making urine more concentrated. Insulin and glucagon control blood glucose, not water balance.",
  ],
  "immune-health:a2": [
    "Difference = 20 − 5 = 15 cases per 1,000. Divide by the unvaccinated rate: 15 ÷ 20 × 100 = 75%.",
    "Use the unvaccinated rate as the baseline: (20 − 5) ÷ 20 × 100 = 75%. Dividing 5 by 20 gives 25%, which is the share remaining, not the reduction. The question asks how much the rate fell.",
  ],
  "immune-health:a3": [
    "Plasma cells secrete antibodies. They are differentiated B lymphocytes.",
    "Plasma cells are the antibody-producing cells. Phagocytes engulf pathogens and red blood cells carry oxygen, so neither secretes antibodies; naming a T cell is also wrong because T cells coordinate rather than make antibodies.",
  ],
  "nervous-system:a2": [
    "Reduction = 0.25 − 0.20 = 0.05 s. Divide by the original 0.25: 0.05 ÷ 0.25 × 100 = 20%.",
    "Find the difference first (0.05 s), then divide by the original mean, 0.25, and multiply by 100 to get 20%. Dividing by 0.20 gives 25%, which uses the new value as the baseline; the reduction is measured from the original.",
  ],
  "nervous-system:a3": [
    "A neurotransmitter carries the signal across the synaptic cleft, from the presynaptic neurone to receptors on the postsynaptic membrane.",
    "A chemical messenger called a neurotransmitter diffuses across the cleft and binds to receptors. An electrical impulse cannot cross the gap, and hormones travel in the blood, not across a synapse.",
  ],
  "acids-bases:a2": [
    "A 100-fold dilution lowers [H⁺] by 100, so pH rises by log₁₀(100) = 2: pH 3 becomes pH 5.",
    "pH is a log scale: diluting by 100 lowers [H⁺] 100 times and adds 2 to the pH, so 3 → 5. Multiplying 3 by 100 gives 300, and jumping to pH 7 assumes neutral water, not a 100-fold dilution.",
  ],
  "acids-bases:a3": [
    "Sulfuric acid gives the sulfate anion and potassium hydroxide gives the potassium cation, so the salt is potassium sulfate.",
    "The salt joins the metal from the base (potassium) to the anion from the acid (sulfate): potassium sulfate. Potassium sulfide would need hydrogen sulfide as the acid; potassium hydroxide would be the base left unreacted.",
  ],
  "covalent-bonding:a2": [
    "A triple bond has three shared pairs, and each pair is two electrons: 3 × 2 = 6 shared electrons.",
    "Count pairs, then electrons: a triple bond is three shared pairs, so 3 × 2 = 6 electrons. Giving 3 counts pairs, not electrons; giving 2 describes a single bond.",
  ],
  "covalent-bonding:a3": [
    "Boiling separates water molecules from each other, so the intermolecular forces (hydrogen bonds between molecules) must be overcome, not the O–H covalent bonds inside each molecule.",
    "Boiling changes liquid water to gas without breaking the molecules, so only the forces between molecules are overcome: the covalent O–H bonds stay intact. Naming the O–H covalent bond answers the wrong scale. Intermolecular forces here are hydrogen bonds.",
  ],
  "covalent-bonding:a5": [
    "The C=C double bond is shorter and stronger: two shared pairs pull the same two nuclei closer and need more energy to break than the single C–C bond.",
    "A double bond has two shared pairs between the same carbons, so the attraction between the nuclei and the shared electrons is greater: the bond is shorter and stronger. Saying the single bond is stronger, or explaining by mass or number of atoms rather than bond order, gets the reasoning wrong.",
  ],
  "electrolysis:a2": [
    "Convert time to seconds: 5.0 min = 300 s. Charge Q = It = 2.0 × 300 = 600 C.",
    "Q = I × t, and t must be in seconds: 5.0 minutes = 300 s, so 2.0 × 300 = 600 C. Using 5.0 without converting gives 10, which is far too small; adding current and time is not the charge equation.",
  ],
  "electrolysis:a3": [
    "Hydrogen forms at the cathode (the negative electrode) because H⁺ ions from water are reduced in preference to Na⁺ ions.",
    "At the cathode, positive ions gain electrons. Hydrogen ions from water are reduced more readily than sodium ions, so hydrogen gas forms. Chlorine forms at the anode, the positive electrode, so naming chlorine or the wrong electrode swaps the products.",
  ],
  "energy-changes:a1": [
    "Bonds broken: 436 + 193 = 629 kJ/mol. Bonds formed: 2 × 366 = 732 kJ/mol. ΔH = 629 − 732 = −103 kJ/mol (exothermic).",
    "Use ΔH = energy in (bonds broken) − energy out (bonds formed): (436 + 193) − (2 × 366) = 629 − 732 = −103 kJ/mol. Reversing the subtraction gives +103; the negative sign shows the reaction releases energy.",
  ],
  "energy-changes:a2": [
    "q = mcΔT = 50.0 × 4.18 × 4.0 = 836 J, with the unit J.",
    "Multiply mass in grams, specific heat capacity and temperature change: 50.0 × 4.18 × 4.0 = 836 J. The unit is J because 4.18 is J/g°C; forgetting the 4.0 or converting 50.0 g to kg before using 4.18 gives a value wrong by 1,000.",
  ],
  "analysis-tests:a2": [
    "Rf = distance moved by spot ÷ distance moved by solvent front = 4.5 ÷ 9.0 = 0.50.",
    "Divide the spot distance by the solvent-front distance: 4.5 ÷ 9.0 = 0.50. The reverse (2.0) is impossible because Rf is at most 1; measuring the two distances from different baselines also changes the answer.",
  ],
  "analysis-tests:a3": [
    "Oxygen relights a glowing splint. (A lighted splint fixes hydrogen; limewater tests carbon dioxide.)",
    "The glowing-splint test identifies oxygen, which relights the glow. Hydrogen gives a squeaky pop with a lighted splint and carbon dioxide turns limewater cloudy, so naming either mixes up the tests.",
  ],
  "ionic-bonding:a1": [
    "Mg²⁺ gives +2 per ion and N³⁻ gives −3: three Mg²⁺ (+6) balance two N³⁻ (−6), so the formula is Mg₃N₂.",
    "Find the lowest common multiple of 2 and 3, which is 6: 3 × Mg²⁺ = 6+ and 2 × N³⁻ = 6−, giving Mg₃N₂. Writing Mg₂N₃ swaps the ion counts; writing MgN does not balance the charges to zero.",
  ],
};
