import type { AuthoredLesson } from "../../../lesson-contract";

import { BENGALI_LESSON as Addition, BENGALI_TITLE as Addition_TITLE } from "./addition";
import { BENGALI_LESSON as Subtraction, BENGALI_TITLE as Subtraction_TITLE } from "./subtraction";
import { BENGALI_LESSON as Division_L, BENGALI_TITLE as Division_L_TITLE } from "./division";

// Added lesson translations (round 3). Each file is a machine draft in the language of
// its folder. No native teacher has reviewed them.

export const R10_LESSONS: readonly AuthoredLesson[] = [
  Addition,
  Subtraction,
  Division_L,
];

export const R10_TITLES: Readonly<Record<string, string>> = {
  "addition": Addition_TITLE,
  "subtraction": Subtraction_TITLE,
  "division": Division_L_TITLE,
};
