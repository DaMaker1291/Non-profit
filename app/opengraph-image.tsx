import { ImageResponse } from "next/og";

export const alt = "OpenMind — free lessons that work without a signal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * THE SHARE CARD.
 *
 * The previous preview was the 512px app icon, which every social network
 * cropped into a square thumbnail. This is drawn at the size they actually
 * render (1200×630), from the same words as the page title, so a shared link
 * looks like the product rather than an attachment.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          background: "#0c171c",
          color: "#f2f5ee",
          padding: "68px 78px",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -110,
            top: -150,
            width: 430,
            height: 430,
            borderRadius: "50%",
            border: "2px solid rgba(158, 219, 122, 0.30)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: -220,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(158, 219, 122, 0.08)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 15,
              background: "#9edb7a",
              color: "#0c171c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            O
          </div>
          <div style={{ display: "flex", fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>
            OpenMind
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              fontSize: 76,
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: -3,
              maxWidth: 980,
            }}
          >
            Free lessons that work without a signal.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.35,
              color: "#b9c7bd",
              maxWidth: 920,
            }}
          >
            Maths · Physics · Chemistry · Biology · Computing — marked on the device. Interface in 15 languages; lessons in English + 11 machine-translated languages (3 in draft).
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(185, 199, 189, 0.30)",
            paddingTop: 24,
            fontSize: 24,
            color: "#b9c7bd",
          }}
        >
          <div style={{ display: "flex" }}>Offline-first · open source · free</div>
          <div style={{ display: "flex", color: "#9edb7a", fontWeight: 600 }}>openmind</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
