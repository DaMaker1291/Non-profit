"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE FRAME'S OWN DRAWING. See `lib/lesson-frame-figures.ts` for why it is not a
// page figure: this SVG is drawn for ~250 px, so its text is set at 24–34 units
// in a 300-unit viewBox and lands at 20–28 px on a phone. Every label is LARGER
// than the 12 px floor, on purpose — a floor met exactly is one rounding away
// from failing, and this drawing has four labels at most.
//
// The picture is `role="img"` with the authored description as its name: the
// drawing carries one idea, and a learner using a screen reader gets that idea
// in one sentence instead of four loose numbers.
// ─────────────────────────────────────────────────────────────────────────────

import type { FrameFigure, FrameFigureSpec } from "@/lib/lesson-frame-figures";

const W = 300;
const PAD = 8;

function PriceCards({ spec }: { spec: Extract<FrameFigureSpec, { kind: "price-cards" }> }) {
  const gap = 12;
  const count = Math.max(1, spec.cards.length);
  const cardW = (W - PAD * 2 - gap * (count - 1)) / count;
  const H = 132;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="presentation" aria-hidden="true">
      {spec.cards.map((card, i) => {
        const x = PAD + i * (cardW + gap);
        return (
          <g key={i}>
            <rect
              x={x}
              y={6}
              width={cardW}
              height={H - 12}
              rx={8}
              fill={i === 0 ? "var(--surface-sunken)" : "var(--accent-soft)"}
              stroke={i === 0 ? "var(--line)" : "var(--accent)"}
              strokeWidth={1.4}
            />
            <text
              x={x + cardW / 2}
              y={62}
              textAnchor="middle"
              fontSize={34}
              fontWeight={700}
              fill="var(--text)"
            >
              {card.price}
            </text>
            {/* A SMALL CUT MARK, NOT AN ARROW WITH A CAPTION: the arrow is the
                shape that says "after", and a label here would be the one word
                the drawing does not need. */}
            <line
              x1={x + cardW / 2 - 22}
              y1={76}
              x2={x + cardW / 2 + 22}
              y2={76}
              stroke="var(--text-muted)"
              strokeWidth={1.6}
            />
            <path
              d={`M ${x + cardW / 2 - 6} 71 L ${x + cardW / 2} 78 L ${x + cardW / 2 + 6} 71`}
              fill="none"
              stroke="var(--text-muted)"
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            <text
              x={x + cardW / 2}
              y={112}
              textAnchor="middle"
              fontSize={26}
              fontWeight={650}
              fill="var(--text)"
            >
              {card.reduced}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BarParts({ spec }: { spec: Extract<FrameFigureSpec, { kind: "bar-parts" }> }) {
  const H = 112;
  const top = 44;
  const barH = 52;
  const total = spec.parts.reduce((sum, _, i) => sum + (spec.weights?.[i] ?? 1), 0) || 1;
  let x = PAD;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="presentation" aria-hidden="true">
      {/* THE WHOLE, ABOVE THE SHAPE AND NOT BELOW IT. A total under the bar reads
          as a caption for the last part; above it, it reads as the length of the
          bar, which is what "3x + 4" is. */}
      <text x={W / 2} y={26} textAnchor="middle" fontSize={26} fontWeight={700} fill="var(--text)">
        {spec.total}
      </text>
      {spec.parts.map((part, i) => {
        const w = ((W - PAD * 2) * (spec.weights?.[i] ?? 1)) / total;
        const el = (
          <g key={i}>
            <rect
              x={x}
              y={top}
              width={w}
              height={barH}
              fill={i % 2 === 0 ? "var(--accent-soft)" : "var(--surface-sunken)"}
              stroke={i % 2 === 0 ? "var(--accent)" : "var(--line)"}
              strokeWidth={1.4}
            />
            <text
              x={x + w / 2}
              y={top + barH / 2 + 9}
              textAnchor="middle"
              fontSize={26}
              fontWeight={700}
              fill="var(--text)"
            >
              {part}
            </text>
          </g>
        );
        x += w;
        return el;
      })}
    </svg>
  );
}

export function FrameFigureView({ figure }: { figure: FrameFigure }) {
  return (
    <div
      className="lesson-frame-figure"
      data-frame-figure={figure.spec.kind}
      role="img"
      aria-label={figure.description}
      style={{ maxWidth: 320, margin: "10px auto 0" }}
    >
      {figure.spec.kind === "price-cards" ? (
        <PriceCards spec={figure.spec} />
      ) : (
        <BarParts spec={figure.spec} />
      )}
    </div>
  );
}
