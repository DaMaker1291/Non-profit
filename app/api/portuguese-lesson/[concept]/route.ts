import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { portugueseLessonFor } from "@/lib/lessons/authored/pt";

// THE PORTUGUESE LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 Portuguese
// lessons. `/learn` asks for one only when the learner's teaching language is
// Portuguese, and the public plain page asks for the Portuguese document only
// when the language menu is set to Portuguese. This route is the one place that
// serves the draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? portugueseLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no Portuguese lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice:
        "O português é uma versão provisória que aguarda a revisão de um professor nativo de português.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
