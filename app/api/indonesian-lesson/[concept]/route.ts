import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { indonesianLessonFor } from "@/lib/lessons/authored/id";

// THE INDONESIAN LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Indonesian
// lessons. `/learn` asks for one only when the learner's teaching language is
// Indonesian, and the public plain page asks for the Indonesian document only when the
// language menu is set to Indonesian. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? indonesianLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Indonesian lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice: "Pelajaran bahasa Indonesia ini adalah draf mesin; belum ada guru penutur asli bahasa Indonesia yang meninjaunya.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
