#!/usr/bin/env node
// The shared bar model's arithmetic, independent of any lesson.
//
// A bar is a claim about proportion: each segment's WIDTH is its value, the
// segments fill the whole, and the unit ticks divide the whole into equal
// pieces. A drawing that says five boxes while its caption says seven is worse
// than no drawing, so the layout is asserted directly.

import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { barLayout } = require("../.verify/lesson-figure.js");

let passed = 0;
const failures = [];
const ok = (condition, label) => {
  if (condition) {
    passed++;
    console.log(`  ✓ ${label}`);
  } else {
    failures.push(label);
    console.log(`  ✗ FAIL: ${label}`);
  }
};
const close = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol;

const bar = barLayout({
  kind: "bar",
  parts: [
    { label: "3 parts", units: 3, shade: true },
    { label: "2 parts", units: 2 },
  ],
  totalLabel: "5 equal parts",
});

ok(bar.total === 5, "3 + 2 parts make a whole of 5");
ok(bar.parts.length === 2, "the bar draws both parts");
ok(bar.parts[0]?.shade === true && bar.parts[1]?.shade === false,
  "the first part is shaded and the second is plain");
ok(close(bar.parts[0].width / bar.bar.w, 3 / 5),
  "the first part occupies 3/5 of the bar's width");
ok(close(bar.parts[1].width / bar.bar.w, 2 / 5),
  "the second part occupies 2/5 of the bar's width");
ok(close(bar.parts[0].width + bar.parts[1].width, bar.bar.w),
  "the two parts fill the whole bar without a gap");
ok(bar.ticks.length === 4, "five equal units need four internal cuts");
ok(bar.ticks.every((x) => x > bar.bar.x && x < bar.bar.x + bar.bar.w),
  "every unit cut is inside the bar");

// TWO BARS THAT CLAIM THE SAME AMOUNT MUST BE DRAWN AT THE SAME SHADED WIDTH.
// The fractions lesson says "two identical bars" and compares 3/4 with 6/8; the
// figure used to draw only the eight-part bar, so the caption contradicted its
// picture. A stacked pair has to keep one shared width and one shared scale, or
// the comparison the lesson is making is not visible.
const equivalent = barLayout({
  kind: "bar",
  rows: [
    { parts: [
      { label: "1/4", units: 1, shade: true },
      { label: "1/4", units: 1, shade: true },
      { label: "1/4", units: 1, shade: true },
      { label: "1/4", units: 1 },
    ], totalLabel: "4 equal parts · 3 shaded = 3/4" },
    { parts: [
      { label: "", units: 1, shade: true },
      { label: "", units: 1, shade: true },
      { label: "", units: 1, shade: true },
      { label: "", units: 1, shade: true },
      { label: "", units: 1, shade: true },
      { label: "", units: 1, shade: true },
      { label: "", units: 1 },
      { label: "", units: 1 },
    ], totalLabel: "8 equal parts · 6 shaded = 6/8 = 3/4" },
  ],
});
ok(equivalent.rows.length === 2, "two declared bars are both drawn");
ok(equivalent.rows[0].bar.w === equivalent.rows[1].bar.w,
  "both bars share one width, so a longer bar is not mistaken for a larger amount");
ok(equivalent.rows[0].bar.y !== equivalent.rows[1].bar.y,
  "the second bar sits below the first rather than on top of it");
const shadedWidth = (row) => row.parts.filter((p) => p.shade).reduce((sum, p) => sum + p.width, 0);
ok(close(shadedWidth(equivalent.rows[0]), shadedWidth(equivalent.rows[1])),
  "3/4 and 6/8 are drawn as the same shaded width — the equivalence is visible");
ok(equivalent.rows[1].total === 8 && equivalent.rows[1].ticks.length === 7,
  "the eight-part bar has eight equal units and seven internal cuts");
ok(equivalent.rows.every((row) => row.totalY > row.bar.y + row.bar.h),
  "each bar's total label sits below its own bar");
ok(equivalent.height > equivalent.rows[1].totalY,
  "the drawing grows to hold the second bar's label rather than clipping it");

if (failures.length) {
  console.error(`\n${failures.length} bar-model check${failures.length === 1 ? "" : "s"} failed:`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  console.error(`\n${passed} passed, ${failures.length} failed`);
  process.exit(1);
}
console.log(`\nBar model: ${passed} passed, 0 failed`);
