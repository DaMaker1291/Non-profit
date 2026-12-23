import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 3: maths, chemistry, computing and biology items. */
export const ASSESSMENT_FEEDBACK_3: Record<string, FeedbackPair> = {
  "completing-square:a2": [
    "x² − 10x + 27 = (x − 5)² − 25 + 27 = (x − 5)² + 2, so the minimum value is 2.",
    "Complete the square: halve −10 to get −5, square it to get 25, then replace 27 by 27 − 25 = 2: (x − 5)² + 2. The square is never negative, so the minimum is 2. Giving −5 or −25 reads the wrong term as the minimum.",
  ],
  "compounds-mixtures:a2": [
    "Air is a mixture: it contains several gases such as nitrogen, oxygen and carbon dioxide that are not chemically bonded.",
    "Air contains several substances that are mixed but not chemically combined, so it is a mixture, not a compound or an element. A compound has fixed proportions joined chemically; naming air a compound mistakes a blend for a bond.",
  ],
  "compounds-mixtures:a3": [
    "Filtration removes insoluble sand from salty water: the sand stays as the residue and the solution passes through.",
    "The sand is insoluble and the salt is dissolved, so filtration separates them. Evaporation would remove the water and leave the salt, and distillation separates liquids by boiling point; neither removes sand from the water.",
  ],
  "compounds-mixtures:a4": [
    "A liquid that boils over a range of temperatures is impure (a mixture), because different substances boil at different points.",
    "A pure substance boils at a single fixed temperature. A boiling range shows more than one substance is present, so the liquid is impure. Calling it pure assumes a mixture can have one sharp boiling point.",
  ],
  "algorithms-search:a2": [
    "A binary search halves the list at each comparison: 1,000 → 500 → 250 → 125 → 63 → 32 → 16 → 8 → 4 → 2 → 1 takes about ten halvings.",
    "Each comparison discards half the remaining items, so the count grows as log₂ of the list size. 1,000 lies between 2⁹ = 512 and 2¹⁰ = 1,024, so at most ten comparisons are needed. Giving 500 or 1,000 describes checking items one at a time, not halving.",
  ],
  "algorithms-search:a3": [
    "Binary search discards half the list by comparing the middle value with the target. On an unsorted list that comparison does not tell you which half holds the target, so the half you keep may not contain it.",
    "The algorithm throws away one half at each step; that is only safe when the list is ordered so the target must lie on one side of the middle value. Without order, the target can be in the discarded half, so the search can return absent for an item that is present. Saying it is just slower misses the incorrect result.",
  ],
  "algorithms-search:a4": [
    "The loop stops when low equals high, leaving the last candidate untested. Change the condition to while low <= high; after a too-large middle value set high = mid − 1, and in the other branch set low = mid + 1.",
    "low < high excludes the one-item range where low == high, so the final candidate is never compared and a present last item returns -1. Use while low <= high, and move past the middle with high = mid − 1 or low = mid + 1 so the range always shrinks and the last item is checked.",
  ],
  "algorithms-search:a5": [
    "For 23: mid 4 gives 16, mid 7 gives 56, mid 5 gives 23, found in 3 comparisons. For 20 the same first two steps leave low 5 > high 4, so it is absent after 3 comparisons.",
    "Track low, high and mid together: each comparison sets low = mid + 1 if the middle value is too small, high = mid − 1 if too large. Target 23 is at index 5 and takes 3 comparisons. Target 20 ends with low 5 and high 4 (an empty range) after 3 comparisons, which proves absence. Forgetting to move low past mid can loop or stop too early.",
  ],
  "enzymes:a2": [
    "The temperature at which an enzyme works fastest is the optimum temperature.",
    "The rate peaks at the optimum temperature; above it the enzyme denatures. Calling the peak the denaturation temperature confuses fastest activity with loss of shape.",
  ],
  "enzymes:a3": [
    "The rate increased from 15 to 45 units per minute, so the factor is 45 ÷ 15 = 3 (the rate tripled).",
    "A factor compares by division: 45 ÷ 15 = 3, so the rate tripled. Subtracting gives 30 units, which is the increase, not the factor.",
  ],
  "atoms-elements:a3": [
    "Multiply each mass by its abundance: 0.80 × 10 + 0.20 × 11 = 8.0 + 2.2 = 10.2.",
    "Relative atomic mass is the weighted average: 0.80 × 10 + 0.20 × 11 = 10.2, which must lie between 10 and 11. A plain average of 10.5 ignores that isotope-10 is four times more abundant.",
  ],
  "variables:a4": [
    "input returns a string, so age is '12' (a str), and adding 1 to a string raises TypeError. Convert at input: age = int(input('Age: ')).",
    "input always gives a string: age holds '12' and age + 1 raises TypeError because Python will not convert silently. Use age = int(input('Age: ')) so the addition is numeric. Converting after the addition is too late.",
  ],
  "diffusion:a2": [
    "Net movement is from a higher concentration to a lower concentration, down the concentration gradient.",
    "Diffusion moves particles down the concentration gradient, from high to low. Particles move in all directions, but the net movement is high to low. Saying low to high reverses the gradient.",
  ],
  "diffusion:a3": [
    "Water moves across a partially permeable membrane by osmosis.",
    "Osmosis is the diffusion of water through a partially permeable membrane. Calling it plain diffusion misses the membrane; naming active transport wrongly makes it a process that needs energy.",
  ],
  "electron-shells:a2": [
    "The first shell holds 2 and the second holds 8, leaving 17 − 10 = 7 in the third: 2, 8, 7.",
    "Fill shells in order: 2 in the first, 8 in the second, and 17 − 2 − 8 = 7 in the third, so 2, 8, 7. Writing 2, 7, 8 fills the third shell before the second is full; chlorine is in group 7 with 7 outer electrons.",
  ],
  "electron-shells:a3": [
    "Aluminium loses three electrons, so three more protons than electrons remain and the ion has charge 3+.",
    "Losing three negative electrons leaves the positive charge in excess: 3+. A 3− charge would mean gaining three electrons, as nitrogen does. Note the charge follows the number of electrons lost or gained.",
  ],
  "electron-shells:a4": [
    "Al³⁺ is 3+ and Cl⁻ is 1− each, so charge balance needs three Cl⁻ for one Al³⁺: AlCl₃.",
    "The charges must cancel: one Al³⁺ (+3) needs three Cl⁻ (−3), giving AlCl₃. Writing AlCl or Al₃Cl undercounts one ion's charge; use the lowest whole-number ratio that makes total charge zero.",
  ],
  "loops:a2": [
    "range(4, 9) gives 4, 5, 6, 7, 8. The running total goes 4, 9, 15, 22, 30, so the output is 30.",
    "Add each value in turn: 4, then +5 = 9, +6 = 15, +7 = 22, +8 = 30. The stop value 9 is excluded, so the list is 4 to 8. Adding the endpoints (4 + 9 = 13) or including 9 gives the wrong total.",
  ],
  "loops:a3": [
    "x starts at 1 and rises by 2 each pass: the passes start at 1, 3, 5, 7 and 9. After the fifth pass x is 11, which fails x < 10, so the loop runs five times.",
    "Trace x at the start of each pass: 1, 3, 5, 7, 9, then 11. The condition x < 10 stops it at 11, so there are five passes. Counting down from 10 or saying ten passes confuses the value of x with the pass count.",
  ],
  "loops:a4": [
    "count starts at 10 and the body adds 1 each pass, so count moves further from 0 and count > 0 stays true forever. Change the update to count = count - 1 so it reaches 0 and stops.",
    "The condition is count > 0, but count = count + 1 moves away from the exit, so the loop runs forever. Use count = count - 1: it prints 10 down to 1 and stops when count becomes 0. Changing the condition to count < 0 would let it run even longer.",
  ],
};
