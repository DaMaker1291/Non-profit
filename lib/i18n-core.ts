// ─────────────────────────────────────────────────────────────────────────────
// OpenMind's language metadata, helpers, and the dictionary registry.
//
// THE CLIENT-SAFE ENTRY. English ships in the main bundle; each other
// language lives in `lib/i18n-dicts/<code>.ts` and is loaded only when a
// learner picks it (see `lib/i18n-client.ts`). `lib/i18n.ts` is the full
// server/Node entry: it registers every language into the SAME `DICTS`
// object, so server rendering and the suites still see all 15 dictionaries.
//
// `translator(code)` falls back lang → English → the key itself, so a language
// chunk that has not loaded yet (or failed to load) still shows English rather
// than breaking the page.
// ─────────────────────────────────────────────────────────────────────────────

import enDict from "./i18n-dicts/en";

/** One language's dictionary: i18n key → text. */
export type Dict = Record<string, string>;

/** Language picker metadata. */
export interface LangMeta {
  code: string;
  name: string;
  native: string;
  dir: "ltr" | "rtl";
  status: "full" | "draft";
  /** Where the language is spoken — shown beside the name in the picker. */
  sample: string;
}

export const LANGS: LangMeta[] = [
  { code: "en", name: "English", native: "English", dir: "ltr", status: "full", sample: "Global" },
  { code: "es", name: "Spanish", native: "Español", dir: "ltr", status: "full", sample: "Latin America, Spain" },
  { code: "fr", name: "French", native: "Français", dir: "ltr", status: "full", sample: "West/Central Africa, France" },
  { code: "pt", name: "Portuguese", native: "Português", dir: "ltr", status: "full", sample: "Brazil, Angola, Mozambique" },
  { code: "ar", name: "Arabic", native: "العربية", dir: "rtl", status: "full", sample: "MENA region" },
  { code: "sw", name: "Swahili", native: "Kiswahili", dir: "ltr", status: "full", sample: "Kenya, Tanzania, Uganda" },
  { code: "hi", name: "Hindi", native: "हिन्दी", dir: "ltr", status: "full", sample: "India" },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", dir: "ltr", status: "full", sample: "Indonesia" },
  { code: "tl", name: "Filipino", native: "Filipino", dir: "ltr", status: "full", sample: "Philippines" },
  { code: "ur", name: "Urdu", native: "اردو", dir: "rtl", status: "full", sample: "Pakistan" },
  { code: "fa", name: "Farsi", native: "فارسی", dir: "rtl", status: "full", sample: "Iran, Afghanistan" },
  { code: "de", name: "German", native: "Deutsch", dir: "ltr", status: "full", sample: "Germany, Austria" },
  { code: "ja", name: "Japanese", native: "日本語", dir: "ltr", status: "full", sample: "Japan" },
  { code: "zh", name: "Chinese", native: "中文", dir: "ltr", status: "full", sample: "China, Singapore" },
  { code: "bn", name: "Bengali", native: "বাংলা", dir: "ltr", status: "full", sample: "Bangladesh, West Bengal" },
];

/**
 * The dictionaries available in the current runtime. On the client this starts
 * with English only; a picked language is added by `registerDict` once its
 * chunk (or device cache) is ready. On the server `lib/i18n.ts` fills all 15
 * at module load.
 */
export const DICTS: Record<string, Dict> = {
  en: enDict,
};

/** Register a language dictionary in the current runtime. English is fixed. */
export function registerDict(code: string, dict: Dict): void {
  if (!code || code === "en" || !dict) return;
  DICTS[code] = dict;
}

/** Is this language's dictionary loaded in the current runtime? */
export function hasDict(code: string): boolean {
  return Boolean(DICTS[code]);
}

export const LANG_CODES = LANGS.map((l) => l.code);

/** Languages that can be chosen as a TEACHING language for lessons, even when
 *  they do not yet have a full interface dictionary. Vietnamese has 24 draft
 *  lessons and lesson UI, so it is offered in the teaching picker on /access.
 *  It is deliberately not added to LANGS: the interface picker, exam language
 *  and the 15 interface dictionaries must stay unchanged. */
export const TEACHING_LANGS: LangMeta[] = [
  ...LANGS,
  { code: "am", name: "Amharic", native: "አማርኛ", dir: "ltr", status: "draft", sample: "Ethiopia" },
  { code: "ha", name: "Hausa", native: "Hausa", dir: "ltr", status: "draft", sample: "Nigeria, Niger" },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt", dir: "ltr", status: "draft", sample: "Vietnam" },
];

/** The draft languages a learner can open as lessons but not as the site
 *  interface. The 15 interface dictionaries stay unchanged. */
export const DRAFT_LESSON_LANGS: LangMeta[] = TEACHING_LANGS.filter(
  (l) => !LANGS.some((x) => x.code === l.code),
);

/** Languages with authored lesson translations (machine drafts awaiting a
 *  teacher's review). English is the reference set, not a translation. Kept
 *  here, free of lesson data, so a public claim can count it without importing
 *  the lesson bundle; scripts/verify-engines.mjs holds it to the authored
 *  translation registry. */
export const TRANSLATED_LESSON_LANGS: readonly string[] = [
  "sw", "fr", "pt", "es", "ar", "hi", "bn", "ha", "am", "id", "vi",
];

export function isTeachingLang(code: string): boolean {
  return TEACHING_LANGS.some((l) => l.code === code);
}

export function langMeta(code: string): LangMeta {
  return LANGS.find((l) => l.code === code)
    ?? TEACHING_LANGS.find((l) => l.code === code)
    ?? LANGS[0];
}

export function isRtl(code: string): boolean {
  return langMeta(code).dir === "rtl";
}

/** Translate with graceful fallback: lang → English → the key itself. */
export function translator(code: string): (key: string) => string {
  const dict = DICTS[code] ?? DICTS.en;
  return (key: string) => dict[key] ?? DICTS.en[key] ?? key;
}

/** Fill `{name}` placeholders in a translated string.
 *
 *  Word order differs between languages ("Question 2 of 5" is "第2問／全5問" in
 *  Japanese), so a count is never assembled by concatenating translated
 *  fragments in JSX. An unknown placeholder is left literal rather than
 *  rendering "undefined". */
export function fill(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (whole, k: string) =>
    Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : whole,
  );
}

/** THE UI'S LANGUAGE ID IS NOT A LOCALE, and this is the ONE place that is
 *  decided. A dictionary code names a LANGUAGE, not a region, and `Intl`
 *  resolves a bare `en` to the AMERICAN default — so `toLocaleDateString("en")`
 *  printed `10/26/2026`, month first, on a product built around UK
 *  qualifications, and `toLocaleDateString(undefined)` printed whatever the
 *  device's browser was set to. Both read as a bug to a UK school, and neither
 *  is fixable by authoring anything: a date format is not a translated string.
 *  Each dictionary is therefore mapped to a locale that HAS a region (English
 *  is en-GB — the product's qualification base, and the reason a deadline reads
 *  "26 Oct" and a service slot reads "14:05"), the longest-supported locale for
 *  the rest. An unknown code falls back to en-GB rather than to a device
 *  default nobody chose. */
const LOCALES: Record<string, string> = {
  en: "en-GB", es: "es-ES", fr: "fr-FR", pt: "pt-PT", ar: "ar-EG", sw: "sw-KE",
  hi: "hi-IN", id: "id-ID", tl: "fil-PH", ur: "ur-PK", fa: "fa-IR", de: "de-DE",
  ja: "ja-JP", zh: "zh-CN", bn: "bn-BD",
};

export function localeFor(lang: string | undefined): string {
  const code = (lang ?? "en").trim();
  // A caller that already holds a full locale keeps it; only a bare language
  // code (the shape both the picker and the profile store) is mapped.
  return LOCALES[code] ?? (code.includes("-") ? code : "en-GB");
}

/** A short date in the reader's own language — the ONE format a deadline (or a
 *  recorded answer's day) is shown in, so two surfaces cannot disagree about
 *  what day the same work is due. Never throws on an unknown locale. */
export function dueLabel(lang: string | undefined, at: number): string {
  try {
    return new Date(at).toLocaleDateString(localeFor(lang), { day: "numeric", month: "short" });
  } catch {
    return new Date(at).toLocaleDateString();
  }
}

/** Country picker data — every ISO 3166-1 entry plus Kosovo and an explicit
 *  "other" choice. The list is complete; the national-route claim is not. See
 *  lib/world-countries.ts and lib/curricula/registry.ts. */
export { WORLD_COUNTRIES as COUNTRIES } from "./world-countries";
