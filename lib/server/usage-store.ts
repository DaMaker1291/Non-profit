// ─────────────────────────────────────────────────────────────────────────────
// WHERE THE LESSON-OPEN COUNT LIVES.
//
// The project already has a durable Postgres store on the live deployment
// (`DATABASE_URL`, lib/server/pg.ts) and `pg` is already a dependency, so this
// adds a TABLE, not a service: `usage_events`. It is separate from every learner
// table on purpose — a count must not become part of a record.
//
// No `DATABASE_URL`: a local checkout may keep the same rows in
// `$OPENMIND_DATA_DIR/usage-events.jsonl`. That file is for development and
// tests only. On a host that replaces its filesystem it is not durable, so the
// dashboard says storage is not set up rather than pretending.
//
// Nothing here throws at the caller: a count is never worth a broken lesson.
// ─────────────────────────────────────────────────────────────────────────────
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { databaseConfigured, pgQuery } from "./pg";
// The one module that decides where the store lives. A second resolution of
// the directory is how a deployment gets pointed at two of them.
import { DATA_DIR } from "./store";
import type { UsageEvent } from "../usage";

export interface UsageStats {
  readonly total: number;
  readonly subjects: { subject: string; opens: number }[];
  readonly lessons: { subject: string; conceptId: string; opens: number }[];
  /** UTC days, newest first, exactly 30 rows. Zero days are real days. */
  readonly days: { day: string; opens: number }[];
}

export interface UsageReport {
  readonly configured: boolean;
  readonly store: "postgres" | "file" | "none";
  readonly error: string | null;
  readonly stats: UsageStats | null;
}

const TABLE = "usage_events";

let schema: Promise<void> | null = null;

/** One table, one index, created on first use. Idempotent, so a cold serverless
 *  instance can run it without a migration step. */
function ensureSchema(): Promise<void> {
  if (!schema) {
    schema = (async () => {
      await pgQuery(
        `create table if not exists ${TABLE} (
           id bigserial primary key,
           session_id text not null,
           subject text not null,
           concept_id text not null,
           lang text not null,
           opened_at timestamptz not null default now(),
           opened_day date not null default ((now() at time zone 'utc')::date),
           unique (session_id, concept_id)
         )`,
      );
      await pgQuery(`create index if not exists ${TABLE}_opened_day_idx on ${TABLE} (opened_day)`);
    })().catch((error) => {
      schema = null;
      throw error;
    });
  }
  return schema;
}

function filePath(): string {
  return join(DATA_DIR, "usage-events.jsonl");
}

/** Postgres is the durable store; the store's own directory is the local one.
 *  There is no third answer to "where do the rows go". */
export function usageConfigured(env: NodeJS.ProcessEnv = process.env): boolean {
  return databaseConfigured(env) || Boolean(DATA_DIR);
}

interface FileRow extends UsageEvent {
  readonly openedAt: string;
}

function readFileRows(): FileRow[] {
  const path = filePath();
  if (!existsSync(path)) return [];
  const rows: FileRow[] = [];
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (!line.trim()) continue;
    try {
      const parsed = JSON.parse(line) as Partial<FileRow>;
      if (
        typeof parsed.sessionId === "string" &&
        typeof parsed.subject === "string" &&
        typeof parsed.conceptId === "string" &&
        typeof parsed.lang === "string" &&
        typeof parsed.openedAt === "string"
      ) {
        rows.push(parsed as FileRow);
      }
    } catch {
      // One torn line is not the end of the count.
    }
  }
  return rows;
}

/** Record one open. The unique key makes a refresh in the same tab a no-op. */
export async function recordUsage(event: UsageEvent): Promise<{ stored: boolean }> {
  if (databaseConfigured()) {
    try {
      await ensureSchema();
      await pgQuery(
        `insert into ${TABLE} (session_id, subject, concept_id, lang)
         values ($1, $2, $3, $4)
         on conflict (session_id, concept_id) do nothing`,
        [event.sessionId, event.subject, event.conceptId, event.lang],
      );
      return { stored: true };
    } catch {
      return { stored: false };
    }
  }
  const path = filePath();
  try {
    // The same unique key the Postgres table declares: a refreshed tab is not a
    // second open, and the local count must not disagree with production.
    const already = readFileRows().some(
      (row) => row.sessionId === event.sessionId && row.conceptId === event.conceptId,
    );
    if (already) return { stored: true };
    mkdirSync(dirname(path), { recursive: true });
    appendFileSync(path, `${JSON.stringify({ ...event, openedAt: new Date().toISOString() })}\n`, "utf8");
    return { stored: true };
  } catch {
    return { stored: false };
  }
}

function emptyStats(): UsageStats {
  return { total: 0, subjects: [], lessons: [], days: [] };
}

function lastThirtyDays(counts: Map<string, number>, today: string): { day: string; opens: number }[] {
  const days: { day: string; opens: number }[] = [];
  const end = new Date(`${today}T00:00:00.000Z`);
  for (let i = 0; i < 30; i += 1) {
    const d = new Date(end);
    d.setUTCDate(end.getUTCDate() - i);
    const day = d.toISOString().slice(0, 10);
    days.push({ day, opens: counts.get(day) ?? 0 });
  }
  return days;
}

function statsFromRows(rows: { subject: string; conceptId: string; day: string }[]): UsageStats {
  const bySubject = new Map<string, number>();
  const byLesson = new Map<string, number>();
  const byDay = new Map<string, number>();
  for (const row of rows) {
    bySubject.set(row.subject, (bySubject.get(row.subject) ?? 0) + 1);
    const key = `${row.subject}\u0000${row.conceptId}`;
    byLesson.set(key, (byLesson.get(key) ?? 0) + 1);
    byDay.set(row.day, (byDay.get(row.day) ?? 0) + 1);
  }
  return {
    total: rows.length,
    subjects: [...bySubject].map(([subject, opens]) => ({ subject, opens })).sort((a, b) => b.opens - a.opens),
    lessons: [...byLesson]
      .map(([key, opens]) => {
        const [subject, conceptId] = key.split("\u0000");
        return { subject, conceptId, opens };
      })
      .sort((a, b) => b.opens - a.opens || a.conceptId.localeCompare(b.conceptId))
      .slice(0, 50),
    days: lastThirtyDays(byDay, new Date().toISOString().slice(0, 10)),
  };
}

export async function usageReport(env: NodeJS.ProcessEnv = process.env): Promise<UsageReport> {
  if (!usageConfigured(env)) {
    return { configured: false, store: "none", error: null, stats: null };
  }
  if (databaseConfigured(env)) {
    try {
      await ensureSchema();
      const total = await pgQuery<{ n: string }>(`select count(*)::text as n from ${TABLE}`);
      const subjects = await pgQuery<{ subject: string; n: string }>(
        `select subject, count(*)::text as n from ${TABLE} group by subject order by count(*) desc`,
      );
      const lessons = await pgQuery<{ subject: string; concept_id: string; n: string }>(
        `select subject, concept_id, count(*)::text as n
           from ${TABLE}
          group by subject, concept_id
          order by count(*) desc, concept_id asc
          limit 50`,
      );
      const days = await pgQuery<{ day: string; n: string }>(
        `select opened_day::text as day, count(*)::text as n
           from ${TABLE}
          where opened_day >= current_date - 29
          group by opened_day`,
      );
      return {
        configured: true,
        store: "postgres",
        error: null,
        stats: {
          total: Number(total[0]?.n ?? 0),
          subjects: subjects.map((row) => ({ subject: row.subject, opens: Number(row.n) })),
          lessons: lessons.map((row) => ({ subject: row.subject, conceptId: row.concept_id, opens: Number(row.n) })),
          days: lastThirtyDays(new Map(days.map((row) => [row.day, Number(row.n)])), new Date().toISOString().slice(0, 10)),
        },
      };
    } catch (error) {
      return {
        configured: true,
        store: "postgres",
        error: String((error as Error)?.message ?? error).slice(0, 200),
        stats: null,
      };
    }
  }
  try {
    const rows = readFileRows();
    const seen = new Set<string>();
    const unique = rows.filter((row) => {
      const key = `${row.sessionId}\u0000${row.conceptId}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    return {
      configured: true,
      store: "file",
      error: null,
      stats: statsFromRows(unique.map((row) => ({
        subject: row.subject,
        conceptId: row.conceptId,
        day: row.openedAt.slice(0, 10),
      }))),
    };
  } catch (error) {
    return {
      configured: true,
      store: "file",
      error: String((error as Error)?.message ?? error).slice(0, 200),
      stats: emptyStats(),
    };
  }
}
