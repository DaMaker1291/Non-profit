#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// BUILD THE PRINTABLE CLASS TEST PDF FROM THE /class-test PAGE.
//
// The PDF is made from the SAME page and the same lib/class-test.ts content that
// the public page renders, using Chrome's real print-to-PDF path. It is not a
// second hand-written document that could drift: re-run this script after any
// change to the questions, mark scheme, teacher sheet or print CSS.
//
// Run after `npm run build`:
//   node scripts/build-class-test-pdf.mjs
// Or point it at a server that is already running:
//   CLASS_TEST_BASE=http://127.0.0.1:4173 node scripts/build-class-test-pdf.mjs
//
// Output: public/class-test/class-test-pack.pdf (served at /class-test/class-test-pack.pdf)
// ─────────────────────────────────────────────────────────────────────────────
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { launchChrome, pageFor, sleep } from "./browser.mjs";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "class-test", "class-test-pack.pdf");
const envBase = process.env.CLASS_TEST_BASE;
let base = envBase;
let server = null;
let serverLog = "";

async function httpOk(url, timeoutMs) {
  const end = Date.now() + timeoutMs;
  while (Date.now() < end) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
      if (res.ok) return true;
    } catch { /* not up yet */ }
    await sleep(400);
  }
  return false;
}

try {
  if (!base) {
    if (!existsSync(path.join(ROOT, ".next"))) {
      throw new Error("No .next build found. Run `npm run build` first, or set CLASS_TEST_BASE.");
    }
    const port = Number(process.env.CLASS_TEST_PORT ?? 4193);
    base = `http://127.0.0.1:${port}`;
    const nextBin = path.join(ROOT, "node_modules", ".bin", "next");
    server = spawn(nextBin, ["start", "-H", "127.0.0.1", "-p", String(port)], {
      cwd: ROOT,
      env: { ...process.env, OPENMIND_ALLOW_EPHEMERAL_STORE: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    });
    server.stdout.on("data", (d) => { serverLog += d.toString(); });
    server.stderr.on("data", (d) => { serverLog += d.toString(); });
    server.on("error", (err) => { serverLog += `\nspawn error: ${err.message}`; });
    if (!(await httpOk(`${base}/class-test`, 60000))) {
      throw new Error(`The local server did not answer ${base}/class-test.\n${serverLog.slice(-1500)}`);
    }
  }

  const chrome = await launchChrome({ width: 1280, height: 900 });
  const send = chrome.send;
  const p = pageFor(send);
  try {
    await p.goto(`${base}/class-test`);
    await p.waitFor(
      `return !!document.querySelector("main.class-test-page") && !!document.querySelector("#pre-test") && !!document.querySelector("#post-test") && !!document.querySelector("#mark-scheme") && !!document.querySelector("#teacher-sheet") && !!document.querySelector("#email");`,
      "the class test pack",
      30000,
    );
    await p.evaluateAsync(`document.fonts.ready.then(() => true)`);
    await send("Emulation.setEmulatedMedia", { media: "print" });
    await sleep(300);
    const pdf = await send("Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: false,
      paperWidth: 8.27,
      paperHeight: 11.69,
      marginTop: 0.45,
      marginBottom: 0.45,
      marginLeft: 0.45,
      marginRight: 0.45,
      displayHeaderFooter: false,
    });
    const bytes = Buffer.from(pdf.data, "base64");
    if (!bytes.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
      throw new Error("Chrome did not return a PDF.");
    }
    mkdirSync(path.dirname(OUT), { recursive: true });
    writeFileSync(OUT, bytes);
    const pages = (bytes.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;
    console.log(`Wrote ${path.relative(ROOT, OUT)}: ${bytes.length} bytes, ${pages} page(s).`);
  } finally {
    await send("Emulation.setEmulatedMedia", { media: "screen" }).catch(() => {});
    await chrome.close();
  }
} finally {
  if (server) {
    server.kill("SIGTERM");
    await sleep(300);
  }
}
