// THE FIRST SOUND IS SERVER HTML.
//
// The lesson page is a client component: until its profile and ledger arrive it
// renders a loading screen, so a phone on a slow connection can wait a long time
// before the app's own player exists. This layout is rendered on the server and
// puts ONE native audio control for frame one above that page. A learner taps it
// and hears the lesson while the rest is still arriving; the full player below
// carries the frame-by-frame teaching, printed words and progress.
import type { ReactNode } from "react";
import QuickListen from "@/components/quick-listen";
import LessonDownload from "@/components/lesson-download";
import { LessonResourceSet } from "@/components/lesson-resource-set";
import { getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { planFor } from "@/lib/lesson-plans";
import { isAudioSubject } from "@/lib/lesson-audio-config";
import { audioFigureFor, audioFramesFor } from "@/lib/lesson-audio-frames";

export default async function ConceptLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ subject: string; concept: string }>;
}) {
  const { subject, concept } = await params;
  const known = getConcept(concept);
  const authored = known && known.subject === subject && isAudioSubject(known.subject)
    ? authoredLessonFor(concept)
    : null;
  const figure = authored ? audioFigureFor(authored, planFor(concept)?.figure ?? null) : null;
  const first = authored && figure ? audioFramesFor(authored, figure)[0]?.audio : undefined;
  return (
    <>
      {/* One 50 KB file, asked for at the first byte of HTML rather than after
          the bundle. React hoists this into <head>. */}
      {first ? <link rel="preload" as="audio" href={first} type="audio/mp4" fetchPriority="high" /> : null}
      {first ? (
        <div className="container" style={{ paddingTop: 18 }}>
          <QuickListen src={first} />
        </div>
      ) : null}
      <div className="container" style={{ paddingTop: first ? 0 : 18 }}>
        <LessonDownload subject={subject} conceptId={concept} title={known?.title ?? concept} />
      </div>
      {children}
      <div className="page-shell" style={{ maxWidth: 900, paddingTop: 0 }}>
        <LessonResourceSet conceptId={concept} surface="learn" />
      </div>
    </>
  );
}
