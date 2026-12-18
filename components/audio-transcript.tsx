// ─────────────────────────────────────────────────────────────────────────────
// THE SPOKEN LESSON, IN WORDS, ON THE PAGE — WITHOUT PRESSING ANYTHING.
//
// Batch 41: reading is the primary path, not a fallback. Every audio frame's
// caption (and the notation the voice reads) is written out in order, so a
// learner with no speaker, a broken earphone or a quiet classroom gets the
// whole spoken lesson on screen. This component is a server component: it
// renders in the plain public HTML too, with no client script needed.
// ─────────────────────────────────────────────────────────────────────────────
import MathText from "@/components/math-text";
import type { AudioLessonFrame } from "@/lib/lesson-audio-frames";

export default function AudioTranscript({
  frames,
  lang = "en",
  heading = "Read the spoken lesson",
}: {
  frames: readonly AudioLessonFrame[];
  lang?: string;
  heading?: string;
}) {
  if (frames.length === 0) return null;
  const code = lang.toLowerCase().split(/[-_]/)[0];
  const sw = code === "sw";
  const ar = code === "ar";
  const hi = code === "hi";
  const bn = code === "bn";
  const ha = code === "ha";
  const id = code === "id";
  const vi = code === "vi";
  const am = code === "am";
  const es = code === "es";
  const fr = code === "fr";
  const pt = code === "pt";
  return (
    <section className="audio-transcript" aria-label={vi ? "Bài học nói bằng chữ" : id ? "Pelajaran lisan dalam teks" : am ? "የተነገረው ትምህርት በጽሑፍ" : ha ? "Darasin da aka yi magana a rubuce" : bn ? "বলা পাঠটি লেখায়" : hi ? "बोला गया पाठ शब्दों में" : ar ? "الدرس المنطوق كتابةً" : sw ? "Somo la kusikiliza kwa maandishi" : es ? "La lección hablada en palabras" : pt ? "A lição falada em palavras" : fr ? "La leçon parlée en mots" : "The spoken lesson in words"} lang={lang}>
      <h2 className="audio-transcript-title">{pt && heading === "Read the spoken lesson" ? "Ler a lição falada" : sw && heading === "Read the spoken lesson" ? "Soma somo linalosikilizwa" : ar && heading === "Read the spoken lesson" ? "اقرأ الدرس المنطوق" : hi && heading === "Read the spoken lesson" ? "बोला गया पाठ पढ़िए" : id && heading === "Read the spoken lesson" ? "Baca pelajaran lisan" : vi && heading === "Read the spoken lesson" ? "Đọc bài học bằng lời" : am && heading === "Read the spoken lesson" ? "የተነገረውን ትምህርት ያንብቡ" : ha && heading === "Read the spoken lesson" ? "Karanta darasin magana" : bn && heading === "Read the spoken lesson" ? "বলা পাঠ পড়ুন" : fr && heading === "Read the spoken lesson" ? "Lire la leçon parlée" : heading}</h2>
      <p className="small muted" style={{ margin: "2px 0 8px" }}>
        {vi
          ? "Mỗi bước được viết ra ở đây theo đúng thứ tự của giọng nói. Bạn có thể đọc toàn bộ bài học mà không cần phát âm thanh và không cần bấm Tiếp theo."
          : id
          ? "Setiap langkah ditulis di sini dalam urutan suaranya. Anda dapat membaca seluruh pelajaran tanpa memutar suara dan tanpa menekan Berikutnya."
          : am
          ? "እያንዳንዱ ደረጃ ድምጹ በሚናገርበት ቅደም ተከተል እዚህ ተጽፏል። ምንም ድምጽ ሳያጫውቱና ቀጣይን ሳይጫኑ ሙሉውን ትምህርት ማንበብ ይችላሉ።"
          : ha
          ? "Kowane mataki an rubuta shi a nan a yadda muryar take magana. Kana iya karanta dukkan darasin ba tare da kunna sauti ba kuma ba tare da danna Na gaba ba."
          : bn
          ? "প্রতিটি ধাপ যেভাবে শোনানো হয় সেভাবেই এখানে লেখা আছে। কোনো শব্দ না চালিয়ে এবং পরের ধাপে না চেপে আপনি পুরো পাঠ পড়তে পারেন।"
          : hi
          ? "हर चरण उसी क्रम में यहाँ लिखा है जिस क्रम में आवाज़ बोलती है। आप कोई ध्वनि चलाए बिना और अगला दबाए बिना पूरा पाठ पढ़ सकते हैं।"
          : ar
          ? "كل خطوة مكتوبة هنا بالترتيب الذي ينطق به الصوت. يمكنك قراءة الدرس كاملًا دون تشغيل أي صوت ودون الضغط على التالي."
          : sw
          ? "Kila hatua imeandikwa hapa kwa mpangilio. Unaweza kusoma somo lote bila kucheza sauti na bila kubonyeza Endelea."
          : es
          ? "Cada paso está escrito aquí en el orden en que lo dice la voz. Puedes leer toda la lección sin reproducir sonido y sin pulsar Siguiente."
          : pt
          ? "Cada passo está escrito aqui na ordem em que a voz o diz. Você pode ler a lição inteira sem reproduzir som e sem pressionar Próximo."
          : sw
          ? "Kila hatua imeandikwa hapa kwa mpangilio ambao sauti inaisoma. Unaweza kusoma somo lote bila kucheza sauti na bila kubonyeza Endelea."
          : fr
          ? "Chaque étape est écrite ici dans l'ordre où la voix la dit. Tu peux lire toute la leçon sans lancer de son et sans appuyer sur Suivant."
          : "Every frame is written out here in the order the voice speaks it. You can read the whole lesson without playing any sound and without pressing Next."}
      </p>
      <ol className="audio-transcript-list">
        {frames.map((frame) => (
          <li key={frame.id} className="audio-transcript-item">
            <p className="eyebrow" style={{ margin: 0 }}>{frame.eyebrow}</p>
            <p className="audio-caption">
              <MathText text={frame.caption} />
            </p>
            {frame.notation && frame.readNotation !== false ? (
              <p className="audio-notation math-notation">
                <MathText text={frame.notation} />
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
