import type { FeedbackPair } from "./assessment-feedback";

/** Round-12 item feedback, batch 1: physics, chemistry and computing items. */
export const ASSESSMENT_FEEDBACK_1: Record<string, FeedbackPair> = {
  "electricity-circuits:a2": [
    "Series resistances add to 12 Ω, so I = V ÷ R = 12 V ÷ 12 Ω = 1 A. Each resistor then takes V = IR: 4 V and 8 V, which add to the 12 V supply.",
    "Add the series resistances first (4 + 8 = 12 Ω), then find the current 12 V ÷ 12 Ω = 1 A. Multiply that current by each resistance separately to get 4 V and 8 V. Using the supply voltage for one resistor, or forgetting to add the resistances, gives the wrong p.d.",
  ],
  "energy-conservation:a2": [
    "You used KE = ½ × m × v²: ½ × 0.25 × 8.0² = 8 J.",
    "Kinetic energy is ½ × m × v², so square the speed before multiplying: ½ × 0.25 × 64 = 8 J. Using m × v gives 2, which is momentum, not energy; forgetting to square v gives ½ × 0.25 × 8 = 1 J.",
  ],
  "energy-conservation:a4": [
    "You used GPE = m × g × h: 4.0 × 9.8 × 3.0 = 117.6 J.",
    "Gravitational potential energy is m × g × h, so multiply mass, field strength and height: 4.0 × 9.8 × 3.0 = 117.6 J. Using h in the wrong place or dividing by g gives a value that is not in joules.",
  ],
  "motion-graphs:a2": [
    "The velocity–time graph is a triangle of base 6.0 s and height 12 m/s, so distance = ½ × 12 × 6.0 = 36 m.",
    "For uniform acceleration from rest, distance is the area of the triangle: ½ × 12 m/s × 6.0 s = 36 m. Multiplying 12 × 6.0 = 72 m gives the rectangle, which is twice the area under the line.",
  ],
  "motion-graphs:a5": [
    "The positive area is 6 × 2 = 12 m and the negative area is −4 × 3 = −12 m. Signed areas add to 0 m displacement and their sizes add to 24 m distance.",
    "Displacement uses the sign of the velocity: +12 m + (−12 m) = 0 m. Distance adds the sizes of both areas: 12 + 12 = 24 m. Adding the speeds as if both were positive gives displacement 24 m, which ignores the direction reversal.",
  ],
  "newton-laws:a1": [
    "The resultant force is 3,000 − 400 = 2,600 N, so a = F ÷ m = 2,600 ÷ 800 = 3.25 m/s².",
    "First subtract the resistance to get the resultant force: 3,000 − 400 = 2,600 N. Then use a = F ÷ m = 2,600 ÷ 800 = 3.25 m/s². Dividing 3,000 by 800 ignores the 400 N resistance; multiplying by 800 confuses the rearrangement of F = ma.",
  ],
  "newton-laws:a2": [
    "Weight is W = mg: 8 × 9.8 = 78.4 N.",
    "Weight uses W = mg, so multiply mass by the gravitational field strength: 8 × 9.8 = 78.4 N. Giving 8 N leaves out g; dividing by 9.8 moves the wrong way.",
  ],
  "momentum:a1": [
    "Total momentum before is 3 × 4 = 12 kg m/s. After the collision the mass is 5 kg, so v = 12 ÷ 5 = 2.4 m/s.",
    "Momentum is conserved: 3 × 4 = 12 kg m/s before, and the combined mass is 3 + 2 = 5 kg after. Divide 12 by 5 to get 2.4 m/s. Using only 3 kg as the final mass, or adding speeds, gives the wrong velocity.",
  ],
  "momentum:a2": [
    "The momentum change is 0.4 × 6 = 2.4 kg m/s and the force is 2.4 ÷ 0.05 = 48 N.",
    "Force equals the rate of change of momentum: F = Δp ÷ t = (0.4 × 6) ÷ 0.05 = 48 N. Multiplying by 0.05 instead of dividing gives 0.12, which is not a force. Keep the magnitude, since the question asks for size only.",
  ],
  "momentum:a4": [
    "Momentum before is 0.20 kg m/s. Using 0.20 = 0.10 × (−0.40) + 0.30v gives v = +0.80 m/s, in the original direction.",
    "Momentum must be conserved with signs: before = 0.10 × 2.0 = 0.20 kg m/s; after = 0.10 × (−0.40) + 0.30v. Solve 0.20 = −0.04 + 0.30v, so v = 0.24 ÷ 0.30 = +0.80 m/s. Dropping the minus sign on −0.40 m/s gives a different velocity and the wrong direction.",
  ],
  "work-power:a1": [
    "The weight is 5 × 9.8 = 49 N and the work is 49 × 2.0 = 98 J.",
    "Work done against gravity is W = mgh: first find the weight 5 × 9.8 = 49 N, then multiply by the 2.0 m lift: 49 × 2.0 = 98 J. Using 5 N without multiplying by g, or dividing by height, is not the work done.",
  ],
  "work-power:a2": [
    "Power is P = W ÷ t = 900 ÷ 6.0 = 150 W.",
    "Power is energy per second: divide the energy by the time, 900 J ÷ 6.0 s = 150 W. Multiplying the two quantities gives 5,400, which is not a power; the unit W is joules per second.",
  ],
  "work-power:a4": [
    "Efficiency is useful output ÷ total input = 375 ÷ 500 = 0.75, and 0.75 is less than 1 as it must be.",
    "Efficiency is useful output divided by total input: 375 ÷ 500 = 0.75 (75%), which is below 1 because energy is lost. Dividing 500 by 375 gives 1.33, above 1, which would mean more output than input.",
  ],
  "light-optics:a1": [
    "sin C = 1/n = 1/1.50 ≈ 0.667, so C = sin⁻¹(0.667) ≈ 41.8°.",
    "The critical angle comes from sin C = 1 ÷ n: 1 ÷ 1.50 = 0.667, then take the inverse sine to get 41.8°. Using n ÷ 1 or forgetting the inverse sine gives a number that is not the angle.",
  ],
  "light-optics:a2": [
    "The lens equation gives 1/v = 1/10 − 1/15 = 1/30, so v = 30 cm.",
    "Rearrange 1/f = 1/u + 1/v to 1/v = 1/f − 1/u: 1/10 − 1/15 = 1/30, so v = 30 cm. Adding the two reciprocals instead of subtracting gives a different image distance; a converging lens with u > f must give v = 30 cm.",
  ],
  "magnetism:a1": [
    "F = BIL = 0.25 × 4 × 0.20 = 0.20 N.",
    "The force on a current at right angles to a field is F = BIL, so multiply field, current and length: 0.25 × 4 × 0.20 = 0.20 N. Dividing instead of multiplying, or dropping one factor, gives a value that is not in newtons.",
  ],
  "magnetism:a2": [
    "Rearranging F = BIL gives I = F ÷ (B × L) = 0.9 ÷ (0.6 × 0.30) = 5 A.",
    "Divide the force by field × length: 0.6 × 0.30 = 0.18, and 0.9 ÷ 0.18 = 5 A. Multiplying by B or L instead of dividing leaves the rearrangement wrong and gives an answer far from 5 A.",
  ],
  "magnetism:a5": [
    "First finger into the page for the field, second finger to the right for the current, thumb points vertically upwards.",
    "Fleming's left-hand rule pairs field (first finger), current (second finger) and force (thumb), all at right angles. Field into the page and current to the right give an upward thumb. Swapping field and current gives a downward force, which is the usual slip.",
  ],
  "em-induction:a1": [
    "Vs = Vp × Ns/Np = 300 × 75/1,500 = 15 V, a step-down result.",
    "The turns ratio is Ns/Np = 75/1,500 = 0.05, so the secondary voltage is 300 × 0.05 = 15 V. Multiplying by 1,500/75 instead gives 6,000 V, which would be step-up and is impossible with fewer secondary turns.",
  ],
  "em-induction:a2": [
    "Secondary power is 600 × 0.8 = 480 W; at 240 V the primary current is 480 ÷ 240 = 2 A.",
    "For an ideal transformer, power is conserved: Vs × Is = Vp × Ip. Secondary power is 600 × 0.8 = 480 W, so Ip = 480 ÷ 240 = 2 A. Multiplying by the voltage ratio instead of using power conservation gives the wrong current.",
  ],
  "thermal-physics:a1": [
    "The temperature rise is 28 − 18 = 10 °C, so E = mcΔT = 3 × 4,200 × 10 = 126,000 J.",
    "Use the change in temperature, 28 − 18 = 10 °C, not the final temperature 28. Then E = mcΔT = 3 × 4,200 × 10 = 126,000 J. Using 28 gives 352,800 J, almost three times too much.",
  ],
  "thermal-physics:a2": [
    "Melting happens at a constant temperature, so use E = mL = 0.25 × 334,000 = 83,500 J.",
    "At constant temperature there is no ΔT to use, so the energy is the latent heat E = mL: 0.25 × 334,000 = 83,500 J. Using mcΔT with a zero or invented temperature change does not describe melting.",
  ],
  "pressure-fluids:a1": [
    "Pressure is force ÷ area: 480 ÷ 0.04 = 12,000 Pa.",
    "Pressure is the perpendicular force divided by the contact area: P = F ÷ A = 480 ÷ 0.04 = 12,000 Pa. Multiplying force by area gives a value with the wrong units; the unit Pa is N/m².",
  ],
  "pressure-fluids:a2": [
    "P = ρgh = 1,000 × 9.8 × 3.5 = 34,300 Pa.",
    "Pressure in a liquid is ρgh: multiply density, field strength and depth, not volume: 1,000 × 9.8 × 3.5 = 34,300 Pa. Using the depth as an area or forgetting g changes the answer and its unit.",
  ],
  "pressure-fluids:a4": [
    "Input pressure is 60 ÷ 0.005 = 12,000 Pa; the same pressure on 0.15 m² gives 12,000 × 0.15 = 1,800 N.",
    "In a hydraulic system the pressure is the same at both pistons. Find P = 60 ÷ 0.005 = 12,000 Pa, then F = P × 0.15 = 1,800 N. Using the area ratio in the wrong direction, or multiplying the input force by both areas, gives the wrong output force.",
  ],
  "atoms-nucleus:a1": [
    "Protons are given by the atomic number, 7, not the mass number.",
    "The atomic number is the proton count, so nitrogen-15 has 7 protons. The mass number 15 is protons plus neutrons; giving 15 counts both particles together.",
  ],
  "atoms-nucleus:a2": [
    "Neutrons = mass number − atomic number = 15 − 7 = 8.",
    "Subtract the proton count from the mass number: 15 − 7 = 8 neutrons. Giving 15 counts protons and neutrons together; giving 7 is the proton count, not the neutron count.",
  ],
  "atoms-nucleus:a4": [
    "Multiply each isotope mass by its fractional abundance: 0.75 × 35 + 0.25 × 37 = 26.25 + 9.25 = 35.5.",
    "Relative atomic mass is the abundance-weighted average: (0.75 × 35) + (0.25 × 37) = 35.5. A plain midpoint of 36 ignores that chlorine-35 is three times more common.",
  ],
  "radioactivity:a1": [
    "32 days is 32/8 = 4 half-lives. Halving 120 g four times gives 120 → 60 → 30 → 15 → 7.5 g.",
    "First count the half-lives: 32 ÷ 8 = 4. Then halve the mass four times: 120 → 60 → 30 → 15 → 7.5 g. Dividing by 4 once gives 30 g, which is only two half-lives; halving four times is dividing by 2⁴ = 16.",
  ],
  "radioactivity:a2": [
    "12 hours is 12/3 = 4 half-lives; halving 2,400 Bq four times gives 150 Bq.",
    "Count four half-lives (12 ÷ 3 = 4), then halve: 2,400 → 1,200 → 600 → 300 → 150 Bq. Subtracting or dividing by 4 instead of halving four times gives a much larger activity.",
  ],
  "radioactivity:a4": [
    "640 → 320 → 160 → 80 → 40 Bq is four halvings, so 4 × 6 = 24 hours.",
    "Count the halvings one by one until the activity reaches 40 Bq: four halvings. Each takes 6 hours, so the time is 4 × 6 = 24 hours. Stopping at 80 Bq counts only three half-lives (18 h); dividing the initial activity by the final one does not give the time.",
  ],
  "astrophysics:a1": [
    "Orbital speed is v = 2πr ÷ T = 2π × 7.0 × 10⁶ ÷ 5,800 ≈ 7.6 × 10³ m/s.",
    "Use the orbital radius, not the diameter, in v = 2πr ÷ T: 2π × 7.0 × 10⁶ ÷ 5,800 ≈ 7,583 m/s, which is 7.6 × 10³ m/s to two significant figures. Using T in the numerator or forgetting 2π changes the speed by a large factor.",
  ],
  "astrophysics:a2": [
    "Hubble's law gives v = H₀d = 70 × 180 = 12,600 km/s.",
    "Recession speed is v = H₀ × d = 70 × 180 = 12,600 km/s. Dividing by the distance gives units of 1/s, not km/s; the distance must be in Mpc to match H₀.",
  ],
  "astrophysics:a4": [
    "d = v ÷ H₀ = 9,800 ÷ 70 = 140 Mpc.",
    "Rearrange v = H₀d to d = v ÷ H₀: 9,800 ÷ 70 = 140 Mpc. Multiplying the two values gives units that do not cancel to Mpc and a much larger number.",
  ],
  "waves-basics:a2": [
    "Wave speed is frequency × wavelength: 4.0 × 0.75 = 3.0 m/s.",
    "Speed = frequency × wavelength = 4.0 × 0.75 = 3.0 m/s. Dividing frequency by wavelength, or wavelength by frequency, gives the wrong combination of units; m/s comes from Hz × m.",
  ],
  "waves-basics:a3": [
    "Using v = fλ with v = 340 m/s and λ = 0.75 m gives f = v ÷ λ ≈ 453 Hz.",
    "Rearrange v = fλ to f = v ÷ λ: 340 ÷ 0.75 ≈ 453 Hz. Multiplying speed by wavelength gives far too large a number; frequency counts waves per second, so divide speed by the length of one wave.",
  ],
  "waves-basics:a4": [
    "The rope wave's oscillation is perpendicular to travel, so it is transverse. The sound wave's particles oscillate along the travel direction, so it is longitudinal.",
    "Classify by the direction of oscillation against the direction of travel: perpendicular means transverse (rope wave), parallel means longitudinal (sound wave). Swapping the two labels, or calling both longitudinal because both carry energy, is the common slip.",
  ],
  "equations-stoich:a2": [
    "8.8 g of propane is 0.2 mol. The equation gives 3 mol CO₂ per mol propane, so 0.6 mol CO₂, and 0.6 × 44 = 26.4 g.",
    "Convert mass to moles first: 8.8 ÷ 44 = 0.2 mol propane. The coefficients give 3 mol CO₂ per 1 mol propane, so 0.6 mol CO₂; multiply by 44 g/mol to get 26.4 g. Using a 1:1 ratio gives 8.8 g, which ignores the 3 in the equation.",
  ],
  "equations-stoich:a3": [
    "32 g of methane is 2 mol. The equation gives 1 mol CO₂ per mol methane, so 2 mol CO₂ and 2 × 44 = 88 g.",
    "Find moles of methane first: 32 ÷ 16 = 2 mol. The balanced equation has a 1:1 ratio, so 2 mol CO₂; multiply by 44 g/mol to get 88 g. Dividing 32 by 44, or forgetting the 2 mol, gives the wrong mass.",
  ],
  "photosynthesis:a5": [
    "At the plateau light is no longer limiting: the light reactions already supply all the products the other reactions can use, so another factor such as carbon dioxide or temperature sets the rate.",
    "Read the flat part of the graph as saturation: adding more light does not raise the rate because some other factor (carbon dioxide concentration or temperature) is now the bottleneck. Saying light is still limiting, or that the plant is resting, misreads the plateau.",
  ],
  "what-is-code:a2": [
    "A program with no error message means only that it ran, not that it is correct. A loop such as range(1, 5) runs and prints 10 when you meant 1 to 5 and 15; the output shows the wrong bound.",
    "An error message reports a failure to run; a wrong program can run and still produce the wrong output. Check correctness against the expected result, for example whether a loop bound includes the end value you intended. Saying that no error message means the code is right confuses running with being correct.",
  ],
};
