"use client";

import { useI18n } from "@/lib/client";
import { claim } from "@/lib/claims";

export function Footer() {
  const { t, lang } = useI18n();
  if (lang === "ha") {
    return (
      <>
        <span>OpenMind — kyauta har abada, buɗaɗɗen tushe (MIT)</span>
        <span className="mono small">
          Asusu na zaɓi · Ana yin darussan offline da alama a wannan na&apos;ura · Turanci + harsuna 11 da inji ta fassara (3 a rubutu)
        </span>
      </>
    );
  }
  return (
    <>
      <span>OpenMind — {t("footer.brand")}</span>
      <span className="mono small">
        {t("footer.noAccounts")} · {t("home.offline")} · {claim("home.languages", lang)}
      </span>
    </>
  );
}
