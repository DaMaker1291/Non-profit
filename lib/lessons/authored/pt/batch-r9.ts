import type { AuthoredLesson } from "../../../lesson-contract";

import { PORTUGUESE_LESSON as SoundAcoustics, PORTUGUESE_TITLE as SoundAcoustics_TITLE } from "./sound-acoustics";
import { PORTUGUESE_LESSON as CircleAreaArc, PORTUGUESE_TITLE as CircleAreaArc_TITLE } from "./circle-area-arc";
import { PORTUGUESE_LESSON as WorkPower, PORTUGUESE_TITLE as WorkPower_TITLE } from "./work-power";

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
