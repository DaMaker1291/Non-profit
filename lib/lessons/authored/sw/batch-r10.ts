import type { AuthoredLesson } from "../../../lesson-contract";

import { SWAHILI_LESSON as Addition, SWAHILI_TITLE as Addition_TITLE } from "./addition";
import { SWAHILI_LESSON as Subtraction, SWAHILI_TITLE as Subtraction_TITLE } from "./subtraction";
import { SWAHILI_LESSON as Circle_Theorems_L, SWAHILI_TITLE as Circle_Theorems_L_TITLE } from "./circle-theorems";
import { SWAHILI_LESSON as Trig_Identity_L, SWAHILI_TITLE as Trig_Identity_L_TITLE } from "./trig-identity";
import { SWAHILI_LESSON as Trig_Ratios_L, SWAHILI_TITLE as Trig_Ratios_L_TITLE } from "./trig-ratios";
import { SWAHILI_LESSON as Functions_L, SWAHILI_TITLE as Functions_L_TITLE } from "./functions";
import { SWAHILI_LESSON as Sim_Equations_Quad_L, SWAHILI_TITLE as Sim_Equations_Quad_L_TITLE } from "./sim-equations-quad";
import { SWAHILI_LESSON as Simultaneous_L, SWAHILI_TITLE as Simultaneous_L_TITLE } from "./simultaneous";
import { SWAHILI_LESSON as Inequalities_L, SWAHILI_TITLE as Inequalities_L_TITLE } from "./inequalities";
import { SWAHILI_LESSON as Standard_Form_L, SWAHILI_TITLE as Standard_Form_L_TITLE } from "./standard-form";
import { SWAHILI_LESSON as Rounding_L, SWAHILI_TITLE as Rounding_L_TITLE } from "./rounding";
import { SWAHILI_LESSON as Proportion_L, SWAHILI_TITLE as Proportion_L_TITLE } from "./proportion";
import { SWAHILI_LESSON as Ratio_L, SWAHILI_TITLE as Ratio_L_TITLE } from "./ratio";
import { SWAHILI_LESSON as Division_L, SWAHILI_TITLE as Division_L_TITLE } from "./division";
import { SWAHILI_LESSON as Sequences_L, SWAHILI_TITLE as Sequences_L_TITLE } from "./sequences";
import { SWAHILI_LESSON as Biodiversity_L, SWAHILI_TITLE as Biodiversity_L_TITLE } from "./biodiversity";
import { SWAHILI_LESSON as Pythagoras_L, SWAHILI_TITLE as Pythagoras_L_TITLE } from "./pythagoras";
import { SWAHILI_LESSON as Angles_Lines_L, SWAHILI_TITLE as Angles_Lines_L_TITLE } from "./angles-lines";
import { SWAHILI_LESSON as Area_Perimeter_L, SWAHILI_TITLE as Area_Perimeter_L_TITLE } from "./area-perimeter";
import { SWAHILI_LESSON as Volume_L, SWAHILI_TITLE as Volume_L_TITLE } from "./volume";

// Added lesson translations (round 3). Each file is a machine draft in the language of
// its folder. No native teacher has reviewed them.

export const R10_LESSONS: readonly AuthoredLesson[] = [
  Addition,
  Subtraction,
  Division_L,
  Ratio_L,
  Proportion_L,
  Rounding_L,
  Standard_Form_L,
  Inequalities_L,
  Simultaneous_L,
  Sequences_L,
  Sim_Equations_Quad_L,
  Functions_L,
  Trig_Ratios_L,
  Trig_Identity_L,
  Circle_Theorems_L,
  Biodiversity_L,
  Pythagoras_L,
  Angles_Lines_L,
  Area_Perimeter_L,
  Volume_L,
];

export const R10_TITLES: Readonly<Record<string, string>> = {
  "addition": Addition_TITLE,
  "subtraction": Subtraction_TITLE,
  "division": Division_L_TITLE,
  "ratio": Ratio_L_TITLE,
  "proportion": Proportion_L_TITLE,
  "rounding": Rounding_L_TITLE,
  "standard-form": Standard_Form_L_TITLE,
  "inequalities": Inequalities_L_TITLE,
  "simultaneous": Simultaneous_L_TITLE,
  "sequences": Sequences_L_TITLE,
  "sim-equations-quad": Sim_Equations_Quad_L_TITLE,
  "functions": Functions_L_TITLE,
  "trig-ratios": Trig_Ratios_L_TITLE,
  "trig-identity": Trig_Identity_L_TITLE,
  "circle-theorems": Circle_Theorems_L_TITLE,
  "biodiversity": Biodiversity_L_TITLE,
  "pythagoras": Pythagoras_L_TITLE,
  "angles-lines": Angles_Lines_L_TITLE,
  "area-perimeter": Area_Perimeter_L_TITLE,
  "volume": Volume_L_TITLE,
};
