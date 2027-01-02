// Static proof-topic content. Everything here ships with the page, so the
// five-stage route needs no API and works after one save for offline use.
import cambridgeCurriculum from "@/content/curricula/cambridge-igcse-biology-0610/curriculum.json";
import cambridgeTopic from "@/content/curricula/cambridge-igcse-biology-0610/topics/cambridge-0610-transport.json";
import cbseCurriculum from "@/content/curricula/cbse-class-x-mathematics/curriculum.json";
import cbseTopic from "@/content/curricula/cbse-class-x-mathematics/topics/cbse-x-quadratic-equations.json";
import ngssCurriculum from "@/content/curricula/ngss-hs-ls1-5/curriculum.json";
import ngssTopic from "@/content/curricula/ngss-hs-ls1-5/topics/ngss-hs-ls1-5-photosynthesis.json";
import potatoFigure from "@/content/figures/potato-osmosis-data.json";
import leafFigure from "@/content/figures/leaf-starch-data.json";
import type { FiveCurriculum, FiveFigure, FiveTopic } from "@/lib/five-stage.mjs";

export const FIVE_STAGE_CURRICULA: FiveCurriculum[] = [
  cambridgeCurriculum as FiveCurriculum,
  cbseCurriculum as FiveCurriculum,
  ngssCurriculum as FiveCurriculum,
];

export const FIVE_STAGE_TOPICS: FiveTopic[] = [
  cambridgeTopic as unknown as FiveTopic,
  cbseTopic as unknown as FiveTopic,
  ngssTopic as unknown as FiveTopic,
];

export const FIVE_STAGE_FIGURES: Record<string, FiveFigure> = {
  [potatoFigure.id]: potatoFigure as FiveFigure,
  [leafFigure.id]: leafFigure as FiveFigure,
};

export function curriculumForTopic(curriculumId: string): FiveCurriculum | undefined {
  return FIVE_STAGE_CURRICULA.find((curriculum) => curriculum.id === curriculumId);
}
