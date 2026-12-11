import { LessonResourceSet } from "@/components/lesson-resource-set";

/**
 * THE INTERACTIVE LESSON'S SECOND DOOR, RENDERED ON THE SERVER.
 *
 * The lesson itself is a client component: it holds the answer state, the
 * marked practice and the learner's local record. The resource set is not
 * interactive, and importing it into that client component would ship the whole
 * catalogue (the whole composed resource table, and the genome it joins) to every
 * learner's browser. This layout is a server component, so the table stays on the server
 * and the page receives only the HTML for the one concept it is showing.
 *
 * It sits AFTER the lesson rather than over it: the authored teaching is still
 * the main route, and this is the second explanation a learner reaches for when
 * the first one did not land.
 */
export default async function LearnConceptLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ subject: string; concept: string }>;
}) {
  const { concept } = await params;
  return (
    <main>
      {children}
      <div className="page-shell" style={{ maxWidth: 900, paddingTop: 0 }}>
        <LessonResourceSet conceptId={concept} surface="learn" />
      </div>
    </main>
  );
}
