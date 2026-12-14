"use client";

import { gridLayout as E_gridLayout, rayLayout as E_rayLayout } from "@/lib/lesson-figure";

// ─────────────────────────────────────────────────────────────────────────────
// THE DIAGRAM, DRAWN.
//
// One renderer for every figure a question carries, so the practice surface,
// the diagnostic, the paper, the micro-check and the offline pack all draw the
// same picture from the same numbers. The spec is data (lib/types.ts#FigureSpec)
// and this file is the only place it becomes pixels.
//
// IT CARRIES NO TEXT A LEARNER MUST READ. Every label here is a number or a
// word the prompt already states ("walk", the coordinate pair, the tick values),
// so the SVG is `aria-hidden`: a screen-reader user loses nothing, because the
// stem says everything the picture says. Translating a diagram would mean
// translating numbers, and the words on it are the question's own.
//
// Geometry is computed, never hardcoded: a generator that changes its numbers
// changes the drawing, and a figure cannot go stale beside a question that
// moved. Segments are CLIPPED to the frame, so a line drawn from two points
// outside the view still lands correctly inside it.
//
// Colour comes from the design system's own tokens (`currentColor` and the CSS
// variables), so the figure is legible in both themes and in the print pack
// without a second palette.
// ─────────────────────────────────────────────────────────────────────────────

import type { FigureSpec } from "@/lib/types";
import { figureCaptionText } from "@/lib/content-i18n";
import { useI18n } from "@/lib/client";
import {
  NL_PAD,
  atomLayout,
  balanceLayout,
  chemLayout,
  cellLayout,
  circuitLayout,
  circleLayout,
  distributionLayout,
  energyProfileLayout,
  flowLayout,
  hierarchyLayout,
  waveLayout,
  numberLineLayout,
  axesLayout,
  rightTriangleLayout,
  particlesLayout,
  pieLayout,
  rectangleLayout,
  surdSquareLayout,
} from "@/lib/figures";

/**
 * A right-angled triangle, drawn to scale from its own legs.
 *
 * The right angle sits at the bottom-left, the horizontal leg along the bottom
 * and the vertical leg up the left — the orientation every textbook uses, so
 * "the hypotenuse" is recognisable at a glance and needs no words.
 *
 * A side the question does NOT give is drawn as `?`, not with a value and not
 * omitted: the unknown is the thing being asked about, and a diagram that
 * answers its own question is a broken instrument.
 */
function RightTriangle({ spec }: { spec: Extract<FigureSpec, { kind: "right-triangle" }> }) {
  const { legA, legB, unit = "" } = spec;
  const L = rightTriangleLayout(spec);
  const { originX, baseY, bx, cy, w, h } = L;
  const at = (v: number) => `${v}${unit}`;
  const parts: React.ReactNode[] = [
    <polygon
      key="body"
      points={`${originX},${baseY} ${bx},${baseY} ${originX},${cy}`}
      fill="var(--surface-sunken)" stroke="var(--accent)" strokeWidth={2.5} strokeLinejoin="round"
    />,
    // The right-angle square: the one mark that makes this triangle readable as
    // a right triangle rather than an arbitrary one.
    <polygon
      key="right"
      points={`${originX + 16},${baseY} ${originX + 16},${baseY - 16} ${originX},${baseY - 16}`}
      fill="none" stroke="var(--accent)" strokeWidth={2}
    />,
  ];
  parts.push(
    <text key="la" x={originX + w / 2} y={baseY + 26} textAnchor="middle" fontSize={15} fontWeight={700} fill="var(--text)">
      {spec.labelA ? at(legA) : "?"}
    </text>,
  );
  parts.push(
    <text key="lb" x={originX - 12} y={cy + h / 2 + 5} textAnchor="end" fontSize={15} fontWeight={700} fill="var(--text)">
      {spec.labelB ? at(legB) : "?"}
    </text>,
  );
  parts.push(
    <text key="lc" x={originX + w / 2 + 16} y={cy + h / 2 - 8} fontSize={15} fontWeight={700} fill="var(--text)">
      {spec.labelC ? at(L.hypotenuse) : "?"}
    </text>,
  );
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/** A coordinate grid: the only figure that needs BOTH axes drawn, since the
 *  origin is the reference point a "distance from the origin" item turns on.
 *
 *  The arithmetic lives in `lib/figures.ts#axesLayout` so the curriculum gate
 *  can build the same drawing 100 times and check it; this component only maps
 *  the layout to SVG. */
function Axes({ spec }: { spec: Extract<FigureSpec, { kind: "axes" }> }) {
  const L = axesLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      {L.grid.map((g, i) => (
        <line key={`g${i}`} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} stroke="var(--line-soft)" strokeWidth={1} />
      ))}
      {L.axes.map((a, i) => (
        <line key={`a${i}`} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2} stroke="var(--line)" strokeWidth={1.5} />
      ))}
      {L.ticks.map((t, i) => (
        t.side === "x"
          ? <text key={`tx${i}`} x={t.x} y={t.y} textAnchor="middle" fontSize={12.5} fill="var(--text-muted)">{t.value}</text>
          : <text key={`ty${i}`} x={t.x} y={t.y} textAnchor="end" fontSize={12.5} fill="var(--text-muted)">{t.value}</text>
      ))}
      {L.titles.x && (
        <text key="xlabel" data-axis-title="true" x={L.titles.x.x} y={L.titles.x.y} textAnchor="middle" fontSize={12.5} fill="var(--text-muted)">{L.titles.x.text}</text>
      )}
      {L.titles.y && (
        <text key="ylabel" data-axis-title="true" x={L.titles.y.x} y={L.titles.y.y} transform={`rotate(-90 ${L.titles.y.x} ${L.titles.y.y})`} textAnchor="middle" fontSize={12.5} fill="var(--text-muted)">{L.titles.y.text}</text>
      )}
      {L.curve?.area && <path key="curve-area" d={L.curve.area} fill="var(--accent)" fillOpacity={0.14} stroke="none" />}
      {L.curve?.runs.map((d, i) => (
        <path key={`cv${i}`} d={d} fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {L.lines.map((l, i) => (
        <g key={`ln${i}`}>
          <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="var(--accent)" strokeWidth={2.5} strokeDasharray={l.dashed ? "6 5" : undefined} />
          {l.arrow && <polygon points={l.arrow} fill="var(--accent)" />}
          {l.label && (
            <text x={l.label.x} y={l.label.y} textAnchor={l.label.anchor} fontSize={13} fontWeight={700} fill="var(--text)">{l.label.text}</text>
          )}
        </g>
      ))}
      {L.gradient && (
        <g key="gradient">
          <path d={L.gradient.path} fill="none" stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="5 4" />
          <path d={L.gradient.rightAngle} fill="none" stroke="var(--accent)" strokeWidth={1.5} />
          <text x={L.gradient.run.x} y={L.gradient.run.y} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{L.gradient.run.text}</text>
          <text x={L.gradient.rise.x} y={L.gradient.rise.y} textAnchor={L.gradient.rise.anchor} fontSize={13} fontWeight={700} fill="var(--text)">{L.gradient.rise.text}</text>
        </g>
      )}
      {L.points.map((p, i) => (
        <g key={`pt${i}`}>
          <circle cx={p.cx} cy={p.cy} r={5.5} fill={p.open ? "var(--surface)" : "var(--accent)"} stroke="var(--accent)" strokeWidth={2.5} />
          {p.label && (
            <text x={p.label.x} y={p.label.y} fontSize={12.5} fontWeight={700} fill="var(--text)" stroke="var(--surface)" strokeWidth={3} paintOrder="stroke" strokeLinejoin="round">{p.label.text}</text>
          )}
        </g>
      ))}
    </svg>
  );
}

/** One marked sector of a pie chart. The sector's ANGLE is drawn (it is in the
 *  prompt); the FRACTION it equals is not, because that is the answer.
 *
 *  The geometry comes from `lib/figures.ts#pieLayout`, not from here: the offline
 *  twin draws the same chart in another language, and two copies of one arc is
 *  one copy too many when the claim is "this shading IS that fraction". */
function Pie({ spec }: { spec: Extract<FigureSpec, { kind: "pie" }> }) {
  const L = pieLayout(spec);
  const { cx: c, cy: cy, radius: PIE_R, degrees: deg } = L;
  const parts: React.ReactNode[] = [
    <circle key="whole" cx={c} cy={cy} r={PIE_R} fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1.5} />,
  ];
  if (L.full) {
    parts.push(<circle key="all" cx={c} cy={cy} r={PIE_R} fill="var(--accent)" />);
  } else if (deg > 0) {
    parts.push(
      <path
        key="sector"
        d={`M ${c} ${cy} L ${L.arcFrom[0]} ${L.arcFrom[1]} A ${PIE_R} ${PIE_R} 0 ${L.largeArc ? 1 : 0} 1 ${L.arcTo[0]} ${L.arcTo[1]} Z`}
        fill="var(--accent)" stroke="var(--surface)" strokeWidth={1.5}
      />,
    );
  }
  // ── THE CUTS, WHEN THE SPEC ASKS FOR THEM ────────────────────────────────
  //
  // A shaded sector says "this much". The same shading with the circle cut into
  // six equal pieces says "four of six" — which is a different fact, and the one
  // a learner needs before they can see that 2/3 and 4/6 are the same amount.
  // Drawn OVER the fill and UNDER the caption, in the page's line colour so a
  // greyscale print still shows the pieces.
  for (const d of L.divisions) {
    const a = -Math.PI / 2 + (d * Math.PI) / 180;
    parts.push(
      <line
        key={`cut-${d}`}
        x1={c} y1={cy}
        x2={c + PIE_R * Math.cos(a)} y2={cy + PIE_R * Math.sin(a)}
        stroke="var(--line)" strokeWidth={1.25}
      />,
    );
  }
  // ── THE LABELS SIT OFF THE PIE, IN THE PAGE'S OWN INK ────────────────────
  //
  // They were drawn ON the pie in `--text-on-strong` — the theme's ON-FILL ink,
  // which is only legible where the accent fill actually is. A 30° wedge does
  // not reach the middle of the circle, so the "30°" label landed on
  // `--surface-sunken` and was painted in the paper colour: white on pale in
  // light mode, dark on dark in the dark theme. Invisible both ways, on the one
  // part of the figure that carries the number the question turns on.
  //
  // So the marked sector is captioned UNDER the chart, in `--text` — legible on
  // the page in both themes, and the caption reads like one. The first attempt
  // at this placed the name just outside its own arc and CLAMPED it back into
  // the frame, which was still wrong: at a 138° sector the clamp pulled the name
  // 4px inside the circle edge, onto the fill again (measured over all 359
  // sector sizes). A position that has to hold for every angle and every label
  // length is a rule with more edges than the caption needs, so the caption it
  // is — one text baseline, no geometry, nothing that can land on a fill.
  //
  // The angle is drawn and the FRACTION it equals is not, because that is the
  // answer. A full circle has no sector to name (an unnamed whole is the only
  // honest reading of "the whole circle is marked"), so its caption carries the
  // angle alone.
  if (L.labelText) {
    // The caption is FITTED to the frame instead of trusted to fit it: a long
    // sector name steps the size down (0.55em/char is close enough for a width
    // estimate) until it is inside the chart's own width. The floor stops the
    // shrinking at 10px, where a name that still overflows is a content problem
    // rather than a rendering one.
    const usable = L.width - 12;
    let fontSize = 15;
    while (fontSize > 10 && L.labelText.length * fontSize * 0.55 > usable) fontSize -= 1;
    parts.push(
      <text key="angle" x={c} y={cy + PIE_R + 22} textAnchor="middle" fontSize={fontSize} fontWeight={700} fill="var(--text)">
        {L.labelText}
      </text>,
    );
  }
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

const NL_JUMP_LIFT = 30;

/**
 * A number line with one journey drawn on it.
 *
 * The arrow is the message: subtracting a negative travels RIGHT, and a learner
 * who believes minus signs are decoration has that belief contradicted by the
 * picture before any rule is stated. The geometry comes from
 * `lib/figures.ts#numberLineLayout`, so the direction drawn and the sign of the
 * journey are the same fact rather than two facts that happen to agree.
 *
 * The journey sits ABOVE the line and is joined to it by hairlines at each end:
 * a segment drawn ON the line would cover the ticks it is being read against.
 */
function NumberLine({ spec }: { spec: Extract<FigureSpec, { kind: "number-line" }> }) {
  const L = numberLineLayout(spec);
  const jy = L.baselineY - NL_JUMP_LIFT;
  const sign = L.direction === "right" ? 1 : L.direction === "left" ? -1 : 0;
  const head = 8;
  const parts: React.ReactNode[] = [
    <line key="axis" x1={NL_PAD - 12} y1={L.baselineY} x2={L.width - NL_PAD + 12} y2={L.baselineY} stroke="var(--line)" strokeWidth={1.5} />,
  ];
  for (const t of L.ticks) {
    parts.push(<line key={`t${t.value}`} x1={t.x} y1={L.baselineY - 5} x2={t.x} y2={L.baselineY + 5} stroke="var(--line)" strokeWidth={1.5} />);
    parts.push(
      <text key={`tl${t.value}`} x={t.x} y={L.baselineY + 21} textAnchor="middle" fontSize={12} fill="var(--text-muted)">{t.value}</text>,
    );
  }
  if (sign !== 0) {
    parts.push(
      <line key="jumpline" x1={L.fromX} y1={jy} x2={L.toX - sign * head * 1.4} y2={jy} stroke="var(--accent)" strokeWidth={2.5} />,
      <polygon
        key="arrowhead"
        points={`${L.toX},${jy} ${L.toX - sign * head * 1.6},${jy - head * 0.75} ${L.toX - sign * head * 1.6},${jy + head * 0.75}`}
        fill="var(--accent)"
      />,
    );
  }
  parts.push(
    <line key="tickFrom" x1={L.fromX} y1={L.baselineY - 6} x2={L.fromX} y2={jy - 4} stroke="var(--line-soft)" strokeWidth={1.5} strokeDasharray="4 4" />,
    <line key="tickTo" x1={L.toX} y1={L.baselineY - 6} x2={L.toX} y2={jy - 4} stroke="var(--line-soft)" strokeWidth={1.5} strokeDasharray="4 4" />,
    // The two ends the journey is read between, in the page's ink rather than on
    // a fill: a value label must stay legible in both themes.
    <text key="from" x={L.fromX} y={jy - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{spec.from}</text>,
    <text key="to" x={L.toX} y={jy - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{spec.to}</text>,
  );
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/**
 * A balance with unknown BAGS and known UNIT weights on each pan.
 *
 * Two shapes, not one: a bag is what you do not know the value of and a weight
 * is what you do, and the operation the plan teaches — take the same thing off
 * both pans — is only visible if a learner can count them separately. The beam
 * is level because the equation is a claim that the sides are equal; the picture
 * shows what equality LOOKS like before any symbol does.
 */
function Balance({ spec }: { spec: Extract<FigureSpec, { kind: "balance" }> }) {
  const L = balanceLayout(spec);
  const parts: React.ReactNode[] = [
    <line key="beam" x1={L.beam.x1} y1={L.beam.y} x2={L.beam.x2} y2={L.beam.y} stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" />,
    <polygon
      key="fulcrum"
      points={`${L.fulcrum.x},${L.fulcrum.y} ${L.fulcrum.x - 14},${L.fulcrum.baseY} ${L.fulcrum.x + 14},${L.fulcrum.baseY}`}
      fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1.5}
    />,
    <line key="stand" x1={L.fulcrum.x} y1={L.fulcrum.y} x2={L.fulcrum.x} y2={L.fulcrum.baseY} stroke="var(--line)" strokeWidth={1.5} />,
  ];
  for (const pan of L.pans) {
    parts.push(
      // Hanger, then the pan drawn as an open vessel rather than a filled box:
      // the weights have to look like they are IN something.
      <line key={`hang${pan.side}`} x1={pan.centreX} y1={L.beam.y} x2={pan.centreX} y2={pan.topY} stroke="var(--line)" strokeWidth={1.5} />,
      // THE VESSEL IS DRAWN FROM THE LAYOUT'S OWN DEPTH. It used to be a fixed
      // 20px trapezoid while the contents were placed by arithmetic that ignored
      // it — bags above the rim, weight rows through the floor. `depth` and
      // `bottomY` are the shape the layout actually measured, so the drawing and
      // the claim "these are in the pan" cannot disagree.
      <path
        key={`pan${pan.side}`}
        d={`M ${pan.centreX - pan.width / 2} ${pan.topY} L ${pan.centreX + pan.width / 2} ${pan.topY} L ${pan.centreX + pan.width / 2 - 6} ${pan.bottomY} L ${pan.centreX - pan.width / 2 + 6} ${pan.bottomY} Z`}
        fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1.5}
      />,
    );
    for (const [i, b] of pan.bags.entries()) {
      parts.push(
        <rect key={`bag${pan.side}${i}`} x={b.x} y={b.y} width={18} height={26} rx={4} fill="var(--accent)" opacity={0.85} />,
      );
    }
    for (const [i, u] of pan.units.entries()) {
      parts.push(<circle key={`unit${pan.side}${i}`} cx={u.x} cy={u.y} r={7} fill="var(--accent)" opacity={0.55} />);
    }
    // WHAT THE PAN HOLDS, under it. The shapes are countable and the label is
    // the same fact written down: a learner should not have to count twenty
    // weights to see that the right side of 3x + 5 = 20 is 20. The string comes
    // from `balanceLayout`, so it is derived from the counts drawn above it and
    // cannot say a different equation from the one in the lesson.
    parts.push(
      <text
        key={`label${pan.side}`}
        x={pan.centreX}
        y={pan.labelY}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill="var(--text)"
      >{pan.label}</text>,
    );
  }
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/**
 * An area model: a rectangle split into parts, each cell labelled with the
 * PRODUCT of its two bands (`3` against `x` is `3x`; `3` against `4` is `12`).
 *
 * The product is computed in `lib/figures.ts#areaTerm`, not written into the
 * spec, so a figure cannot pair a 3 with a 4 and print 34. Seeing `12` in the
 * corner is the whole teaching move: it is the term a learner who expands
 * `3x + 4` has left out.
 */
function Rectangle({ spec }: { spec: Extract<FigureSpec, { kind: "rectangle" }> }) {
  const L = rectangleLayout(spec);
  const parts: React.ReactNode[] = [];
  // THE SIDES CARRY THEIR DIMENSIONS. A 5-by-3 rectangle labelled only 15 is a
  // product, not an area model: the learner cannot check where 15 came from.
  // Labels sit in the margins, outside the shape; a rotated label names each
  // height band, and a label under each width band names its length.
  for (const [i, part] of spec.widthParts.entries()) {
    const x = (L.colX[i] + L.colX[i + 1]) / 2;
    parts.push(<text key={`wd${i}`} x={x} y={L.height - 4} textAnchor="middle" fontSize={12.5} fill="var(--text-muted)">{part.label}</text>);
  }
  for (const [i, part] of spec.heightParts.entries()) {
    const y = (L.rowY[i] + L.rowY[i + 1]) / 2;
    parts.push(<text key={`ht${i}`} x={Math.max(9, L.colX[0] - 7)} y={y} textAnchor="middle" transform={`rotate(-90 ${Math.max(9, L.colX[0] - 7)} ${y})`} fontSize={12.5} fill="var(--text-muted)">{part.label}</text>);
  }
  for (const [i, cell] of L.cells.entries()) {
    const w = cell.w - 4;
    const h = cell.h - 4;
    // An emphasised cell is the piece the lesson is about — in
    // `completing-square` the corner that was ADDED. A tint plus a heavier
    // accent edge, not a solid fill: the label stays in the page's ink, so it is
    // legible in both themes, and the emphasis survives a greyscale print as a
    // border weight rather than disappearing with the colour.
    parts.push(
      <g key={`cell${i}`}>
        <rect
          x={cell.x + 2} y={cell.y + 2} width={Math.max(0, w)} height={Math.max(0, h)}
          fill={cell.emphasis ? "var(--accent)" : "var(--surface-sunken)"}
          fillOpacity={cell.emphasis ? 0.22 : undefined}
          stroke={cell.emphasis ? "var(--accent)" : "var(--line)"}
          strokeWidth={cell.emphasis ? 2.5 : 1.5}
          rx={3}
        />,
        <text
          x={cell.x + cell.w / 2}
          y={cell.y + cell.h / 2 + 5}
          textAnchor="middle"
          fontSize={Math.max(12.5, Math.min(18, Math.min(cell.w, cell.h) / 2.2))}
          fontWeight={700}
          fill="var(--text)"
        >
          {cell.label}
        </text>
      </g>,
    );
  }
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/**
 * A surd, as a tiling. √50 = 5√2 says a square of area 50 is 25 squares of area
 * 2 with five along each edge — which is what is drawn, one rect per cell, from
 * a layout that computes the grid out of the two authored numbers.
 *
 * A spec whose parts do not tile the square draws NOTHING: a ragged final row
 * would be a picture of a division that does not exist, and this is the one
 * figure whose entire claim is that the tiling is exact.
 */
function SurdSquare({ spec }: { spec: Extract<FigureSpec, { kind: "surd-square" }> }) {
  const L = surdSquareLayout(spec);
  if (!L.exact) return null;
  const parts: React.ReactNode[] = [];
  for (const [i, c] of L.cells.entries()) {
    parts.push(
      <rect
        key={`sq${i}`}
        x={c.x} y={c.y} width={c.w} height={c.h}
        fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1}
      />,
    );
  }
  const last = L.cells[L.cells.length - 1];
  parts.push(
    <rect
      key="outline"
      x={L.cells[0].x} y={L.cells[0].y} width={L.cells[0].w * L.n} height={L.cells[0].h * L.n}
      fill="none" stroke="var(--line)" strokeWidth={2.5}
    />,
  );
  parts.push(
    <text key="cell" x={last.x + last.w / 2} y={last.y + last.h / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text)">{L.cellLabel}</text>,
  );
  // THE EDGE LABEL IS THE WHOLE POINT: five of the small sides along one edge is
  // 5√2, which is the simplified surd.
  parts.push(
    <text key="side" x={L.cells[0].x} y={L.cells[0].y - 10} textAnchor="start" fontSize={13} fontWeight={700} fill="var(--text)">{L.sideLabel}</text>,
  );
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/** A chemical equation as particles: the molecules are drawn, and the atom
 *  counts come from the same spec, so the picture and the conservation claim
 *  cannot disagree. */
function Particles({ spec }: { spec: Extract<FigureSpec, { kind: "particles" }> }) {
  const L = particlesLayout(spec);
  const parts: React.ReactNode[] = [
    <line key="arrow" x1={L.arrow.x1} y1={L.arrow.y} x2={L.arrow.x2 - 8} y2={L.arrow.y} stroke="var(--accent)" strokeWidth={2.5} />,
    <polygon
      key="head"
      points={`${L.arrow.x2},${L.arrow.y} ${L.arrow.x2 - 11},${L.arrow.y - 6} ${L.arrow.x2 - 11},${L.arrow.y + 6}`}
      fill="var(--accent)"
    />,
  ];
  for (const [side, molecules] of [["l", L.left], ["r", L.right]] as const) {
    for (const [mi, molecule] of molecules.entries()) {
      for (const [a, b] of molecule.bonds) {
        const first = molecule.atoms[a];
        const second = molecule.atoms[b];
        if (!first || !second) continue;
        parts.push(
          <line
            key={`${side}b${mi}-${a}-${b}`}
            x1={first.x} y1={first.y} x2={second.x} y2={second.y}
            stroke="var(--line)" strokeWidth={2}
          />,
        );
      }
      for (const [ai, atom] of molecule.atoms.entries()) {
        parts.push(
          <g key={`${side}a${mi}-${ai}`}>
            <circle cx={atom.x} cy={atom.y} r={8} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.8} />,
            <text x={atom.x} y={atom.y + 3.5} textAnchor="middle" fontSize={9} fontWeight={700} fill="var(--text)">{atom.label}</text>
          </g>,
        );
      }
    }
  }
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/** A schematic series circuit. Wires first, then the components drawn over
 *  them; the voltmeter's dashed leads are in the layout, not guessed here. */
function CircuitDiagram({ spec }: { spec: Extract<FigureSpec, { kind: "circuit" }> }) {
  const L = circuitLayout(spec);
  const parts: React.ReactNode[] = [];
  for (const [i, wire] of L.wires.entries()) {
    parts.push(
      <polyline
        key={`w${i}`}
        points={wire.points.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none" stroke={wire.dashed ? "var(--text-muted)" : "var(--line)"}
        strokeWidth={wire.dashed ? 1.6 : 2}
        strokeDasharray={wire.dashed ? "5 4" : undefined}
      />,
    );
  }
  // Battery: a long line and a short line across the left-hand wire.
  parts.push(
    <line key="batL" x1={L.battery.x - 12} y1={L.battery.y - 8} x2={L.battery.x + 12} y2={L.battery.y - 8} stroke="var(--text)" strokeWidth={2.5} />,
    <line key="batS" x1={L.battery.x - 7} y1={L.battery.y + 8} x2={L.battery.x + 7} y2={L.battery.y + 8} stroke="var(--text)" strokeWidth={2.5} />,
    <text key="batP" x={L.battery.x + 17} y={L.battery.y - 6} fontSize={11} fontWeight={700} fill="var(--text)">+</text>,
    <text key="batM" x={L.battery.x + 17} y={L.battery.y + 13} fontSize={11} fontWeight={700} fill="var(--text)">−</text>,
  );
  // Resistor: the standard zigzag, drawn from the layout's two ends.
  const zig = 8;
  const step = (L.resistor.x2 - L.resistor.x1) / (zig * 2);
  let d = `M ${L.resistor.x1} ${L.resistor.y}`;
  for (let i = 0; i < zig * 2; i++) {
    const x = L.resistor.x1 + step * (i + 1);
    const y = L.resistor.y + (i % 2 === 0 ? -8 : 8);
    d += ` L ${x} ${y}`;
  }
  d += ` L ${L.resistor.x2} ${L.resistor.y}`;
  parts.push(<path key="res" d={d} fill="none" stroke="var(--text)" strokeWidth={2.5} />);
  parts.push(
    <circle key="amm" cx={L.ammeter.x} cy={L.ammeter.y} r={L.ammeter.r} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />,
    <text key="ammT" x={L.ammeter.x} y={L.ammeter.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">A</text>,
  );
  if (L.voltmeter) {
    parts.push(
      <circle key="vol" cx={L.voltmeter.x} cy={L.voltmeter.y} r={L.voltmeter.r} fill="var(--surface)" stroke="var(--text)" strokeWidth={2} />,
      <text key="volT" x={L.voltmeter.x} y={L.voltmeter.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">V</text>,
    );
  }
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/** Numbered cell organelles. The shapes are schematic, not to scale; the
 *  caption is where the names live, so the drawing stays language-neutral. */
function CellGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "cell" }> }) {
  const L = cellLayout(spec);
  const parts: React.ReactNode[] = [];
  for (const [i, s] of L.shapes.entries()) {
    const fill = s.fill === "sunken" ? "var(--surface-sunken)" : s.fill === "accent" ? "var(--accent)" : "none";
    const opacity = s.fill === "accent" ? 0.18 : undefined;
    if (s.kind === "wall" || s.kind === "membrane") {
      parts.push(
        <rect
          key={`s${i}`} x={s.x} y={s.y} width={s.w} height={s.h}
          rx={s.kind === "wall" ? 36 : 28} ry={s.kind === "wall" ? 36 : 28}
          fill={fill} fillOpacity={opacity}
          stroke={s.kind === "wall" ? "var(--line)" : "var(--accent)"}
          strokeWidth={s.kind === "wall" ? 3 : 2}
        />,
      );
    } else if (s.kind === "nucleus" || s.kind === "nucleolus") {
      parts.push(
        <g key={`s${i}`}>
          <circle cx={s.x} cy={s.y} r={s.rx} fill={fill} fillOpacity={opacity} stroke="var(--accent)" strokeWidth={s.kind === "nucleus" ? 2 : 1.5} />
          {s.kind === "nucleus" && <circle cx={s.x} cy={s.y} r={(s.rx ?? 36) * 0.35} fill="none" stroke="var(--line-soft)" strokeWidth={1} />}
        </g>,
      );
    } else {
      parts.push(
        <ellipse
          key={`s${i}`} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry}
          transform={s.rotate ? `rotate(${s.rotate} ${s.x} ${s.y})` : undefined}
          fill={fill} fillOpacity={opacity} stroke="var(--accent)" strokeWidth={1.5}
        />,
      );
    }
  }
  for (const n of L.numbers) {
    parts.push(
      <g key={`n${n.n}`}>
        <circle cx={n.x} cy={n.y} r={8.5} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.5} />,
        <text x={n.x} y={n.y + 3.2} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="var(--accent)">{n.n}</text>
      </g>,
    );
  }
  return <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">{parts}</svg>;
}

/** The chemistry scene vocabulary. Every coordinate comes from `chemLayout`;
 *  this component only paints the shapes it returns. */
function FlowDiagram({ spec }: { spec: Extract<FigureSpec, { kind: "flow" }> }) {
  const layout = flowLayout(spec);
  return (
    <svg viewBox={`0 0 ${layout.width} ${layout.height}`} role="presentation" aria-hidden="true">
      {layout.edges.map((edge) => (
        <g key={`${edge.from}-${edge.to}`}>
          <path d={edge.path} fill="none" stroke="var(--line)" strokeWidth={1.8} />
          <polygon points={edge.arrow} fill="var(--accent)" />
          {edge.label && (
            <text
              x={edge.labelX} y={edge.labelY}
              textAnchor="middle" fontSize={11} fontWeight={700}
              fill="var(--text-muted)"
              style={{ paintOrder: "stroke", stroke: "var(--surface)", strokeWidth: 4 }}
            >
              {edge.label}
            </text>
          )}
        </g>
      ))}
      {layout.nodes.map((node) => (
        <g key={node.id} data-flow-node={node.kind}>
          {node.kind === "decision" ? (
            <polygon
              points={`${node.x + node.w / 2},${node.y} ${node.x + node.w},${node.y + node.h / 2} ${node.x + node.w / 2},${node.y + node.h} ${node.x},${node.y + node.h / 2}`}
              fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={2}
            />
          ) : (
            <rect
              x={node.x} y={node.y} width={node.w} height={node.h} rx={8}
              fill={node.kind === "start" || node.kind === "end" ? "var(--accent-soft)" : "var(--surface-sunken)"}
              stroke={node.kind === "start" || node.kind === "end" ? "var(--accent)" : "var(--line)"}
              strokeWidth={1.6}
            />
          )}
          {node.lines.map((line, index) => (
            <text
              key={index}
              x={node.x + node.w / 2}
              y={node.y + 17 + index * 17}
              textAnchor="middle" fontSize={12.5} fontWeight={600}
              fill="var(--text)"
            >
              {line}
            </text>
          ))}
          {node.detailLines.map((line, index) => (
            <text
              key={`detail${index}`}
              x={node.x + node.w / 2}
              y={node.y + 23 + node.lines.length * 17 + index * 17}
              textAnchor="middle" fontSize={12.5} fill="var(--text-muted)"
            >
              {line}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}

function ChemGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "chem" }> }) {
  const L = chemLayout(spec);
  const paint = (p: string | undefined) =>
    p === "accent" ? "var(--accent)"
      : p === "muted" ? "var(--text-muted)"
        : p === "line" ? "var(--line)"
          : p === "surface" ? "var(--surface)"
            : p === "sunken" ? "var(--surface-sunken)"
              : p === "text" ? "var(--text)"
                : p === "flame-li" ? "#d64545"
                  : p === "flame-na" ? "#d9a400"
                    : p === "flame-k" ? "#8a5bd6"
                      : p === "flame-ca" ? "#e2703a"
                        : p === "flame-cu" ? "#2f9e8f"
                          : "none";
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      {L.shapes.map((s, i) => {
        if (s.kind === "rect") {
          return <rect key={`r${i}`} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.rx} fill={paint(s.fill)} fillOpacity={s.fillOpacity} stroke={s.stroke ? paint(s.stroke) : undefined} strokeWidth={s.strokeWidth} />;
        }
        if (s.kind === "circle") {
          return <circle key={`c${i}`} cx={s.cx} cy={s.cy} r={s.r} fill={paint(s.fill)} fillOpacity={s.fillOpacity} stroke={s.stroke ? paint(s.stroke) : undefined} strokeWidth={s.strokeWidth} />;
        }
        if (s.kind === "line") {
          return <line key={`l${i}`} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={paint(s.stroke)} strokeWidth={s.strokeWidth} strokeDasharray={s.dashed ? "4 4" : undefined} />;
        }
        if (s.kind === "path") {
          return <path key={`p${i}`} d={s.d} fill={paint(s.fill)} fillOpacity={s.fillOpacity} stroke={s.stroke ? paint(s.stroke) : undefined} strokeWidth={s.strokeWidth} />;
        }
        if (s.kind === "polyline") {
          return <polyline key={`pl${i}`} points={s.points.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={paint(s.stroke)} strokeWidth={s.strokeWidth} strokeDasharray={s.dashed ? "4 4" : undefined} />;
        }
        return <text key={`t${i}`} x={s.x} y={s.y} textAnchor={s.anchor ?? "start"} fontSize={s.size ?? 11} fontWeight={s.weight} fill={paint(s.fill)}>{s.text}</text>;
      })}
    </svg>
  );
}

/** One atom with its shells. Every electron is placed by `atomLayout`, so the
 *  drawing cannot disagree with the configuration in the caption. */
function AtomGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "atom" }> }) {
  const L = atomLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      {L.shells.map((shell, i) => (
        <g key={`shell${i}`}>
          <circle cx={L.cx} cy={L.cy} r={shell.radius} fill="none" stroke="var(--line)" strokeWidth={1.2} />
          {shell.electrons.map((electron, j) => (
            <circle key={`e${i}-${j}`} cx={electron.x} cy={electron.y} r={4} fill="var(--accent)" />
          ))}
          <text x={L.cx + shell.radius + 8} y={L.cy + 4} fontSize={9} fill="var(--text-muted)">
            {`${shell.electrons.length}e⁻`}
          </text>
        </g>
      ))}
      <circle cx={L.cx} cy={L.cy} r={L.nucleusRadius} fill="var(--surface-sunken)" stroke="var(--accent)" strokeWidth={2} />
      <text x={L.cx} y={L.cy + 4} textAnchor="middle" fontSize={16} fontWeight={700} fill="var(--text)">{spec.symbol}</text>
      <text x={L.cx} y={L.cy + L.nucleusRadius + 15} textAnchor="middle" fontSize={10} fill="var(--text-muted)">
        {`${spec.protons}p · ${spec.neutrons}n`}
      </text>
    </svg>
  );
}

/** A schematic reaction-energy profile. The levels come from the layout's
 *  signed ΔH, so an exothermic drawing cannot put the products above the
 *  reactants. `R` and `P` are labels rather than English words: the caption
 *  names them, and the SVG stays language-neutral. */
function EnergyProfile({ spec }: { spec: Extract<FigureSpec, { kind: "energy-profile" }> }) {
  const L = energyProfileLayout(spec);
  const points = L.points.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      <line x1={L.x1} y1={L.reactantY} x2={L.x1} y2={L.productY} stroke="var(--line)" strokeWidth={1.5} />
      <line x1={L.x1} y1={L.reactantY} x2={L.x2} y2={L.reactantY} stroke="var(--line-soft)" strokeWidth={1} strokeDasharray="3 4" />
      <line x1={L.x1} y1={L.productY} x2={L.x2} y2={L.productY} stroke="var(--line-soft)" strokeWidth={1} strokeDasharray="3 4" />
      <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeLinejoin="round" />
      <line x1={L.peakX} y1={L.peakY} x2={L.peakX} y2={L.reactantY} stroke="var(--text-muted)" strokeWidth={1.2} strokeDasharray="4 4" />
      <text x={L.peakX + 6} y={L.peakY + 12} fontSize={11} fontWeight={700} fill="var(--text)">{L.activationLabel}</text>
      <text x={L.x1 + 5} y={L.reactantY - 8} fontSize={11} fontWeight={700} fill="var(--text)">R</text>
      <text x={L.x2 - 5} y={L.productY + 15} textAnchor="end" fontSize={11} fontWeight={700} fill="var(--text)">P</text>
      <text x={L.x2} y={L.productY - 8} textAnchor="end" fontSize={10} fill="var(--text-muted)">{L.deltaLabel}</text>
      <text x={(L.x1 + L.x2) / 2} y={L.height - 10} textAnchor="middle" fontSize={10} fill="var(--text-muted)">{spec.reaction}</text>
    </svg>
  );
}

/** THE DRAWING, WITHOUT A FRAME AROUND IT.
 *
 *  A question wraps its figure in `<figure class="qfigure">`; a LESSON already
 *  has a `<figure>` of its own, because a lesson figure carries a `<figcaption>`
 *  that is part of the teaching. Rendering the question's frame inside the
 *  lesson's produced `figure > figure`, which is not what a figure is for: the
 *  caption then belongs to the outer one and the inner one is a figure with no
 *  content of its own.
 *
 *  So the drawing is exported on its own and both surfaces wrap it themselves.
 *  ONE renderer still: two wrappers, one set of shapes. */
function DistributionGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "distribution" }> }) {
  const L = distributionLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      <line x1={L.width - 28} y1={L.plotTop} x2={L.width - 28} y2={L.baselineY} stroke="var(--line)" strokeWidth={1.4} />
      <line x1={28} y1={L.baselineY} x2={L.width - 24} y2={L.baselineY} stroke="var(--line)" strokeWidth={1.4} />
      {L.bars.map((bar, i) => {
        // A COUNT INSIDE A HIGHLIGHTED BAR IS DARK ON TEAL. Measured on the
        // statistics-data page at 320 px: the highlight fill is --accent and the
        // label is --text, which is about 2.6:1 — under AA, and in the
        // screenshot the number on the bar the page points at was the one number
        // a reader could not see. A tall bar keeps its count inside only when the
        // bar is not highlighted; a highlighted bar's count sits above it, on the
        // page's own background.
        const insideBar = bar.h >= 26 && !bar.highlight;
        return (
        <g key={i}>
          <rect x={bar.x} y={bar.y} width={bar.w} height={Math.max(0, bar.h)} rx={3}
            fill={bar.highlight ? "var(--accent)" : "var(--surface-sunken)"}
            stroke={bar.highlight ? "var(--accent)" : "var(--line)"} strokeWidth={1.4} />
          <text x={bar.x + bar.w / 2} y={insideBar ? bar.y + 16 : bar.y - 5} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text)">{bar.count}</text>
          <text x={bar.x + bar.w / 2} y={L.baselineY + 16} textAnchor="middle" fontSize={12} fill="var(--text-muted)">{bar.label}</text>
        </g>
        );
      })}
      {L.markers.map((marker, i) => (
        <g key={`m${i}`}>
          <line x1={marker.x} y1={L.plotTop + 8} x2={marker.x} y2={L.baselineY} stroke={marker.tone === "accent" ? "var(--accent)" : "var(--text-muted)"} strokeWidth={1.6} strokeDasharray="5 4" />
          <text x={marker.x} y={12 + (i % 2) * 16} textAnchor={marker.x < 48 ? "start" : marker.x > L.width - 48 ? "end" : "middle"} fontSize={12} fontWeight={700} fill={marker.tone === "accent" ? "var(--accent)" : "var(--text-muted)"}>{marker.label}</text>
        </g>
      ))}
      {L.yLabel && <text x={10} y={L.plotTop - 8} fontSize={12} fill="var(--text-muted)">{L.yLabel}</text>}
      {L.xLabel && <text x={L.width / 2} y={L.height - 4} textAnchor="middle" fontSize={12} fill="var(--text-muted)">{L.xLabel}</text>}
    </svg>
  );
}

function HierarchyGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "hierarchy" }> }) {
  const L = hierarchyLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      {L.connectors.map((line, i) => (
        <line key={i} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="var(--line)" strokeWidth={1.6} />
      ))}
      {[L.root, ...L.branches, L.outcome].map((box, i) => {
        const detail = box.detailLines;
        const isRoot = i === 0;
        const isOutcome = i === L.branches.length + 1;
        return (
          <g key={i}>
            <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={8}
              fill={isRoot || isOutcome ? "var(--accent-soft)" : "var(--surface-sunken)"}
              stroke={isRoot || isOutcome ? "var(--accent)" : "var(--line)"} strokeWidth={1.6} />
            {box.lines.map((line, j) => (
              <text key={j} x={box.x + box.w / 2} y={box.y + 21 + j * 17} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--text)">{line}</text>
            ))}
            {detail.map((line, j) => (
              <text key={`d${j}`} x={box.x + box.w / 2} y={box.y + 26 + box.lines.length * 17 + j * 16} textAnchor="middle" fontSize={11} fill="var(--text-muted)">{line}</text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function CircleGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "circle" }> }) {
  const L = circleLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      <circle cx={L.cx} cy={L.cy} r={L.r} fill="none" stroke="var(--line)" strokeWidth={2} />
      {L.radii.map((line, i) => (
        <line key={`r${i}`} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="var(--text-muted)" strokeWidth={1.5} strokeDasharray="5 4" />
      ))}
      {L.chords.map((line, i) => (
        <line key={`c${i}`} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} stroke="var(--accent)" strokeWidth={2.2} />
      ))}
      {L.angleMarks.map((mark, i) => (
        <g key={`a${i}`}>
          <path d={mark.d} fill="none" stroke="var(--accent)" strokeWidth={2.4} />
          {mark.label && (
            <text x={mark.labelX} y={mark.labelY} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--accent)" stroke="var(--surface)" strokeWidth={3} paintOrder="stroke" strokeLinejoin="round">{mark.label}</text>
          )}
        </g>
      ))}
      {L.points.map((point, i) => (
        <g key={`p${i}`}>
          <circle cx={point.x} cy={point.y} r={4.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={1.4} />
          {point.label && <text x={point.labelX} y={point.labelY} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="var(--text)">{point.label}</text>}
        </g>
      ))}
      <circle cx={L.cx} cy={L.cy} r={3.5} fill="var(--text)" />
      {L.centerLabel && <text x={L.cx} y={L.cy + 17} textAnchor="middle" fontSize={11} fill="var(--text-muted)">{L.centerLabel}</text>}
      {L.radiusLabel && <text x={L.cx + L.r / 2} y={L.cy - 7} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--text-muted)">{L.radiusLabel}</text>}
    </svg>
  );
}

function WaveGraphic({ spec }: { spec: Extract<FigureSpec, { kind: "wave" }> }) {
  const L = waveLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      <line x1={L.left - 8} y1={L.mid} x2={L.right + 8} y2={L.mid} stroke="var(--line-soft)" strokeWidth={1} />
      <line x1={L.left - 8} y1={L.mid - L.amplitude} x2={L.right + 8} y2={L.mid - L.amplitude} stroke="var(--line-soft)" strokeWidth={1} strokeDasharray="4 5" />
      <line x1={L.left - 8} y1={L.mid + L.amplitude} x2={L.right + 8} y2={L.mid + L.amplitude} stroke="var(--line-soft)" strokeWidth={1} strokeDasharray="4 5" />
      {L.paths.map((path, i) => (
        <path key={i} d={path.d} fill="none" stroke={i === 0 ? "var(--accent)" : "var(--text-muted)"} strokeWidth={2.4} strokeDasharray={path.dashed ? "6 4" : undefined} />
      ))}
      {L.markers.map((marker, i) => (
        <g key={i}>
          <line x1={marker.x} y1={marker.y1} x2={marker.x} y2={marker.y2} stroke="var(--text-muted)" strokeWidth={1.2} strokeDasharray="3 4" />
          <text x={marker.x} y={marker.labelY} textAnchor="middle" fontSize={11.5} fill="var(--text-muted)">{marker.label}</text>
        </g>
      ))}
      {L.spans.map((span, i) => (
        <g key={`span${i}`}>
          <line x1={span.x1} y1={span.y} x2={span.x2} y2={span.y} stroke="var(--text-muted)" strokeWidth={1.4} />
          <line x1={span.x1} y1={span.y - 4} x2={span.x1} y2={span.y + 4} stroke="var(--text-muted)" strokeWidth={1.4} />
          <line x1={span.x2} y1={span.y - 4} x2={span.x2} y2={span.y + 4} stroke="var(--text-muted)" strokeWidth={1.4} />
          <text x={(span.x1 + span.x2) / 2} y={span.y - 6} textAnchor="middle" fontSize={11.5} fill="var(--text-muted)">{span.label}</text>
        </g>
      ))}
      {L.yLabel && <text x={4} y={16} fontSize={12} fill="var(--text-muted)">{L.yLabel}</text>}
      {L.xLabel && <text x={L.width / 2} y={L.height - 4} textAnchor="middle" fontSize={12} fill="var(--text-muted)">{L.xLabel}</text>}
    </svg>
  );
}

/** A BEARING FROM NORTH. Same geometry as the lesson drawing
 *  (`lib/lesson-figure.ts#rayLayout`), so a plan figure and a page figure cannot
 *  disagree about where 045° points. */
function Ray({ spec }: { spec: Extract<FigureSpec, { kind: "ray" }> }) {
  const L = E_rayLayout(spec);
  const arc = `M ${L.arc.from[0]} ${L.arc.from[1]} A ${L.arc.radius} ${L.arc.radius} 0 ${L.arc.largeArc ? 1 : 0} 1 ${L.arc.to[0]} ${L.arc.to[1]}`;
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true" focusable="false" style={{ width: "100%", height: "auto", display: "block" }}>
      <line x1={L.cx} y1={L.cy} x2={L.north[0]} y2={L.north[1]} stroke="var(--line)" strokeWidth={1.5} strokeDasharray="4 4" />
      <text x={L.north[0]} y={L.north[1] - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">N</text>
      {L.back ? <line x1={L.cx} y1={L.cy} x2={L.back[0]} y2={L.back[1]} stroke="var(--line)" strokeWidth={1.5} strokeDasharray="6 5" /> : null}
      <line x1={L.cx} y1={L.cy} x2={L.leg[0]} y2={L.leg[1]} stroke="var(--accent)" strokeWidth={2.5} />
      <circle cx={L.cx} cy={L.cy} r={4} fill="var(--accent)" />
      <path d={arc} fill="none" stroke="var(--accent)" strokeWidth={1.75} />
      <text x={L.bearingLabel[0]} y={L.bearingLabel[1] + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{L.bearingText}</text>
      {spec.label ? (
        <text x={L.legLabel[0]} y={L.legLabel[1] + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{spec.label}</text>
      ) : null}
    </svg>
  );
}

/** A PLACE-VALUE GRID. Same geometry and total as the lesson drawing
 *  (`lib/lesson-figure.ts#gridLayout`). */
function Grid({ spec }: { spec: Extract<FigureSpec, { kind: "grid" }> }) {
  const L = E_gridLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true" focusable="false" style={{ width: "100%", height: "auto", display: "block" }}>
      {L.columns.map((c) => (
        <g key={`col-${c.place}`}>
          <text x={c.x + c.w / 2} y={20} textAnchor="middle" fontSize={12.5} fill="var(--text-muted)">{c.place}</text>
          <rect x={c.x} y={32} width={c.w} height={44} rx={6} fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1.25} />
          <text x={c.x + c.w / 2} y={62} textAnchor="middle" fontSize={22} fontWeight={700} fill="var(--text)">{c.digit}</text>
        </g>
      ))}
      <text x={L.width / 2} y={100} textAnchor="middle" fontSize={13} fill="var(--text)">{`${L.expanded} = ${L.total}`}</text>
      <text x={L.width / 2} y={114} textAnchor="middle" fontSize={11.5} fill="var(--text-muted)">{`base ${L.base}`}</text>
    </svg>
  );
}

export function FigureGraphic({ spec }: { spec: FigureSpec }) {
  return (
    <>
      {spec.kind === "axes" && <Axes spec={spec} />}
      {spec.kind === "pie" && <Pie spec={spec} />}
      {spec.kind === "ray" && <Ray spec={spec} />}
      {spec.kind === "grid" && <Grid spec={spec} />}
      {spec.kind === "right-triangle" && <RightTriangle spec={spec} />}
      {spec.kind === "number-line" && <NumberLine spec={spec} />}
      {spec.kind === "balance" && <Balance spec={spec} />}
      {spec.kind === "rectangle" && <Rectangle spec={spec} />}
      {spec.kind === "surd-square" && <SurdSquare spec={spec} />}
      {spec.kind === "particles" && <Particles spec={spec} />}
      {spec.kind === "circuit" && <CircuitDiagram spec={spec} />}
      {spec.kind === "cell" && <CellGraphic spec={spec} />}
      {spec.kind === "atom" && <AtomGraphic spec={spec} />}
      {spec.kind === "energy-profile" && <EnergyProfile spec={spec} />}
      {spec.kind === "chem" && <ChemGraphic spec={spec} />}
      {spec.kind === "flow" && <FlowDiagram spec={spec} />}
      {spec.kind === "distribution" && <DistributionGraphic spec={spec} />}
      {spec.kind === "hierarchy" && <HierarchyGraphic spec={spec} />}
      {spec.kind === "circle" && <CircleGraphic spec={spec} />}
      {spec.kind === "wave" && <WaveGraphic spec={spec} />}
    </>
  );
}

/** The figure, or nothing at all — a question with no diagram renders no box.
 *
 *  THE CAPTION IS WHAT MAKES `aria-hidden` HONEST. The header of this file used
 *  to say the stem states everything the drawing shows, so a screen reader loses
 *  nothing. Measured across the bank, that was false: `scatter-correlation` plots
 *  the data, and those points appear in no prompt — a learner was being asked
 *  about a chart they could not read. So the sentence is rendered here, composed
 *  from the same spec the drawing is (`lib/figures.ts#figureCaption`), in the
 *  interface's own language. It sits BEFORE the question text in the reading
 *  order, which is where a sighted reader's eye goes.
 */
export default function QuestionFigure({ spec }: { spec?: FigureSpec | null }) {
  const { lang } = useI18n();
  if (!spec) return null;
  const caption = figureCaptionText(lang, spec);
  return (
    <figure className="qfigure" data-figure={spec.kind}>
      <FigureGraphic spec={spec} />
      {caption && <figcaption className="qfigure-cap">{caption}</figcaption>}
    </figure>
  );
}
