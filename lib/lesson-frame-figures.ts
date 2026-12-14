// ─────────────────────────────────────────────────────────────────────────────
// A DRAWING BUILT FOR THE FRAME, NOT A PAGE DRAWING MADE SMALL.
//
// The walkthrough frame is narrow: about 250 px inside a 320 px phone. A plan
// figure is drawn for the page's full column, so reusing it here shrank its
// labels to 7.5 px — measured, on 62 figures, by `scripts/lesson-walk.mjs`. A
// label a learner cannot read is worse than no drawing, so the frame gets its
// own: one idea, at most four labels, every label 12 px or larger at 320.
//
// The rule that keeps it honest, in the owner's words: draw a new figure for the
// frame; if a label cannot fit at 12 px, drop the label and let the picture show
// one idea only. Nothing here is a page figure with the text removed.
//
// PURE. The geometry is in the renderer (`components/frame-figure.tsx`) so the
// suite can assert the specs and the browser can measure the drawn labels.
// ─────────────────────────────────────────────────────────────────────────────

/** Two prices side by side: the same cut, a different starting amount. */
export interface PriceCardsSpec {
  readonly kind: "price-cards";
  /** Two cards, each the price before and after the same reduction. */
  readonly cards: readonly { readonly price: string; readonly reduced: string }[];
}

/** One bar, cut into parts, with what the whole bar is worth above it. */
export interface BarPartsSpec {
  readonly kind: "bar-parts";
  readonly parts: readonly string[];
  /** Wider than narrow, in the same order as `parts`, so the shape says the size. */
  readonly weights?: readonly number[];
  readonly total: string;
}

export type FrameFigureSpec = PriceCardsSpec | BarPartsSpec;

export interface FrameFigure {
  readonly spec: FrameFigureSpec;
  /** What the drawing shows, for a screen reader and the frame's read-aloud.
   *  Never printed under the drawing: the picture is the frame's second way in,
   *  not a second paragraph. */
  readonly description: string;
}

/** The frame drawings that exist, by concept. A concept absent from this map
 *  has no frame drawing, and its opening frame is text — which is the honest
 *  state for a lesson nobody has drawn one for. */
export const FRAME_FIGURES: Record<string, FrameFigure> = {
  percentages: {
    spec: {
      kind: "price-cards",
      cards: [
        { price: "£40", reduced: "£34" },
        { price: "£400", reduced: "£340" },
      ],
    },
    description:
      "Two prices side by side. £40 becomes £34, and £400 becomes £340. The cut is the same share of each price. The starting prices are not the same.",
  },
  "algebra-expressions": {
    spec: { kind: "bar-parts", parts: ["3x", "4"], weights: [3, 1], total: "3x + 4" },
    description:
      "One bar cut into two parts, 3x and 4. The whole bar is 3x + 4, so the 4 is part of the length and cannot be dropped.",
  },
};

export function frameFigureFor(conceptId: string): FrameFigure | undefined {
  return FRAME_FIGURES[conceptId];
}
