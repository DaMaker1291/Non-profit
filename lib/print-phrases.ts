// Full fixed-phrase table for the printable pages beyond the short labels in
// print-chrome.ts. The generated worksheet, answer key and teacher guide build
// every fixed sentence from these parts so no English template text leaks into
// a translated page. Machine-draft translations; native review is pending.
import type { PrintLang } from "./print-chrome";
import { PRINT_PHRASES_G1 } from "./print-phrases-g1";
import { PRINT_PHRASES_G2 } from "./print-phrases-g2";
import { PRINT_PHRASES_G3 } from "./print-phrases-g3";
import { PRINT_PHRASES_G4 } from "./print-phrases-g4";

export const PRINT_PHRASES: Record<PrintLang, Record<string, string>> = {
  es: PRINT_PHRASES_G1.es,
  fr: PRINT_PHRASES_G1.fr,
  pt: PRINT_PHRASES_G1.pt,
  ar: PRINT_PHRASES_G2.ar,
  hi: PRINT_PHRASES_G2.hi,
  bn: PRINT_PHRASES_G2.bn,
  sw: PRINT_PHRASES_G3.sw,
  id: PRINT_PHRASES_G3.id,
  vi: PRINT_PHRASES_G3.vi,
  am: PRINT_PHRASES_G4.am,
  ha: PRINT_PHRASES_G4.ha,
};

/** Return a translated fixed phrase, with placeholders filled from vars. */
export function printPhrase(lang: PrintLang, key: string, vars?: Record<string, string | number>): string {
  let value = PRINT_PHRASES[lang]?.[key] ?? "";
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replace(new RegExp(`\\{${name}\\}`, "g"), String(replacement));
    }
  }
  return value;
}
