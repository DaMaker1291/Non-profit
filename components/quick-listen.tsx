// A FIRST SOUND THAT DOES NOT WAIT FOR THE APP.
//
// On a slow connection the lesson's JavaScript can take a long time to hydrate.
// This is one native audio element in the server-rendered HTML, so the phone's
// own player starts frame one before any of that arrives. The full lesson
// player below keeps the frame-by-frame teaching, the printed words and the
// progress line.
export default function QuickListen({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <section className="card quick-listen" aria-label="Listen to the first frame now" style={{ marginBottom: 18 }}>
      <p className="eyebrow" style={{ margin: 0 }}>Listen first · frame 1</p>
      <audio controls preload="auto" src={src} style={{ width: "100%", marginTop: 8 }}>
        Your browser cannot play this audio. The same words are printed in the lesson below.
      </audio>
      <p className="small muted" style={{ margin: "6px 0 0" }}>
        English, computer voice. No person has listened to this recording yet. This control works
        before the rest of the page finishes loading; the full lesson player is below.
      </p>
    </section>
  );
}
