// A SHORT, HONEST PAGE FOR A TEACHER OR YOUTH WORKER.
//
// The reader is deciding whether to put one lesson in front of a class, so the
// page answers only that: what a lesson is, what the product does, what it does
// not do yet, and the smallest useful trial. Every limitation is stated on the
// page rather than left for the reader to discover. It is deliberately short
// enough to read on one phone screen.
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Try one lesson with one class",
  description:
    "A short guide for a teacher or youth worker: what an OpenMind lesson is, what it does not do yet, and the smallest useful trial with a class.",
  path: "/for-teachers",
});

export default function ForTeachers() {
  return (
    <main className="container narrow" style={{ paddingTop: 22, paddingBottom: 28 }}>
      <p className="eyebrow" style={{ margin: 0 }}>For a teacher or youth worker</p>
      <h1 style={{ margin: "2px 0 0", fontSize: 30 }}>Try one lesson with one class</h1>
      <p className="small" style={{ margin: "6px 0 0" }}>
        Free, open-source lessons for five subjects, built for a low-cost phone.
      </p>

      <section style={{ marginTop: 12 }}>
        <h2 className="section" style={{ margin: 0 }}>A lesson</h2>
        <p className="small" style={{ margin: "2px 0 0" }}>
          One idea, short spoken frames with the words on screen, a worked example and a short marked
          check. About 20 minutes.
        </p>
      </section>

      <section style={{ marginTop: 12 }}>
        <h2 className="section" style={{ margin: 0 }}>What it does</h2>
        <p className="small" style={{ margin: "2px 0 0" }}>
          Marks answers, shows the next idea, and works without a signal once a subject is saved.
        </p>
      </section>

      <section style={{ marginTop: 12 }}>
        <h2 className="section" style={{ margin: 0 }}>What it does not do yet</h2>
        <p className="small" style={{ margin: "2px 0 0" }}>
          No teacher has reviewed a lesson. No class has tried it. There is no evidence yet that
          results improve. Lessons and audio are English only; the interface is in 15 languages. The
          voice is computer-generated. The diagram labelling activity is exact-match practice, not a
          marked test.
        </p>
      </section>

      <section style={{ marginTop: 12 }}>
        <h2 className="section" style={{ margin: 0 }}>Test it</h2>
        <p className="small" style={{ margin: "2px 0 0" }}>
          Pick one subject and one lesson. Ask one question before it. Teach it, then ask the same
          question again.
        </p>
      </section>

      <p style={{ marginTop: 14 }}>
        <Link className="btn" href="/concepts">Choose a lesson →</Link>
      </p>
    </main>
  );
}
