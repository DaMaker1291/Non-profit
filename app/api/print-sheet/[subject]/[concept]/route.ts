import { getConcept } from "@/lib/genome";
import { worksheetFor } from "@/lib/lesson-print";
import { buildWorksheetHtml } from "@/lib/print-html";
import { resolvePrintLesson } from "@/lib/print-locale";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function notFound(): Response {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Worksheet not found — OpenMind</title></head><body><main><h1>Worksheet not found</h1><p><a href="/print">Printable worksheets</a></p></main></body></html>',
    { status: 404, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ subject: string; concept: string }> },
): Promise<Response> {
  const { subject, concept } = await params;
  const requestedLang = new URL(req.url).searchParams.get("lang");
  const resolved = resolvePrintLesson(concept, requestedLang);
  const meta = getConcept(concept);
  if (!resolved.lesson || resolved.lesson.subject !== subject) return notFound();

  const sheet = worksheetFor(resolved.lesson, resolved.title);
  const html = buildWorksheetHtml({
    sheet,
    subject,
    concept,
    title: resolved.title,
    lang: resolved.language,
    dir: resolved.dir,
    labels: resolved.labels,
    subjectName: resolved.translated ? resolved.subjectName : undefined,
  });
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
