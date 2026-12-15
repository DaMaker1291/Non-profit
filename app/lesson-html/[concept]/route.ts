import type { NextRequest } from "next/server";
import { buildLessonHtml } from "@/lib/lesson-html";
import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { swahiliLessonFor } from "@/lib/lessons/authored/sw";
import { hasPublicLesson } from "@/lib/public-lessons";
import { fetchRawLessonPage } from "@/lib/server/lesson-raw";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function notFound(): Response {
  return new Response(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lesson not found — OpenMind</title></head><body><main><h1>Lesson not found</h1><p><a href="/concepts">All free lessons</a></p></main></body></html>',
    { status: 404, headers: { "content-type": "text/html; charset=utf-8" } },
  );
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const english = found ? authoredLessonFor(found.id) : null;
  const requestedSwahili = req.nextUrl.searchParams.get("lang") === "sw";
  const swahili = found && requestedSwahili ? swahiliLessonFor(found.id) : null;
  const lesson = swahili ?? english;
  if (!found || !lesson || !hasPublicLesson(found.id)) return notFound();

  let raw: string;
  try {
    const res = await fetchRawLessonPage(req.nextUrl.origin, found.id, swahili ? "sw" : undefined);
    if (!res.ok) return notFound();
    raw = await res.text();
  } catch {
    return notFound();
  }

  const html = buildLessonHtml(raw, lesson, {
    language: swahili ? "sw" : "en",
    hasSwahili: Boolean(found && swahiliLessonFor(found.id)),
  });
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
