/**
 * ONE LESSON SEARCH, TWO SURFACES.
 *
 * The topbar is a quick lookup and the hub owns the full result list, but both
 * must agree on what counts as a match: a learner who types a word into the bar
 * must never be told there is no lesson when the hub can find one. Keep the
 * fields and the URL shape here, so adding a searchable field or changing the
 * results anchor is one edit rather than two that drift apart.
 */

import { ctitle } from "./content-i18n";
import { SUBJECT_LABELS, subjectLabel } from "./subjects";

export interface LessonSearchFields {
  id: string;
  subject: string;
  /** English source title, always searchable even when the UI is translated. */
  title: string;
  /** The translated title, when the surface showing it has one. */
  localizedTitle?: string;
  blurb?: string;
  /** The English subject name, always searchable. */
  subjectLabel?: string;
  /** The subject name in the interface language. */
  localizedSubjectLabel?: string;
}

/** The searchable view of one lesson, built the same way on both surfaces.
 *  A field added to the matcher is collected here once; two hand-written
 *  versions is how the bar ends up unable to find what the hub can. */
export function lessonSearchFields(
  lesson: { id: string; subject: string; title: string; blurb: string },
  lang: string,
  t: (key: string) => string,
): LessonSearchFields {
  const subjectKey =
    SUBJECT_LABELS[lesson.subject as keyof typeof SUBJECT_LABELS] ?? `subj.${lesson.subject}`;
  return {
    id: lesson.id,
    subject: lesson.subject,
    title: lesson.title,
    blurb: lesson.blurb,
    localizedTitle: ctitle(lang, lesson.id),
    subjectLabel: subjectLabel(lesson.subject),
    localizedSubjectLabel: t(subjectKey),
  };
}

/** Case and accent folding, so `Física` and `fisica` are the same search. A
 *  learner typing a translated subject on a phone keyboard is the normal case,
 *  not an edge case: most Spanish, French and Portuguese subject names carry an
 *  accent that is easy to leave out and impossible to see in a result count. */
function fold(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function lessonMatches(fields: LessonSearchFields, query: string): boolean {
  const needle = fold(query.trim());
  if (!needle) return true;
  return [
    fields.localizedTitle,
    fields.title,
    fields.blurb,
    fields.id,
    // The subject's own id (`maths`) as well as its displayed name: a UK learner
    // types "maths", while the label they read says "Mathematics".
    fields.subject,
    fields.subjectLabel,
    fields.localizedSubjectLabel,
  ].some((value) => value !== undefined && fold(value).includes(needle));
}

/**
 * The finder's URL: a real GET URL, so it survives sharing, a reload and a
 * browser with JavaScript switched off. A query or subject lands on the results
 * rather than the top of the hub; `keepResults` is for clearing a filter while
 * already looking at results.
 */
export function lessonSearchHref({
  q = "",
  subject = "",
  lang = "en",
  keepResults = false,
}: {
  q?: string;
  subject?: string;
  lang?: string;
  keepResults?: boolean;
} = {}): string {
  const params = new URLSearchParams();
  if (q.trim()) params.set("q", q.trim());
  if (subject) params.set("subject", subject);
  // The hub is English content, but a learner reading a translated interface
  // searched in that language. Carry the language so the hub can match the
  // localized title and subject labels the quick results already showed.
  if (lang && lang !== "en") params.set("lang", lang);
  const search = params.toString();
  if (search) return `/concepts?${search}#lesson-results`;
  return keepResults ? "/concepts#lesson-results" : "/concepts";
}
