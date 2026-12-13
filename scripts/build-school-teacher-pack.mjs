#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// THE TEACHER PACK, AS A FILE A TEACHER CAN PRINT.
//
// `public/school/teacher/pack.html` is the source: one A4 page per lesson with
// the outline, the answers and a 30-row pre/post mark sheet. This script turns
// that page into a PDF with the same headless Chrome the other walks use, so a
// teacher can copy one file to a school photocopier without opening the app.
//
// It starts no server. Run one first:
//
//   python3 -m http.server 8097 --bind 127.0.0.1 --directory public
//   node scripts/build-school-teacher-pack.mjs
//
// The page is rendered at A4 width (794 px at 96 dpi) and printed with
// `preferCSSPageSize`, so the sheet's own `@page { size: A4 portrait }` decides
// the paper. A pack that spills to a second page is reported, not hidden: the
// point of the file is one sheet a photocopier can run off.
// ─────────────────────────────────────────────────────────────────────────────
import fs from "node:fs";
import path from "node:path";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const BASE = process.env.SCHOOL_BASE ?? "http://127.0.0.1:8097/school/";
const OUT_DIR = "public/school/teacher/packs";
const MIN_BYTES = 20 * 1024;
const MAX_BYTES = 2 * 1024 * 1024;
const SHOT = process.argv.includes("--shot");

let passed = 0;
let failed = 0;
const check = (condition, message) => {
  if (condition) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};

const index = JSON.parse(fs.readFileSync("public/school/lessons.json", "utf8"));
const lessons = Array.isArray(index.lessons) ? index.lessons : [];
if (!lessons.length) {
  console.error("lessons.json lists no lesson, so there is no pack to build.");
  process.exit(2);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const chrome = await launchChrome({ width: 794, height: 1123 });
const { send, close } = chrome;
const p = pageFor(send);

for (const lesson of lessons) {
  const url = new URL(`teacher/pack.html?lesson=${encodeURIComponent(lesson.id)}`, BASE).href;
  console.log(`\n▸ ${lesson.id}`);
  await p.goto(url);
  await p.waitFor(
    `return document.querySelector("#pack-sheet")?.getAttribute("data-ready") === "1";`,
    `the ${lesson.id} pack to render`,
  );

  const facts = await p.evaluate(`
    const sheet = document.querySelector("#pack-sheet");
    // The headings are uppercased by CSS, so compare in lower case.
    const text = (sheet.innerText || "").replace(/\\s+/g, " ").toLowerCase();
    return {
      lesson: sheet.getAttribute("data-lesson"),
      chars: text.length,
      hasOutline: text.includes("lesson outline"),
      hasAnswers: text.includes("answers"),
      hasRecord: text.includes("pre test and post test marks"),
      rows: sheet.querySelectorAll(".pack-table tbody tr").length,
      answers: (sheet.querySelector(".pack-answers") || {}).innerText || "",
      overflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  `);
  check(facts.lesson === lesson.id, `${lesson.id}: the page rendered this lesson (${facts.lesson})`);
  check(facts.hasOutline, `${lesson.id}: the outline is on the sheet`);
  check(facts.hasAnswers, `${lesson.id}: the answers are on the sheet`);
  check(facts.hasRecord, `${lesson.id}: the pre/post mark sheet is on the sheet`);
  check(facts.rows === 30, `${lesson.id}: the mark sheet has 30 rows (found ${facts.rows})`);
  check(/Your turn/.test(facts.answers) && /Exit check/.test(facts.answers), `${lesson.id}: the answers name the practice and the exit check`);
  check(!facts.overflow, `${lesson.id}: the page does not scroll sideways`);

  // Print media and an A4 page, so the PDF is the sheet and not the screen.
  await send("Emulation.setEmulatedMedia", { media: "print" });
  await sleep(150);
  const pdf = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: true,
    paperWidth: 8.27,
    paperHeight: 11.69,
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
  });
  const file = path.join(OUT_DIR, `${lesson.id}.pdf`);
  fs.writeFileSync(file, Buffer.from(pdf.data, "base64"));
  const bytes = fs.statSync(file).size;
  const raw = fs.readFileSync(file).toString("latin1");
  const pages = (raw.match(/\/Type\s*\/Page[^s]/g) || []).length;
  check(bytes >= MIN_BYTES, `${lesson.id}: the PDF is a real file (${(bytes / 1024).toFixed(1)} KiB)`);
  check(bytes <= MAX_BYTES, `${lesson.id}: the PDF is under 2 MB (${(bytes / 1024).toFixed(1)} KiB)`);
  check(pages >= 1, `${lesson.id}: the PDF has ${pages} page${pages === 1 ? "" : "s"}`);
  if (pages !== 1) console.log(`   · ${lesson.id}: the pack prints ${pages} pages, not one`);
  console.log(`   · ${lesson.id}: ${file} · ${pages} page${pages === 1 ? "" : "s"} · ${(bytes / 1024).toFixed(1)} KiB`);

  if (SHOT) {
    await send("Emulation.setEmulatedMedia", { media: "screen" });
    const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true, captureBeyondViewport: true });
    const shotFile = path.join("/tmp", `school-pack-${lesson.id}.png`);
    fs.writeFileSync(shotFile, Buffer.from(shot.data, "base64"));
    console.log(`   · screenshot ${shotFile}`);
  }
}

await close();
console.log(`\n${passed} passed, ${failed} failed.`);
if (failed) process.exitCode = 1;
