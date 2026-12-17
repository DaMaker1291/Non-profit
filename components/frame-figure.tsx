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

/** Bars, with the category to the LEFT and the value inside the bar. Nothing is
 *  printed under a shape: a label below a bar reads as a caption for the next
 *  one, which is how a comparison becomes a list. */
function Bars({ spec }: { spec: Extract<FrameFigureSpec, { kind: "bars" }> }) {
  const rowH = 44;
  const H = spec.bars.length * rowH + 10;
  const labelW = 108;
  const barX = PAD + labelW;
  const barMax = W - barX - PAD;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="presentation" aria-hidden="true">
      {spec.bars.map((bar, i) => {
        const y = 4 + i * rowH;
        const w = Math.max(8, barMax * Math.min(1, Math.max(0, bar.weight)));
        // THE VALUE SITS INSIDE ITS OWN BAR when the bar is long enough to hold
        // it, and just after it when the bar is tiny. Printed past the end of a
        // full-width bar it ran off the right edge of the 300-unit viewBox and
        // was clipped — measured in the screenshot ("9.8 N" read as "9").
        const inside = w >= 78;
        return (
          <g key={i}>
            <text x={PAD} y={y + 26} fontSize={18} fontWeight={650} fill="var(--text)">
              {bar.label}
            </text>
            <rect
              x={barX}
              y={y + 8}
              width={w}
              height={26}
              rx={5}
              fill={i === 0 ? "var(--accent-soft)" : "var(--surface-sunken)"}
              stroke={i === 0 ? "var(--accent)" : "var(--line)"}
              strokeWidth={1.3}
            />
            {/* A TINY BAR PUTS ITS VALUE AT THE RIGHT EDGE OF THE CHART. Placed
                just after the bar it landed on the tail of its own label —
                "without oxygen" printed "r2 ATP" across it, seen in the
                respiration screenshot. The right edge is clear of every bar. */}
            <text
              x={inside ? barX + w - 8 : W - PAD}
              y={y + 26}
              textAnchor={inside ? "end" : "end"}
              fontSize={18}
              fontWeight={700}
              fill="var(--text)"
            >
              {bar.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Two traces of one width. The count of waves is the frequency, so the shape
 *  says it without a number. The first label starts INSIDE the frame: at the
 *  top edge it was drawn above the viewBox and clipped away (seen in the
 *  sound-acoustics screenshot, where only one of the two labels showed). */
function FrameWave({ spec }: { spec: Extract<FrameFigureSpec, { kind: "frame-wave" }> }) {
  const rowH = 68;
  const H = spec.traces.length * rowH + 6;
  const amp = 16;
  const left = PAD + 4;
  const right = W - PAD - 4;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="presentation" aria-hidden="true">
      {spec.traces.map((trace, i) => {
        const labelY = i * rowH + 22;
        const mid = i * rowH + 54;
        const span = right - left;
        const steps = Math.max(2, trace.cycles * 24);
        let d = `M ${left} ${mid}`;
        for (let s = 1; s <= steps; s += 1) {
          const x = left + (span * s) / steps;
          const y = mid - amp * Math.sin((2 * Math.PI * trace.cycles * s) / steps);
          d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
        }
        return (
          <g key={i}>
            <text x={left} y={labelY} fontSize={18} fontWeight={650} fill="var(--text)">
              {trace.label}
            </text>
            <path d={d} fill="none" stroke="var(--accent)" strokeWidth={2.2} strokeLinejoin="round" />
          </g>
        );
      })}
    </svg>
  );
}

/** A circle with one sector marked. The angle is drawn as a share of the whole,
 *  because that is the relation the lesson asks the learner to use. */
function CircleSector({ spec }: { spec: Extract<FrameFigureSpec, { kind: "frame-circle" }> }) {
  const cx = 150;
  const cy = 104;
  const r = 58;
  const start = -Math.PI / 2;
  const end = start + (Math.max(1, Math.min(359, spec.sectorDegrees)) * Math.PI) / 180;
  const x1 = cx + r * Math.cos(start);
  const y1 = cy + r * Math.sin(start);
  const x2 = cx + r * Math.cos(end);
  const y2 = cy + r * Math.sin(end);
  const large = spec.sectorDegrees > 180 ? 1 : 0;
  return (
    <svg viewBox="0 0 300 176" role="presentation" aria-hidden="true">
      {/* The note stays near the top edge but INSIDE it: drawn at y = 16 a
          20-unit label still clears the viewBox by a few units. */}
      <text x={150} y={26} textAnchor="middle" fontSize={18} fontWeight={650} fill="var(--text)">
        {spec.noteLabel}
      </text>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--line)" strokeWidth={1.6} />
      <path
        d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`}
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth={1.6}
      />
      <circle cx={cx} cy={cy} r={2.5} fill="var(--text)" />
      <text x={cx + 30} y={cy - 12} textAnchor="middle" fontSize={18} fontWeight={700} fill="var(--text)">
        {spec.angleLabel}
      </text>
    </svg>
  );
}

/** A ray crossing a boundary. Both angles are drawn from the dashed normal,
 *  because measuring from the surface is the commonest ray-diagram error. */
function OpticsRay({ spec }: { spec: Extract<FrameFigureSpec, { kind: "optics-ray" }> }) {
  const W = 300;
  const H = 190;
  const cx = 150;
  const cy = 95;
  const reach = 84;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const incident = Math.max(1, Math.min(80, spec.incidentDegrees));
  const refracted = Math.max(1, Math.min(80, spec.refractedDegrees));
  const inX = cx - reach * Math.sin(rad(incident));
  const inY = cy - reach * Math.cos(rad(incident));
  const outX = cx + reach * Math.sin(rad(refracted));
  const outY = cy + reach * Math.cos(rad(refracted));
  const arcR = 34;
  const inArcX = cx - arcR * Math.sin(rad(incident));
  const inArcY = cy - arcR * Math.cos(rad(incident));
  const outArcX = cx + arcR * Math.sin(rad(refracted));
  const outArcY = cy + arcR * Math.cos(rad(refracted));
  const inLabelX = cx - (arcR + 14) * Math.sin(rad(incident));
  const inLabelY = cy - (arcR + 14) * Math.cos(rad(incident));
  const outLabelX = cx + (arcR + 14) * Math.sin(rad(refracted));
  const outLabelY = cy + (arcR + 14) * Math.cos(rad(refracted));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="presentation" aria-hidden="true">
      <text x={18} y={28} fontSize={18} fontWeight={650} fill="var(--text-muted)">{spec.topLabel}</text>
      <text x={18} y={174} fontSize={18} fontWeight={650} fill="var(--text-muted)">{spec.bottomLabel}</text>
      <line x1={18} y1={cy} x2={W - 18} y2={cy} stroke="var(--line)" strokeWidth={2} />
      <line x1={cx} y1={10} x2={cx} y2={H - 10} stroke="var(--text-muted)" strokeWidth={1.5} strokeDasharray="5 5" />
      <line x1={inX} y1={inY} x2={cx} y2={cy} stroke="var(--accent)" strokeWidth={2.6} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={outX} y2={outY} stroke="var(--accent)" strokeWidth={2.6} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4} fill="var(--accent)" />
      <path d={`M ${cx} ${cy - arcR} A ${arcR} ${arcR} 0 0 0 ${inArcX} ${inArcY}`} fill="none" stroke="var(--accent-ink)" strokeWidth={2} />
      <path d={`M ${cx} ${cy + arcR} A ${arcR} ${arcR} 0 0 0 ${outArcX} ${outArcY}`} fill="none" stroke="var(--accent-ink)" strokeWidth={2} />
      <text x={inLabelX} y={inLabelY + 5} textAnchor="middle" fontSize={20} fontWeight={700} fill="var(--accent-ink)">
        {`${Math.round(incident)}°`}
      </text>
      <text x={outLabelX} y={outLabelY + 5} textAnchor="middle" fontSize={20} fontWeight={700} fill="var(--accent-ink)">
        {`${Math.round(refracted)}°`}
      </text>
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
      ) : figure.spec.kind === "bar-parts" ? (
        <BarParts spec={figure.spec} />
      ) : figure.spec.kind === "bars" ? (
        <Bars spec={figure.spec} />
      ) : figure.spec.kind === "frame-circle" ? (
        <CircleSector spec={figure.spec} />
      ) : figure.spec.kind === "optics-ray" ? (
        <OpticsRay spec={figure.spec} />
      ) : (
        <FrameWave spec={figure.spec} />
      )}
    </div>
  );
}
