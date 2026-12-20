// ─────────────────────────────────────────────────────────────────────────────
// THE PLAIN-HTML PUPIL WORKSHEET.
//
// The Next page for /print/<subject>/<concept> ships the whole app shell with
// the worksheet: about 328 KiB, including 16 script files and a 28.5 KiB
// stylesheet, for a document that is already server-rendered. A learner on a 2G
// connection should not download a React runtime to print a worksheet.
//
// This module keeps the SAME worksheet component and the SAME stylesheet rules
// as the Next page, but returns one self-contained HTML document:
//   · no framework scripts, no RSC payload, no app shell;
//   · inline CSS limited to what the worksheet, toolbar and figures use;
//   · one tiny inline handler for the Print button;
//   · reading and printing need no JavaScript at all.
// ─────────────────────────────────────────────────────────────────────────────
import { renderToStaticMarkup } from "react-dom/server.edge";
import { WorksheetSheet } from "@/components/print-sheet";
import type { PrintWorksheet } from "@/lib/lesson-print";
import { PRINT_LABELS_EN, type PrintLabels } from "@/lib/print-labels";
import { PRINT_CSS } from "@/lib/print-css";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildWorksheetHtml({
  sheet,
  subject,
  concept,
  title,
  lang = "en",
  dir = "ltr",
  labels = PRINT_LABELS_EN,
  subjectName,
}: {
  sheet: PrintWorksheet;
  subject: string;
  concept: string;
  title: string;
  lang?: string;
  dir?: "ltr" | "rtl";
  labels?: PrintLabels;
  subjectName?: string;
}): string {
  const base = `/print/${encodeURIComponent(subject)}/${encodeURIComponent(concept)}`;
  const L = labels;
  const langQuery = lang !== "en" ? `?lang=${encodeURIComponent(lang)}` : "";
  const pageTitle = lang !== "en" ? `${title} — ${L.kicker}` : `${title} — printable worksheet · OpenMind`;
  const description = `A printable pupil worksheet for ${title}, with space to show working. The teacher answer key is separate and generated from the same lesson.`;
  const sheetHtml = renderToStaticMarkup(
    <WorksheetSheet sheet={sheet} keyHref={`${base}/key${langQuery}`} labels={labels} subjectName={subjectName} />,
  );
  return `<!doctype html><html lang="${escapeHtml(lang)}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(pageTitle)}</title><meta name="description" content="${escapeHtml(description)}"><link rel="icon" href="/icon.svg" type="image/svg+xml"><style>${PRINT_CSS}</style></head><body><main class="print-page page-shell"><div class="print-toolbar print-hide"><a class="btn ghost" href="/learn/${encodeURIComponent(subject)}/${encodeURIComponent(concept)}${langQuery}">${escapeHtml(L.backLabel)}</a><button type="button" class="btn secondary print-hide" onclick="window.print()">${escapeHtml(L.printLabel)}</button><a class="btn secondary" href="${base}/guide${langQuery}">${escapeHtml(L.teacherGuideLabel)}</a><a class="btn secondary" href="${base}/key${langQuery}">${escapeHtml(L.teacherAnswerKeyLabel)}</a><a class="btn ghost" href="/teach/${encodeURIComponent(subject)}/${encodeURIComponent(concept)}${langQuery}">${escapeHtml(L.teacherLedLabel)}</a></div>${sheetHtml}</main></body></html>`;
}
