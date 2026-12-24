"use client";

// ─────────────────────────────────────────────────────────────────────────────
// A SUBJECT'S LESSON, HEARD FIRST.
//
// This is the rung above the shared player: the lesson's own authored frames,
// the concept's own diagram, and a spoken statement of what the marked check
// will ask. Nothing here replaces the lesson below — the full read, the
// worked examples, the flashcards, the quick check, the marked assessment and
// the misconception contrast all still render. This is how a learner who reads
// slowly gets INTO that lesson.
//
// The same component serves maths, chemistry, physics, biology and computing. It takes
// the SUBJECT from the lesson itself, so a new subject cannot be half-wired.
// The component serves the authored lessons in their own language. A translated
// heading over English teaching is the silent mixture the project forbids.
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef, useState } from "react";
import type { AuthoredLesson } from "@/lib/lesson-contract";
import { audioFramesFor, type AudioLessonFigure } from "@/lib/lesson-audio-frames";
import { markedCheckAudio, markedCheckInstructions } from "@/lib/lesson-audio-config";
import { speak, stopSpeaking } from "@/lib/access";
import LessonAudioPlayer from "@/components/lesson-audio-player";
import AudioTranscript from "@/components/audio-transcript";

export default function SubjectLesson({
  lesson,
  figure,
  lang = "en",
  showTranscript = true,
  showIntro = true,
}: {
  lesson: AuthoredLesson;
  figure: AudioLessonFigure;
  lang?: string;
  /** FALSE on the public lesson page, which renders its own transcript below
   *  the player; avoids printing the same 22 frames twice. */
  showTranscript?: boolean;
  /** FALSE where the page prints its own one-line voice notice instead of the
   *  long how-it-works paragraph. */
  showIntro?: boolean;
}) {
  const bn = lang === "bn";
  const ha = lang === "ha";
  const id = lang === "id";
  const vi = lang === "vi";
  const am = lang === "am";
  const es = lang === "es";
  const fr = lang === "fr";
  const pt = lang === "pt";
  const sw = lang === "sw";
  const ar = lang === "ar";
  const hi = lang === "hi";
  const frames = audioFramesFor(lesson, figure, lang);
  const instructions = markedCheckInstructions(lesson.subject, lang);
  const [instructionsFailed, setInstructionsFailed] = useState(false);
  const [instructionsPlaying, setInstructionsPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => () => {
    audio.current?.pause();
    stopSpeaking();
  }, []);

  const playInstructions = () => {
    const element = audio.current;
    if (!element || instructionsFailed) {
      speak(instructions, lang);
      return;
    }
    if (element.paused) {
      void element.play().then(() => setInstructionsPlaying(true)).catch(() => {
        setInstructionsFailed(true);
        speak(instructions, lang);
      });
    } else {
      element.pause();
      setInstructionsPlaying(false);
    }
  };

  return (
    <section className="card audio-card" aria-label={vi ? "Đọc hoặc nghe bài học này" : id ? "Baca atau dengarkan pelajaran ini" : am ? "ይህን ትምህርት ያንብቡ ወይም ያዳምጡ" : ha ? "Karanta ko saurare wannan darasin" : bn ? "এই পাঠটি পড়ুন বা শুনুন" : es ? "Lee o escucha esta lección" : pt ? "Leia ou ouça esta lição" : sw ? "Soma au sikiliza somo hili" : ar ? "اقرأ أو استمع إلى هذا الدرس" : hi ? "यह पाठ पढ़िए या सुनिए" : fr ? "Lis ou écoute cette leçon" : "Read or listen to this lesson"} lang={lang}>
      <p className="eyebrow" style={{ margin: 0 }}>{vi ? "Đọc hoặc nghe" : id ? "Baca atau dengarkan" : am ? "ያንብቡ ወይም ያዳምጡ" : ha ? "Karanta ko saurare" : bn ? "পড়ুন বা শুনুন" : es ? "Lee o escucha" : pt ? "Leia ou ouça" : sw ? "Soma au sikiliza" : ar ? "اقرأ أو استمع" : hi ? "पढ़िए या सुनिए" : fr ? "Lire ou écouter" : "Read or listen"}</p>
      <h2 className="audio-title">{vi ? "Đọc bài học này, hoặc nghe từng bước ngắn" : id ? "Baca pelajaran ini, atau dengarkan dalam langkah-langkah pendek" : am ? "ትምህርቱን ያንብቡ፣ ወይም በአጭር ደረጃዎች ያዳምጡ" : ha ? "Karanta darasin, ko saurare shi a kananan matakai" : bn ? "পাঠটি পড়ুন, বা ছোট ছোট ধাপে শুনুন" : es ? "Lee la lección o escúchala en pasos cortos" : pt ? "Leia a lição ou ouça em passos curtos" : sw ? "Soma somo hili, au lisikilize kwa hatua fupi" : ar ? "اقرأ هذا الدرس أو استمع إليه في خطوات قصيرة" : hi ? "इस पाठ को पढ़िए या छोटे चरणों में सुनिए" : fr ? "Lis la leçon ou écoute-la en étapes courtes" : "Read the lesson, or hear it one short step at a time"}</h2>

      {/* THE PLAYER COMES BEFORE THE EXPLANATION. At 360 px the three-line
          explanation pushed Play to y=722 on a 740 px screen, so the one
          control the card exists for was half cut off. The player is the
          teaching; the sentence about how it works can follow it. */}
      <LessonAudioPlayer frames={frames} lang={lang} label={vi ? "Nghe bài học này" : id ? "Dengarkan pelajaran ini" : am ? "ትምህርቱን ያዳምጡ" : ha ? "Saurari darasin" : bn ? "পাঠটি শুনুন" : es ? "Escuchar esta lección" : pt ? "Ouvir esta lição" : sw ? "Sikiliza somo hili" : ar ? "استمع إلى هذا الدرس" : hi ? "यह पाठ सुनिए" : fr ? "Écouter cette leçon" : `Listen to ${lesson.conceptId}`} />
      {showIntro && <p className="small muted audio-intro-note">
        {vi
          ? "Mỗi bước có hai câu, một hình và giọng đọc riêng. Những từ giống nhau được in dưới hình và viết đầy đủ ở bên dưới. Giọng này do máy tạo và chỉ nói tiếng Việt. Bản thu là bản nháp; chưa có giáo viên bản ngữ nào kiểm tra. Không có gì được phát cho đến khi bạn bấm Phát."
          : id
          ? "Dua kalimat, satu gambar, dan suaranya sendiri untuk setiap langkah. Kata-kata yang sama dicetak di bawah gambar dan semuanya ditulis di bawah. Suara ini dibuat komputer dan hanya berbicara bahasa Indonesia. Rekaman ini draf; belum ada guru penutur asli yang memeriksanya. Tidak ada yang diputar sampai Anda menekan Putar."
          : am
          ? "ለእያንዳንዱ ደረጃ ሁለት ዓረፍተ ነገሮች፣ አንድ ሥዕልና የራሱ ድምጽ። ተመሳሳዩ ቃላት ከሥዕሉ በታች ታትመዋል፣ ሁሉም ከዚህ በታችም ተጽፈዋል። ድምጹ በማሽን የተሠራና አማርኛ ብቻ የሚናገር ነው። ቅጂው ረቂቅ ነው፤ ተወላጅ አስተማሪ አላረጋገጠውም። አጫውት እስኪጫኑ ድረስ ምንም አይነዛም።"
          : ha
          ? "Jumloli biyu, hoto ɗaya da muryarta don kowane mataki. Waɗannan kalmomin an buga su a ƙarƙashin hoton kuma an rubuta su duka a ƙasa. Muryar na'ura ce kuma tana magana da Hausa kawai. Rikodin rubutu ne; babu malamin Hausa na asali da ya duba shi tukuna. Babu abin da yake kunna har sai ka danna Kunna."
          : bn
          ? "প্রতিটি ধাপে দুটি বাক্য, একটি ছবি আর তার নিজের কণ্ঠ। একই কথা ছবির নিচে ছাপা আছে এবং নিচে সব লেখা আছে। কণ্ঠটি যন্ত্রের, বাংলায় কথা বলে। রেকর্ডিংটি খসড়া; দেশি শিক্ষক এখনও যাচাই করেননি। চালান চাপা পর্যন্ত কিছু বাজে না।"
          : es
          ? "Dos frases, una imagen y su propia voz para cada paso. Las mismas palabras se imprimen bajo la imagen y se escriben todas abajo. La voz es generada por ordenador y habla solo español. La grabación es un borrador; ningún profesor nativo la ha revisado. No se reproduce nada hasta que pulsas Reproducir."
          : pt
          ? "Duas frases, uma imagem e a própria voz em cada passo. As mesmas palavras são impressas sob a imagem e todas aparecem escritas abaixo. A voz é gerada por computador e fala apenas português. A gravação é um rascunho; nenhum professor nativo de português a revisou ainda. Nada é reproduzido até você tocar em Reproduzir."
          : sw
          ? "Sentensi mbili, picha moja na sauti yake kwa kila hatua. Maneno yale yale yamechapishwa chini ya picha na yote yameandikwa chini. Sauti imetengenezwa na kompyuta na inazungumza Kiswahili tu. Rekodi ni rasimu; mwalimu asilia wa Kiswahili hajakagua bado. Hakuna kinachochezwa hadi ubonyeze Cheza."
          : ar
          ? "جملتان وصورة وصوتها الخاص لكل خطوة. الكلمات نفسها مطبوعة تحت الصورة ومكتوبة كلها أدناه. الصوت مولَّد بالحساب ويتحدث العربية فقط. التسجيل مسودة؛ لم يراجعه معلم عربي ناطق بعد. لا شيء يُشغَّل حتى تضغط تشغيل."
          : hi
          ? "हर चरण में दो वाक्य, एक चित्र और उसकी अपनी आवाज़ है। वही शब्द चित्र के नीचे छपे हैं और सब नीचे लिखे हैं। आवाज़ मशीन से बनी है और केवल हिंदी बोलती है। रिकॉर्डिंग एक मसौदा है; किसी मूल हिंदी शिक्षक ने इसे नहीं देखा है। जब तक आप चलाइए नहीं दबाते, कुछ नहीं चलता।"
          : fr
          ? "Deux phrases, une image et sa propre voix pour chaque étape. Les mêmes mots sont imprimés sous l'image et tous sont écrits plus bas. La voix est générée par ordinateur et ne parle que français. L'enregistrement est un brouillon ; aucun enseignant natif ne l'a encore vérifié. Rien ne se joue tant que tu n'as pas touché Lire."
          : "Two sentences, one picture and its own voice for each frame. The same words are printed under the picture and all of them are written out below. The voice is computer-generated and speaks English only. No person has listened to this recording yet. Nothing plays until you tap Play."}
      </p>}

      {showTranscript && (
        <AudioTranscript frames={frames} lang={lang} heading={vi ? "Đọc từng bước" : id ? "Baca setiap langkah" : am ? "እያንዳንዱን ደረጃ ያንብቡ" : ha ? "Karanta kowane mataki" : bn ? "প্রতিটি ধাপ পড়ুন" : es ? "Lee cada paso" : pt ? "Ler cada passo" : sw ? "Soma kila hatua" : ar ? "اقرأ كل خطوة" : hi ? "हर चरण पढ़िए" : fr ? "Lire chaque étape" : "Read every frame"} />
      )}

      <div className="audio-marked">

        <p className="audio-marked-title">{vi ? "Phần kiểm tra có chấm điểm cũng được đọc" : id ? "Pemeriksaan bertanda juga diucapkan" : am ? "የነጥብ ማረጋገጫውም ይነበባል" : ha ? "Ana kuma karanta gwajin da ake yi wa alama" : bn ? "নম্বরসহ যাচাইও শোনানো হয়" : es ? "La comprobación calificada también se escucha" : pt ? "A verificação avaliada também é falada" : sw ? "Ukaguzi wa alama pia husemwa" : ar ? "الاختبار المُصحَّح يُقرأ أيضًا" : hi ? "अंकित जाँच भी सुनाई जाती है" : fr ? "La vérification notée est aussi lue" : "The marked check is spoken too"}</p>
        <p className="small muted" style={{ margin: "2px 0 8px" }}>
          {vi
            ? "Bấm phát trước khi bắt đầu bài kiểm tra. Bạn sẽ nghe bài kiểm tra hỏi gì và câu trả lời của bạn được chấm như thế nào. Bản thân câu hỏi có nút âm thanh riêng bên cạnh."
            : id
            ? "Tekan putar sebelum memulai pemeriksaan. Anda akan mendengar apa yang ditanyakan pemeriksaan dan bagaimana jawaban Anda dinilai. Pertanyaan itu sendiri memiliki tombol suara di sampingnya."
            : am
            ? "ማረጋገጫውን ከመጀመርዎ በፊት አጫውትን ይጫኑ። ማረጋገጫው ምን እንደሚጠይቅና መልስዎ እንዴት እንደሚመዘን ይሰማሉ። ጥያቄው በጎኑ የራሱ የድምጽ ቁልፍ አለው።"
            : ha
            ? "Danna kunna kafin ka fara gwajin. Za ka ji abin da gwajin yake tambaya da yadda ake yi wa amsarka alama. Tambayar tana da nata maɓallin sauti a gefenta."
            : bn
            ? "যাচাই শুরুর আগে চালান চাপুন। যাচাই কী জিজ্ঞাসা করে এবং আপনার উত্তর কীভাবে নম্বর পায়, তা শুনবেন। প্রশ্নটির পাশে নিজের শব্দ বোতাম আছে।"
            : es
            ? "Pulsa reproducir antes de empezar la comprobación. Oirás qué pregunta la comprobación y cómo se califica tu respuesta. La pregunta tiene su propio botón de sonido al lado."
            : pt
            ? "Toque em reproduzir antes de começar a verificação. Você vai ouvir o que a verificação pede e como sua resposta é avaliada. A própria pergunta tem um botão de som ao lado."
            : sw
            ? "Bonyeza cheza kabla ya kuanza ukaguzi. Utasikia ukaguzi unauliza nini na jibu lako linakaguliwa vipi. Swali lenyewe lina kitufe chake cha sauti kando."
            : ar
            ? "اضغط تشغيل قبل أن تبدأ الاختبار. ستسمع ما يسأله الاختبار وكيف تُصحَّح إجابتك. وللسؤال نفسه زر صوت بجانبه."
            : hi
            ? "जाँच शुरू करने से पहले चलाइए दबाइए। आप सुनेंगे कि जाँच क्या पूछती है और आपका उत्तर कैसे जाँचा जाता है। प्रश्न के पास ही उसका ध्वनि बटन है।"
            : fr
            ? "Touche Lire avant de commencer la vérification. Tu entendras ce que demande la vérification et comment ta réponse est notée. La question elle-même a son bouton sonore à côté."
            : "Tap play before you start the check. You will hear what the check asks and how your answer is marked. The question itself has a sound button beside it."}
        </p>
        <audio
          ref={audio}
          data-audio-instructions-el="1"
          src={markedCheckAudio(lesson.subject, lang)}
          preload="none"
          onEnded={() => setInstructionsPlaying(false)}
          onError={() => setInstructionsFailed(true)}
        />
        <button
          type="button"
          className="audio-btn"
          data-audio-instructions="1"
          data-label-paused={vi ? "▶ Phát hướng dẫn kiểm tra" : id ? "▶ Putar petunjuk pemeriksaan" : am ? "▶ የማረጋገጫ መመሪያውን አጫውት" : ha ? "▶ Kunna umarnin gwajin" : bn ? "▶ যাচাইয়ের নির্দেশনা চালান" : es ? "▶ Reproducir las instrucciones de la comprobación" : pt ? "▶ Reproduzir as instruções da verificação" : sw ? "▶ Cheza maelekezo ya ukaguzi" : ar ? "▶ تشغيل تعليمات الاختبار" : hi ? "▶ जाँच के निर्देश चलाइए" : fr ? "▶ Lire les instructions de la vérification" : "▶ Play the check instructions"}
          data-label-playing={vi ? "❚❚ Tạm dừng hướng dẫn" : id ? "❚❚ Jeda petunjuk" : am ? "❚❚ መመሪያውን ለአፍታ ማቆም" : ha ? "❚❚ Tsayar da umarnin" : bn ? "❚❚ নির্দেশনা থামান" : es ? "❚❚ Pausar las instrucciones" : pt ? "❚❚ Pausar as instruções" : sw ? "❚❚ Simamisha maelekezo" : ar ? "❚❚ إيقاف التعليمات مؤقتًا" : hi ? "❚❚ निर्देश रोकिए" : fr ? "❚❚ Mettre les instructions en pause" : "❚❚ Pause the instructions"}
          data-instructions-text={instructions}
          onClick={playInstructions}
        >
          {instructionsPlaying
            ? (vi ? "❚❚ Tạm dừng hướng dẫn" : id ? "❚❚ Jeda petunjuk" : am ? "❚❚ መመሪያውን ለአፍታ ማቆም" : ha ? "❚❚ Tsayar da umarnin" : bn ? "❚❚ নির্দেশনা থামান" : es ? "❚❚ Pausar las instrucciones" : pt ? "❚❚ Pausar as instruções" : sw ? "❚❚ Simamisha maelekezo" : ar ? "❚❚ إيقاف التعليمات مؤقتًا" : hi ? "❚❚ निर्देश रोकिए" : fr ? "❚❚ Mettre les instructions en pause" : "❚❚ Pause the instructions")
            : (vi ? "▶ Phát hướng dẫn kiểm tra" : id ? "▶ Putar petunjuk pemeriksaan" : am ? "▶ የማረጋገጫ መመሪያውን አጫውት" : ha ? "▶ Kunna umarnin gwajin" : bn ? "▶ যাচাইয়ের নির্দেশনা চালান" : es ? "▶ Reproducir las instrucciones de la comprobación" : pt ? "▶ Reproduzir as instruções da verificação" : sw ? "▶ Cheza maelekezo ya ukaguzi" : ar ? "▶ تشغيل تعليمات الاختبار" : hi ? "▶ जाँच के निर्देश चलाइए" : fr ? "▶ Lire les instructions de la vérification" : "▶ Play the check instructions")}
        </button>
        <p className="audio-fallback" role="note" data-audio-instructions-fallback="1" hidden={!instructionsFailed}>
          {vi ? "Âm thanh hướng dẫn không tải được. Nội dung là: " : id ? "Audio petunjuk tidak termuat. Kata-katanya adalah: " : am ? "የመመሪያው ድምጽ አልመጣም። ቃላቱ፦ " : ha ? "Sautin umarnin bai shigo ba. Kalmomin su ne: " : bn ? "নির্দেশনার শব্দটি আসেনি। কথা হলো: " : es ? "El audio de las instrucciones no se cargó. Las palabras son: " : pt ? "O áudio das instruções não carregou. As palavras são: " : sw ? "Sauti ya maelekezo haikupakuliwa. Maneno ni: " : ar ? "لم يُحمَّل صوت التعليمات. الكلمات هي: " : hi ? "निर्देशों की आवाज़ लोड नहीं हुई। शब्द ये हैं: " : fr ? "Le son des instructions n'a pas chargé. Les mots sont : " : "The instructions audio did not load. The words are: "}{instructions}
        </p>
      </div>
    </section>
  );
}
