"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE GLOBAL CONTEXT STRIP.
//
// One line in the shell that says, without opening anything, which learner
// context everything on screen is being taught in:
//
//     United Kingdom · GCSE · AQA · Year 11 · Mathematics Higher tier
//
// WHY IT EXISTS. A learner's experience changes completely with their course —
// the curriculum map, the questions served, the papers offered and the
// vocabulary all move — and none of that was visible from the shell. A learner
// who had just switched course could not tell that the whole product had
// changed underneath them, and a learner who had never chosen a course could
// not tell which one they were being taught. Naming it in one quiet line makes
// the platform feel academically serious rather than generic.
//
// IT IS DATA, NOT PROSE. Every part of the line is a proper noun or a label the
// product already shows elsewhere (the country name, the qualification's own
// name, the awarding body's own name, the year group, the subject and its
// tier). Nothing here is a new sentence to translate, which is why the strip
// adds no words to fifteen dictionaries — only the accessible name it needs,
// because a run of bare nouns joined by "·" tells a screen-reader user nothing
// about what those nouns ARE.
//
// WHERE IT SHOWS. The topbar, so it is on every page. It answers "which course
// am I in?" — not "where am I?", which is the bold name beside it.
// ─────────────────────────────────────────────────────────────────────────────

import { usePathname } from "next/navigation";
import { useI18n, useProfile } from "@/lib/client";
import { boardName } from "@/lib/curriculum";
import { COUNTRIES } from "@/lib/i18n-core";
import { incompleteSubjects, specForProfile, type ActiveSpec } from "@/lib/specifications";
import { SUBJECT_LABELS } from "@/lib/subjects";
import type { SubjectId } from "@/lib/types";

export function ContextStrip() {
  const { t } = useI18n();
  const { state } = useProfile();
  const path = usePathname();

  const p = state?.profile;
  if (!p) return null;

  // WHICH SUBJECT'S COURSE IS IN VIEW. On a Learn page it is the subject in the
  // URL — a learner reading Physics must not be told their maths tier.
  //
  // AND THE LESSON'S SUBJECT WINS EVEN WHEN IT IS NOT THE LEARNER'S COURSE.
  // This used to fall back to `declared[0]` whenever the route's subject was not
  // one of the learner's declared subjects: a maths GCSE learner opening
  // /learn/computing/binary-data saw "Binary & data representation · … GCSE · AQA
  // · Mathematics", with the page's own breadcrumb reading LESSONS · COMPUTING
  // underneath — the header contradicting the page. Measured on the live site.
  // So the strip names the page's subject, and the qualification, board and
  // tier belong to the learner's course only when that course IS this subject.
  //
  // A PUBLIC CONCEPT PAGE (/concepts/<id>) knows no subject here, and its title
  // sits beside this line, so the subject part is withheld rather than guessed:
  // the country and the year group are still true of the learner.
  const fromUrl = /^\/learn\/([^/]+)/.exec(path ?? "")?.[1] as SubjectId | undefined;
  const onConceptPage = /^\/concepts\//.test(path ?? "");
  const declared = (p.subjects ?? []) as SubjectId[];
  const subject: SubjectId | undefined = fromUrl ?? declared[0];
  if (!subject) return null;
  /** The page's subject is the learner's course subject. Only then may the strip
   *  name a qualification, a board or a tier — otherwise it would attribute one
   *  subject's course to another subject's lesson. */
  const inCourse = declared.includes(subject) && !onConceptPage;

  // A course that cannot be resolved is reported as ABSENT, never guessed: an
  // honest gap is better than naming a qualification this learner never chose.
  //
  // AND AN UNCHOSEN COURSE IS ONE OF THOSE. `specForProfile` still answers with
  // the qualification's FIRST tier for a learner who holds no course, because
  // the serve needs a difficulty band — but that answer must not be shown as a
  // course somebody chose. It made this strip read "Cambridge IGCSE ·
  // Mathematics Core" on /curriculum while that same screen printed "Still to
  // choose: Qualification", left the tier select disabled and refused Save:
  // the header asserted exactly the tier the course gate refuses to assume, on
  // the screen asking the learner to choose it. `incompleteSubjects` is the
  // gate's own test, so the strip and the gate cannot disagree.
  const courseIncomplete = incompleteSubjects(p).some((x) => x.subject === subject);
  let active: ActiveSpec | null = null;
  if (!courseIncomplete && inCourse) {
    try {
      active = specForProfile(p, subject);
    } catch {
      active = null;
    }
  }

  const country = COUNTRIES.find((c) => c.code === p.country)?.name ?? "";
  const subjectLabel = t(SUBJECT_LABELS[subject] ?? `subj.${subject}`);
  /**
   * EACH PART KEEPS ITS OWN NAME, because the stylesheet drops parts BY NAME.
   *
   * This array used to be a list of strings that were `join(" · ")`-ed into one
   * text node, while globals.css retired `[data-ctx="country"]`,
   * `[data-ctx="board"]` and `[data-ctx="grade"]` at three measured widths. No
   * element ever carried those attributes, so not one of those rules could
   * match: the strip could only fall back to `text-overflow: ellipsis`, which is
   * exactly the failure the comment beside them forbids. Measured in the header
   * at 1440px it read "United Kingdom · GCSE · AQA · Mathematics Foundat…" — a
   * truncated word presented as a fact, when the board and the country were both
   * meant to have retired to make room.
   *
   * So every part is emitted as its own `<span data-ctx=…>`. The attribute is
   * the contract with those media queries; the ORDER is the priority order they
   * were written around (country first, the subject and its tier last), so a part
   * is only ever dropped from the outside in.
   */
  const parts: { key: string; text: string }[] = [
    { key: "country", text: country },
    { key: "qualification", text: inCourse ? active?.spec.name ?? "" : "" },
    // The course's own board when we have a course; the profile's board
    // otherwise. Never both, or a learner with a stale profile board would read
    // two awarding bodies at once.
    { key: "board", text: inCourse ? (active ? boardName(active.spec.board) : boardName(p.board)) : "" },
    { key: "grade", text: p.grade ?? "" },
    {
      key: "subject",
      // On a /learn route the subject IS the page's, so it is named — with the
      // tier only when the course on screen is this learner's. On a concept page
      // it is withheld (see `onConceptPage` above).
      text: fromUrl
        ? inCourse && active?.level?.name ? `${subjectLabel} ${active.level.name}` : subjectLabel
        : "",
    },
  ].filter((x) => x.text && x.text.trim().length > 0);

  if (parts.length === 0) return null;

  // A <span>, not a <p>: the strip sits inside the topbar's flex row (and
  // inherits `.topbar-where span`'s quiet mono treatment), where a block element
  // would break the line the shell's own "where am I" name shares with it.
  // `role="group"` is what makes the accessible name apply — a bare span with an
  // aria-label is announced by nothing.
  return (
    <span
      className="context-strip small muted"
      data-context-strip
      role="group"
      aria-label={t("ctx.aria")}
      title={t("ctx.aria")}
    >
      {parts.map((part) => (
        // THE SEPARATOR LIVES INSIDE THE PART IT FOLLOWS, so a part that retires
        // at a narrow width takes its own dot with it and the line can never
        // begin with a stray one. The last part's dot is suppressed in
        // globals.css, so a line can never end on one either.
        <span key={part.key} data-ctx={part.key}>
          {part.text}
          <i className="ctx-sep" aria-hidden="true">·</i>
        </span>
      ))}
    </span>
  );
}
