import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { hausaLessonFor } from "@/lib/lessons/authored/ha";

// THE HAUSA LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Hausa
// lessons. `/learn` asks for one only when the learner's teaching language is
// Hausa, and the public plain page asks for the Hausa document only when the
// language menu is set to Hausa. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? hausaLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Hausa lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice: "Hausa rubutu ne na farko; wani malamin Hausa na asali bai duba shi ba tukuna.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
