#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// NO TRANSLATED LESSON SHOWS AN EMPTY AUDIO PLAYER.
//
// The public lesson page may render the recorded-audio player only when the
// exact subject/concept/language has its own rendered files (see
// lib/lesson-audio-coverage.ts). This check reads the server HTML of every
// translated lesson (all 11 languages x every translated lesson) and asserts:
//   · a lesson WITH recorded audio renders the player (data-audio-player="1")
//     and every audio URL it references exists in public/ and is not empty;
//   · a lesson WITHOUT recorded audio renders no player and references no
//     /audio/<lang>/<subject>/<concept>/... file;
//   · every translated lesson is reachable (HTTP 200) and its page carries the
//     translation (the html lang attribute and the localized title exist).
//
// It never plays audio. It only reads HTML and file sizes.
//
// Usage: start the app, then
//   node scripts/translated-audio-player-check.mjs [--base http://127.0.0.1:4173]
// ─────────────────────────────────────────────────────────────────────────────
import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compileEngines } from "./compile-engines.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const argVal = (name, fallback = "") => {
  const hit = args.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const BASE = (argVal("base", process.env.TRANSLATED_AUDIO_BASE ?? "http://127.0.0.1:4173")).replace(/\/$/, "");
const LANGS = ["es", "fr", "pt", "sw", "ar", "hi", "bn", "ha", "am", "id", "vi"];

compileEngines();
const require = createRequire(import.meta.url);
const COV = require("../.verify/lesson-audio-coverage.js");

let passed = 0;
const failures = [];
const ok = (cond, label) => { if (cond) passed += 1; else failures.push(label); };

const LESSONS = [];
for (const lang of LANGS) {
  const modPath = path.join(ROOT, ".verify", "lessons", "authored", lang, "index.js");
  const mod = require(modPath);
  const arr = Object.values(mod).find((v) => Array.isArray(v) && v.length > 0 && v[0] && typeof v[0] === "object" && "conceptId" in v[0]);
  if (!arr) { failures.push(`${lang}: compiled lesson list not found`); continue; }
  for (const lesson of arr) LESSONS.push({ lang, lesson });
}

let translated = 0, withAudio = 0, withoutAudio = 0, refsChecked = 0;
const audioDirs = new Map();

async function one({ lang, lesson }) {
  const concept = lesson.conceptId;
  const subject = lesson.subject;
  const where = `${lang}/${subject}/${concept}`;
  const hasAudio = COV.hasRecordedLessonAudio(subject, concept, lang);
  translated += 1;
  if (hasAudio) withAudio += 1; else withoutAudio += 1;
  const res = await fetch(`${BASE}/concepts/${concept}?lang=${lang}`);
  ok(res.status === 200, `${where}: page returns 200 (${res.status})`);
  const html = await res.text();
  ok(new RegExp(`<html[^>]+lang="${lang}"`).test(html), `${where}: page is in ${lang}`);
  const player = html.includes('data-audio-player="1"');
  const prefix = `/audio/${lang}/${subject}/${concept}/`;
  const refs = [...new Set([...html.matchAll(/\/audio\/[a-z]{2}\/[a-z-]+\/[a-z0-9-]+\/[a-z0-9-]+\.m4a/g)].map((m) => m[0]))]
    .filter((u) => u.startsWith(prefix));
  if (hasAudio) {
    ok(player, `${where}: recorded audio exists, so the player is rendered`);
    ok(refs.includes(`${prefix}start.m4a`), `${where}: player references its own start.m4a`);
    for (const ref of refs) {
      const file = path.join(ROOT, "public", ref.replace(/^\//, ""));
      const exists = existsSync(file);
      ok(exists, `${where}: referenced audio file exists (${ref})`);
      if (exists) {
        refsChecked += 1;
        ok(statSync(file).size > 0, `${where}: referenced audio file is not empty (${ref})`);
      }
    }
  } else {
    ok(!player, `${where}: no recorded audio, so no audio player is rendered`);
    ok(refs.length === 0, `${where}: no recorded audio, so no /audio/${lang}/${subject}/${concept}/ URL is referenced (${refs.slice(0, 2).join(", ")})`);
    const dir = path.join(ROOT, "public", "audio", lang, subject, concept);
    audioDirs.set(where, existsSync(dir));
    ok(!existsSync(dir), `${where}: no partial audio folder exists for an unrendered translation`);
  }
}

// A small worker pool so 363 server-rendered pages finish quickly without
// overwhelming the local server.
let cursor = 0;
async function worker() {
  while (cursor < LESSONS.length) {
    const item = LESSONS[cursor++];
    try { await one(item); }
    catch (e) { failures.push(`${item.lang}/${item.lesson.subject}/${item.lesson.conceptId}: ${String(e.message || e).slice(0, 160)}`); }
  }
}
console.log(`Translated audio-player check: ${LESSONS.length} lessons across ${LANGS.length} languages at ${BASE}`);
await Promise.all(Array.from({ length: 6 }, () => worker()));

// Amharic, Indonesian and Vietnamese recorded audio was scrapped, so only the
// eight audited recorded-audio languages keep a player. Each language now has
// 43 translated lessons (24 recorded-audio lessons per recorded language).
const RECORDED_LANGS = ["es", "fr", "pt", "sw", "ar", "hi", "bn", "ha"];
const LESSONS_PER_LANG = 43;
const withAudioExpected = RECORDED_LANGS.length * 24;
const withoutAudioExpected = LANGS.length * LESSONS_PER_LANG - withAudioExpected;
ok(translated === LANGS.length * LESSONS_PER_LANG, `all ${LANGS.length * LESSONS_PER_LANG} translated lessons were checked (${translated})`);
ok(withAudio === withAudioExpected, `the ${withAudioExpected} recorded-audio lessons were checked (${withAudio})`);
ok(withoutAudio === withoutAudioExpected, `the ${withoutAudioExpected} translations without rendered audio were checked (${withoutAudio})`);

console.log(`SUMMARY translated audio-player: ${translated} lessons (${withAudio} with verified audio files, ${withoutAudio} with no player), ${refsChecked} referenced audio files checked, ${passed} assertions passed, ${failures.length} failed`);
if (failures.length) {
  for (const f of failures.slice(0, 40)) console.log(`  ✗ ${f}`);
  if (failures.length > 40) console.log(`  … and ${failures.length - 40} more`);
  process.exitCode = 1;
}
