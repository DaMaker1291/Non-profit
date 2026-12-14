import type { LessonFigureSpec } from "@/lib/lesson-figure";
import {
  barLayout,
  gridLayout,
  lessonPieLayout,
  rayLayout,
  numberLineLayout,
  rightTriangleLessonLayout,
  scatterLayout,
  treeLayout,
  vennLayout,
  verticalLineLayout,
} from "@/lib/lesson-figure";
import { rectangleLayout } from "@/lib/figures";

/** A drawing is read, not just glanced at. At 320 px the card gives a figure
 *  about 174 px. Every kind now FITS that width, so the marks a figure exists to
 *  compare are never scrolled off-screen; a container query enlarges the SVG's
 *  type and drops secondary labels instead. Only the tree, whose leaf paths are
 *  genuinely wider than a phone, keeps a minimum width and its own scroll. */
// A PHONE FITS THE WHOLE DRAWING. The tree used to keep a 400-px minimum and
// its own horizontal scroll, which was honest about the drawing's width but
// meant the leaf labels a learner needs were off-screen until they discovered
// a sideways gesture inside a figure. The phone sweep now measures every
// figure at 320, so the tree is scaled like every other drawing; its labels are
// short enough to stay legible and separate at the card's width.
function figureSvgStyle() {
  return {
    width: "100%",
    height: "auto",
    display: "block",
  } as const;
}

// THE LESSON'S DRAWING, WITH THE CAPTION THE AUTHOR WROTE.
//
// The SVG is aria-hidden for the same reason a question figure is: a screen
// reader reads a grid of unlabelled shapes as noise. Unlike a question figure,
// the caption here is not composed from the spec — it is teaching prose, and it
// is the thing a learner using assistive technology is meant to read. The
// browser walk checks that the caption, including its counts, reaches the
// accessibility tree, and that the SVG itself does not.
//
// No `role="img"` on the wrapper: that would make the caption presentational
// beneath an accessible name. The drawing is silent; the sentence is not.

function Venn({ spec }: { spec: Extract<LessonFigureSpec, { kind: "venn" }> }) {
  const L = vennLayout(spec);
  const [a, b] = L.circles;
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      style={figureSvgStyle()}
    >
      <circle cx={a.cx} cy={a.cy} r={a.r} fill="var(--accent)" fillOpacity={0.16} stroke="var(--accent)" strokeWidth={1.6} />
      <circle cx={b.cx} cy={b.cy} r={b.r} fill="var(--accent)" fillOpacity={0.16} stroke="var(--accent)" strokeWidth={1.6} />
                <text x={a.labelX} y={a.labelY} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{a.label}</text>
      <text x={b.labelX} y={b.labelY} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">{b.label}</text>
      {L.regions.map((region) =>
        // THE OUTSIDE COUNT SAYS WHAT IT COUNTS. A bare number below the
        // circles reads as an unattached figure: two circles hold three
        // labelled counts, and the fourth number sat in the corner with no
        // word. It now reads `neither: 5`, right-anchored so the longer text
        // grows leftwards, away from the frame edge.
        region.key === "neither" ? (
          <text
            key={region.key}
            data-region={region.key}
            x={L.width - 6}
            y={region.y}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize={16}
            fontWeight={700}
            fill="var(--text)"
          >
            {`neither: ${region.count}`}
          </text>
        ) : (
          <text
            key={region.key}
            data-region={region.key}
            x={region.x}
            y={region.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={16}
            fontWeight={700}
            fill="var(--text)"
          >
            {region.count}
          </text>
        ),
      )}
      {L.neither === 0 && (
        <text data-venn-note="true" x={L.width - 8} y={L.height - 4} textAnchor="end" fontSize={12} fill="var(--text-muted)">
          neither = outside both circles
        </text>
      )}
    </svg>
  );
}

function Tree({ spec, showPaths = true }: { spec: Extract<LessonFigureSpec, { kind: "tree" }>; showPaths?: boolean }) {
  const L = treeLayout(spec);
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      style={figureSvgStyle()}
    >
      {L.edges.map((edge, index) => (
        <g key={`${edge.fromX}-${edge.fromY}-${edge.toX}-${edge.toY}-${index}`}>
          <line
            x1={edge.fromX}
            y1={edge.fromY}
            x2={edge.toX}
            y2={edge.toY}
            stroke="var(--line)"
            strokeWidth={1.6}
          />
          <text
            x={(edge.fromX + edge.toX) / 2}
            y={(edge.fromY + edge.toY) / 2 - 4}
            textAnchor="middle"
            fontSize={12}
            fill="var(--text-muted)"
          >
            {edge.label}
          </text>
        </g>
      ))}
      {L.firstNodes.map((node) => (
        <g key={`first-${node.x}-${node.y}`}>
          <circle cx={node.x} cy={node.y} r={3} fill="var(--accent)" />
          <text x={node.x} y={node.y - 9} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">
            {node.label}
          </text>
        </g>
      ))}
      {showPaths && L.paths.map((path) => (
        <text
          key={`${path.first}-${path.second}`}
          data-path={`${path.first}-${path.second}`}
          x={path.leafX + 8}
          y={path.leafY + 4}
          fontSize={13}
          fill="var(--text)"
        >
          {path.label}
        </text>
      ))}
      <text x={L.rootX} y={L.rootY - 10} fontSize={11} fill="var(--text-muted)">start</text>
    </svg>
  );
}

function Bar({ spec }: { spec: Extract<LessonFigureSpec, { kind: "bar" }> }) {
  const L = barLayout(spec);
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      style={figureSvgStyle()}
    >
      {L.rows.map((row, rowIndex) => (
        <g key={`bar-row-${rowIndex}`} data-bar-row={rowIndex}>
          <rect
            data-bar="whole"
            x={row.bar.x}
            y={row.bar.y}
            width={row.bar.w}
            height={row.bar.h}
            fill="var(--surface-sunken)"
            stroke="var(--line)"
            strokeWidth={1.5}
          />
          {row.parts.map((part, index) => (
            <g key={`${part.label}-${index}`}>
              <rect
                data-bar-part={index}
                data-units={part.units}
                data-shade={part.shade ? "true" : "false"}
                x={part.x}
                y={row.bar.y}
                width={part.width}
                height={row.bar.h}
                fill={part.shade ? "var(--accent)" : "var(--surface)"}
                fillOpacity={part.shade ? 0.22 : 1}
              />
              {part.label && (
                <text
                  x={part.labelX}
                  y={row.bar.y - 10}
                  textAnchor="middle"
                  fontSize={14}
                  fontWeight={700}
                  fill="var(--text)"
                >
                  {part.label}
                </text>
              )}
            </g>
          ))}
          {row.ticks.map((x, index) => (
            <line
              key={`tick-${index}`}
              x1={x}
              y1={row.bar.y}
              x2={x}
              y2={row.bar.y + row.bar.h}
              stroke="var(--line)"
              strokeWidth={1}
            />
          ))}
          <text
            data-bar-total="true"
            x={L.width / 2}
            y={row.totalY}
            textAnchor="middle"
            fontSize={13}
            fill="var(--text-muted)"
          >
            {row.totalLabel}
          </text>
        </g>
      ))}
    </svg>
  );
}

function NumberLine({ spec }: { spec: Extract<LessonFigureSpec, { kind: "number-line" }> }) {
  const L = numberLineLayout(spec);
  const head = (x: number, y: number, angle: number) => {
    const size = 6;
    const spread = 0.5;
    return [
      `${x},${y}`,
      `${x - size * Math.cos(angle - spread)},${y - size * Math.sin(angle - spread)}`,
      `${x - size * Math.cos(angle + spread)},${y - size * Math.sin(angle + spread)}`,
    ].join(" ");
  };
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      data-number-line="true"
      style={figureSvgStyle()}
    >
      <line
        x1={L.axis.x1}
        y1={L.axis.y1}
        x2={L.axis.x2}
        y2={L.axis.y2}
        stroke="var(--text)"
        strokeWidth={1.6}
      />
      <polygon points={head(L.axis.x1, L.axis.y1, Math.PI)} fill="var(--text)" />
      <polygon points={head(L.axis.x2, L.axis.y2, 0)} fill="var(--text)" />
      {L.ticks.map((tick, index) => (
        <g key={`tick-${index}`} data-line-tick={index}>
          <line
            x1={tick.x}
            y1={L.axis.y1 - 4}
            x2={tick.x}
            y2={tick.tickY}
            stroke="var(--line)"
            strokeWidth={1.4}
          />
          <text
            x={tick.x}
            y={tick.labelY}
            textAnchor="middle"
            fontSize={15}
            fill="var(--text-muted)"
          >
            {tick.label}
          </text>
        </g>
      ))}
      {L.marks.map((mark, index) => (
        <g key={`mark-${index}`} data-line-mark={index}>
          <circle
            cx={mark.x}
            cy={mark.y}
            r={4.4}
            fill={mark.tone === "muted" ? "var(--text-muted)" : "var(--accent)"}
            stroke="var(--surface)"
            strokeWidth={1.4}
          />
          <text
            x={mark.x}
            y={mark.labelY}
            textAnchor="middle"
            fontSize={16}
            fontWeight={700}
            fill="var(--text)"
          >
            {mark.label}
          </text>
        </g>
      ))}
      {L.jump && (
        <g data-number-line-jump="true">
          <line
            x1={L.jump.x1}
            y1={L.jump.y1}
            x2={L.jump.x2}
            y2={L.jump.y2}
            stroke="var(--accent)"
            strokeWidth={2}
          />
          <polygon
            points={head(L.jump.x2, L.jump.y2, Math.atan2(L.jump.y2 - L.jump.y1, L.jump.x2 - L.jump.x1))}
            fill="var(--accent)"
          />
          <text
            x={L.jump.labelX}
            y={L.jump.labelY}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill="var(--accent-ink)"
          >
            {L.jump.label}
          </text>
        </g>
      )}
    </svg>
  );
}

function Scatter({ spec }: { spec: Extract<LessonFigureSpec, { kind: "scatter" }> }) {
  const L = scatterLayout(spec);
  const tick = (value: number) => Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
  // EVERY OTHER LABEL WHERE TWO WOULD TOUCH. The plot is scaled down to a phone,
  // and at 320 px the labels for -2 and -1 sat on each other by 2 px on
  // quadratic-graphs. The grid lines stay on every tick; a label is printed only
  // where its own width clears the one before it, so the axis still reads.
  const xLabelRoom = new Set<number>();
  {
    let lastRight = Number.NEGATIVE_INFINITY;
    for (const entry of L.xTicks) {
      // 0.8em per character is the width a two-digit tick really takes once the
      // plot is scaled to a phone; 0.62em was 2 px short and left -2 and -1 on
      // top of each other on quadratic-graphs.
      const width = tick(entry.value).length * 18 * 0.8;
      if (entry.position - width / 2 >= lastRight + 5) {
        xLabelRoom.add(entry.value);
        lastRight = entry.position + width / 2;
      }
    }
  }
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      style={figureSvgStyle()}
    >
      {L.yTicks.map((entry) => (
        <g key={`y-${entry.value}`}>
          <line
            x1={L.plot.x}
            y1={entry.position}
            x2={L.plot.x + L.plot.w}
            y2={entry.position}
            stroke="var(--line)"
            strokeWidth={1}
            opacity={0.45}
          />
          <text
            x={L.plot.x - 6}
            y={entry.position}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize={18}
            fill="var(--text-muted)"
          >
            {tick(entry.value)}
          </text>
        </g>
      ))}
      {L.xTicks.map((entry) => (
        <g key={`x-${entry.value}`}>
          <line
            x1={entry.position}
            y1={L.plot.y}
            x2={entry.position}
            y2={L.plot.y + L.plot.h}
            stroke="var(--line)"
            strokeWidth={1}
            opacity={0.45}
          />
          <line
            x1={entry.position}
            y1={L.plot.y + L.plot.h}
            x2={entry.position}
            y2={L.plot.y + L.plot.h + 4}
            stroke="var(--text-muted)"
            strokeWidth={1}
          />
          {/* The y-axis already prints 0 at the origin. Printing it again under
              the x-axis put two `0` boxes on top of each other at 320; the tick
              line stays, and the single 0 labels the origin. */}
          {!(entry.value === 0 && spec.yMin === 0) && xLabelRoom.has(entry.value) && (
            <text
              x={entry.position}
              // 30, NOT 17. At 320 px the labels sat 4 px into the y axis's own
              // bottom label (-2 next to -1 on quadratic-graphs); measured, the
              // box needs 7 more units of clearance and the canvas has room.
              y={L.plot.y + L.plot.h + 30}
              textAnchor="middle"
              fontSize={18}
              fill="var(--text-muted)"
            >
              {tick(entry.value)}
            </text>
          )}
        </g>
      ))}
      <line
        x1={L.plot.x}
        y1={L.plot.y}
        x2={L.plot.x}
        y2={L.plot.y + L.plot.h}
        stroke="var(--text)"
        strokeWidth={1.6}
      />
      <line
        x1={L.plot.x}
        y1={L.plot.y + L.plot.h}
        x2={L.plot.x + L.plot.w}
        y2={L.plot.y + L.plot.h}
        stroke="var(--text)"
        strokeWidth={1.6}
      />
      <text
        data-axis-title="x"
        x={L.plot.x + L.plot.w / 2}
        y={L.height - 8}
        textAnchor="middle"
        fontSize={19}
        fontWeight={600}
        fill="var(--text)"
      >
        {spec.xLabel}
      </text>
      <text
        data-axis-title="y"
        transform={`translate(12 ${L.plot.y + L.plot.h / 2}) rotate(-90)`}
        textAnchor="middle"
        fontSize={19}
        fontWeight={600}
        fill="var(--text)"
      >
        {spec.yLabel}
      </text>
      {L.line && (
        <line
          data-scatter-line="fitted"
          x1={L.line.start.cx}
          y1={L.line.start.cy}
          x2={L.line.end.cx}
          y2={L.line.end.cy}
          stroke="var(--text-muted)"
          strokeWidth={2}
          strokeDasharray="6 4"
        />
      )}
      {L.points.map((point, index) => (
        <circle
          key={`${point.x}-${point.y}-${index}`}
          data-scatter-point={index}
          data-x={point.x}
          data-y={point.y}
          cx={point.cx}
          cy={point.cy}
          r={4.5}
          fill="var(--accent)"
          stroke="var(--surface)"
          strokeWidth={1.4}
        />
      ))}
    </svg>
  );
}

// THE VERTICAL-LINE TEST. Two panels, one test line, and the result computed
// from the crossings. The captions under each panel are the conclusion, but the
// dots are the evidence: a learner can count them before reading the words.
function VerticalLine({ spec }: { spec: Extract<LessonFigureSpec, { kind: "vertical-line" }> }) {
  const L = verticalLineLayout(spec);
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      data-vertical-line="true"
      style={figureSvgStyle()}
    >
      {L.panels.map((panel) => (
        <g key={panel.key} data-vline-panel={panel.key}>
          <text x={panel.plot.x} y={panel.plot.y - 2} fontSize={16} fontWeight={700} fill="var(--text)">
            {panel.title}
          </text>
          <line {...panel.xAxis} stroke="var(--line)" strokeWidth={1.4} />
          <line {...panel.yAxis} stroke="var(--line)" strokeWidth={1.4} />
          <path d={panel.curve} fill="none" stroke="var(--accent)" strokeWidth={2.6} strokeLinecap="round" />
          <line
            x1={panel.probe.x1}
            y1={panel.probe.y1}
            x2={panel.probe.x2}
            y2={panel.probe.y2}
            stroke="var(--accent-ink)"
            strokeWidth={2}
            strokeDasharray="7 5"
          />
          <text
            x={panel.probe.labelX}
            y={panel.probe.labelY}
            textAnchor={panel.probe.labelAnchor}
            fontSize={14}
            fontWeight={700}
            fill="var(--accent-ink)"
          >
            {panel.probe.label}
          </text>
          {panel.crossings.map((point) => (
            <circle
              key={`${point.x}-${point.y}`}
              data-vline-crossing="true"
              cx={point.cx}
              cy={point.cy}
              r={4.6}
              fill="var(--accent)"
              stroke="var(--surface)"
              strokeWidth={1.4}
            />
          ))}
          <text
            x={panel.result.x}
            y={panel.result.y}
            textAnchor="middle"
            fontSize={15}
            fontWeight={700}
            fill={panel.result.passes ? "var(--accent-ink)" : "var(--danger, #b42318)"}
          >
            {panel.result.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

// THE THREE SIDE NAMES, ON THE SIDES THEY DESCRIBE. This is not the question
// figure: a question hides the side it asks for, while a lesson figure is the
// reference the learner names the sides from.
function RightTriangleLesson({ spec }: { spec: Extract<LessonFigureSpec, { kind: "right-triangle" }> }) {
  const L = rightTriangleLessonLayout(spec);
  const side = (entry: typeof L.sides.adjacent, key: string) => (
    <text
      key={key}
      data-rt-side={key}
      x={entry.x}
      y={entry.y}
      textAnchor={entry.anchor}
      fontSize={16}
      fontWeight={650}
      fill="var(--text)"
    >
      {entry.label}
    </text>
  );
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      data-right-triangle="true"
      style={figureSvgStyle()}
    >
      <polygon
        points={L.outline}
        fill="var(--surface-sunken)"
        stroke="var(--accent)"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <path d={L.rightAngle} fill="none" stroke="var(--accent)" strokeWidth={2} />
      <path d={L.angleArc} fill="none" stroke="var(--accent)" strokeWidth={2} />
      <text
        x={L.angleLabel.x}
        y={L.angleLabel.y}
        textAnchor={L.angleLabel.anchor}
        fontSize={17}
        fontWeight={700}
        fill="var(--accent-ink)"
      >
        {L.angleLabel.text}
      </text>
      {side(L.sides.adjacent, "adjacent")}
      {side(L.sides.opposite, "opposite")}
      {side(L.sides.hypotenuse, "hypotenuse")}
    </svg>
  );
}

// AN AREA MODEL. `rectangleLayout` computes the cells (and their area terms)
// from the same bands the renderer draws; this component only maps coordinates
// to shapes. The side labels are the dimensions, because a rectangle labelled
// `15` alone is a product rather than an area model.
function Rectangle({ spec }: { spec: Extract<LessonFigureSpec, { kind: "rectangle" }> }) {
  const L = rectangleLayout(spec);
  return (
    <svg
      viewBox={`0 0 ${L.width} ${L.height}`}
      role="presentation"
      aria-hidden="true"
      focusable="false"
      data-rectangle="true"
      style={figureSvgStyle()}
    >
      {spec.widthParts.map((part, index) => {
        const x = (L.colX[index] + L.colX[index + 1]) / 2;
        return (
          <text key={`w-${index}`} x={x} y={L.height - 7} textAnchor="middle" fontSize={15} fill="var(--text-muted)">
            {part.label}
          </text>
        );
      })}
      {spec.heightParts.map((part, index) => {
        const y = (L.rowY[index] + L.rowY[index + 1]) / 2;
        const x = Math.max(12, L.colX[0] - 10);
        return (
          <text key={`h-${index}`} x={x} y={y + 5} textAnchor="end" fontSize={15} fill="var(--text-muted)">
            {part.label}
          </text>
        );
      })}
      {L.cells.map((cell, index) => (
        <g key={`cell-${index}`}>
          <rect
            data-rect-cell={index}
            data-emphasis={cell.emphasis ? "true" : "false"}
            x={cell.x + 2}
            y={cell.y + 2}
            width={Math.max(0, cell.w - 4)}
            height={Math.max(0, cell.h - 4)}
            fill={cell.emphasis ? "var(--accent)" : "var(--surface-sunken)"}
            fillOpacity={cell.emphasis ? 0.22 : 1}
            stroke={cell.emphasis ? "var(--accent)" : "var(--line)"}
            strokeWidth={cell.emphasis ? 2.5 : 1.5}
            rx={3}
          />
          <text
            x={cell.x + cell.w / 2}
            y={cell.y + cell.h / 2 + 5}
            textAnchor="middle"
            fontSize={Math.max(13, Math.min(18, Math.min(cell.w, cell.h) / 2.2))}
            fontWeight={700}
            fill="var(--text)"
          >
            {cell.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** A PLACE-VALUE GRID. One column per place, with what that place is WORTH
 *  printed above its digit: 1011 in base 2 reads as 8 + 0 + 2 + 1. */
function Grid({ spec }: { spec: Extract<LessonFigureSpec, { kind: "grid" }> }) {
  const L = gridLayout(spec);
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      {L.columns.map((c) => (
        <g key={`col-${c.place}`}>
          <text x={c.x + c.w / 2} y={20} textAnchor="middle" fontSize={12.5} fill="var(--text-muted)">
            {c.place}
          </text>
          <rect x={c.x} y={32} width={c.w} height={44} rx={6} fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1.25} />
          <text x={c.x + c.w / 2} y={62} textAnchor="middle" fontSize={22} fontWeight={700} fill="var(--text)">
            {c.digit}
          </text>
        </g>
      ))}
      <text x={L.width / 2} y={100} textAnchor="middle" fontSize={13} fill="var(--text)">
        {`${L.expanded} = ${L.total}`}
      </text>
      <text x={L.width / 2} y={114} textAnchor="middle" fontSize={11.5} fill="var(--text-muted)">
        {`base ${L.base}`}
      </text>
    </svg>
  );
}

/** A BEARING FROM NORTH. The arc is the direction, drawn from the north line
 *  clockwise to the leg, so "clockwise from north" is a shape and not a rule. */
function Ray({ spec }: { spec: Extract<LessonFigureSpec, { kind: "ray" }> }) {
  const L = rayLayout(spec);
  const arc = `M ${L.arc.from[0]} ${L.arc.from[1]} A ${L.arc.radius} ${L.arc.radius} 0 ${L.arc.largeArc ? 1 : 0} 1 ${L.arc.to[0]} ${L.arc.to[1]}`;
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      <line x1={L.cx} y1={L.cy} x2={L.north[0]} y2={L.north[1]} stroke="var(--line)" strokeWidth={1.5} strokeDasharray="4 4" />
      <text x={L.north[0]} y={L.north[1] - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">
        N
      </text>
      {L.back ? (
        <line x1={L.cx} y1={L.cy} x2={L.back[0]} y2={L.back[1]} stroke="var(--line)" strokeWidth={1.5} strokeDasharray="6 5" />
      ) : null}
      <line x1={L.cx} y1={L.cy} x2={L.leg[0]} y2={L.leg[1]} stroke="var(--accent)" strokeWidth={2.5} />
      <circle cx={L.cx} cy={L.cy} r={4} fill="var(--accent)" />
      <path d={arc} fill="none" stroke="var(--accent)" strokeWidth={1.75} />
      <text x={L.bearingLabel[0]} y={L.bearingLabel[1] + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">
        {L.bearingText}
      </text>
      {spec.label ? (
        <text x={L.legLabel[0]} y={L.legLabel[1] + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill="var(--text)">
          {spec.label}
        </text>
      ) : null}
    </svg>
  );
}

/** A SECTOR OF A CIRCLE. The geometry is `lessonPieLayout`, which is the question
 *  figure's own `pieLayout`: two renderers drawing one arc from two copies of
 *  the arithmetic is how a lesson picture starts disagreeing with its caption. */
function Pie({ spec }: { spec: Extract<LessonFigureSpec, { kind: "pie" }> }) {
  const L = lessonPieLayout(spec);
  const parts: React.ReactNode[] = [
    <circle key="whole" cx={L.cx} cy={L.cy} r={L.radius} fill="var(--surface-sunken)" stroke="var(--line)" strokeWidth={1.5} />,
  ];
  if (L.full) {
    parts.push(<circle key="all" cx={L.cx} cy={L.cy} r={L.radius} fill="var(--accent)" />);
  } else if (L.degrees > 0) {
    parts.push(
      <path
        key="sector"
        d={`M ${L.cx} ${L.cy} L ${L.arcFrom[0]} ${L.arcFrom[1]} A ${L.radius} ${L.radius} 0 ${L.largeArc ? 1 : 0} 1 ${L.arcTo[0]} ${L.arcTo[1]} Z`}
        fill="var(--accent)"
        stroke="var(--surface)"
        strokeWidth={1.5}
      />,
    );
  }
  for (const d of L.divisions) {
    const a = -Math.PI / 2 + (d * Math.PI) / 180;
    parts.push(
      <line
        key={`cut-${d}`}
        x1={L.cx}
        y1={L.cy}
        x2={L.cx + L.radius * Math.cos(a)}
        y2={L.cy + L.radius * Math.sin(a)}
        stroke="var(--line)"
        strokeWidth={1.25}
      />,
    );
  }
  if (L.labelText) {
    parts.push(
      <text key="label" x={L.cx} y={L.cy + L.radius + 22} textAnchor="middle" fontSize={15} fontWeight={700} fill="var(--text)">
        {L.labelText}
      </text>,
    );
  }
  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="presentation" aria-hidden="true">
      {parts}
    </svg>
  );
}

export function LessonFigure({
  spec,
  caption,
  showPaths = true,
  showCaption = true,
}: {
  spec: LessonFigureSpec;
  caption: string;
  /** Hide the leaf totals when the drawing is an assessment surface rather than
   *  a worked representation. The branch probabilities stay visible. */
  showPaths?: boolean;
  /** FALSE where the caller already prints the same words, as the audio player
   *  does: the frame's caption is the voice's caption, and printing it twice
   *  under one drawing says the sentence twice. */
  showCaption?: boolean;
}) {
  return (
    <div className="authored-figure" data-figure={spec.kind} style={{ marginTop: 12 }}>
      <div
        style={{
          maxWidth: spec.kind === "scatter" ? 320 : 440,
          margin: "0 auto",
        }}
      >
        {spec.kind === "venn" ? (
          <Venn spec={spec} />
        ) : spec.kind === "tree" ? (
          <Tree spec={spec} showPaths={showPaths} />
        ) : spec.kind === "scatter" ? (
          <Scatter spec={spec} />
        ) : spec.kind === "vertical-line" ? (
          <VerticalLine spec={spec} />
        ) : spec.kind === "right-triangle" ? (
          <RightTriangleLesson spec={spec} />
        ) : spec.kind === "number-line" ? (
          <NumberLine spec={spec} />
        ) : spec.kind === "rectangle" ? (
          <Rectangle spec={spec} />
        ) : spec.kind === "pie" ? (
          <Pie spec={spec} />
        ) : spec.kind === "ray" ? (
          <Ray spec={spec} />
        ) : spec.kind === "grid" ? (
          <Grid spec={spec} />
        ) : (
          <Bar spec={spec} />
        )}
      </div>
      {showCaption ? (
        <p className="reading small muted authored-figure-cap" style={{ marginTop: 8 }}>
          {caption}
        </p>
      ) : null}
    </div>
  );
}
