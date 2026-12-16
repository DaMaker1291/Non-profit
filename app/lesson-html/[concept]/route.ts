import type { NextRequest } from "next/server";
import { buildLessonHtml } from "@/lib/lesson-html";
import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { swahiliLessonFor } from "@/lib/lessons/authored/sw";
import { frenchLessonFor } from "@/lib/lessons/authored/fr";
import { portugueseLessonFor } from "@/lib/lessons/authored/pt";
import { spanishLessonFor } from "@/lib/lessons/authored/es";
import { arabicLessonFor } from "@/lib/lessons/authored/ar";
import { hindiLessonFor } from "@/lib/lessons/authored/hi";
import { bengaliLessonFor } from "@/lib/lessons/authored/bn";
import { hausaLessonFor } from "@/lib/lessons/authored/ha";
import { amharicLessonFor } from "@/lib/lessons/authored/am";
import { indonesianLessonFor } from "@/lib/lessons/authored/id";
import { vietnameseLessonFor } from "@/lib/lessons/authored/vi";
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
  const requestedLang = (req.nextUrl.searchParams.get("lang") ?? "").trim().toLowerCase();
  const swahili = found && requestedLang === "sw" ? swahiliLessonFor(found.id) : null;
  const french = found && requestedLang === "fr" ? frenchLessonFor(found.id) : null;
  const portuguese = found && requestedLang === "pt" ? portugueseLessonFor(found.id) : null;
  const spanish = found && requestedLang === "es" ? spanishLessonFor(found.id) : null;
  const arabic = found && requestedLang === "ar" ? arabicLessonFor(found.id) : null;
  const hindi = found && requestedLang === "hi" ? hindiLessonFor(found.id) : null;
  const bengali = found && requestedLang === "bn" ? bengaliLessonFor(found.id) : null;
  const hausa = found && requestedLang === "ha" ? hausaLessonFor(found.id) : null;
  const amharic = found && requestedLang === "am" ? amharicLessonFor(found.id) : null;
  const indonesian = found && requestedLang === "id" ? indonesianLessonFor(found.id) : null;
  const vietnamese = found && requestedLang === "vi" ? vietnameseLessonFor(found.id) : null;
  const lesson = vietnamese ?? indonesian ?? amharic ?? hausa ?? arabic ?? hindi ?? bengali ?? spanish ?? portuguese ?? french ?? swahili ?? english;
  if (!found || !lesson || !hasPublicLesson(found.id)) return notFound();
  const language = vietnamese ? "vi" : indonesian ? "id" : amharic ? "am" : hausa ? "ha" : arabic ? "ar" : hindi ? "hi" : bengali ? "bn" : spanish ? "es" : portuguese ? "pt" : french ? "fr" : swahili ? "sw" : "en";

  let raw: string;
  try {
    const res = await fetchRawLessonPage(req.nextUrl.origin, found.id, language === "en" ? undefined : language);
    if (!res.ok) return notFound();
    raw = await res.text();
  } catch {
    return notFound();
  }

  const html = buildLessonHtml(raw, lesson, {
    language,
    hasSwahili: Boolean(found && swahiliLessonFor(found.id)),
    hasFrench: Boolean(found && frenchLessonFor(found.id)),
    hasPortuguese: Boolean(found && portugueseLessonFor(found.id)),
    hasSpanish: Boolean(found && spanishLessonFor(found.id)),
    hasArabic: Boolean(found && arabicLessonFor(found.id)),
    hasHindi: Boolean(found && hindiLessonFor(found.id)),
    hasBengali: Boolean(found && bengaliLessonFor(found.id)),
    hasHausa: Boolean(found && hausaLessonFor(found.id)),
    hasAmharic: Boolean(found && amharicLessonFor(found.id)),
    hasIndonesian: Boolean(found && indonesianLessonFor(found.id)),
    hasVietnamese: Boolean(found && vietnameseLessonFor(found.id)),
  });
  return new Response(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
