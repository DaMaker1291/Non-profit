#!/usr/bin/env node
// Merge targeted re-audit entries into the 14 group audit files.
// The group files keep their original order; a targeted entry replaces the
// stale entry for the same concept, so coverage stays exactly 136.
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const AUDIT = path.join(ROOT, "reports", "teachability", "audit");
const PARTS = path.join(AUDIT, "parts");
const groupsFile = JSON.parse(
  fs.readFileSync(path.join(ROOT, "reports", "teachability", "groups.json"), "utf8"),
);
const groups = groupsFile.groups ?? groupsFile;

const groupOf = new Map();
for (const group of groups) {
  for (const lesson of group.lessons ?? []) groupOf.set(lesson.conceptId, group.id ?? group.group);
}

const parts = new Map();
const partFiles = fs
  .readdirSync(PARTS)
  .filter((f) => f.endsWith(".json"))
  .sort((a, b) => Number(a.includes("-final")) - Number(b.includes("-final")) || a.localeCompare(b));
for (const file of partFiles) {
  const data = JSON.parse(fs.readFileSync(path.join(PARTS, file), "utf8"));
  const entries = data.parts ?? data.lessons ?? [];
  for (const entry of entries) {
    if (!entry.conceptId) throw new Error(`${file}: entry without conceptId`);
    // Later files are the fresher review; a targeted part may supersede an
    // earlier grouped part for the same concept.
    parts.set(entry.conceptId, entry);
  }
}

let replaced = 0;
let added = 0;
for (const group of groups) {
  const groupId = group.id ?? group.group;
  const file = path.join(AUDIT, `${groupId}.json`);
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const seen = new Set();
  data.lessons = (data.lessons ?? []).map((lesson) => {
    seen.add(lesson.conceptId);
    if (!parts.has(lesson.conceptId)) return lesson;
    replaced += 1;
    return parts.get(lesson.conceptId);
  });
  for (const [conceptId, entry] of parts) {
    if (groupOf.get(conceptId) !== groupId || seen.has(conceptId)) continue;
    data.lessons.push(entry);
    added += 1;
  }
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
}

const all = [];
for (const group of groups) {
  const groupId = group.id ?? group.group;
  const data = JSON.parse(fs.readFileSync(path.join(AUDIT, `${groupId}.json`), "utf8"));
  for (const lesson of data.lessons) all.push({ ...lesson, auditFile: `${groupId}.json` });
}
const unique = new Set(all.map((l) => l.conceptId));
if (all.length !== 136 || unique.size !== 136) {
  console.error(`Coverage failure: ${all.length} entries, ${unique.size} unique`);
  process.exit(1);
}
console.log(`Merged ${parts.size} targeted audits (${replaced} replaced, ${added} added)`);
console.log(`Coverage: ${all.length} entries, ${unique.size} unique concepts`);
