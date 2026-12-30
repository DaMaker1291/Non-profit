import type { AuthoredLesson } from "../../../lesson-contract";

import { SPANISH_LESSON as Addition, SPANISH_TITLE as Addition_TITLE } from "./addition";
import { SPANISH_LESSON as Subtraction, SPANISH_TITLE as Subtraction_TITLE } from "./subtraction";
import { SPANISH_LESSON as Circle_Theorems_L, SPANISH_TITLE as Circle_Theorems_L_TITLE } from "./circle-theorems";
import { SPANISH_LESSON as Trig_Identity_L, SPANISH_TITLE as Trig_Identity_L_TITLE } from "./trig-identity";
import { SPANISH_LESSON as Trig_Ratios_L, SPANISH_TITLE as Trig_Ratios_L_TITLE } from "./trig-ratios";
import { SPANISH_LESSON as Functions_L, SPANISH_TITLE as Functions_L_TITLE } from "./functions";
import { SPANISH_LESSON as Sim_Equations_Quad_L, SPANISH_TITLE as Sim_Equations_Quad_L_TITLE } from "./sim-equations-quad";
import { SPANISH_LESSON as Simultaneous_L, SPANISH_TITLE as Simultaneous_L_TITLE } from "./simultaneous";
import { SPANISH_LESSON as Inequalities_L, SPANISH_TITLE as Inequalities_L_TITLE } from "./inequalities";
import { SPANISH_LESSON as Standard_Form_L, SPANISH_TITLE as Standard_Form_L_TITLE } from "./standard-form";
import { SPANISH_LESSON as Rounding_L, SPANISH_TITLE as Rounding_L_TITLE } from "./rounding";
import { SPANISH_LESSON as Proportion_L, SPANISH_TITLE as Proportion_L_TITLE } from "./proportion";
import { SPANISH_LESSON as Ratio_L, SPANISH_TITLE as Ratio_L_TITLE } from "./ratio";
import { SPANISH_LESSON as Division_L, SPANISH_TITLE as Division_L_TITLE } from "./division";
import { SPANISH_LESSON as Sequences_L, SPANISH_TITLE as Sequences_L_TITLE } from "./sequences";
import { SPANISH_LESSON as Biodiversity_L, SPANISH_TITLE as Biodiversity_L_TITLE } from "./biodiversity";
import { SPANISH_LESSON as Pythagoras_L, SPANISH_TITLE as Pythagoras_L_TITLE } from "./pythagoras";
import { SPANISH_LESSON as Angles_Lines_L, SPANISH_TITLE as Angles_Lines_L_TITLE } from "./angles-lines";
import { SPANISH_LESSON as Area_Perimeter_L, SPANISH_TITLE as Area_Perimeter_L_TITLE } from "./area-perimeter";
import { SPANISH_LESSON as Volume_L, SPANISH_TITLE as Volume_L_TITLE } from "./volume";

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
