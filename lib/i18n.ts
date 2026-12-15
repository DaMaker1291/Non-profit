// ─────────────────────────────────────────────────────────────────────────────
// OpenMind's 15 dictionaries — the SERVER / NODE entry.
//
// The dictionary text now lives one file per language under `lib/i18n-dicts/`,
// so the browser can load the English one in the main bundle and fetch any
// other language's chunk only when a learner picks it (`lib/i18n-client.ts`).
// This module is the full registry: it registers all 15 into the shared
// `DICTS` object from `lib/i18n-core.ts`, so server rendering and the suites
// see the same complete map `DICTS[code]` they always have.
//
// `en` is the source of truth. A key missing from another dictionary falls
// back to English at render time; a key present in NO dictionary renders its
// raw name — which is why scripts must check each dictionary's own block.
// ─────────────────────────────────────────────────────────────────────────────
import { registerDict } from "./i18n-core";
import es from "./i18n-dicts/es";
import fr from "./i18n-dicts/fr";
import pt from "./i18n-dicts/pt";
import ar from "./i18n-dicts/ar";
import sw from "./i18n-dicts/sw";
import hi from "./i18n-dicts/hi";
import id from "./i18n-dicts/id";
import tl from "./i18n-dicts/tl";
import ur from "./i18n-dicts/ur";
import fa from "./i18n-dicts/fa";
import de from "./i18n-dicts/de";
import ja from "./i18n-dicts/ja";
import zh from "./i18n-dicts/zh";
import bn from "./i18n-dicts/bn";

registerDict("es", es);
registerDict("fr", fr);
registerDict("pt", pt);
registerDict("ar", ar);
registerDict("sw", sw);
registerDict("hi", hi);
registerDict("id", id);
registerDict("tl", tl);
registerDict("ur", ur);
registerDict("fa", fa);
registerDict("de", de);
registerDict("ja", ja);
registerDict("zh", zh);
registerDict("bn", bn);

export * from "./i18n-core";
