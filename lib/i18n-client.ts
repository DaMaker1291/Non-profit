// ─────────────────────────────────────────────────────────────────────────────
// THE LANGUAGE CHUNK LOADER — browser only.
//
// English is in the main bundle (`lib/i18n-core.ts`). Every other language is
// a separate dynamic import so the build emits one chunk per language and the
// first view of a lesson downloads only English.
//
// Three behaviours the lesson depends on:
//   1. The picked language is cached on the device (localStorage) after the
//      first load, so a second visit does not fetch the chunk again and the
//      interface keeps working with no connection.
//   2. A failed chunk (offline with no cache, blocked request) resolves to
//      `null` and the caller shows English — never a broken page.
//   3. Only the one picked language's chunk is requested.
// ─────────────────────────────────────────────────────────────────────────────
import type { Dict } from "./i18n-core";
import { DICTS, registerDict } from "./i18n-core";

type Loader = () => Promise<{ default: Dict }>;

// Literal dynamic imports, one per language: Turbopack creates one chunk each
// and does not put them in the main bundle.
const LOADERS: Record<string, Loader> = {
  es: () => import("./i18n-dicts/es"),
  fr: () => import("./i18n-dicts/fr"),
  pt: () => import("./i18n-dicts/pt"),
  ar: () => import("./i18n-dicts/ar"),
  sw: () => import("./i18n-dicts/sw"),
  hi: () => import("./i18n-dicts/hi"),
  id: () => import("./i18n-dicts/id"),
  tl: () => import("./i18n-dicts/tl"),
  ur: () => import("./i18n-dicts/ur"),
  fa: () => import("./i18n-dicts/fa"),
  de: () => import("./i18n-dicts/de"),
  ja: () => import("./i18n-dicts/ja"),
  zh: () => import("./i18n-dicts/zh"),
  bn: () => import("./i18n-dicts/bn"),
};

const CACHE_PREFIX = "openmind:dict:";
/** Cached dictionaries refresh after 30 days when online, so a deployment
 *  that edits strings is picked up eventually while a repeat visit stays
 *  offline-capable and request-free. An offline read always uses the cache. */
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function cacheKey(code: string): string {
  return `${CACHE_PREFIX}${code}`;
}

function readCache(code: string): Dict | null {
  try {
    const raw = window.localStorage.getItem(cacheKey(code));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: number; dict?: Dict };
    if (!parsed || typeof parsed.at !== "number" || !parsed.dict || typeof parsed.dict !== "object") return null;
    if (typeof navigator !== "undefined" && navigator.onLine && Date.now() - parsed.at > CACHE_TTL_MS) return null;
    return parsed.dict;
  } catch {
    return null;
  }
}

function writeCache(code: string, dict: Dict): void {
  try {
    window.localStorage.setItem(cacheKey(code), JSON.stringify({ at: Date.now(), dict }));
  } catch {
    // Quota or blocked storage: the in-memory dictionary still works for this
    // visit; the service worker also caches the chunk request itself.
  }
}

/**
 * Load one language dictionary. Resolves to the dictionary on success, or
 * `null` if the chunk could not be loaded (the caller then stays on English).
 * English always resolves immediately.
 */
export async function loadLanguageDict(code: string): Promise<Dict | null> {
  if (code === "en") return DICTS.en;
  if (DICTS[code]) return DICTS[code];
  const cached = readCache(code);
  if (cached) {
    registerDict(code, cached);
    return cached;
  }
  const loader = LOADERS[code];
  if (!loader) return null;
  try {
    const mod = await loader();
    const dict = mod?.default;
    if (!dict || typeof dict !== "object") return null;
    registerDict(code, dict);
    writeCache(code, dict);
    return dict;
  } catch {
    return null;
  }
}
