// Right-to-left helpers for Arabic lesson text.
//
// Arabic prose runs right to left, while numbers, variables, formulas and
// symbols stay left to right. Adding Unicode directional isolates (LRI/PDI)
// around the non-Arabic runs lets the browser keep each maths expression in
// reading order without changing the lesson's words or accepted answers.
// The English, Swahili, French, Portuguese and Spanish lesson objects are
// never given this transform.

const ARABIC_SCRIPT = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LTR_RUN = /[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g;
const HAS_LETTER_OR_DIGIT = /[0-9A-Za-z\u0660-\u0669\u06F0-\u06F9]/;

/** Wrap every non-Arabic run that contains a letter or digit in LRI ... PDI.
 *  Runs made only of spaces or punctuation are left alone, so Arabic commas and
 *  full stops keep their normal direction. */
export function isolateLtrRuns(text: string): string {
  if (!ARABIC_SCRIPT.test(text)) return text;
  return text.replace(LTR_RUN, (run) => {
    const lead = run.match(/^\s*/)?.[0] ?? "";
    const tail = run.match(/\s*$/)?.[0] ?? "";
    const core = run.slice(lead.length, run.length - tail.length);
    if (!core || !HAS_LETTER_OR_DIGIT.test(core)) return run;
    return `${lead}\u2066${core}\u2069${tail}`;
  });
}

/** Deeply isolate the display strings of an Arabic lesson while leaving its
 *  IDs and accepted-answer lists byte-for-byte unchanged. */
export function withRtlIsolates<T>(value: T, key?: string): T {
  if (typeof value === "string") {
    if (key === "id" || key === "conceptId" || key === "subject" || key === "language" || key === "status") {
      return value;
    }
    return isolateLtrRuns(value) as T;
  }
  if (Array.isArray(value)) {
    if (key === "accepted" || key === "accept") return value;
    return value.map((entry) => withRtlIsolates(entry)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [entryKey, entryValue] of Object.entries(value as Record<string, unknown>)) {
      if (entryKey === "accepted" || entryKey === "accept") {
        out[entryKey] = entryValue;
      } else {
        out[entryKey] = withRtlIsolates(entryValue, entryKey);
      }
    }
    return out as T;
  }
  return value;
}
