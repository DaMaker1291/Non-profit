// Plain-HTML builders for the printable index, subject index, subject pack,
// teacher guide and answer key. Each page keeps the same visible content and
// print styles as its app-router counterpart, without shipping the app shell.
import { renderToStaticMarkup } from "react-dom/server.edge";
import { WorksheetSheet, AnswerKeySheet } from "@/components/print-sheet";
import { TeacherGuideSheet } from "@/components/teacher-guide-sheet";
import { AUTHORED_LESSONS } from "@/lib/lessons/authored";
import type { AuthoredLesson } from "@/lib/lesson-contract";
import { getConcept } from "@/lib/genome";
import { SUBJECT_IDS } from "@/lib/subjects";
import { worksheetFor, answerKeyFor } from "@/lib/lesson-print";
import { teacherGuideFor } from "@/lib/teacher-guide";
import { lessonResourceSet } from "@/lib/resource-set";
import { PRINT_CSS } from "@/lib/print-css";
import type { AnswerKeyLabels, PrintLabels, TeacherGuideLabels } from "@/lib/print-labels";
import type { PrintLang } from "@/lib/print-chrome";
import { printPhrase } from "@/lib/print-phrases";

const SUBJECT_NAMES: Record<string, string> = {
  maths: "Mathematics",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  computing: "Computing",
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function documentHtml({
  title,
  description,
  robots,
  body,
  lang = "en",
  dir = "ltr",
}: {
  title: string;
  description?: string;
  robots?: string;
  body: string;
  lang?: string;
  dir?: "ltr" | "rtl";
}): string {
  return `<!doctype html><html lang="${escapeHtml(lang)}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title>${description ? `<meta name="description" content="${escapeHtml(description)}">` : ""}${robots ? `<meta name="robots" content="${robots}">` : ""}<link rel="icon" href="/icon.svg" type="image/svg+xml"><style>${PRINT_CSS}</style></head><body>${body}</body></html>`;
}

function printButton(label: string): string {
  return `<button type="button" class="btn secondary print-hide" onclick="window.print()">${escapeHtml(label)}</button>`;
}

function lessonsFor(subject: string): (AuthoredLesson & { title: string })[] {
  return AUTHORED_LESSONS
    .filter((l) => l.subject === subject)
    .map((l) => ({ ...l, title: getConcept(l.conceptId)?.title ?? l.conceptId }))
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function buildPrintIndexHtml(): string {
  const bySubject = SUBJECT_IDS.map((id) => ({
    id,
    name: SUBJECT_NAMES[id] ?? id,
    lessons: lessonsFor(id),
  })).filter((s) => s.lessons.length > 0);
  const sections = bySubject
    .map(({ id, name, lessons }) => `<section style="margin-bottom:26px"><div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap"><h2 style="margin-bottom:6px">${escapeHtml(name)}</h2><div style="display:flex;gap:8px"><a class="btn secondary" href="/print/${id}">Subject index</a><a class="btn ghost" href="/print/${id}/all">Print all worksheets</a></div></div><ul class="lesson-list">${lessons
      .map((lesson) => `<li><a href="/print/${id}/${lesson.conceptId}">${escapeHtml(lesson.title)}</a><span class="small muted"> · <a href="/print/${id}/${lesson.conceptId}/key">teacher key</a> · <a href="/teach/${id}/${lesson.conceptId}">teacher-led</a></span></li>`)
      .join("")}</ul></section>`)
    .join("");

  const body = `<main class="page-shell" style="max-width:980px"><p class="eyebrow">Printable lessons</p><h1>Teach and assess without a device per pupil</h1><p class="lede" style="max-width:760px">Every authored lesson has a pupil worksheet and a separate teacher answer key generated from the same lesson definition. Worksheets print without answers. Keys require a teacher account.</p><p class="small muted" style="margin-top:0">Prefer a screen? Every lesson also <a href="/concepts">reads online in full</a>, with free practice beside it.</p><div class="card soft" style="margin-bottom:20px"><p style="margin:0"><strong>Using paper only:</strong> open a subject, then print the whole subject pack if you want a unit set. Each lesson starts on a new sheet.</p><p style="margin:8px 0 0"><strong>Using one teacher computer:</strong> open a lesson’s teacher-led mode for a projector run with class prompts and group tasks.</p></div>${sections}</main>`;

  return documentHtml({
    title: "Printable lessons and worksheets · OpenMind",
    description:
      "Print pupil worksheets and separate teacher answer keys for every authored lesson, generated from the same lesson definition.",
    body,
  });
}

export function buildPrintSubjectHtml(subject: string): string | null {
  if (!(SUBJECT_IDS as string[]).includes(subject)) return null;
  const lessons = lessonsFor(subject);
  if (lessons.length === 0) return null;
  const name = SUBJECT_NAMES[subject] ?? subject;

  const rows = lessons
    .map((lesson) => `<tr><td><strong>${escapeHtml(lesson.title)}</strong></td><td>${escapeHtml(lesson.version)}</td><td>${escapeHtml(lesson.declaredStatus.replace(/_/g, " "))}</td><td><a href="/print/${subject}/${lesson.conceptId}">worksheet</a> · <a href="/print/${subject}/${lesson.conceptId}/key">key</a> · <a href="/teach/${subject}/${lesson.conceptId}">teacher-led</a></td></tr>`)
    .join("");

  const body = `<main class="page-shell" style="max-width:940px"><div class="toolbar" style="margin-bottom:10px"><a class="btn ghost" href="/print">All subjects</a><a class="btn secondary" href="/print/${subject}/all">Print every worksheet</a>${printButton("Print this index")}</div><p class="eyebrow">Printable subject pack</p><h1>${escapeHtml(name)}</h1><p class="lede">${lessons.length} authored lessons. Each worksheet carries the explanation, worked examples, diagrams, practice, assessment, answer spaces and marking guidance link. Answers are only in the separate teacher key.</p><table class="print-table" style="margin-top:20px"><thead><tr><th>Lesson</th><th>Version</th><th>Review state</th><th>Sheets</th></tr></thead><tbody>${rows}</tbody></table><section class="card soft" style="margin-top:22px"><h2 style="margin-top:0">Using the pack without internet</h2><p>Open “Print every worksheet”, then print or save the whole set as one PDF while connected. The saved PDF needs no network in class. The teacher key is separate and must be saved separately.</p><p class="small muted">A worksheet never contains the answer key. A teacher key requires a teaching account.</p></section></main>`;

  return documentHtml({
    title: `${name} — printable worksheets · OpenMind`,
    description: `Printable pupil worksheets for ${name}, each lesson starting on a new sheet. Teacher answer keys are separate and require a teacher account.`,
    body,
  });
}

export function buildPrintAllHtml(subject: string): string | null {
  if (!(SUBJECT_IDS as string[]).includes(subject)) return null;
  const lessons = AUTHORED_LESSONS
    .filter((l) => l.subject === subject)
    .sort((a, b) => (getConcept(a.conceptId)?.title ?? a.conceptId).localeCompare(getConcept(b.conceptId)?.title ?? b.conceptId));
  if (lessons.length === 0) return null;
  const name = SUBJECT_NAMES[subject] ?? subject;

  const sheets = lessons
    .map((lesson, i) => {
      const title = getConcept(lesson.conceptId)?.title ?? lesson.conceptId;
      const html = renderToStaticMarkup(
        <WorksheetSheet sheet={worksheetFor(lesson, title)} keyHref={`/print/${subject}/${lesson.conceptId}/key`} />,
      );
      return `<div${i > 0 ? ' class="print-page-break"' : ""}>${html}</div>`;
    })
    .join("");

  const body = `<main class="print-page page-shell"><div class="print-toolbar print-hide"><a class="btn ghost" href="/print/${subject}">Back to ${escapeHtml(name)}</a>${printButton("Print / save all worksheets")}</div><p class="print-hide small muted" style="margin-bottom:16px">${lessons.length} worksheets follow. Printing this page creates a class set of pupil sheets with no answers. Teacher keys are on each lesson's separate key route.</p>${sheets}</main>`;

  return documentHtml({
    title: `${name} — all printable worksheets · OpenMind`,
    description: `Every ${name} pupil worksheet in one document, one lesson per sheet. Save it once and print the set without a device per pupil.`,
    body,
  });
}

export function buildAuthRequiredHtml(kind: "guide" | "key", lang?: PrintLang): string {
  const isGuide = kind === "guide";
  const tr = (key: string, en: string) => (lang ? printPhrase(lang, key) : en);
  const title = isGuide ? tr("titleGuide", "Teacher guide") : tr("titleKey", "Teacher answer key");
  const heading = isGuide ? tr("authGuideTitle", "Sign in as a teacher to open the lesson plan") : tr("authKeyTitle", "Sign in as a teacher to open the marking copy");
  const paragraph = isGuide
    ? tr("authGuideBody", "The pupil worksheet is available without an account. The teacher guide and the answer key are separate so neither is handed out with the worksheet.")
    : tr("authKeyBody", "The pupil worksheet is available without an account. The answer key is separate so it can be printed for marking without being handed out.");

  return documentHtml({
    title: `${title} · OpenMind`,
    robots: "noindex, nofollow",
    lang: lang ?? "en",
    dir: lang === "ar" ? "rtl" : "ltr",
    body: `<main class="page-shell" style="max-width:620px;padding:48px 20px"><p class="eyebrow">${title}</p><h1>${heading}</h1><p>${paragraph}</p><a class="btn primary" href="/teacher">${tr("goTeacher", "Go to the teacher console")}</a></main>`,
  });
}

export function buildTeacherGuideHtml({
  lesson,
  title,
  subject,
  concept,
  context,
  lang = "en",
  dir = "ltr",
  labels,
  subjectName,
}: {
  lesson: AuthoredLesson;
  title: string;
  subject: string;
  concept: string;
  context?: string;
  lang?: string;
  dir?: "ltr" | "rtl";
  labels: TeacherGuideLabels;
  subjectName?: string;
}): string {
  const guide = teacherGuideFor(lesson, title, context, lang !== "en" ? (lang as PrintLang) : undefined);
  const resources = lessonResourceSet(concept);
  const sheet = renderToStaticMarkup(
    <TeacherGuideSheet guide={guide} resources={resources ?? undefined} labels={labels} subjectName={subjectName} />,
  );
  const base = `/print/${encodeURIComponent(subject)}/${encodeURIComponent(concept)}`;
  const langQuery = lang !== "en" ? `?lang=${encodeURIComponent(lang)}` : "";
  const teachQuery = `context=${encodeURIComponent(guide.context.id)}${lang !== "en" ? `&lang=${encodeURIComponent(lang)}` : ""}`;
  const body = `<main class="print-page page-shell"><div class="print-toolbar print-hide"><a class="btn ghost" href="${base}${langQuery}">${escapeHtml(labels.openWorksheetLabel)}</a><a class="btn ghost" href="${base}/key${langQuery}">${escapeHtml(labels.openKeyLabel)}</a><a class="btn ghost" href="/teach/${encodeURIComponent(subject)}/${encodeURIComponent(concept)}?${teachQuery}">${escapeHtml(labels.teacherLedLabel)}</a>${printButton(labels.printGuideLabel)}</div>${sheet}</main>`;
  return documentHtml({
    title: `${title} — ${lang !== "en" ? printPhrase(lang as PrintLang, "titleGuide") : "teacher guide"} · OpenMind`,
    robots: "noindex, nofollow",
    body,
    lang,
    dir,
  });
}

export function buildAnswerKeyHtml({
  lesson,
  title,
  subject,
  concept,
  lang = "en",
  dir = "ltr",
  labels,
}: {
  lesson: AuthoredLesson;
  title: string;
  subject: string;
  concept: string;
  lang?: string;
  dir?: "ltr" | "rtl";
  labels: AnswerKeyLabels;
}): string {
  const key = answerKeyFor(lesson, title, lang !== "en" ? (lang as PrintLang) : undefined);
  const sheet = renderToStaticMarkup(<AnswerKeySheet answerKey={key} labels={labels} />);
  const base = `/print/${encodeURIComponent(subject)}/${encodeURIComponent(concept)}`;
  const langQuery = lang !== "en" ? `?lang=${encodeURIComponent(lang)}` : "";
  const body = `<main class="print-page page-shell"><div class="print-toolbar print-hide"><a class="btn ghost" href="${base}${langQuery}">${escapeHtml(labels.openWorksheetLabel)}</a><a class="btn ghost" href="${base}/guide${langQuery}">${escapeHtml(labels.openGuideLabel)}</a>${printButton(labels.printKeyLabel)}</div>${sheet}</main>`;
  return documentHtml({
    title: `${title} — ${lang !== "en" ? printPhrase(lang as PrintLang, "titleKey") : "teacher answer key"} · OpenMind`,
    robots: "noindex, nofollow",
    body,
    lang,
    dir,
  });
}

export function buildPrintNotFoundHtml(): string {
  return documentHtml({
    title: "Page not found — OpenMind",
    body: '<main class="page-shell" style="max-width:620px;padding:48px 20px"><p class="eyebrow">Printable lessons</p><h1>Page not found</h1><p><a href="/print">Printable worksheets</a></p></main>',
  });
}
