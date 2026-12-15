import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { spanishLessonFor } from "@/lib/lessons/authored/es";

// THE SPANISH LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Spanish
// lessons. `/learn` asks for one only when the learner's teaching language is
// Spanish, and the public plain page asks for the Spanish document only when
// the language menu is set to Spanish. This route is the one place that serves
// the draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? spanishLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Spanish lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice:
        "El español es una versión provisional que espera la revisión de un profesor nativo de español.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
