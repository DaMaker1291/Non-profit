// Electricity-aware + data-saver foundations (§6).
// Battery <15% or Save-Data → html.low-power: no animations, no big images.
export function useLowPower(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return true;
  } catch { /* ignore */ }
  return document.documentElement.classList.contains("low-power");
}

export function watchPower(): () => void {
  if (typeof window === "undefined") return () => {};
  let cancelled = false;
  try {
    const nav = navigator as unknown as { getBattery?: () => Promise<{ level: number; addEventListener: (e: string, f: () => void) => void }> };
    if (nav.getBattery) {
      nav.getBattery().then((b) => {
        if (cancelled) return;
        const apply = () => {
          if (b.level <= 0.15) document.documentElement.classList.add("low-power");
        };
        apply();
        b.addEventListener("levelchange", apply);
      }).catch(() => {});
    }
    const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) document.documentElement.classList.add("low-power");
  } catch { /* never break learning for a power probe */ }

  // SAVE-DATA REACHES MORE DEVICES THAN `navigator.connection` DOES.
  //
  // `connection.saveData` is Chromium-only: Safari, Firefox and the older
  // WebViews common on cheap handsets never expose it, even when the learner has
  // switched data saving on at the OS or browser level. The user preference is
  // also exposed as a CSS media feature, which is the one signal a browser can
  // give without a permission or an API the device may not have. So the class is
  // applied from BOTH, and a change is honoured rather than read once at mount.
  let media: MediaQueryList | null = null;
  const applyReducedData = () => {
    if (media?.matches) document.documentElement.classList.add("low-power");
  };
  try {
    if (typeof window.matchMedia === "function") {
      media = window.matchMedia("(prefers-reduced-data: reduce)");
      applyReducedData();
      media.addEventListener?.("change", applyReducedData);
    }
  } catch { /* an unsupported media query is not a reason to fail */ }

  const onOnline = () => {};
  window.addEventListener("online", onOnline);
  return () => {
    cancelled = true;
    window.removeEventListener("online", onOnline);
    media?.removeEventListener?.("change", applyReducedData);
  };
}
