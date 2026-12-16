import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { bengaliLessonFor } from "@/lib/lessons/authored/bn";

// THE BENGALI LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Bengali
// lessons. `/learn` asks for one only when the learner's teaching language is
// Bengali, and the public plain page asks for the Bengali document only when the
// language menu is set to Bengali. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? bengaliLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Bengali lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice: "বাংলা একটি খসড়া; একজন মাতৃভাষী বাংলা শিক্ষক এখনও এটি যাচাই করেননি।",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
