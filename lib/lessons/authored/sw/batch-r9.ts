import type { AuthoredLesson } from "../../../lesson-contract";

import { SWAHILI_LESSON as SoundAcoustics, SWAHILI_TITLE as SoundAcoustics_TITLE } from "./sound-acoustics";
import { SWAHILI_LESSON as CircleAreaArc, SWAHILI_TITLE as CircleAreaArc_TITLE } from "./circle-area-arc";
import { SWAHILI_LESSON as WorkPower, SWAHILI_TITLE as WorkPower_TITLE } from "./work-power";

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
