// ─────────────────────────────────────────────────────────────────────────────
// WHERE THE CHEMISTRY ROUTE STARTS.
//
// The concept list is in genome order, and that order is a dependency graph,
// not a placement. A learner who chose GCSE Chemistry and a learner who chose a
// university preparation course must not both be sent to the first row.
//
// The course and its grade decide the opening lesson (see lib/subject-start.ts,
// which reads the course's own start concept). This module adds the one thing a
// course cannot know: what THIS learner already understands. Six spoken
// questions may move the start; they may also be skipped, in which case the
// course's opening lesson stands.
//
// The questions are heard, not read. Each one has its own audio file, and every
// option is a short spoken phrase.
// ─────────────────────────────────────────────────────────────────────────────

import { placementAudioPath } from "./lesson-audio-config";

export interface PlacementQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly options: readonly string[];
  /** Index into `options`. */
  readonly answer: number;
  /** Higher means the learner is ready for a later starting idea. */
  readonly level: number;
  readonly audio: string;
}

export const CHEMISTRY_PLACEMENT: readonly PlacementQuestion[] = [
  {
    id: "p1",
    prompt: "What charge does a proton carry?",
    options: ["A positive charge", "A negative charge", "No charge"],
    answer: 0,
    level: 0,
    audio: placementAudioPath("p1"),
  },
  {
    id: "p2",
    prompt: "In H two O, how many hydrogen atoms are there?",
    options: ["Two", "One", "Three"],
    answer: 0,
    level: 1,
    audio: placementAudioPath("p2"),
  },
  {
    id: "p3",
    prompt: "What does the atomic number of an atom count?",
    options: ["Protons", "Neutrons", "Electrons"],
    answer: 0,
    level: 2,
    audio: placementAudioPath("p3"),
  },
  {
    id: "p4",
    prompt: "Which particle moves when an atom becomes an ion?",
    options: ["An electron", "A proton", "A neutron"],
    answer: 0,
    level: 3,
    audio: placementAudioPath("p4"),
  },
  {
    id: "p5",
    prompt: "In a balanced equation, what must stay the same on both sides?",
    options: ["The number of each kind of atom", "The number of molecules", "The mass in grams of each substance"],
    answer: 0,
    level: 4,
    audio: placementAudioPath("p5"),
  },
  {
    id: "p6",
    prompt: "A mole is a count of what?",
    options: ["Particles", "Grams", "Litres"],
    answer: 0,
    level: 5,
    audio: placementAudioPath("p6"),
  },
];

/** How many answers were right. An unanswered question is wrong for placement,
 *  never for the learner's record: nothing is stored except the start idea. */
export function placementScore(answers: readonly (number | null)[]): number {
  return CHEMISTRY_PLACEMENT.reduce(
    (score, question, index) => score + (answers[index] === question.answer ? 1 : 0),
    0,
  );
}

/** Preferred starting ideas by band, most specific first. The answer is the
 *  first one the learner's course actually contains, so a placement can never
 *  send a Foundation learner past their course. */
const BANDS: readonly (readonly string[])[] = [
  ["atoms-elements", "compounds-mixtures", "periodic-table"],
  ["electron-shells", "compounds-mixtures", "periodic-table"],
  ["ionic-bonding", "covalent-bonding", "electron-shells"],
  ["covalent-bonding", "ionic-bonding", "equations-stoich"],
  ["moles-calcs", "energy-changes", "equations-stoich"],
  ["moles-calcs", "equilibria", "rates-reaction"],
];

/** The concept the route should open on after the check. Null means "use the
 *  course's own opening lesson", which is what a skipped check does too. */
export function placementStart(score: number, courseIds: readonly string[]): string | null {
  const band = BANDS[Math.max(0, Math.min(BANDS.length - 1, score - 2))];
  if (!band) return null;
  return band.find((id) => courseIds.includes(id)) ?? null;
}

/** The key the device remembers the placement under. It stores an IDEA, never
 *  an answer: a placement is a route decision, not evidence of learning. */
export const PLACEMENT_STORE_KEY = "openmind.chem.start";
