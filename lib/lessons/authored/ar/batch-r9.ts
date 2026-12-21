import type { AuthoredLesson } from "../../../lesson-contract";

import { ARABIC_LESSON as SoundAcoustics, ARABIC_TITLE as SoundAcoustics_TITLE } from "./sound-acoustics";
import { ARABIC_LESSON as CircleAreaArc, ARABIC_TITLE as CircleAreaArc_TITLE } from "./circle-area-arc";
import { ARABIC_LESSON as WorkPower, ARABIC_TITLE as WorkPower_TITLE } from "./work-power";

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
