import type { AuthoredLesson } from "../../../lesson-contract";

import { SWAHILI_LESSON as Addition, SWAHILI_TITLE as Addition_TITLE } from "./addition";
import { SWAHILI_LESSON as Subtraction, SWAHILI_TITLE as Subtraction_TITLE } from "./subtraction";

// Added lesson translations (round 3). Each file is a machine draft in the language of
// its folder. No native teacher has reviewed them.

export const R10_LESSONS: readonly AuthoredLesson[] = [
  Addition,
  Subtraction,
];

export const R10_TITLES: Readonly<Record<string, string>> = {
  "addition": Addition_TITLE,
  "subtraction": Subtraction_TITLE,
};
