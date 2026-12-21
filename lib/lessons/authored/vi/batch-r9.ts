import type { AuthoredLesson } from "../../../lesson-contract";

import { VIETNAMESE_LESSON as SoundAcoustics, VIETNAMESE_TITLE as SoundAcoustics_TITLE } from "./sound-acoustics";
import { VIETNAMESE_LESSON as CircleAreaArc, VIETNAMESE_TITLE as CircleAreaArc_TITLE } from "./circle-area-arc";
import { VIETNAMESE_LESSON as WorkPower, VIETNAMESE_TITLE as WorkPower_TITLE } from "./work-power";

// Added lesson translations. Each file is a machine draft in the language of
// its folder. No native teacher has reviewed them.

export const R9_LESSONS: readonly AuthoredLesson[] = [
  SoundAcoustics,
  CircleAreaArc,
  WorkPower,
];

export const R9_TITLES: Readonly<Record<string, string>> = {
  "sound-acoustics": SoundAcoustics_TITLE,
  "circle-area-arc": CircleAreaArc_TITLE,
  "work-power": WorkPower_TITLE,
};
