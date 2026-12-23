// Regenerate or check lib/lesson-audio-coverage.ts against public/audio.
//
//   node scripts/lesson-audio-coverage.mjs --write   write the roster
//   node scripts/lesson-audio-coverage.mjs --check   fail if it is stale
//
// A lesson is listed for a language only when its own start.m4a exists:
// public/audio/<lang>/<subject>/<concept>/start.m4a (English lives at
// public/audio/<subject>/<concept>/start.m4a). The public lesson page uses the
// roster to hide the recorded-audio player for translations whose audio has
// not been rendered yet, instead of showing a player that cannot load.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const AUDIO_ROOT = join(ROOT, "public", "audio");
const TARGET = join(ROOT, "lib", "lesson-audio-coverage.ts");

function walk(dir, map) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(p, map);
    } else if (entry.name === "start.m4a") {
      const rel = relative(AUDIO_ROOT, p).split(sep);
      let lang;
      let subject;
      let concept;
      if (rel.length === 4) [lang, subject, concept] = rel;
      else if (rel.length === 3) [lang, subject, concept] = ["en", rel[0], rel[1]];
      else continue;
      (map[lang] ??= []).push(`${subject}/${concept}`);
    }
  }
}

function render() {
  const map = {};
  walk(AUDIO_ROOT, map);
  const out = {};
  for (const lang of Object.keys(map).sort()) out[lang] = [...new Set(map[lang])].sort();
  const lines = [];
  lines.push("// GENERATED FILE — do not edit by hand. Regenerate with:");
  lines.push("//   node scripts/lesson-audio-coverage.mjs --write");
  lines.push("//");
  lines.push("// A lesson can show recorded audio only when its own files exist for its");
  lines.push("// subject, concept and language. `hasRecordedAudio(language)` alone is not");
  lines.push("// enough: a new translation of a lesson whose audio has not been rendered yet");
  lines.push("// has no files, and a player pointing at them would fail in front of the");
  lines.push("// learner. This roster is read from public/audio/<lang>/<subject>/<concept>/start.m4a");
  lines.push("// (English is public/audio/<subject>/<concept>/start.m4a).");
  lines.push("");
  lines.push("export const RECORDED_AUDIO_LESSONS: Readonly<Record<string, readonly string[]>> = {");
  for (const lang of Object.keys(out)) {
    lines.push(`  ${lang}: [`);
    for (let i = 0; i < out[lang].length; i += 4) {
      lines.push("    " + out[lang].slice(i, i + 4).map((x) => JSON.stringify(x)).join(", ") + ",");
    }
    lines.push("  ],");
  }
  lines.push("};");
  lines.push("");
  lines.push("const RECORDED_AUDIO_SETS: ReadonlyMap<string, ReadonlySet<string>> = new Map(");
  lines.push("  Object.entries(RECORDED_AUDIO_LESSONS).map(([lang, lessons]) => [lang, new Set(lessons)] as const),");
  lines.push(");");
  lines.push("");
  lines.push("/** Does this exact lesson have its own recorded frames in this language? */");
  lines.push("export function hasRecordedLessonAudio(subject: string, conceptId: string, language = \"en\"): boolean {");
  lines.push("  return RECORDED_AUDIO_SETS.get(language)?.has(`${subject}/${conceptId}`) ?? false;");
  lines.push("}");
  lines.push("");
  return lines.join("\n");
}

const args = new Set(process.argv.slice(2));
const content = render();
if (args.has("--write")) {
  writeFileSync(TARGET, content);
  const counts = [...content.matchAll(/^  (\w+): \[/gm)].length;
  console.log(`wrote ${relative(ROOT, TARGET)} (${counts} languages)`);
} else if (args.has("--check")) {
  const current = existsSync(TARGET) ? readFileSync(TARGET, "utf8") : "";
  if (current !== content) {
    console.error("lesson-audio-coverage.ts is stale; run node scripts/lesson-audio-coverage.mjs --write");
    process.exit(1);
  }
  console.log("lesson-audio-coverage.ts matches public/audio");
} else {
  console.log("usage: node scripts/lesson-audio-coverage.mjs --write | --check");
  process.exitCode = 1;
}
