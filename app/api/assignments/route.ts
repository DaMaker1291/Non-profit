import "@/lib/i18n"; // server: register every language dictionary
import { NextResponse } from "next/server";
// The class a piece of work is set on lives on the CONFIGURED backend; only the id
// mint is a pure helper. On Postgres the file store held no classes at all, so this
// route answered "no such class" for a class it had just created.
import { activeStorage } from "@/lib/server/storage-file";
import { newId } from "@/lib/server/store";
import type { ClassRoster } from "@/lib/types";
import { authorizeLearner } from "@/lib/server/capability";
import { canAdminister, teacherOfClass, teachingAccountOf } from "@/lib/server/authority";
import { storeWriteRefusal } from "@/lib/server/write-refusal";
import { handleOf, isClassAdministrator, isMemberOf, isTeacherOf } from "@/lib/server/class-membership";
import { resolveMembers } from "@/lib/server/class-view";
import { assignmentVisible, assignableConcepts, curriculumConcepts, deriveAssignmentProgress, monitorFor } from "@/lib/server/assignment-view";
import { readEvidence } from "@/lib/server/evidence";
import { SUBJECT_IDS } from "@/lib/subjects";
import { classCourseFor } from "@/lib/specifications";
import type {
  Assignment,
  AssignmentMemberProgress,
  AssignmentMonitor,
  SubjectId,
} from "@/lib/types";

/** A learner's ledger, named once. `readEvidence` reads through the storage port
 *  and is therefore ASYNCHRONOUS, so `ReturnType<typeof readEvidence>` alone
 *  would name a Promise and this map would hold the wrong thing. */
type LedgerEvents = Awaited<ReturnType<typeof readEvidence>>;

// ── SET WORK, AND READ WHAT IT PRODUCED ─────────────────────────────────────
//
// The one door for teacher assignments. Two questions, and they are different:
//
//   "is this person IN the class?"      → they may read their OWN work.
//   "is this person THE TEACHER?"       → they may set work, remove it, and
//                                          read what every member produced.
//
// A class carries every member's measured work, so the second question is the
// only one that licenses a monitor. Both rules live in lib/server/class-
// membership so this door and the roster door cannot answer them differently.
//
// A READ IS SCOPED, AND THAT IS THE WHOLE DESIGN: a student receives exactly
// one row — their own — and a teacher receives the rows of the class they own.
// There is no "get the class's assignments" shape that hands everybody
// everybody else's progress, because that shape is the leak, not the feature.
//
// NOTHING HERE IS STORED AS A PROGRESS NUMBER. The assignment record itself is
// concepts + a deadline on the class (a real state transition); completion,
// accuracy, weaknesses and misconceptions are projections of each member's own
// evidence ledger over the window the assignment opened
// (lib/server/assignment-view). A stored counter would be a second copy of the
// record, and a second copy is the one that drifts.

const ASSIGNMENT_MAX_CONCEPTS = 12;
const DUE_MAX_MS = 400 * 24 * 60 * 60 * 1000;

/** What one student sees: their own row for a piece of work set for them. */
interface AssignedWork {
  assignment: Assignment;
  className: string;
  /** The curriculum the work was set from (the class's, as declared when the
   *  assignment was made) — what a surface needs to link the learner to the
   *  right concept page. */
  subject: SubjectId;
  mine: AssignmentMemberProgress;
}

/** GET /api/assignments?me=...&secret=... — a learner's work, scoped to them.
 *  `assigned` is their own rows for classes they are a member of; `monitor` is
 *  the per-member view for classes they OWN. The two are split by OWNERSHIP, and
 *  therefore by neither membership alone nor a role string: a teacher is not a
 *  member of their own class (its rows are learners; the creator is its owner),
 *  so a listing that began with "classes I am in" would leave a teacher's own
 *  class out of their work panel and out of the monitor. */
export async function GET(req: Request): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const auth = await authorizeLearner(searchParams.get("me"), searchParams.get("secret"));
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  const me = auth.state;
  // THE MONITOR IS A TEACHER'S INSTRUMENT AND A TEACHER'S ACCOUNT IS THE ONLY
  // THING THAT OPENS IT. A capability proves who is asking; it does not prove
  // what they may administer (the audit measured a learner's own secret reading
  // every member's evidence through this door's sibling checks).
  const teaching = await teachingAccountOf(req);

  // ── MINE = THE CLASSES I AM IN, PLUS THE CLASSES I ADMINISTER ────────
  //
  // ONE RULE, TWO DOORS. GET /api/classes already lists a teaching account's
  // classes whether or not that account's profile is on the roster (“a class is
  // a roster of learners; the teacher's own profile is not required in it”).
  // This door began with `filter(isMemberOf)`, which was invisible while the
  // creator was enrolled as their class's first student — and became a teacher
  // whose work panel offered no class to set work on the moment they weren't.
  // The administration check is the same `canAdminister` the write doors use, so
  // a listed class is one the server would accept work for.
  const administered = new Map<string, boolean>();
  const mineClasses: ClassRoster[] = [];
  for (const cls of await activeStorage().listClasses()) {
    const carries = isMemberOf(cls, me);
    const admin = await canAdminister(cls, teaching?.id ?? null);
    if (!carries && !admin) continue;
    mineClasses.push(cls);
    administered.set(cls.id, admin);
  }
  const assigned: AssignedWork[] = [];
  const monitor: AssignmentMonitor[] = [];
  let ownLedger: LedgerEvents | null = null;

  // What each class the caller OWNS may be set work on. The candidate list is
  // computed HERE, from the class's declared curriculum, so a surface renders
  // the one rule rather than rebuilding it (and a picker cannot offer a concept
  // the door would refuse). A class that has declared no subject offers
  // nothing and says so — no default curriculum is substituted.
  const owned = mineClasses
    .filter((cls) => administered.get(cls.id) === true)
    .map((cls) => {
      // THE CLASS'S COURSE IS RESOLVED ONCE, WITH ITS TIER. A course that is
      // incomplete (a GCSE class with no tier) or wrong (a maths paper on a
      // physics class) offers nothing and says why; it is never widened to the
      // subject. The picker reads this answer rather than rebuilding the rule.
      const course = cls.subject
        ? classCourseFor(cls.subject, cls.specificationId ?? null, cls.levelId ?? null)
        : null;
      const usable = course?.ok === true;
      const curriculum = usable && cls.subject
        ? curriculumConcepts(cls.subject, cls.specificationId ?? null, cls.levelId ?? null)
        : [];
      const assignable = usable && cls.subject
        ? assignableConcepts(cls.subject, cls.specificationId ?? null, cls.levelId ?? null)
        : [];
      return {
        id: cls.id,
        name: cls.name,
        subject: cls.subject ?? null,
        specificationId: cls.specificationId ?? null,
        levelId: cls.levelId ?? null,
        /** Why this class's course cannot be set work from, or null. */
        courseError: course && !course.ok ? course.error : null,
        assignable,
        // The difference between an empty course and a course held back by
        // review. The teacher's picker needs to say which one it is, or the
        // only available sentence is the false "this course has no work".
        awaitingReview: Math.max(0, curriculum.length - assignable.length),
      };
    });

  for (const cls of mineClasses) {
    const work = cls.assignments ?? [];
    if (work.length === 0) continue;
    const teacher = administered.get(cls.id) === true;
    // A teacher reads every member's row; a member reads only their own. The
    // resolution is the same one the roster uses, so the two cannot disagree
    // about who is in the class. Each member's ledger is read ONCE and reused
    // across the class's assignments.
    const memberStates = teacher ? await resolveMembers(cls) : [];
    const ledgers = new Map<string, LedgerEvents>();
    if (teacher) for (const m of memberStates) ledgers.set(m.handle, await readEvidence(m.state.profile.id));
    for (const a of work) {
      // WHO THE WORK WAS SET FOR, and it is enforced on BOTH sides of this
      // door. An empty (or absent) list is the whole class — the ordinary case.
      const targets = a.targetHandles ?? [];
      if (teacher) {
        // The monitor holds the targeted members' rows and nobody else's: a
        // teacher who aimed work at three learners is not shown a table of
        // thirty, and the completion/accuracy figures are not diluted by
        // students the work was never for.
        const scoped = targets.length === 0
          ? memberStates
          : memberStates.filter((m) => targets.includes(m.handle));
        const memberRows = scoped.map((m) =>
          deriveAssignmentProgress(a, m.handle, m.state.profile.id, ledgers.get(m.handle) ?? []),
        );
        monitor.push(monitorFor(a, cls.name, memberRows));
      } else {
        // The row the ROSTER bound to this learner — by identity, so a member
        // whose handle was disambiguated on join (two learners, one name) is
        // named here exactly as the teacher's table names them.
        const handle = handleOf(cls, me.profile.id) ?? me.profile.handle ?? "student";
        // Work aimed at somebody else is not this learner's homework, and it
        // never reaches their list. Stated as a skip rather than a filter so
        // the rule sits beside the read it guards.
        if (targets.length > 0 && !targets.includes(handle)) continue;
        // A draft belongs to the teacher, a scheduled assignment is hidden
        // until release, and a closed assignment no longer accepts work.
        if (!assignmentVisible(a)) continue;
        ownLedger ??= await readEvidence(me.profile.id);
        assigned.push({
          assignment: a,
          className: cls.name,
          // The curriculum the work was set from, recorded on the work itself
          // when it was set — so a surface links the learner to the right
          // concept page even if the class's declaration later changes.
          subject: a.subject,
          mine: deriveAssignmentProgress(a, handle, me.profile.id, ownLedger),
        });
      }
    }
  }

  return NextResponse.json({ assigned, monitor, classes: owned });
}

interface Body {
  action: "create" | "remove" | "publish" | "close";
  /** The calling profile — a capability, as on every other door. */
  id?: string;
  secret?: string;
  /** The class the work belongs to. */
  clsId?: string;
  /** create: the concepts to set, drawn from the class's declared curriculum. */
  conceptIds?: string[];
  /** create: the deadline (epoch ms). Must be in the future. */
  dueAt?: number;
  /** create: an optional label; empty is fine and the surface composes one. */
  title?: string;
  /** create: the subject to declare for a class that has not declared one.
   *  Ignored when the class already declares its own curriculum. */
  subject?: string;
  /** create: draft, scheduled or published. Default published, the shape every
   *  old record and every existing caller had. */
  state?: "draft" | "scheduled" | "published";
  /** create: required for a scheduled assignment; must be before the deadline. */
  releaseAt?: number;
  /** create: WHO the work is for, by roster row label. Omit (or send an empty
   *  list) for the whole class. Every name must be a current STUDENT of the
   *  class — an unknown one is refused by name rather than stored, because a
   *  target list that names nobody in the class is work aimed at nobody. */
  targetHandles?: string[];
  /** remove: which piece of work. */
  assignmentId?: string;
}

/** POST /api/assignments — set work, or remove it. Teacher-only, by identity. */
export async function POST(req: Request): Promise<NextResponse> {
  try {
    const body = (await req.json()) as Body;
    // ONLY THE CLASS'S TEACHER ACCOUNT MAY SET OR REMOVE WORK. The learner
    // capability is deliberately NOT consulted: it proves who is asking, and the
    // audit measured that a learner's capability could set a class's work because
    // that was the only credential this door ever asked for.
    if (typeof body.clsId !== "string" || !body.clsId) {
      return NextResponse.json({ error: "missing class" }, { status: 400 });
    }

    // SETTING OR REMOVING WORK IS TEACHER AUTHORITY, ON THE ACCOUNT. The
    // capability above names the caller; this decides whether they may act.
    const target = await activeStorage().getClass(body.clsId);
    if (!target) return NextResponse.json({ error: "not found" }, { status: 404 });
    const teacher = await teacherOfClass(req, target);
    if (!teacher.ok) return NextResponse.json({ error: teacher.error }, { status: teacher.status });

    if (body.action === "create") {
      const conceptIds = Array.isArray(body.conceptIds)
        ? body.conceptIds.filter((c): c is string => typeof c === "string" && c.length > 0)
        : [];
      if (conceptIds.length === 0 || conceptIds.length > ASSIGNMENT_MAX_CONCEPTS) {
        return NextResponse.json({ error: "choose between 1 and 12 concepts" }, { status: 400 });
      }
      if (typeof body.dueAt !== "number" || !Number.isFinite(body.dueAt) || body.dueAt <= Date.now()) {
        return NextResponse.json({ error: "due date must be in the future" }, { status: 400 });
      }
      if (body.dueAt > Date.now() + DUE_MAX_MS) {
        return NextResponse.json({ error: "due date too far ahead" }, { status: 400 });
      }
      const title = typeof body.title === "string" ? body.title.trim().slice(0, 80) : "";
      const state = body.state === "draft" || body.state === "scheduled" || body.state === "published"
        ? body.state
        : "published";
      const releaseAt = state === "scheduled" ? body.releaseAt : undefined;
      if (state === "scheduled" && (typeof releaseAt !== "number" || !Number.isFinite(releaseAt) || releaseAt < Date.now())) {
        return NextResponse.json({ error: "release date must be in the future" }, { status: 400 });
      }
      if (releaseAt !== undefined && releaseAt >= (body.dueAt as number)) {
        return NextResponse.json({ error: "release date must be before the deadline" }, { status: 400 });
      }
      if (body.subject !== undefined && !(SUBJECT_IDS as string[]).includes(body.subject)) {
        return NextResponse.json({ error: "unknown subject" }, { status: 400 });
      }
      // ── WHO IT IS FOR, CHECKED AGAINST THE SAME RESOLVER THE MONITOR USES ──
      // The members are resolved here (before the class lock) by the shared
      // rule, which also leaves the teacher OUT of the student list — so the
      // class's teacher cannot be named as a target by accident, and a name
      // that matches nobody in the class is refused rather than stored. A
      // target list is data about learners, so an unknown one is an error and
      // never a silent drop.
      const requested = Array.isArray(body.targetHandles)
        ? [...new Set(body.targetHandles.filter((h): h is string => typeof h === "string" && h.length > 0).map((h) => h.slice(0, 24)))]
        : [];
      if (requested.length > 200) {
        return NextResponse.json({ error: "too many learners" }, { status: 400 });
      }
      if (requested.length > 0) {
        const cls = await activeStorage().getClass(body.clsId);
        if (!cls) return NextResponse.json({ error: "not found" }, { status: 404 });
        const known = new Set((await resolveMembers(cls)).map((m) => m.handle));
        const unknown = requested.filter((h) => !known.has(h));
        if (unknown.length > 0) {
          return NextResponse.json({ error: `not a learner in this class: ${unknown.join(", ")}` }, { status: 400 });
        }
      }

      const upd = await activeStorage().updateClassById(body.clsId, (cls) => {
        if (!isTeacherOf(cls, teacher.profile) && !isClassAdministrator(cls, teacher.account.id)) {
          return { error: "not_the_teacher" as const, status: 403 as const };
        }
        // The curriculum the class actually declared — never a default. A class
        // that declared none may have one declared here (a legacy roster), and
        // a class whose declared course covers none of its subject can be set
        // nothing: both are told, rather than handed a curriculum that was
        // never declared.
        const declared = cls.subject ?? (body.subject as SubjectId | undefined);
        if (!declared) return { error: "declare this class's subject first" as const, status: 400 as const };
        const subject: SubjectId = declared;
        // A COURSE THAT CANNOT BE RESOLVED HAS NO CURRICULUM TO SET WORK FROM.
        // In particular a multi-tier course with no tier is refused here, before
        // any concept is checked, because the union of its tiers is not the
        // course this class sits.
        const course = classCourseFor(subject, cls.specificationId ?? null, cls.levelId ?? null);
        if (!course.ok) return { error: course.error as string, status: 400 as const };
        // Two different refusals, because they ask the teacher to do different
        // things. A concept outside the class's course is a curriculum error;
        // a concept inside it that has not completed educator review is a
        // CONTENT-REVIEW state, and naming it as a curriculum error would send
        // the teacher looking for the wrong problem.
        const curriculum = curriculumConcepts(subject, cls.specificationId ?? null, cls.levelId ?? null);
        const outside = conceptIds.filter((c) => !curriculum.includes(c));
        if (outside.length > 0) {
          return { error: `not in this class's curriculum: ${outside.join(", ")}` as const, status: 400 as const };
        }
        const allowed = assignableConcepts(subject, cls.specificationId ?? null, cls.levelId ?? null);
        const awaitingReview = conceptIds.filter((c) => !allowed.includes(c));
        if (awaitingReview.length > 0) {
          return { error: `not yet approved for a class: ${awaitingReview.join(", ")}` as const, status: 400 as const };
        }
        const a: Assignment = {
          id: newId("asg"),
          clsId: cls.id,
          createdBy: teacher.profile.profile.id,
          title,
          subject,
          specificationId: cls.specificationId ?? null,
          levelId: cls.levelId ?? null,
          conceptIds: [...new Set(conceptIds)],
          // Absent for the whole class, which is what an empty list means — the
          // record stays the shape it always was for ordinary work.
          ...(requested.length > 0 ? { targetHandles: requested } : {}),
          state,
          ...(state === "published" ? { publishedAt: Date.now() } : {}),
          ...(releaseAt !== undefined ? { releaseAt } : {}),
          createdAt: Date.now(),
          dueAt: body.dueAt as number,
        };
        cls.assignments ??= [];
        cls.assignments.push(a);
        // A class that never declared a subject gets one recorded the moment it
        // is set work, so the record says what curriculum the work came from.
        cls.subject ??= subject;
        return { assignment: a };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string; status?: number; assignment?: Assignment };
      if (r.error) return NextResponse.json({ error: r.error }, { status: r.status ?? 400 });
      return NextResponse.json({ assignment: r.assignment });
    }

    if (body.action === "publish" || body.action === "close") {
      if (typeof body.assignmentId !== "string" || !body.assignmentId) {
        return NextResponse.json({ error: "missing assignment" }, { status: 400 });
      }
      const upd = await activeStorage().updateClassById(body.clsId, (cls) => {
        if (!isTeacherOf(cls, teacher.profile) && !isClassAdministrator(cls, teacher.account.id)) {
          return { error: "not_the_teacher" as const, status: 403 as const };
        }
        const a = (cls.assignments ?? []).find((x) => x.id === body.assignmentId);
        if (!a) return { error: "not found" as const, status: 404 as const };
        const now = Date.now();
        if (body.action === "publish") {
          a.state = "published";
          a.publishedAt = now;
          if (a.releaseAt && a.releaseAt > now) a.releaseAt = now;
        } else {
          a.state = "closed";
          a.closedAt = now;
        }
        return { assignment: a };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string; status?: number; assignment?: Assignment };
      if (r.error) return NextResponse.json({ error: r.error }, { status: r.status ?? 400 });
      return NextResponse.json({ assignment: r.assignment });
    }

    if (body.action === "remove") {
      if (typeof body.assignmentId !== "string" || !body.assignmentId) {
        return NextResponse.json({ error: "missing assignment" }, { status: 400 });
      }
      const upd = await activeStorage().updateClassById(body.clsId, (cls) => {
        if (!isTeacherOf(cls, teacher.profile) && !isClassAdministrator(cls, teacher.account.id)) {
          return { error: "not_the_teacher" as const, status: 403 as const };
        }
        const before = (cls.assignments ?? []).length;
        cls.assignments = (cls.assignments ?? []).filter((a) => a.id !== body.assignmentId);
        if (cls.assignments.length === before) return { error: "not found" as const, status: 404 as const };
        return { removed: body.assignmentId };
      });
      if (!upd) return NextResponse.json({ error: "not found" }, { status: 404 });
      const r = upd.result as { error?: string; status?: number; removed?: string };
      if (r.error) return NextResponse.json({ error: r.error }, { status: r.status ?? 400 });
      return NextResponse.json({ removed: r.removed });
    }

    return NextResponse.json({ error: "unknown action" }, { status: 400 });
  } catch (e) {
    // Setting or removing work is a write to a class's own record: when the
    // deployment cannot keep it, the answer is the store's own 503 and reason.
    const refusal = storeWriteRefusal(e);
    if (refusal) return refusal;
    return NextResponse.json({ error: "bad request" }, { status: 400 });
  }
}
