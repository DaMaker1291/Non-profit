#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// A BLANK LEARNER, OFFLINE, ON THE BUILT COPY.
//
// This is the acceptance test for piece 10. It does not open the lesson JSON and
// it does not read an answer key. It starts a fresh Chrome profile with no
// class, no learner and no saved state, cuts the network, opens the built static
// school and plays four people:
//
//   1. someone who knows nothing: takes the optional pre test, guesses the entry
//      check, uses the short repair, the teaching, nine practice questions, the
//      six-question exit check, the post test;
//   2. the same person with weak reading: the reading tools, a bigger text size
//      that survives a reload, and the read-aloud control;
//   3. someone who fails the same skill twice: the slower route, one worked
//      example, one sentence at a time, then the same question again with the
//      earlier answer still on the page;
//   4. someone who reads the page literally: no typing at all, and no click on
//      anything labelled as a skip. The first screen must offer Start learning.
//
// Every screen is checked for a next action the screen itself shows, a missing
// string, clipped or overflowed text, a control that cannot be scrolled to, a
// tap target under 44px, and a focus ring. Contrast is measured from computed
// colours, not from the palette. The transcript is written to
// docs/blank-learner-run.md between the two markers; the audit below them is
// written by a person and is not touched.
//
// It answers by reading the prompt and options ON THE SCREEN and applying the
// method the lesson just showed (common bottoms, cross-multiplication, the same
// top and bottom, simplify). That is a simulation of a learner who can read and
// reason, not evidence that a person learned. The transcript says where it had
// to guess.
//
//   node scripts/school-blind-learner-check.mjs
// ─────────────────────────────────────────────────────────────────────────────
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromeAvailable, launchChrome, pageFor, setNetworkOffline, sleep } from "./browser.mjs";

const OUT = path.resolve("dist/school-static");
const HOME = pathToFileURL(path.join(OUT, "index.html")).href;
const DOC = path.resolve("docs/blank-learner-run.md");
const SHOTS = path.resolve("screenshots/design");
const START = "<!-- BLIND-RUN:START -->";
const END = "<!-- BLIND-RUN:END -->";
const HARD_WORDS = ["denominator", "numerator", "equivalent", "twelfths", "simplest form", "improper", "multiple", "division", "different bottoms"];

let passed = 0;
let failed = 0;
const check = (ok, message) => {
  if (ok) { passed++; console.log(`   ✓ ${message}`); }
  else { failed++; console.log(`   ✗ FAIL: ${message}`); }
};
const section = (name) => console.log(`\n▸ ${name}`);

if (!chromeAvailable()) {
  console.error("Chrome is not available. This check cannot judge the learner path without a browser.");
  process.exit(2);
}
execFileSync(process.execPath, ["scripts/build-school-static.mjs"], { stdio: "inherit" });
check(fs.existsSync(path.join(OUT, "school/school-a11y.js")), "the built copy has the reading tools");

// ── page-side helpers ────────────────────────────────────────────────────────
// A stacked fraction is two numbers with a line between them. A person reads
// it as "three over four"; this transcription writes it "3/4" so a prompt can
// be solved from the text an agent actually sees.
const HELPERS = `
  const plain = (node) => {
    if (!node) return "";
    const c = node.cloneNode(true);
    c.querySelectorAll(".frac").forEach((f) => {
      const parts = [...f.querySelectorAll("span")].map((s) => s.textContent.trim());
      const label = parts.length === 2 ? parts[0] + "/" + parts[1] : (f.getAttribute("aria-label") || f.textContent);
      f.parentNode.replaceChild(document.createTextNode(" " + label + " "), f);
    });
    return String(c.textContent || "").replace(/\\s+/g, " ").trim();
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
  };
`;

async function readScreen(p) {
  return p.evaluate(`
    ${HELPERS}
    const main = document.querySelector("main");
    const clone = main.cloneNode(true);
    clone.querySelectorAll("#reader-tools, .reader-tools, script, style, noscript, .print-sheet, .worksheet-sheet, [aria-hidden='true'], [hidden]").forEach((el) => el.remove());
    const text = plain(clone);
    const titleEl = clone.querySelector("#step-title") || clone.querySelector("h1") || clone.querySelector("h2");
    const heading = (titleEl || {}).textContent || "";
    const options = [...document.querySelectorAll('[data-action="choose"]')].filter(visible).map((b) => ({
      q: b.getAttribute("data-q"), opt: b.getAttribute("data-option"),
      text: plain(b.querySelector(".option-text")), disabled: b.getAttribute("aria-disabled") === "true"
    }));
    const buttons = [...document.querySelectorAll("main button, main a")].filter(visible).map((b) => ({
      text: (b.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 80),
      action: b.getAttribute("data-action"), next: b.getAttribute("data-next"),
      href: b.getAttribute("href") || "", disabled: !!b.disabled || b.getAttribute("aria-disabled") === "true",
      tag: b.tagName.toLowerCase()
    }));
    const inputs = [...document.querySelectorAll("main input")].filter(visible).map((i) => ({
      id: i.id, q: i.getAttribute("data-q"), label: (() => {
        const li = i.closest(".evidence-item");
        const prompt = li ? li.querySelector(".evidence-prompt") : null;
        return prompt ? plain(prompt) : "";
      })()
    }));
    const testChoices = [...document.querySelectorAll("[data-test-choice]")].filter(visible).map((b) => ({
      q: b.getAttribute("data-test-choice"), value: b.getAttribute("data-value"),
      pressed: b.getAttribute("aria-pressed") === "true"
    }));
    const guidedChoices = [...document.querySelectorAll('[data-action="guided-choice"]')].filter(visible).map((b) => ({
      value: b.getAttribute("data-value"), pressed: b.getAttribute("aria-pressed") === "true"
    }));
    const emptyI18n = [...document.querySelectorAll("main [data-i18n]")].filter(visible)
      .filter((el) => !(el.textContent || "").trim()).map((el) => el.getAttribute("data-i18n"));
    const clipped = [...document.querySelectorAll("main h1, main h2, main h3, main p, main li, main label, main button, main a, main .option-text, main .verdict")]
      .filter(visible).filter((el) => {
        const s = getComputedStyle(el);
        if (s.overflow === "visible" && s.textOverflow !== "ellipsis") return false;
        return el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2;
      }).slice(0, 5).map((el) => el.tagName.toLowerCase() + "." + String(el.className || "").slice(0, 34));
    const small = [...document.querySelectorAll("main button, main a.btn, main input")].filter(visible)
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.height < 44)
      .slice(0, 5).map(({ el, r }) => (el.tagName + ":" + (el.textContent || "").trim().slice(0, 24) + " (" + Math.round(r.height) + "px)"));
    const outside = [...document.querySelectorAll("main *")].filter(visible)
      .filter((el) => { const r = el.getBoundingClientRect(); return r.right > window.innerWidth + 1 || r.left < -1; })
      .slice(0, 5).map((el) => el.tagName.toLowerCase() + "." + String(el.className || "").slice(0, 30));
    const badText = [];
    const badRe = /\\{\\{|\\bundefined\\b|\\bNaN\\b|\\[object Object\\]/;
    if (badRe.test(text)) badText.push(text.slice(0, 80));
    const status = (document.querySelector(".reader-status") || {}).textContent || "";
    const body = getComputedStyle(document.body);
    return {
      url: location.pathname + location.search, heading: heading.trim(), text,
      options, buttons, inputs, testChoices, guidedChoices, emptyI18n, clipped, small, outside, badText,
      status: status.trim(),
      font: parseFloat(body.fontSize), line: parseFloat(body.lineHeight),
      spacing: body.letterSpacing,
      readerSize: document.documentElement.getAttribute("data-reader-size"),
      easy: document.documentElement.getAttribute("data-reader-easy"),
      oneIdea: document.documentElement.getAttribute("data-one-idea"),
      teachParas: [...document.querySelectorAll("#app .lesson-idea")].filter(visible).length,
      overflow: { doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, view: window.innerWidth },
      hasFeedback: !!document.querySelector("#feedback"),
      saved: !!document.querySelector("#test-saved"),
      form: !!document.querySelector("#evidence-form"),
      slow: !!document.querySelector(".slow-step"),
      history: plain(document.querySelector(".attempt-history"))
    };
  `);
}

function audit(info, where) {
  check(info.overflow.doc <= info.overflow.view + 1 && info.overflow.body <= info.overflow.view + 1,
    `${where}: no sideways scroll (${info.overflow.doc}/${info.overflow.body} vs ${info.overflow.view})`);
  check(info.emptyI18n.length === 0, `${where}: every visible string has text${info.emptyI18n.length ? ` (${info.emptyI18n.join(", ")})` : ""}`);
  check(info.clipped.length === 0, `${where}: no clipped text${info.clipped.length ? ` (${info.clipped.join(", ")})` : ""}`);
  check(info.small.length === 0, `${where}: every control is at least 44px tall${info.small.length ? ` (${info.small.join(", ")})` : ""}`);
  check(info.outside.length === 0, `${where}: no visible element outside the viewport${info.outside.length ? ` (${info.outside.join(", ")})` : ""}`);
  check(info.badText.length === 0, `${where}: no missing string, “undefined” or “NaN” on screen${info.badText.length ? ` (${info.badText[0]})` : ""}`);
}

async function focusAudit(p, send, where) {
  const seen = [];
  await p.evaluate("if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); window.scrollTo(0,0); return true;");
  for (let i = 0; i < 16; i++) {
    await send("Input.dispatchKeyEvent", { type: "rawKeyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 });
    const focused = await p.evaluate(`
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return { tag: el.tagName.toLowerCase(), text: (el.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 30),
        outline: s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2,
        shadow: s.boxShadow && s.boxShadow !== "none",
        visible: r.width > 0 && r.height > 0, top: r.top, left: r.left };
    `);
    if (!focused) break;
    if (seen.some((item) => item.text === focused.text && item.tag === focused.tag)) break;
    seen.push(focused);
  }
  const bad = seen.filter((item) => !item.visible || (!item.outline && !item.shadow));
  check(seen.length >= 3, `${where}: Tab reaches the page controls (${seen.length})`);
  check(bad.length === 0, `${where}: every focused control has a visible focus ring${bad.length ? ` (${bad.map((b) => b.tag + ":" + b.text).join(", ")})` : ""}`);
  return seen.length;
}

async function contrastAudit(p, where) {
  const result = await p.evaluate(`
    const parse = (value) => {
      const m = String(value || "").match(/rgba?\\(([^)]+)\\)/);
      if (!m) return null;
      const p = m[1].split(",").map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    };
    const lum = (c) => {
      const v = [c.r, c.g, c.b].map((x) => { const y = x / 255; return y <= 0.03928 ? y / 12.92 : Math.pow((y + 0.055) / 1.055, 2.4); });
      return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
    };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); const hi = Math.max(x, y), lo = Math.min(x, y); return (hi + 0.05) / (lo + 0.05); };
    const bgOf = (el) => {
      let node = el;
      while (node) {
        const s = getComputedStyle(node);
        const bg = parse(s.backgroundColor);
        if (bg && bg.a > 0.95) return bg;
        if (s.backgroundImage && s.backgroundImage !== "none") return null;
        node = node.parentElement;
      }
      return { r: 255, g: 255, b: 255, a: 1 };
    };
    const visible = (el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none";
    };
    const bad = [];
    let checked = 0;
    const nodes = [...document.querySelectorAll("header *, main *, footer *")].filter(visible).filter((el) =>
      [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
    );
    for (const el of nodes) {
      const s = getComputedStyle(el);
      const fg = el.tagName.toLowerCase() === "text" ? parse(s.fill) : parse(s.color);
      const bg = bgOf(el);
      if (!fg || !bg) continue;
      const size = parseFloat(s.fontSize);
      const weight = Number(s.fontWeight) || 400;
      const threshold = size >= 24 || (size >= 18.66 && weight >= 700) ? 3 : 4.5;
      const value = ratio(fg, bg);
      checked++;
      if (value + 0.01 < threshold) {
        bad.push({ text: (el.textContent || "").trim().slice(0, 40), value: Math.round(value * 100) / 100, threshold, size });
      }
    }
    return { checked, bad: bad.slice(0, 8) };
  `);
  check(result.checked > 0, `${where}: contrast could be measured (${result.checked} text nodes)`);
  check(result.bad.length === 0, `${where}: every text colour meets its contrast threshold${result.bad.length ? ` (${result.bad.map((b) => `"${b.text}" ${b.value}:1 < ${b.threshold}`).join("; ")})` : ""}`);
}

// ── screen reading that a person could also do ───────────────────────────────
const toNumber = (value) => Number(String(value || "").trim());
const fraction = (text) => {
  const m = String(text || "").match(/(\d+)\s*\/\s*(\d+)/);
  return m ? { n: toNumber(m[1]), d: toNumber(m[2]) } : null;
};
const valueOf = (f) => (f && f.d ? f.n / f.d : NaN);
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const reduced = (f) => {
  const g = gcd(f.n, f.d) || 1;
  return { n: f.n / g, d: f.d / g };
};
const same = (a, b) => Math.abs(a - b) < 1e-9;
const pickText = (options, test) => options.find((o) => test(o.text));

function solveChoice(prompt, options) {
  const p = String(prompt || "");
  const texts = options.map((o) => o.text);
  let m = p.match(/what is (\d+) divided by (\d+)/i);
  if (m) return options.find((o) => toNumber(o.text) === Math.round(toNumber(m[1]) / toNumber(m[2]))) || null;

  m = p.match(/cut into (\d+) equal (?:pieces|parts)\.\s*You (?:have|take) (\d+)/i);
  if (m) {
    const want = { n: toNumber(m[2]), d: toNumber(m[1]) };
    return options.find((o) => { const f = fraction(o.text); return f && f.n === want.n && f.d === want.d; }) || null;
  }

  m = p.match(/what does the (\d+) in (\d+)\s*\/\s*(\d+) tell you/i);
  if (m) return pickText(options, (t) => t.includes(`cut into ${m[3]} equal`)) || null;

  m = p.match(/^what does (\d+)\s*\/\s*(\d+) mean\?/i);
  if (m) return pickText(options, (t) => t.includes(`${m[1]} pieces`) && /whole/i.test(t)) || pickText(options, (t) => t.includes(`${m[1]} pieces`)) || null;

  // Two cuts on one bar, in the shorter wording the lesson now uses: “Cut a bar
  // into 4 and another into 8. Take one piece from each. Which is bigger?”
  m = p.match(/cut a bar into (\d+)[\s\S]*?another into (\d+)/i);
  if (m && /which (?:is )?bigger/i.test(p)) {
    const cuts = [toNumber(m[1]), toNumber(m[2])];
    const fewer = Math.min(...cuts);
    return pickText(options, (t) => t.includes(`cut into ${fewer}`)) || null;
  }

  // “One bar: 4 pieces, you take 3. Another: 8 pieces, you take 6. Who has more?”
  m = p.match(/one bar:\s*(\d+) pieces,? you take (\d+)[\s\S]*?another:\s*(\d+) pieces,? you take (\d+)/i);
  if (m && /who has more/i.test(p)) {
    const a = { n: toNumber(m[2]), d: toNumber(m[1]) };
    const b = { n: toNumber(m[4]), d: toNumber(m[3]) };
    if (same(valueOf(a), valueOf(b))) return pickText(options, (t) => /same amount/i.test(t)) || null;
    const want = valueOf(a) > valueOf(b) ? a : b;
    return options.find((o) => { const f = fraction(o.text); return f && f.n === want.n && f.d === want.d; }) || null;
  }

  if (/which piece is bigger/i.test(p) && /cut into (\d+) equal pieces[\s\S]*cut into (\d+) equal pieces/i.test(p)) {
    const cuts = [...p.matchAll(/cut into (\d+) equal pieces/gi)].map((x) => toNumber(x[1]));
    const smaller = Math.min(...cuts);
    return pickText(options, (t) => t.includes(`cut into ${smaller}`)) || null;
  }

  m = p.match(/which is (bigger|smaller|less|more)[^:]*:\s*(\d+)\s*\/\s*(\d+)\s*or\s*(\d+)\s*\/\s*(\d+)/i);
  if (m) {
    const a = { n: toNumber(m[2]), d: toNumber(m[3]) };
    const b = { n: toNumber(m[4]), d: toNumber(m[5]) };
    if (same(valueOf(a), valueOf(b))) return pickText(options, (t) => /equal/i.test(t)) || null;
    const want = /bigger|more/i.test(m[1]) ? (valueOf(a) > valueOf(b) ? a : b) : (valueOf(a) < valueOf(b) ? a : b);
    return options.find((o) => { const f = fraction(o.text); return f && f.n === want.n && f.d === want.d; }) || null;
  }

  m = p.match(/(?:same amount as|equal to)\s+(\d+)\s*\/\s*(\d+)/i);
  if (m) {
    const want = valueOf({ n: toNumber(m[1]), d: toNumber(m[2]) });
    const equal = options.filter((o) => { const f = fraction(o.text); return f && same(valueOf(f), want); });
    if (!equal.length) return null;
    return equal.find((o) => { const f = fraction(o.text); return f && (f.n !== toNumber(m[1]) || f.d !== toNumber(m[2])); }) || equal[0];
  }

  m = p.match(/simplify\s+(\d+)\s*\/\s*(\d+)/i);
  if (m) {
    const want = reduced({ n: toNumber(m[1]), d: toNumber(m[2]) });
    return options.find((o) => { const f = fraction(o.text); return f && f.n === want.n && f.d === want.d; }) || null;
  }

  m = p.match(/which fraction is less than\s+(\d+)\s*\/\s*(\d+)/i);
  if (m) {
    const limit = valueOf({ n: toNumber(m[1]), d: toNumber(m[2]) });
    return options.find((o) => { const f = fraction(o.text); return f && valueOf(f) < limit; }) || null;
  }

  // Two bars, two cuts, one question: the transfer item. A person reads the
  // two amounts and compares them, so the walk does the same.
  if (/two bars are the same size/i.test(p) && /who has more/i.test(p)) {
    const taken = [...p.matchAll(/cut into (\d+) equal pieces and you take (\d+)/gi)]
      .map((x) => ({ n: toNumber(x[2]), d: toNumber(x[1]) }));
    if (taken.length === 2) {
      if (same(valueOf(taken[0]), valueOf(taken[1]))) return pickText(options, (t) => /same amount/i.test(t)) || null;
      const first = valueOf(taken[0]) > valueOf(taken[1]);
      return pickText(options, (t) => (first ? /first/i.test(t) : /second/i.test(t))) || null;
    }
  }

  if (/what is wrong/i.test(p) || /learner says/i.test(p)) {
    return pickText(options, (t) => /added the bottoms/i.test(t)) || pickText(options, (t) => /pieces stay/i.test(t)) || null;
  }
  return null;
}

/** The typed pre/post test, solved from the sentence alone. */
function solveTyped(prompt) {
  const p = String(prompt || "");
  let m = p.match(/(\d+)\s+divided by\s+(\d+)/i);
  if (m) return String(Math.round(toNumber(m[1]) / toNumber(m[2])));

  m = p.match(/cut into (\d+) equal (?:parts|pieces)\.\s*You take (\d+)/i);
  if (m) return `${m[2]}/${m[1]}`;

  m = p.match(/which is (bigger|smaller):\s*(\d+)\s*\/\s*(\d+)\s*or\s*(\d+)\s*\/\s*(\d+)/i);
  if (m) {
    const a = { n: toNumber(m[2]), d: toNumber(m[3]) };
    const b = { n: toNumber(m[4]), d: toNumber(m[5]) };
    const want = /bigger/i.test(m[1]) ? (valueOf(a) > valueOf(b) ? a : b) : (valueOf(a) < valueOf(b) ? a : b);
    return `${want.n}/${want.d}`;
  }

  m = p.match(/equal to\s+(\d+)\s*\/\s*(\d+)\s+with\s+(\d+)\s+on the bottom/i);
  if (m) {
    const n = toNumber(m[1]), d = toNumber(m[2]), bottom = toNumber(m[3]);
    if (bottom % d !== 0) return "";
    return `${n * (bottom / d)}/${bottom}`;
  }

  m = p.match(/write\s+(\d+)\s*\/\s*(\d+)\s+in its simplest form/i);
  if (m) {
    const f = reduced({ n: toNumber(m[1]), d: toNumber(m[2]) });
    return `${f.n}/${f.d}`;
  }
  return "";
}

function solveGuided(text) {
  const m = String(text || "").match(/(\d+)\s*\/\s*(\d+)\s*=\s*\?\s*\/\s*(\d+)/);
  if (!m) return "";
  const n = toNumber(m[1]), d = toNumber(m[2]), bottom = toNumber(m[3]);
  if (!d || bottom % d !== 0) return "";
  return String(n * (bottom / d));
}

// The lesson ignores ANY control pressed within 250 ms of a step control:
// that guard stops a double tap from answering the next question or moving two
// steps. A person reading the screen waits far longer; this walk can arrive
// sooner, so it pauses after each step press instead of landing a tap or a
// check inside the guard.
const STEP_ACTIONS = new Set([
  "skip-pre", "next", "next-question", "go", "gate-next", "guided-check", "retry-check",
  "review", "retry-gate", "start-over", "slow-start", "slow-next", "slow-back", "slow-try",
  "slow-again", "slow-done", "idea-next", "idea-all",
]);
async function clickAction(p, action, extra = "") {
  const out = await p.clickExpr(`document.querySelector('[data-action="${action}"]${extra}')`, action);
  if (STEP_ACTIONS.has(action)) await sleep(280);
  return out;
}
async function clickText(p, text, what) {
  return p.clickExpr(
    `[...document.querySelectorAll("main button, main a")].find((el) => (el.textContent || "").replace(/\\s+/g, " ").trim().includes(${JSON.stringify(text)}))`,
    what || text,
  );
}

// ── transcript ──────────────────────────────────────────────────────────────
const transcript = [];
let currentPersona = null;
let currentEntry = null;
let hesitationCount = 0;
const heard = new Set();

function say(entry) {
  if (!currentPersona) return;
  currentPersona.entries.push(entry);
  currentEntry = entry;
}
function screenEntry(info, action, note) {
  const last = currentPersona.entries[currentPersona.entries.length - 1];
  if (last && last.text === info.text && last.heading === info.heading) {
    if (action) last.actions.push(action);
    if (note) last.notes.push(note);
    return last;
  }
  const entry = { heading: info.heading || "(no heading)", text: info.text, actions: action ? [action] : [], notes: note ? [note] : [], hesitations: [] };
  currentPersona.entries.push(entry);
  currentEntry = entry;
  return entry;
}
function hesitate(info, note) {
  hesitationCount++;
  if (!currentEntry) return;
  if (!currentEntry.hesitations) currentEntry.hesitations = [];
  if (!currentEntry.hesitations.includes(note)) currentEntry.hesitations.push(note);
}
function noticeHardWords(info) {
  const lower = info.text.toLowerCase();
  for (const word of HARD_WORDS) {
    if (heard.has(word) || !lower.includes(word)) continue;
    heard.add(word);
    hesitate(info, `The word “${word}” is on screen here for the first time.`);
  }
}

function persona(name, role) {
  currentPersona = { name, role, entries: [], checks: [] };
  transcript.push(currentPersona);
  currentEntry = null;
  heard.clear();
  console.log(`\n━━ ${name} — ${role}`);
}

function writeTranscript() {
  const stamp = new Date().toISOString().slice(0, 10);
  let body = `${START}\n\nA blank learner run, generated by \`node scripts/school-blind-learner-check.mjs\` on ${stamp}.\n`;
  body += "The browser profile is empty. There is no class, no learner and no saved answer. The network is off.\n";
  body += "The school is the built copy in `dist/school-static`, opened from `file://`.\n";
  body += "Stacked fractions are written here as `a/b`. Screen text is cut at 1,200 characters; long screens say so.\n";
  body += "This is a scripted learner, not a person. Where it guessed, the line says so.\n";
  for (const person of transcript) {
    body += `\n## ${person.name}\n\n_${person.role}_\n\n`;
    for (let i = 0; i < person.entries.length; i++) {
      const entry = person.entries[i];
      const text = entry.text.length > 1200 ? entry.text.slice(0, 1200) + " … (the screen continues)" : entry.text;
      body += `### Step ${i + 1} — ${entry.heading}\n\n`;
      body += `- **Said:** ${text ? "“" + text + "”" : "(silent screen)"}\n`;
      if (entry.actions.length) body += `- **Did:** ${entry.actions.map((a) => "“" + a + "”").join(", then ")}\n`;
      if (entry.notes.length) body += `- **Noted:** ${entry.notes.join(" ")}\n`;
      if (entry.hesitations && entry.hesitations.length) body += `- **Hesitated:** ${entry.hesitations.join(" ")}\n`;
      body += "\n";
    }
  }
  body += `${END}\n`;
  let existing = "";
  try { existing = fs.readFileSync(DOC, "utf8"); } catch (error) { existing = ""; }
  let next;
  if (existing.includes(START) && existing.includes(END)) {
    const before = existing.slice(0, existing.indexOf(START));
    const after = existing.slice(existing.indexOf(END) + END.length);
    next = before + body + after;
  } else {
    next = `# A blank learner, on the built school\n\n${body}\n## Independent audit: where a beginner has to already know something\n\n(The audit is written by a person after reading the transcript above. It is not generated.)\n`;
  }
  fs.mkdirSync(path.dirname(DOC), { recursive: true });
  fs.writeFileSync(DOC, next);
  console.log(`\nTranscript: ${DOC}`);
}

// ── one persona ─────────────────────────────────────────────────────────────
async function runPersona({ name, role, profile, weakReading = false, failTwice = false, noTyping = false }) {
  persona(name, role);
  fs.rmSync(profile, { recursive: true, force: true });
  const pageErrors = [];
  const netRequests = [];
  const chrome = await launchChrome({
    width: 375, height: 900, userDataDir: profile, keepProfile: true,
    onEvent: (event) => {
      if (event.method === "Runtime.exceptionThrown") pageErrors.push(event.params?.exceptionDetails?.exception?.description || "exception");
      if (event.method === "Network.requestWillBeSent" && /^https?:/i.test(event.params?.request?.url || "")) netRequests.push(event.params.request.url);
    },
  });
  const { send, close } = chrome;
  const p = pageFor(send);
  let finished = false;
  let preTaken = false;
  let sawSlow = false;
  let typedCount = 0;
  let wrongsLeft = failTwice ? 2 : 0;
  let lessonUrl = "";
  try {
    await setNetworkOffline(send, true);
    await p.goto(HOME, async () => { await setNetworkOffline(send, true); });
    await p.waitFor("return (document.body.innerText || '').includes('Lessons that work without a signal');", "the school home");
    const startState = await p.evaluate(`return { roster: localStorage.getItem("openmind:school:class:v1"), lesson: localStorage.getItem("openmind:school:fractions:v1"), learners: window.OpenMindClass ? OpenMindClass.learners().length : -1 };`);
    check(!startState.roster && !startState.lesson && startState.learners === 0, `${name}: starts with no class, no learner and no lesson state`);
    await clickText(p, "Fractions", "the fractions lesson card");
    await p.waitFor("return !!document.querySelector('#step-title');", "the lesson's first screen");
    lessonUrl = await p.evaluate("return location.href;");

    if (weakReading) {
      const before = await readScreen(p);
      const normalFont = before.font;
      await p.clickExpr(`document.querySelector('[data-reader="bigger"]')`, "Bigger text");
      await p.clickExpr(`document.querySelector('[data-reader="bigger"]')`, "Bigger text again");
      const bigger = await readScreen(p);
      check(bigger.font > normalFont + 3, `${name}: Bigger text enlarges the page (${normalFont.toFixed(1)}px to ${bigger.font.toFixed(1)}px)`);
      check(bigger.readerSize === "2", `${name}: the biggest size is recorded on the page`);
      await p.clickExpr(`document.querySelector('[data-reader="easy"]')`, "Easy reading");
      const easy = await readScreen(p);
      check(easy.easy === "on", `${name}: Easy reading is on`);
      check(parseFloat(easy.spacing) >= 0.1 || easy.line >= bigger.font * 1.7, `${name}: Easy reading widens the spacing (line ${easy.line.toFixed(1)}, spacing ${easy.spacing})`);
      await p.clickExpr(`document.querySelector('[data-reader="one"]')`, "One idea at a time");
      const one = await readScreen(p);
      check(one.oneIdea === "on", `${name}: One idea at a time is on`);
      await p.clickExpr(`document.querySelector('[data-reader="read"]')`, "Read aloud");
      await sleep(3200);
      const read = await readScreen(p);
      const spoke = /Reading aloud|Finished reading/.test(read.status);
      const fallback = /cannot read aloud|did not start reading/.test(read.status);
      check(spoke || fallback, `${name}: Read aloud reports what happened (“${read.status.slice(0, 80)}”)`);
      console.log(`   ${spoke ? "read aloud" : "read-aloud fallback"}: ${read.status}`);
      if (spoke) await p.clickExpr(`document.querySelector('[data-reader="read"]')`, "Stop reading").catch(() => {});
      const url = await p.evaluate("return location.href;");
      await p.goto(url, async () => { await setNetworkOffline(send, true); });
      await p.waitFor("return !!document.querySelector('#step-title');", "the lesson after a reload");
      const reloaded = await readScreen(p);
      check(reloaded.font >= bigger.font - 0.5 && reloaded.easy === "on", `${name}: the bigger text and easy reading survive a reload (${reloaded.font.toFixed(1)}px)`);
      check(reloaded.oneIdea === "on", `${name}: One idea at a time survives a reload`);
      await focusAudit(p, send, `${name} first screen`);
      await contrastAudit(p, `${name} first screen`);
    } else {
      await focusAudit(p, send, `${name} first screen`);
      await contrastAudit(p, `${name} first screen`);
    }

    let lastStep = "";
    let activePrompt = "";
    let screenCount = 0;
    for (let turn = 0; turn < 140 && !finished; turn++) {
      const info = await readScreen(p);
      screenCount++;
      noticeHardWords(info);
      audit(info, `${name} screen ${screenCount}`);
      if (weakReading && info.oneIdea === "on" && info.teachParas > 0) {
        check(info.teachParas === 1, `${name} screen ${screenCount}: one idea at a time shows one paragraph (${info.teachParas})`);
      }

      if (info.saved) {
        const isPost = /After the lesson|post test/i.test(info.text);
        screenEntry(info, isPost ? "opened the learning gain report" : "went back to the lesson", isPost ? "The post test was saved." : "The pre test was saved.");
        if (isPost) {
          await clickText(p, "Open learning gain report", "Open learning gain report");
          await p.waitFor("return !!document.querySelector('#gain-report .report-table');", "the learning gain report");
          const report = await readScreen(p);
          screenEntry(report, "read the report", "");
          check(report.text.includes("This phone"), `${name}: the report names the phone learner`);
          if (preTaken) {
            check(/Above the rule/i.test(report.text), `${name}: the report puts the gain above the 2-item rule`);
          } else {
            check(/No pre test/i.test(report.text), `${name}: the report says no pre test (the learner skipped it)`);
          }
          check(/9 \/ 9|9 \/ 9 \(100%\)/.test(report.text) || /9 of 9|9 \/ 9/i.test(report.text), `${name}: the report shows the post score`);
          finished = true;
          break;
        }
        await clickText(p, "Back to the lesson", "Back to the lesson");
        await p.waitFor("return !!document.querySelector('#step-title');", "the lesson after the pre test");
        continue;
      }

            if (info.form) {
        const isPost = /After the lesson|post test/i.test(info.text) || (await p.evaluate("return location.search.includes('phase=post');"));
        await contrastAudit(p, `${name} ${isPost ? "post" : "pre"} test form`);
        if (noTyping) {
          const picks = [];
          for (const input of info.inputs) {
            const value = solveTyped(input.label);
            if (!value) hesitate(info, `No method on screen for “${input.label}”.`);
            const choice = info.testChoices.find((c) => c.q === input.q && c.value === value);
            if (!choice) {
              hesitate(info, `The answer “${value}” is not one of the tap choices for “${input.label}”.`);
              await writeTranscript();
              throw new Error(`no tap choice for: ${input.label}`);
            }
            picks.push({ input, choice, value });
          }
          screenEntry(info, `tapped ${picks.length} answers`, isPost ? "The prompts were solved from the words on screen, then I tapped each answer." : "");
          for (const pick of picks) {
            await p.clickExpr(`document.querySelector('[data-test-choice="${pick.choice.q}"][data-value="${pick.choice.value}"]')`, `tap ${pick.input.q}`);
            await sleep(60);
          }
          await clickText(p, "Save my answers", "Save my answers");
          await p.waitFor("return !!document.querySelector('#test-saved');", "the saved test screen", 15000);
          if (!isPost) preTaken = true;
          continue;
        }
        const values = [];
        for (const input of info.inputs) {
          let value = "1";
          if (isPost) {
            value = solveTyped(input.label);
            if (!value) {
              hesitate(info, `No method on screen for “${input.label}”.`);
            }
          }
          values.push({ id: input.id, value });
        }
        typedCount += values.length;
        screenEntry(info, `typed ${values.filter((v) => v.value === "1").length} guesses` + (isPost ? ` and ${values.length} answers` : ""), isPost ? "The prompts were solved from the words on screen." : "I know nothing yet. I typed 1 in every box.");
        for (const item of values) {
          await p.typeInto(`document.getElementById(${JSON.stringify(item.id)})`, item.value, `answer ${item.id}`);
        }
        await clickText(p, "Save my answers", "Save my answers");
        await p.waitFor("return !!document.querySelector('#test-saved');", "the saved test screen", 15000);
        if (!isPost) preTaken = true;
        continue;
      }

      if (noTyping && !preTaken) {
        const startButton = info.buttons.find((b) => b.action === "skip-pre" && /Start learning/i.test(b.text) && !b.disabled);
        if (startButton) {
          if (screenCount === 1) {
            const startAt = info.buttons.indexOf(startButton);
            const preAt = info.buttons.findIndex((b) => /optional pre test/i.test(b.text));
            check(startAt >= 0 && (preAt < 0 || startAt < preAt), `${name}: Start learning is before the optional pre test`);
            check(/optional/i.test(info.text) && /do not need/i.test(info.text), `${name}: the pre test says it is optional and not needed`);
          }
          screenEntry(info, "pressed “Start learning”", "No typing and no skip: the first action opens the lesson.");
          await clickAction(p, "skip-pre");
          await sleep(180);
          continue;
        }
      }

      if (!preTaken && info.text.includes("Take the optional pre test")) {
        screenEntry(info, "pressed “Take the optional pre test”", "The lesson is still the first action; this test is optional.");
        await clickText(p, "Take the optional pre test", "Take the optional pre test");
        await p.waitFor("return !!document.querySelector('#evidence-form') || !!document.querySelector('#test-blocked');", "the pre test");
        continue;
      }

      const visible = (action, extra = "") => info.buttons.some((b) => b.action === action && !b.disabled && (!extra || b.next === extra));
      const has = (text) => info.buttons.some((b) => b.text.includes(text) && !b.disabled);

      // A control that has already been used reads as disabled; click the
      // forward control before the question's options so the agent never
      // re-answers a finished item.
      if (visible("slow-done")) {
        const line = info.history;
        screenEntry(info, "pressed “Back to the lesson”", line ? `The earlier try is still on screen: “${line}”.` : "");
        check(!!info.history, `${name}: the earlier try is still visible after the retry`);
        await clickAction(p, "slow-done");
        await sleep(150);
        continue;
      }
      if (visible("slow-try")) {
        screenEntry(info, "pressed “Try the same question again”", "");
        await clickAction(p, "slow-try");
        await p.waitFor("return !!document.querySelector('[data-action=\"choose\"]');", "the retry question");
        continue;
      }
      if (visible("slow-next")) {
        const isWatch = /Watch one/.test(info.text);
        if (isWatch) {
          check(/The right answer is/.test(info.text) && !!activePrompt && info.text.includes(activePrompt), `${name}: the slower route opens with the same question worked through`);
          screenEntry(info, "pressed “Next step”", "I watched one example first.");
        } else {
          check(info.slow, `${name}: the slower route shows one step per screen`);
          screenEntry(info, "pressed “Next step”", "");
        }
        await clickAction(p, "slow-next");
        await sleep(120);
        continue;
      }
      if (visible("slow-back")) {
        screenEntry(info, "pressed “Back a step”", "");
        await clickAction(p, "slow-back");
        await sleep(120);
        continue;
      }
      if (visible("slow-again")) {
        screenEntry(info, "pressed “Go through the steps again”", "The retry was not right. The app takes me back to the steps.");
        await clickAction(p, "slow-again");
        await sleep(120);
        continue;
      }
      if (visible("slow-start")) {
        screenEntry(info, "pressed “Go slower: show me”", "I have missed this skill twice. The page offers a slower way.");
        sawSlow = true;
        await clickAction(p, "slow-start");
        await p.waitFor("return (document.body.innerText || '').includes('Let\\'s do this together');", "the slower route");
        continue;
      }

      if (visible("next-question")) {
        screenEntry(info, "pressed “next question”", "");
        await clickAction(p, "next-question");
        await sleep(160);
        continue;
      }

        const gateEnabled = await p.evaluate("const b=document.querySelector('#gate-next'); return !!b && !b.disabled;");
      if (gateEnabled) {
        const picked = info.options.find((o) => o.disabled);
        screenEntry(info, "pressed the exit-check next button", picked ? "One answer is chosen." : "");
        await clickAction(p, "gate-next");
        await sleep(160);
        continue;
      }

      if (info.options.length && !info.options.every((o) => o.disabled)) {
                const prompt = await p.evaluate(`${HELPERS} return plain(document.querySelector('.question-prompt'));`);
        activePrompt = prompt;
        const live = info.options.filter((o) => !o.disabled);
        const qid = live[0].q;
        // The entry check is the only screen titled “Before we start”. A person
        // who knows nothing guesses here; the guess is deliberate and is shown
        // in the transcript, so the short repair is exercised honestly.
        const inEntry = /Before we start/i.test(info.text);
        const correct = solveChoice(prompt, live);
        let pick = correct;
        let guess = false;
        if (inEntry) {
          pick = live.find((o) => o !== correct) || live[0];
          guess = true;
        }
        // Persona 3 is the learner who does not get “read a fraction” twice.
        // The first two practice questions are that skill, and the wrong
        // choice is deliberate, so the slower route is exercised for real.
        const practice = /Question \d+ of 9/i.test(info.text) && /Your turn|Nine questions/i.test(info.text);
        if (failTwice && wrongsLeft > 0 && practice) {
          pick = live.find((o) => o !== correct) || live[0];
          guess = true;
          wrongsLeft--;
        }
        if (!pick) {
          hesitate(info, `No method on screen for the prompt “${prompt}”.`);
          await writeTranscript();
          throw new Error(`no on-screen method for: ${prompt}`);
        }
        const what = `chose ${pick.text}${guess ? " (a guess)" : ""}`;
        screenEntry(info, what, "");
        if (guess) hesitate(info, "I do not know this yet. I pick one and see what happens.");
        await p.clickExpr(`document.querySelector('[data-action="choose"][data-q="${qid}"][data-option="${pick.opt}"]')`, `${qid} option ${pick.opt}`);
        await sleep(200);
        continue;
      }

      if (visible("next", "repair") || has("Go to the short repair")) {
        const label = has("Go to the short repair") ? "Go to the short repair" : "Continue";
        screenEntry(info, `pressed “${label}”`, "The entry check did not pass. The page sends me to a short repair.");
        await clickAction(p, "go", '[data-next="repair"]').catch(() => clickText(p, "Go to the short repair"));
        await p.waitFor("return /repair/i.test((document.querySelector('#step-title') || {}).textContent || '');", "the short repair");
        continue;
      }

      if (visible("retry-check")) {
        screenEntry(info, "pressed “Try the check again”", "");
        await clickAction(p, "retry-check");
        await sleep(160);
        continue;
      }
      if (visible("retry-gate")) {
        screenEntry(info, "pressed “Try the exit check again”", "");
        await clickAction(p, "retry-gate");
        await sleep(160);
        continue;
      }

      if (await p.evaluate("return !!document.querySelector('#guided-input');")) {
        const value = solveGuided(info.text);
        if (!value) {
          hesitate(info, "I could not find the number for the guided box from the working on screen.");
          await writeTranscript();
          throw new Error("no on-screen method for the guided step");
        }
        await contrastAudit(p, `${name} guided step`);
        if (noTyping) {
          const choice = info.guidedChoices.find((c) => c.value === value);
          if (!choice) {
            hesitate(info, `The answer ${value} is not one of the tap choices in the guided step.`);
            await writeTranscript();
            throw new Error(`no guided tap choice for ${value}`);
          }
          screenEntry(info, `tapped ${value} in the guided choices`, "I used the conversion shown above the choices.");
          await p.clickExpr(`document.querySelector('[data-action="guided-choice"][data-value="${value}"]')`, "the guided choice");
        } else {
          typedCount++;
          screenEntry(info, `typed ${value} in the guided box`, "I used the conversion shown above the box.");
          await p.typeInto(`document.getElementById("guided-input")`, value, "the guided input");
        }
        await clickAction(p, "guided-check");
        await sleep(180);
        continue;
      }

      if (has("Take the 9-question post test") || has("Post test saved")) {
        screenEntry(info, "pressed the post test", "The exit check passed. The post test is the next step.");
        await clickText(p, "Take the 9-question post test", "the post test");
        await p.waitFor("return !!document.querySelector('#evidence-form') || !!document.querySelector('#test-saved') || !!document.querySelector('#test-blocked');", "the post test", 15000);
        continue;
      }

      if (visible("idea-next")) {
        screenEntry(info, "pressed “Next idea”", "One idea at a time: I read this one, then asked for the next.");
        await clickAction(p, "idea-next");
        await sleep(160);
        continue;
      }

      if (visible("next")) {
        const label = info.buttons.find((b) => b.action === "next" && !b.disabled).text;
        screenEntry(info, `pressed “${label}”`, "");
        await clickAction(p, "next");
        await sleep(180);
        continue;
      }

      if (!lastStep && !info.text) {
        throw new Error("empty screen");
      }
      lastStep = info.text;
      // A screen with no action and no completion is a dead end. Name what it
      // said so the next run does not have to guess which one.
      await writeTranscript();
      throw new Error(`no next action on screen: “${info.text.slice(0, 300)}”`);
    }

    // The fallback must be visible, not silent: load the lesson once with no
    // speech engine at all. The page has to say so and point to another tool.
    if (weakReading && lessonUrl) {
      const injection = await send("Page.addScriptToEvaluateOnNewDocument", {
        source: `Object.defineProperty(window, "speechSynthesis", { configurable: true, get: function () { return undefined; } });\nObject.defineProperty(window, "SpeechSynthesisUtterance", { configurable: true, value: undefined });`,
      });
      await p.goto(lessonUrl, async () => { await setNetworkOffline(send, true); });
      await p.waitFor("return !!document.querySelector('#step-title');", "the lesson without a speech engine");
      const noSpeech = await readScreen(p);
      screenEntry(noSpeech, "looked for Read aloud without a speech engine", "The page says it cannot read aloud and points to Bigger text.");
      check(/cannot read aloud/i.test(noSpeech.status), `${name}: without speech, the page says so and offers help (“${noSpeech.status.slice(0, 80)}”)`);
      await send("Page.removeScriptToEvaluateOnNewDocument", { identifier: injection.identifier });
    }

    check(finished, `${name}: reached the post test and its saved result`);
    if (noTyping) check(typedCount === 0, `${name}: did no typing at all (${typedCount} typed answers)`);
    check(pageErrors.length === 0, `${name}: no uncaught page exception${pageErrors.length ? ` (${pageErrors[0]})` : ""}`);
    check(netRequests.length === 0, `${name}: no network request${netRequests.length ? ` (${netRequests[0]})` : ""}`);
    if (failTwice) {
      check(sawSlow, `${name}: the slower route was offered and used after two misses`);
    }

    // One screen per persona is kept as review evidence in the design folder.
    fs.mkdirSync(SHOTS, { recursive: true });
    const shot = await send("Page.captureScreenshot", { format: "png", fromSurface: true });
    const shotName = `school-blind-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.png`;
    fs.writeFileSync(path.join(SHOTS, shotName), Buffer.from(shot.data, "base64"));
    console.log(`   screenshot: ${path.join(SHOTS, shotName)}`);
  } finally {
    try { await close(); } catch (error) { /* already closed */ }
  }
}

// A failed walk still leaves evidence. Write what was seen before exiting.
process.on("unhandledRejection", (error) => {
  try { writeTranscript(); } catch (ignored) { /* best effort */ }
  console.error(`\n✗ FAIL: ${error && error.message ? error.message : error}`);
  process.exit(1);
});

section("persona 1: a learner who knows nothing");
await runPersona({
  name: "Persona 1 · knows nothing",
  role: "No class, no learner, no saved answer, network off. Takes the optional pre test, guesses the entry check, uses the short repair, then learns the lesson.",
  profile: "/tmp/openmind-blind-learner-1",
});

section("persona 2: weak reading");
await runPersona({
  name: "Persona 2 · weak reading",
  role: "The same start, with Bigger text, Easy reading and Read aloud. The settings must survive a reload.",
  profile: "/tmp/openmind-blind-learner-2",
  weakReading: true,
});

section("persona 3: fails twice, sent slower");
await runPersona({
  name: "Persona 3 · fails twice",
  role: "Fails the same skill twice in practice. Takes the slower route: one worked example, one sentence at a time, the same question again, with the earlier try still visible.",
  profile: "/tmp/openmind-blind-learner-3",
  failTwice: true,
});

section("persona 4: reads the page literally, no typing, no skip");
await runPersona({
  name: "Persona 4 · literal, no typing",
  role: "Reads the first screen literally: no typing at all, and no click on anything that says skip. The lesson comes before the optional pre test; the first entry check places the learner; the guided answer and the post test are tapped.",
  profile: "/tmp/openmind-blind-learner-4",
  noTyping: true,
});

section("layout at six widths");
{
  const chrome = await launchChrome({ width: 320, height: 900, userDataDir: "/tmp/openmind-blind-widths", keepProfile: true });
  try {
    const p = pageFor(chrome.send);
    await setNetworkOffline(chrome.send, true);
    await p.goto(pathToFileURL(path.join(OUT, "school/lesson.html")).href + "?lesson=fractions/lesson.json", async () => {
      await setNetworkOffline(chrome.send, true);
    });
    await p.waitFor("return !!document.querySelector('#step-title');", "the lesson at 320");
    for (const width of [320, 375, 430, 768, 1024, 1440]) {
      await chrome.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
      await sleep(180);
      const info = await readScreen(p);
      check(info.overflow.doc <= info.overflow.view + 1, `lesson ${width}px: no sideways scroll (${info.overflow.doc} vs ${info.overflow.view})`);
      check(info.outside.length === 0, `lesson ${width}px: nothing outside the viewport${info.outside.length ? ` (${info.outside.join(", ")})` : ""}`);
      const shot = await chrome.send("Page.captureScreenshot", { format: "png", fromSurface: true });
      fs.writeFileSync(path.join(SHOTS, `school-blind-width-${width}.png`), Buffer.from(shot.data, "base64"));
    }
    await p.goto(pathToFileURL(path.join(OUT, "school/evidence/test.html")).href + "?lesson=fractions-foundation&phase=pre", async () => {
      await setNetworkOffline(chrome.send, true);
    });
    await p.waitFor("return !!document.querySelector('#evidence-form');", "the pre test at 320");
    for (const width of [320, 375, 430, 768, 1024, 1440]) {
      await chrome.send("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: width < 800 });
      await sleep(180);
      const info = await readScreen(p);
      check(info.overflow.doc <= info.overflow.view + 1, `pre test ${width}px: no sideways scroll (${info.overflow.doc} vs ${info.overflow.view})`);
      check(info.outside.length === 0, `pre test ${width}px: nothing outside the viewport${info.outside.length ? ` (${info.outside.join(", ")})` : ""}`);
      const shot = await chrome.send("Page.captureScreenshot", { format: "png", fromSurface: true });
      fs.writeFileSync(path.join(SHOTS, `school-blind-test-width-${width}.png`), Buffer.from(shot.data, "base64"));
    }
    await contrastAudit(p, "pre test form at 1440");
  } finally {
    await chrome.close();
  }
}

writeTranscript();
section("result");
console.log(`\n${passed} passed, ${failed} failed, ${hesitationCount} hesitation${hesitationCount === 1 ? "" : "s"} written to the transcript.`);
console.log("This is a scripted learner, not a person, and it is not a learning-gain claim.");
if (failed) process.exitCode = 1;
