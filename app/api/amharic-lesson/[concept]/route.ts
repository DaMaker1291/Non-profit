import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { amharicLessonFor } from "@/lib/lessons/authored/am";

// THE AMHARIC LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Amharic
// lessons. `/learn` asks for one only when the learner's teaching language is
// Amharic, and the public plain page asks for the Amharic document only when the
// language menu is set to Amharic. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? amharicLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Amharic lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice: "ይህ የአማርኛ ትምህርት ረቂቅ ነው፤ አማርኛ ተናጋሪ መምህር እስካሁን አልገመገመውም።",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
