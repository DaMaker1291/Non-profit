// A SHORT, HONEST PAGE FOR A TEACHER OR YOUTH WORKER.
//
// The reader is deciding whether to put one lesson in front of a class, so the
// page answers only that: what a lesson is, what the product does, what it does
// not do yet, and the smallest useful trial. Every limitation is stated on the
// page rather than left for the reader to discover. Run-in bold labels and short
// sentences keep it to one phone screen; five headed sections did not fit.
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
    <main className="container narrow" style={{ paddingTop: 20, paddingBottom: 20 }}>
      <p className="eyebrow" style={{ margin: 0 }}>For a teacher or youth worker</p>
      <h1 style={{ margin: "2px 0 0", fontSize: 28 }}>Try one lesson with one class</h1>
      <p className="small" style={{ margin: "6px 0 0" }}>
        Free, open-source lessons for five subjects on a low-cost phone.
      </p>

      <p className="small" style={{ margin: "12px 0 0" }}>
        <strong>A lesson.</strong> One idea, short spoken frames with words on screen, a worked
        example and a marked check. About 20 minutes.
      </p>
      <p className="small" style={{ margin: "6px 0 0" }}>
        <strong>It does.</strong> Marks answers, gives the next idea, works offline once saved.
      </p>
      <p className="small" style={{ margin: "6px 0 0" }}>
        <strong>Not yet.</strong> No teacher review, no class trial, no evidence results improve.
        Full lesson text exists in English and 11 other languages; those machine-draft lessons awaiting a
        native-speaking teacher have not been reviewed by any teacher. Recorded lesson audio exists
        in English and in 8 of those languages; Amharic, Indonesian and Vietnamese read on screen
        only. The interface is in 15 languages. The voice is synthetic. Diagram labelling checks
        exact names and is not marked.
      </p>
      <p className="small" style={{ margin: "6px 0 0" }}>
        <strong>Check it.</strong> The <Link href="/catalogue">honest catalogue</Link> lists every
        lesson page, all 92 exam mappings, every language draft and what is not proven.
      </p>
      <p className="small" style={{ margin: "6px 0 0" }}>
        <strong>Test it.</strong> Set up a free profile, then pick one subject and one lesson. Ask one
        question before; teach it; ask it again.
      </p>
      <p className="small" style={{ margin: "6px 0 0" }}>
        <strong>Class test pack.</strong> A printable pre-test and post-test of the same 10 questions on
        fractions, decimals, percentages, negatives and ratio, with a mark scheme and a one-page
        teacher sheet. The test is ready and not yet run anywhere. Not yet tested with a class.
      </p>
      <p style={{ margin: "10px 0 0" }}>
        <Link className="btn secondary" href="/class-test">Open the class test pack →</Link>
      </p>

      <p style={{ marginTop: 12 }}>
        <Link className="btn" href="/concepts">Choose a lesson →</Link>
      </p>
    </main>
  );
}
