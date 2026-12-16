#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// BUILD THE PLAYTEST REPORT: "OpenMind playtest with 12 learners".
//
// Source of truth: reports/playtest/findings.json (the 12 persona reports and
// their 100 findings from the live-site playtest on 16 December 2026).
// Writes:
//   reports/playtest/openmind-playtest-12-learners.html
//   public/playtest/openmind-playtest-12-learners.pdf
//
// Run after `npm run build` (or at any time; the report is static):
//   node scripts/build-playtest-pdf.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "reports", "playtest", "findings.json");
const HTML_OUT = path.join(ROOT, "reports", "playtest", "openmind-playtest-12-learners.html");
const PDF_OUT = path.join(ROOT, "public", "playtest", "openmind-playtest-12-learners.pdf");
const personas = JSON.parse(readFileSync(SRC, "utf8"));

const order = { blocker: 0, serious: 1, minor: 2, polish: 3 };
const all = [];
for (const p of personas) {
  for (const f of p.findings) all.push({ ...f, personaNo: p.persona, personaName: p.name });
}
all.sort((a, b) => (order[a.severity] - order[b.severity]) || a.id.localeCompare(b.id));
const counts = { blocker: 0, serious: 0, minor: 0, polish: 0 };
for (const f of all) counts[f.severity] += 1;

const esc = (s) => String(s ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");
const pageShort = (s) => String(s ?? "")
  .replaceAll("https://non-profit-bay.vercel.app", "")
  .replace(/\s*;\s*/g, " ; ");
const fixRows = [
  ["p12-f1, p12-f2, p12-f3 (also p01-f2, p08-f1)", "/, /curriculum", "Every visible “Start learning” now opens /start (top bar and hero); the phone hero fits above the bottom bar at 360×640 and 320×568; a guest who finishes setup on /curriculum now gets “Start learning →” and “Free lessons, no account →” above the form.", "Re-tested at 360×640, 320×568 and 390×844: hero centre taps open /start and /concepts (not Teachers); both buttons end above the bottom bar (484 vs 506 on 320×568; 484 vs 583 on 360×640). Real guest setup ended on /curriculum with both links at y=305 and y=374."],
  ["p01-f1, p02-f6, p03-f5, p05-f1, p06-f1, p07-f3, p08-f2, p12-f5 (the notice wall)", "/concepts and English lesson pages", "The 11-language draft-notice wall is collapsed into one plain sentence and a closed “See the draft notice for each language” disclosure. All 11 notices stay in the page inside the disclosure. Draft links to አማርኛ, Hausa and Tiếng Việt are now on /concepts.", "At 320×568 the disclosure is closed (summary 22px high at y=370); the first subject card moved from beyond the wall to y=1273 after the intro; all 11 notices are still present when opened."],
  ["p06-f3", "/concepts/fractions#lesson-assessment", "Defined the missing --line-strong token (light and dark) so the Q3 bar diagram has visible dividers, changed the shaded fill to a distinct colour, and removed the visible caption that printed all four mapping answers (kept as the SVG accessible label).", "Computed styles in the live local page: three shaded rects rgb(180,217,211), one unshaded rgb(237,242,239), stroke rgb(174,191,185) 2px at x=20/100/180/260. Visible caption gone; aria-label intact; screenshot checked."],
  ["p02-f4, p03-f1, p04-f2", "app/api/progress/route.ts (lessonCheck)", "The server lesson lookup for a lesson check now knows ha, am, id and vi, so marking criteria and explanations come from the learner’s lesson instead of falling back to English.", "Answered Indonesian fractions Q4 with 8/12 on the local build: verdict contains Indonesian criteria and no English criteria."],
  ["p04-f3 (also p03-f9)", "Plain lesson pages (all locales)", "The localized “Checking this device’s account…” status line is stripped from plain lesson HTML for every language (not only the English string); the “Question 1 of 5” progress line is kept.", "Indonesian plain lesson: no “Memeriksa…” checking line; “Pertanyaan 1 dari 5” present."],
  ["p02-f5 (position labels only)", "/concepts/fractions (Amharic)", "Q3 diagram position choices now read ቦታ 1–4 instead of English “Position 1–4”. Other untranslated words and term consistency in the Amharic draft are not changed.", "Amharic page option labels: ቦታ ይምረጡ…, ቦታ 1, ቦታ 2, ቦታ 3, ቦታ 4."],
  ["p02-f3", "Lesson page “Try another marked question”", "On non-English lessons the button now goes to the on-page marked check (#lesson-assessment) in the same language instead of an English generated /try page.", "Indonesian plain page link href is #lesson-assessment (was /try/fractions)."],
  ["p08-f7, p09-f2", "/try/fractions", "The /try page starts in its loading state, so slow 3G no longer shows “Something went wrong” before the question loads.", "Server HTML contains “Loading…” only; after hydration the question “Work out 3/4 of 20” renders with no error text."],
  ["p05-f6", "Numeric answer boxes", "Numeric answer boxes (for example the percentages lesson’s “9” and “£80”) ask phones for the decimal keypad via a client-only numericAnswer flag; no answer digits cross to the browser.", "Percentages inputs: percentages-a1 and percentages-a4 both report inputmode=decimal; fractions Q4 (8/12) stays text."],
  ["p07-f1", "Floating access button on plain lesson pages", "The “How should OpenMind teach you?” button on plain lesson pages now opens /access (it had no handler after the React shell was stripped).", "Clicked on /concepts/fractions: landed on /access, heading “Make OpenMind fit you”."],
  ["p11-f1, p11-f3 (link size only)", "/teacher and /for-teachers", "The visitor door on /teacher now links to the class test pack and the short teacher page; the class test link on /for-teachers is a 53px button instead of a 16px inline text link. The floating access button can still cover content on phones.", "Both links present on /teacher; /for-teachers class-test link is a 241×53px secondary button."],
];

const openItems = [
  ["Blocker (partly open)", "Amharic (also Hausa and Vietnamese) is still not in the home or /access language menus. It is now reachable from /concepts links and the lesson-page language menu. Adding draft languages to the global pickers is a product decision."],
  ["Serious", "The marked check starts on written questions marked “(not marked)”, shows no total or pass result after the last question, and still promises 70% opens the next lesson. Changing questions or claims was out of scope."],
  ["Serious", "Reloading the page loses the child’s place and answers; “Try another marked question” still opens a generated question that may not match the lesson."],
  ["Serious", "Draft translations in Indonesian, Vietnamese, Amharic and others need a native maths teacher check; several meaning-breaking terms were recorded. Draft status is unchanged."],
  ["Serious", "Recorded audio frames are only on /learn (behind account setup), not on the public lesson page; the player has two Pause buttons and Play all restarts at frame 1. No sound was played; audio files were measured with ffmpeg only."],
  ["Serious", "A teacher who downloads the class test pack from the website still has no way to send marks back; the email section is written as sb’s outbound email. The class test has not been tested with a class."],
  ["Serious", "The home paragraph and marked-check rules still use adult words (device, checkpoints, sync, constructed responses, criteria); 26 secondary tap targets on a lesson are under 44px; the fixed access button still covers content and test sheets on phones."],
  ["Serious", "/curriculum’s Learn tab still bounces a guest without a course back to /curriculum; the new links at the top give them a way out. Long page length (~23,000px on a phone) is unchanged."],
];

const personaRows = personas.map((p) => `
  <tr>
    <td class="c">P${p.persona}</td>
    <td><strong>${esc(p.name)}</strong><br><span class="mini">${esc(p.setup || "")}</span></td>
    <td class="c">${Math.round(p.totalTimeSec)}s</td>
    <td>${esc(p.summary || "")}</td>
  </tr>`).join("");

const findingRows = all.map((f) => `
  <tr>
    <td class="sev ${f.severity}">${esc(f.severity)}</td>
    <td class="mini"><strong>${esc(f.id)}</strong><br>P${f.personaNo} · ${esc(f.persona)}</td>
    <td class="mini page">${esc(pageShort(f.page))}</td>
    <td><strong>${esc(f.title)}</strong><br>${esc(f.problem)}${f.quote ? `<br><span class="quote">Quote: “${esc(f.quote)}”</span>` : ""}${f.evidence ? `<br><span class="mini">Evidence: ${esc(f.evidence)}</span>` : ""}</td>
  </tr>`).join("");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>OpenMind playtest with 12 learners</title>
<style>
  @page { size: A4; margin: 13mm 12mm 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 10pt/1.45 -apple-system, "Segoe UI", Helvetica, Arial, sans-serif; color: #17201d; }
  h1 { font-size: 25pt; line-height: 1.1; margin: 0 0 6px; letter-spacing: -0.02em; color: #0f3d3a; }
  h2 { font-size: 14pt; margin: 22px 0 8px; color: #0f3d3a; border-bottom: 2px solid #d8e1dc; padding-bottom: 3px; }
  h3 { font-size: 11pt; margin: 14px 0 5px; color: #0f3d3a; }
  p { margin: 0 0 8px; }
  .meta { color: #4a5b55; font-size: 9pt; margin-bottom: 14px; }
  .lead { font-size: 11.5pt; line-height: 1.5; }
  .c { text-align: center; }
  .mini { font-size: 7.8pt; color: #41524c; line-height: 1.35; }
  .quote { font-size: 8.2pt; color: #33443e; font-style: italic; }
  .page { word-break: break-word; }
  .stats { display: flex; gap: 8px; margin: 10px 0 4px; }
  .stat { flex: 1; border: 1px solid #cfdad5; border-radius: 6px; padding: 8px 10px; text-align: center; background: #f7faf8; }
  .stat b { display: block; font-size: 18pt; line-height: 1.05; color: #0f3d3a; }
  .stat span { font-size: 8pt; color: #41524c; }
  .box { border: 1px solid #cfdad5; background: #f7faf8; border-radius: 6px; padding: 10px 12px; margin: 10px 0; }
  .box.warn { background: #fff8e8; border-color: #e6c66a; }
  ol, ul { margin: 4px 0 8px; padding-left: 18px; }
  li { margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; }
  thead { display: table-header-group; }
  tr { break-inside: avoid; page-break-inside: avoid; }
  th { background: #0f3d3a; color: #fff; text-align: left; font-size: 8pt; padding: 5px 6px; }
  td { border-bottom: 1px solid #d8e1dc; padding: 5px 6px; vertical-align: top; font-size: 8.4pt; }
  tbody tr:nth-child(even) td { background: #f8fbf9; }
  .sev { font-weight: 700; font-size: 7.6pt; text-transform: uppercase; letter-spacing: 0.02em; width: 9%; }
  .sev.blocker { color: #9c1c1c; }
  .sev.serious { color: #8a4b00; }
  .sev.minor { color: #35586b; }
  .sev.polish { color: #59665f; }
  .findings th:nth-child(1) { width: 9%; }
  .findings th:nth-child(2) { width: 15%; }
  .findings th:nth-child(3) { width: 16%; }
  .findings table { font-size: 8pt; }
  .personas th:nth-child(1) { width: 5%; }
  .personas th:nth-child(2) { width: 24%; }
  .personas th:nth-child(3) { width: 7%; }
  .fixes th:nth-child(1) { width: 18%; }
  .fixes th:nth-child(2) { width: 16%; }
  .fixes th:nth-child(3) { width: 33%; }
  .fixes td { font-size: 8pt; }
  .pagebreak { break-before: page; page-break-before: always; }
  code { font-family: ui-monospace, Menlo, monospace; font-size: 8.2pt; }
</style>
</head>
<body>
  <h1>OpenMind playtest with 12 learners</h1>
  <p class="meta">16 December 2026 · Live site tested: https://non-profit-bay.vercel.app · Report generated from reports/playtest/findings.json</p>
  <p class="lead">Twelve simulated learner situations used the real live site for 61–1,500 seconds each. They recorded 100 findings: ${counts.blocker} blockers, ${counts.serious} serious, ${counts.minor} minor and ${counts.polish} polish. This report lists them in severity order, names the three changes that would help a 10-year-old most, and records the fixes made and re-tested on the production build before this report was written.</p>

  <div class="stats">
    <div class="stat"><b>12</b><span>personas</span></div>
    <div class="stat"><b>${counts.blocker}</b><span>blocker</span></div>
    <div class="stat"><b>${counts.serious}</b><span>serious</span></div>
    <div class="stat"><b>${counts.minor}</b><span>minor</span></div>
    <div class="stat"><b>${counts.polish}</b><span>polish</span></div>
  </div>

  <div class="box warn">
    <strong>What this is and is not.</strong> Each persona was a separate silent-browser session driven like a child on the live site. No real child, teacher or class has used the site yet. No learning gain is claimed. No sound was played on the test computer: audio files were measured with ffmpeg only. The class test pack was checked as a file (5 A4 pages, 225,022 bytes) but has not been tested with a class.
  </div>

  <h2>The three changes that would help a 10-year-old most</h2>
  <ol>
    <li><strong>Give every child a working way into a lesson from the first screen.</strong> Two visible controls said “Start learning” on the home page and went to different places; the top one opened an account form. On a 360×640 phone the fixed bottom bar covered the hero “Start learning →” button, so a centre tap opened Teachers. A guest who finished setup landed on “Your curriculum” with no lesson link. Together these stopped the tired child (P12) within two minutes and blocked the playtest of others. Fixed and re-tested in this pass.</li>
    <li><strong>Remove the reading walls before the teaching, and stop the diagram giving the answers away.</strong> Eleven language draft notices printed as a solid wall at the top of the lessons hub and every English lesson, filling the first phone screen before any subject or teaching. The fractions Q3 bar diagram had no visible parts or shading (a CSS colour token was never defined) while its visible caption listed all four correct mappings. The notice wall is now one sentence plus a closed disclosure (all notices kept); the diagram now has dividers and distinct shading and its caption is only the accessible label. Fixed and re-tested.</li>
    <li><strong>Make the marked check work in the child’s language and on a phone.</strong> Indonesian, Vietnamese, Amharic and Hausa lessons sent answers to a server lookup that did not know those languages, so marking criteria came back in English; a localized “Checking this device’s account…” line also stuck on plain lesson pages; Amharic position choices were in English; numeric answers did not ask for the number keypad; and /try showed an error before loading on slow 3G. Fixed and re-tested.</li>
  </ol>

  <h2>What was fixed and re-tested in this pass</h2>
  <p class="mini">Re-tests ran on the production build at 127.0.0.1:4173 in the same silent Chrome. <code>npx tsc --noEmit</code>, <code>npm run build</code> and <code>npm run verify</code> all passed (exit 0). The honest catalogue, lesson questions, claims, class test answers and draft status were not changed.</p>
  <table class="fixes">
    <thead><tr><th>Finding</th><th>Where</th><th>Change</th><th>Re-test result</th></tr></thead>
    <tbody>
      ${fixRows.map((r) => `<tr>${r.map((c, i) => `<td>${i === 0 ? `<strong>${esc(c)}</strong>` : esc(c)}</td>`).join("")}</tr>`).join("")}
    </tbody>
  </table>

  <h2>Still open (not changed in this pass)</h2>
  <table>
    <thead><tr><th style="width:17%">Level</th><th>Open item</th></tr></thead>
    <tbody>
      ${openItems.map((r) => `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td></tr>`).join("")}
    </tbody>
  </table>

  <div class="box">
    <h2 style="margin-top:0">Closing note: Batch 55 fixes (16 December 2026)</h2>
    <p><strong>Fixed in Batch 55.</strong> The playtest report above is kept as first written. This note records the next pass.</p>
    <ul>
      <li><strong>p02-f1 (blocker):</strong> Amharic, Hausa and Vietnamese now appear in the home language menu under “Draft lessons” and in the /access teaching language menu. The 15 interface languages are unchanged.</li>
      <li><strong>Marked check (p03-f2, p09-f1, p09-f8 and related):</strong> it now starts on marked questions, uses short child-friendly rules and shows a total with a pass or not-yet result in the lesson language. Typed answers and the current question survive a reload. The disabled Back button is greyed out.</li>
      <li><strong>Recorded audio (p10-f1, p10-f3, p10-f4, p10-f5):</strong> the recorded frame player now works on public /concepts lesson pages for English and for the languages with recorded audio (Bengali, Hausa, Amharic, Indonesian, Vietnamese). Translated audio says it is a computer draft not checked by a native teacher. The duplicate small Pause button is gone, and Play all continues from the current frame.</li>
      <li><strong>Class test pack:</strong> the teacher sheet and page now give a clear return path for marks after a website download (sb’s email address, or the OpenMind contact page) as well as a reply to an emailed pack. The page explains that the email text is sb’s outbound copy, and the email wording is plainer. The 10 questions, mark scheme, answers and 5-page PDF are unchanged.</li>
      <li><strong>Wording, tap targets and access button:</strong> the home lead and marked-check rules are shorter and plainer; small links, disclosures and controls are at least 44 px on phone pages (home, /access, /concepts, lessons, class test, /start, /catalogue, /about and /help). The floating access button is hidden on phones and tablets where /access is already in More, so it no longer covers lesson text or the footer.</li>
      <li><strong>Learn tab loop:</strong> a guest without a course now gets the free /concepts lessons from the Learn tab instead of being sent back to /curriculum.</li>
    </ul>
    <p><strong>Still open.</strong> Draft translations still need a native maths teacher check, and their draft status is unchanged. The class test has not been run with a class and no learning gain is claimed. The marked check is still far down the long lesson page (~23,000 px on a phone), and findings not named above remain as recorded in the “Still open” table and “All findings”.</p>
  </div>

  <h2>The 12 personas</h2>
  <table class="personas">
    <thead><tr><th>#</th><th>Persona and setup</th><th>Time</th><th>What happened</th></tr></thead>
    <tbody>${personaRows}</tbody>
  </table>

  <h2 class="pagebreak">All findings, sorted by severity</h2>
  <p class="mini">Order: blocker → serious → minor → polish. Each row shows the finding ID, persona, page on the live site, the exact problem, the child’s quote where one was recorded, and the evidence path from the playtest (screenshots under /tmp/openmind-playtest/screens and source file:line).</p>
  <table class="findings">
    <thead><tr><th>Severity</th><th>Finding · persona</th><th>Page</th><th>Exact problem</th></tr></thead>
    <tbody>${findingRows}</tbody>
  </table>

  <h2>How the playtest and re-tests were run</h2>
  <ul>
    <li>Each persona was a separate headless Chrome session using the repository’s own <code>scripts/browser.mjs</code> with muted audio and the speech synthesiser stubbed. Personas behaved like children, not testers: tap targets, visible text, scroll positions, timings and quotes were recorded, and the production site was not modified during the playtest.</li>
    <li>Audio was checked with ffmpeg/ffprobe only (start.m4a: 29,640 bytes, 6.405 s; marked-check.m4a: 90,141 bytes, 21.449 s; faststart AAC mono). No sound was played on the computer.</li>
    <li>Fixes were re-tested locally against the production build, with the same silent browser and with server HTML checks. Final live verification after deploy checks the same pages on https://non-profit-bay.vercel.app.</li>
    <li>Evidence: reports/playtest/findings.json (machine-readable), reports/playtest/openmind-playtest-12-learners.html (this report’s source), scripts/build-playtest-pdf.mjs, public/playtest/openmind-playtest-12-learners.pdf.</li>
  </ul>
</body>
</html>`;

mkdirSync(path.dirname(HTML_OUT), { recursive: true });
mkdirSync(path.dirname(PDF_OUT), { recursive: true });
writeFileSync(HTML_OUT, html);

const chrome = await launchChrome({ width: 1280, height: 900 });
const send = chrome.send;
const p = pageFor(send);
try {
  await p.goto("file://" + HTML_OUT);
  await p.waitFor(`return document.readyState === "complete" && !!document.querySelector("h1");`, "the report HTML", 30000);
  await p.evaluateAsync(`document.fonts.ready.then(() => true)`);
  await send("Emulation.setEmulatedMedia", { media: "print" });
  await sleep(300);
  const pdf = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: false,
    paperWidth: 8.27,
    paperHeight: 11.69,
    marginTop: 0.5,
    marginBottom: 0.55,
    marginLeft: 0.45,
    marginRight: 0.45,
    displayHeaderFooter: true,
    headerTemplate: "<div></div>",
    footerTemplate: `<div style="width:100%;font-size:7.5pt;color:#5b6a64;padding:0 12mm;display:flex;justify-content:space-between;"><span>OpenMind playtest with 12 learners · 16 December 2026</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`,
  });
  const bytes = Buffer.from(pdf.data, "base64");
  if (!bytes.subarray(0, 5).equals(Buffer.from("%PDF-"))) throw new Error("Chrome did not return a PDF.");
  writeFileSync(PDF_OUT, bytes);
  const pages = (bytes.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  console.log(`Wrote ${path.relative(ROOT, HTML_OUT)}`);
  console.log(`Wrote ${path.relative(ROOT, PDF_OUT)}: ${bytes.length} bytes, ${pages} page(s).`);
} finally {
  await send("Emulation.setEmulatedMedia", { media: "screen" }).catch(() => {});
  await chrome.close();
}
