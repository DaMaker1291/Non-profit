import type { AuthoredLesson } from "../../../lesson-contract";

import { ARABIC_LESSON as Addition, ARABIC_TITLE as Addition_TITLE } from "./addition";
import { ARABIC_LESSON as Subtraction, ARABIC_TITLE as Subtraction_TITLE } from "./subtraction";
import { ARABIC_LESSON as Division_L, ARABIC_TITLE as Division_L_TITLE } from "./division";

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
