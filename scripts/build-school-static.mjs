#!/usr/bin/env node
// Build the school as a plain static folder. No server, no framework and no
// build step for the school. The output can go on a static host or a USB stick.
//
//   node scripts/build-school-static.mjs
//
// Output: dist/school-static/
//   index.html          opens ./school/
//   school/             the whole school, including content and icons
//
// The source pages fetch lessons.json and lesson.json. A browser blocks those
// fetches on file://, so the built copy also gets two small data scripts. The
// source pages use them only when they exist. That keeps the source path small
// and lets the built copy open from a USB stick with the network off.
import fs from "node:fs";
import path from "node:path";

const SOURCE = "public/school";
const OUT = "dist/school-static";
const SCHOOL = path.join(OUT, "school");

function read(file) { return fs.readFileSync(file, "utf8"); }
function write(file, text) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyDir(src, dst);
    else fs.copyFileSync(src, dst);
  }
}
function injectBefore(file, marker, tag) {
  const text = read(file);
  if (!text.includes(marker)) throw new Error(`${file}: cannot find ${marker}`);
  if (text.includes(tag)) return;
  write(file, text.replace(marker, tag + "\n  " + marker));
}

const index = JSON.parse(read(path.join(SOURCE, "lessons.json")));
const lessons = {};
for (const entry of index.lessons || []) {
  const data = JSON.parse(read(path.join(SOURCE, entry.data)));
  lessons[entry.data] = data;
  lessons[path.basename(entry.data)] = data;
  // The direct fractions page asks for ./lesson.json. Only fractions may own
  // that key; the second lesson must not overwrite it.
  if (entry.data.startsWith("fractions/")) lessons["./lesson.json"] = data;
}

fs.rmSync(OUT, { recursive: true, force: true });
copyDir(SOURCE, SCHOOL);

// A top-level page that opens the school from file:// or any host.
write(path.join(OUT, "index.html"), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>OpenMind School</title>
  <meta http-equiv="refresh" content="0; url=./school/index.html">
  <link rel="canonical" href="./school/">
  <style>body{margin:0;padding:24px;font:16px/1.5 system-ui,sans-serif;background:#f6f8f6;color:#17201d}a{color:#126b68}</style>
</head>
<body>
  <p><a href="./school/index.html">Open OpenMind School</a></p>
</body>
</html>
`);

// Data scripts for file://. The source pages do not need them.
write(path.join(SCHOOL, "lessons.js"), "window.OpenMindSchoolIndex = " + JSON.stringify(index) + ";\n");
write(path.join(SCHOOL, "lesson-data.js"), "window.OpenMindLessonData = " + JSON.stringify(lessons) + ";\n");

// The manifest must work under a subpath and from a USB stick.
const manifestPath = path.join(SCHOOL, "manifest.webmanifest");
const manifest = JSON.parse(read(manifestPath));
manifest.id = "./";
manifest.start_url = "./";
manifest.scope = "./";
write(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

// Load the local data before the page scripts. These tags are only in the
// built copy; the source keeps its one fetch path.
injectBefore(path.join(SCHOOL, "index.html"), '<script src="./school.js" defer></script>', '<script src="./lessons.js" defer></script>');
injectBefore(path.join(SCHOOL, "lesson.html"), '<script src="./lesson.js" defer></script>', '<script src="./lesson-data.js" defer></script>');
injectBefore(path.join(SCHOOL, "fractions/index.html"), '<script src="../lesson.js" defer></script>', '<script src="../lesson-data.js" defer></script>');
injectBefore(path.join(SCHOOL, "placement.html"), '<script src="./placement.js" defer></script>', '<script src="./lessons.js" defer></script>\n  <script src="./lesson-data.js" defer></script>');

const files = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else files.push(full);
  }
})(OUT);
const bytes = files.reduce((sum, file) => sum + fs.statSync(file).size, 0);
console.log(`built ${OUT}`);
console.log(`${files.length} files, ${(bytes / 1024).toFixed(1)} KiB raw`);
console.log("open: dist/school-static/index.html");
