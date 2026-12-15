import { NextResponse } from "next/server";
import { getConcept } from "@/lib/genome";
import { frenchLessonFor } from "@/lib/lessons/authored/fr";

// THE FRENCH LESSON, FETCHED AFTER FIRST PAINT.
//
// The English page and the English client bundle do not carry the 24 French
// lessons. `/learn` asks for one only when the learner's teaching language is
// French, and the public plain page asks for the French document only when the
// language menu is set to French. This route is the one place that serves the
// draft lesson object.
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ concept: string }> }) {
  const { concept } = await params;
  const found = getConcept(concept);
  const lesson = found ? frenchLessonFor(found.id) : null;
  if (!found || !lesson) {
    return NextResponse.json({ error: "no French lesson" }, { status: 404 });
  }
  return NextResponse.json(
    {
      lesson,
      draft: true,
      notice:
        "Le français est une version provisoire en attente de vérification par un enseignant francophone natif.",
    },
    { headers: { "cache-control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400" } },
  );
}
