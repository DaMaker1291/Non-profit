import { FigureGraphic } from "@/components/question-figure";
import type { FigureSpec } from "@/lib/types";

/**
 * THE PLAN'S PICTURE, IN ONE PLACE.
 *
 * Both lesson routes show the diagram a plan author attached to a concept. They
 * used to repeat the figure/caption markup, which is how two surfaces drift:
 * one keeps the caption and the other loses it, or one marks the figure with a
 * class the browser walk counts and the other does not. The spec and caption are
 * data; this is their only renderer.
 */
export function LessonPlanFigure({
  spec,
  caption,
}: {
  spec: FigureSpec;
  caption: string;
}) {
  return (
    <figure className="lesson-figure" data-figure={spec.kind}>
      <FigureGraphic spec={spec} />
      <figcaption className="small muted reading">{caption}</figcaption>
    </figure>
  );
}
