// ─────────────────────────────────────────────────────────────────────────────
// THE OWNER'S COUNT. A private page, not a product surface.
//
// The path is random because it is not linked from anywhere; the secret is the
// actual lock. `OPENMIND_USAGE_SECRET` is read on the server and compared in
// constant time. An unset secret is a setup message, a wrong key is a 404, and
// a missing store is a setup message too — never an empty table that looks like
// "nobody uses the site".
//
// Plain tables, no chart library: four questions, four answers, readable on a
// 360 px phone. The count holds no learner identity to show even if asked.
// ─────────────────────────────────────────────────────────────────────────────
import { createHash, timingSafeEqual } from "node:crypto";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getConcept } from "@/lib/genome";
import { usageReport, type UsageStats } from "@/lib/server/usage-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lesson opens · OpenMind",
  robots: { index: false, follow: false, nocache: true },
};

const SUBJECT_LABEL: Record<string, string> = {
  maths: "Maths",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  computing: "Computing",
};

/** Hash both sides first: timingSafeEqual needs equal lengths, and hashing also
 *  keeps the comparison independent of how long the configured secret is. */
function secretMatches(provided: string | undefined, secret: string): boolean {
  if (!provided) return false;
  const a = createHash("sha256").update(provided).digest();
  const b = createHash("sha256").update(secret).digest();
  return timingSafeEqual(a, b);
}

function Setup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="container" style={{ maxWidth: 720, marginInline: "auto", padding: "40px 16px" }}>
      <p className="eyebrow">Owner</p>
      <h1 style={{ marginTop: 4 }}>Lesson opens</h1>
      <section className="card" style={{ marginTop: 18 }}>
        <p style={{ margin: 0, fontWeight: 650 }}>{title}</p>
        <div className="small muted" style={{ marginTop: 8 }}>{children}</div>
      </section>
    </main>
  );
}

function Table({
  caption,
  head,
  rows,
  empty,
}: {
  caption: string;
  head: readonly string[];
  rows: readonly (readonly (string | number)[])[];
  empty: string;
}) {
  return (
    <div className="tbl-wrap">
      <table className="tbl">
        <caption className="small muted" style={{ textAlign: "start", padding: "0 0 6px" }}>{caption}</caption>
        <thead>
          <tr>
            {head.map((label, index) => (
              <th key={label} scope="col" className={index === head.length - 1 ? "num" : undefined}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={head.length} className="small muted">{empty}</td></tr>
          ) : rows.map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={cellIndex === row.length - 1 ? "num" : undefined}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Dashboard({ stats, store, keyValue }: { stats: UsageStats; store: string; keyValue: string }) {
  return (
    <main className="container" style={{ maxWidth: 760, marginInline: "auto", padding: "32px 16px 48px" }}>
      <p className="eyebrow">Owner · private</p>
      <h1 style={{ margin: "4px 0 6px" }}>Lesson opens</h1>
      <p className="small muted" style={{ margin: "0 0 12px" }}>
        Cookieless. One count per tab per lesson. No IP address, name, email or user agent is stored.
        Store: {store}. Times are UTC.
      </p>
      <p style={{ margin: "0 0 18px" }}>
        <a className="btn ghost small" href={`?key=${encodeURIComponent(keyValue)}`}>Refresh</a>
      </p>

      <section className="card" style={{ marginBottom: 16 }}>
        <p className="eyebrow" style={{ margin: 0 }}>All time</p>
        <p className="subject-count" style={{ margin: "4px 0 0" }}>{stats.total.toLocaleString("en-GB")}</p>
        <p className="small muted" style={{ margin: 0 }}>lesson opens</p>
      </section>

      <section className="card" style={{ marginBottom: 16 }}>
        <h2 className="audio-title" style={{ fontSize: 18, marginTop: 0 }}>Opens per subject</h2>
        <Table
          caption="Every recorded open, grouped by subject"
          head={["Subject", "Opens"]}
          rows={stats.subjects.map((row) => [SUBJECT_LABEL[row.subject] ?? row.subject, row.opens])}
          empty="No opens recorded yet."
        />
      </section>

      <section className="card" style={{ marginBottom: 16 }}>
        <h2 className="audio-title" style={{ fontSize: 18, marginTop: 0 }}>Top 50 lessons</h2>
        <Table
          caption="The most opened lessons, all time"
          head={["Lesson", "Subject", "Opens"]}
          rows={stats.lessons.map((row) => [
            getConcept(row.conceptId)?.title ?? row.conceptId,
            SUBJECT_LABEL[row.subject] ?? row.subject,
            row.opens,
          ])}
          empty="No opens recorded yet."
        />
      </section>

      <section className="card">
        <h2 className="audio-title" style={{ fontSize: 18, marginTop: 0 }}>Last 30 days</h2>
        <Table
          caption="Opens per UTC day, newest first"
          head={["Day", "Opens"]}
          rows={stats.days.map((row) => [row.day, row.opens])}
          empty="No days to show."
        />
      </section>
    </main>
  );
}

export default async function UsageDashboard({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const secret = (process.env.OPENMIND_USAGE_SECRET ?? "").trim();
  if (!secret) {
    return (
      <Setup title="Stats are not set up yet.">
        Add <code>OPENMIND_USAGE_SECRET</code> in the deployment&apos;s environment variables, then
        open this page again with <code>?key=…</code>. The counter stays off until a store is
        configured as well.
      </Setup>
    );
  }

  const params = await searchParams;
  const provided = typeof params.key === "string" ? params.key : undefined;
  if (!secretMatches(provided, secret)) notFound();

  const report = await usageReport();
  if (!report.configured) {
    return (
      <Setup title="Stats storage is not set up yet.">
        Add <code>DATABASE_URL</code> (the project&apos;s existing Postgres connection) in the
        deployment&apos;s environment variables. The site keeps working without it; lesson opens are
        simply not stored.
      </Setup>
    );
  }
  if (!report.stats || report.error) {
    return (
      <Setup title="Stats could not be read.">
        The store is configured but did not answer. The site is unaffected. Detail: {report.error ?? "no data"}.
      </Setup>
    );
  }
  return <Dashboard stats={report.stats} store={report.store} keyValue={provided ?? ""} />;
}
