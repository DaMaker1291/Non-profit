import "@/lib/i18n"; // server: register every language dictionary
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { AuthoredLessonReading } from "@/components/authored-lesson";
import { AssessmentBlock } from "@/components/authored-assessment";
import { TaughtLessonReading } from "@/components/taught-lesson";
import { DraftNoticeDetails } from "@/components/draft-notice-details";
import { LessonPlanFigure } from "@/components/lesson-plan-figure";
import AudioTranscript from "@/components/audio-transcript";
import SubjectLesson from "@/components/subject-lesson";
import { hasRecordedAudio, isAudioSubject } from "@/lib/lesson-audio-config";
import { hasRecordedLessonAudio } from "@/lib/lesson-audio-coverage";
import { audioPlayerLabels } from "@/lib/lesson-audio-labels";
import { frameFigureFor } from "@/lib/lesson-frame-figures";
import { swahiliPlanFigure } from "@/lib/lesson-plan-figures-sw";
import { arabicPlanFigure } from "@/lib/lesson-plan-figures-ar";
import { hindiPlanFigure } from "@/lib/lesson-plan-figures-hi";
import { bengaliPlanFigure } from "@/lib/lesson-plan-figures-bn";
import { hausaPlanFigure } from "@/lib/lesson-plan-figures-ha";
import { amharicPlanFigure } from "@/lib/lesson-plan-figures-am";
import { indonesianPlanFigure } from "@/lib/lesson-plan-figures-id";
import { vietnamesePlanFigure } from "@/lib/lesson-plan-figures-vi";
import { spanishPlanFigure } from "@/lib/lesson-plan-figures-es";
import { frenchPlanFigure } from "@/lib/lesson-plan-figures-fr";
import { portuguesePlanFigure } from "@/lib/lesson-plan-figures-pt";
import { audioFramesFor, audioFigureFor } from "@/lib/lesson-audio-frames";
import LessonStudio from "@/components/lesson-studio";
import PublicLessonAccountCta from "@/components/public-lesson-account-cta";
import PublicLessonProgress from "@/components/public-lesson-progress";
import SpeakButton from "@/components/speak-button";
import { LessonResourceSet } from "@/components/lesson-resource-set";
import { lessonStudioFor } from "@/lib/lesson-storyboard";
import { clientAssessmentView, gradableAssessmentRefs } from "@/lib/lesson-assessment";
import { planFor } from "@/lib/lesson-plans";
import { lessonResourceSet } from "@/lib/resource-set";
import { PUBLIC_REVIEW_THRESHOLD } from "@/lib/public-progress";
import { CONCEPTS, getConcept } from "@/lib/genome";
import { authoredLessonFor } from "@/lib/lessons/authored";
import { swahiliLessonFor, swahiliNextLesson, swahiliPreviousLesson, swahiliTitleFor } from "@/lib/lessons/authored/sw";
import { frenchLessonFor, frenchNextLesson, frenchPreviousLesson, frenchTitleFor } from "@/lib/lessons/authored/fr";
import { portugueseLessonFor, portugueseNextLesson, portuguesePreviousLesson, portugueseTitleFor } from "@/lib/lessons/authored/pt";
import { spanishLessonFor, spanishNextLesson, spanishPreviousLesson, spanishTitleFor } from "@/lib/lessons/authored/es";
import { arabicLessonFor, arabicNextLesson, arabicPreviousLesson, arabicTitleFor } from "@/lib/lessons/authored/ar";
import { hindiLessonFor, hindiNextLesson, hindiPreviousLesson, hindiTitleFor } from "@/lib/lessons/authored/hi";
import { bengaliLessonFor, bengaliNextLesson, bengaliPreviousLesson, bengaliTitleFor } from "@/lib/lessons/authored/bn";
import { hausaNextLesson, hausaPreviousLesson, hausaBlurbFor, hausaLessonFor, hausaTitleFor } from "@/lib/lessons/authored/ha";
import { amharicNextLesson, amharicPreviousLesson, amharicBlurbFor, amharicLessonFor, amharicTitleFor } from "@/lib/lessons/authored/am";
import { indonesianNextLesson, indonesianPreviousLesson, indonesianBlurbFor, indonesianLessonFor, indonesianTitleFor } from "@/lib/lessons/authored/id";
import { vietnameseNextLesson, vietnamesePreviousLesson, vietnameseBlurbFor, vietnameseLessonFor, vietnameseTitleFor } from "@/lib/lessons/authored/vi";
import { lessonUi } from "@/lib/lesson-ui-i18n";
import { cblurb, ctitle } from "@/lib/content-i18n";
import { subjectLabel } from "@/lib/subjects";
import {
  PUBLIC_LESSON_IDS,
  hasPublicLesson,
  publicLessonPath,
  publicLessonsFor,
} from "@/lib/public-lessons";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { siteOrigin } from "@/lib/server/seo";
import type { Concept } from "@/lib/types";

/**
 * THE PUBLIC LESSON PAGE — the whole lesson, with no account.
 *
 * This route used to publish the readable half of a concept: the plan's
 * objective and paragraphs, then a link to the practice behind the sign-in
 * wall. Two things were wrong with that, and both mattered to a learner with no
 * course and no account:
 *
 *   · it only existed for the 24 concepts with a hand-written PLAN, although
 *     all 136 concepts have a complete authored LESSON;
 *   · even for those 24, it stopped before guided practice, the independent
 *     assessment, the transfer task and spaced retrieval — the parts that turn
 *     reading into learning.
 *
 * The page now renders the authored lesson itself. Nothing is generated, and no
 * plan text is substituted: `authoredLessonFor` answers null when no lesson
 * exists, and the route is a 404 rather than a thin page. `learnerId={null}` is
 * deliberate — a visitor can read, attempt the guided items and compare with the
 * authored answers; the assessment says plainly that recording it needs a
 * profile. Marked practice is one click away at `/try/<concept>`, which creates
 * an anonymous learner only when the visitor answers.
 *
 * Every lesson is also a step in a path. `publicLessonPath` returns the previous
 * and next idea in genome order, so a learner can start at Place value and keep
 * going without a course, a diagnostic or a decision they do not understand.
 */



export const dynamicParams = false;

export function generateStaticParams() {
  return PUBLIC_LESSON_IDS.map((concept) => ({ concept }));
}

export async function generateMetadata(
  { params, searchParams }: { params: Promise<{ concept: string }>; searchParams?: Promise<{ lang?: string }> },
): Promise<Metadata> {
  const [{ concept }, query] = await Promise.all([params, searchParams ?? Promise.resolve({} as { lang?: string })]);
  const found = getConcept(concept);
  const lesson = found ? authoredLessonFor(found.id) : null;
  if (!found || !lesson || !hasPublicLesson(found.id)) {
    return { title: "Lesson not found", robots: { index: false, follow: false } };
  }
  if (query.lang === "vi" && vietnameseLessonFor(found.id)) {
    const viTitle = vietnameseTitleFor(found.id);
    return pageMetadata({
      title: `${viTitle} — bài học miễn phí, ví dụ mẫu và luyện tập`,
      description: `${vietnameseBlurbFor(found.id) ?? cblurb("vi", found.id)} Bài học đầy đủ: ý tưởng được giải thích, luyện tập có hướng dẫn, bài kiểm tra tự chấm và bài vận dụng. Miễn phí, không cần tài khoản để đọc. Bản tiếng Việt là bản nháp của máy, chưa có giáo viên người Việt bản ngữ kiểm tra.`,
      path: `/concepts/${found.id}?lang=vi`,
      type: "article",
    });
  }
  if (query.lang === "es" && spanishLessonFor(found.id)) {
    const esTitle = spanishTitleFor(found.id);
    return pageMetadata({
      title: `${esTitle} — lección gratuita, ejemplo resuelto y práctica`,
      description: `${cblurb("es", found.id)} La lección completa: la idea explicada, práctica guiada con comentarios, una evaluación independiente y una tarea de transferencia. Gratis, sin cuenta para leer. Borrador de español pendiente de revisión de un profesor nativo.`,
      path: `/concepts/${found.id}?lang=es`,
      type: "article",
    });
  }
  if (query.lang === "fr" && frenchLessonFor(found.id)) {
    const frTitle = frenchTitleFor(found.id);
    return pageMetadata({
      title: `${frTitle} — leçon gratuite, exemple résolu et entraînement`,
      description: `${cblurb("fr", found.id)} La leçon complète : l'idée expliquée, un entraînement guidé avec des commentaires, une évaluation autonome et une tâche de transfert. Gratuit, sans compte pour lire. Version française provisoire en attente de vérification par un enseignant francophone natif.`,
      path: `/concepts/${found.id}?lang=fr`,
      type: "article",
    });
  }
  if (query.lang === "pt" && portugueseLessonFor(found.id)) {
    const ptTitle = portugueseTitleFor(found.id);
    return pageMetadata({
      title: `${ptTitle} — lição gratuita, exemplo resolvido e prática`,
      description: `${cblurb("pt", found.id)} A lição completa: a ideia explicada, prática guiada com comentários, uma avaliação independente e uma tarefa de transferência. Grátis, sem conta para ler. Versão portuguesa provisória à espera da revisão de um professor nativo de português.`,
      path: `/concepts/${found.id}?lang=pt`,
      type: "article",
    });
  }
  if (query.lang === "sw" && swahiliLessonFor(found.id)) {
    const swTitle = swahiliTitleFor(found.id);
    return pageMetadata({
      title: `${swTitle} — somo la bure, mfano uliotatuliwa na mazoezi`,
      description: `${cblurb("sw", found.id)} Somo kamili: wazo limeelezwa, mazoezi ya mwongozo yenye maoni, tathmini huru na kazi ya uhamishaji. Bila malipo, hakuna akaunti inayohitajika kusoma. Rasimu ya Kiswahili inasubiri ukaguzi wa mwalimu asilia wa Kiswahili.`,
      path: `/concepts/${found.id}?lang=sw`,
      type: "article",
    });
  }
  if (query.lang === "ar" && arabicLessonFor(found.id)) {
    const arTitle = arabicTitleFor(found.id);
    return pageMetadata({
      title: `${arTitle} — درس مجاني، مثال محلول وتدريب`,
      description: `${cblurb("ar", found.id)} الدرس الكامل: الفكرة مشروحة، وتدريب موجّه بتغذية راجعة، وتقييم مستقل ومهمة انتقال. مجاني، ولا حاجة إلى حساب للقراءة. النسخة العربية مسودة تنتظر مراجعة معلم عربي ناطق بالعربية.`,
      path: `/concepts/${found.id}?lang=ar`,
      type: "article",
    });
  }
  if (query.lang === "hi" && hindiLessonFor(found.id)) {
    const hiTitle = hindiTitleFor(found.id);
    return pageMetadata({
      title: `${hiTitle} — मुफ़्त पाठ, हल किया उदाहरण और अभ्यास`,
      description: `${cblurb("hi", found.id)} पूरा पाठ: विचार समझाया गया है, साथ में मार्गदर्शित अभ्यास, स्वतंत्र मूल्यांकन और स्थानांतरण कार्य। पढ़ने के लिए मुफ़्त, खाता ज़रूरी नहीं। हिंदी संस्करण एक मसौदा है और मूल हिंदी शिक्षक की समीक्षा की प्रतीक्षा में है।`,
      path: `/concepts/${found.id}?lang=hi`,
      type: "article",
    });
  }
  if (query.lang === "bn" && bengaliLessonFor(found.id)) {
    const bnTitle = bengaliTitleFor(found.id);
    return pageMetadata({
      title: `${bnTitle} — বিনামূল্যে পাঠ, সমাধান করা উদাহরণ ও অনুশীলন`,
      description: `${cblurb("bn", found.id)} সম্পূর্ণ পাঠ: ভাবটি ব্যাখ্যা করা আছে, সঙ্গে নির্দেশিত অনুশীলন, স্বতন্ত্র মূল্যায়ন ও স্থানান্তর কাজ। পড়ার জন্য বিনামূল্যে, অ্যাকাউন্ট লাগে না। বাংলা সংস্করণ একটি খসড়া এবং মাতৃভাষী বাংলা শিক্ষকের যাচাইয়ের অপেক্ষায়।`,
      path: `/concepts/${found.id}?lang=bn`,
      type: "article",
    });
  }
  if (query.lang === "ha" && hausaLessonFor(found.id)) {
    const haTitle = hausaTitleFor(found.id);
    return pageMetadata({
      title: `${haTitle} — darasi kyauta, misali da aka warware da aiki`,
      description: `${hausaBlurbFor(found.id) ?? cblurb("ha", found.id)} Cikakken darasi: an bayyana ra'ayin, tare da jagorantar aiki da kwararan amsa, kima mai zaman kansa da aikin canja wuri. Kyauta, ba a buƙatar asusu don karantawa. Sigar Hausa rubutu ne na farko kuma tana jiran dubawa daga malamin Hausa na asali.`,
      path: `/concepts/${found.id}?lang=ha`,
      type: "article",
    });
  }
  if (query.lang === "id" && indonesianLessonFor(found.id)) {
    const idTitle = indonesianTitleFor(found.id);
    return pageMetadata({
      title: `${idTitle} — pelajaran gratis, contoh dikerjakan, dan latihan`,
      description: `${indonesianBlurbFor(found.id) ?? cblurb("id", found.id)} Pelajaran lengkap: gagasan dijelaskan, latihan terbimbing, pemeriksaan mandiri, dan tugas penerapan. Gratis dibaca, tanpa akun. Versi bahasa Indonesia adalah draf mesin yang menunggu pemeriksaan guru penutur asli bahasa Indonesia.`,
      path: `/concepts/${found.id}?lang=id`,
      type: "article",
    });
  }
  if (query.lang === "am" && amharicLessonFor(found.id)) {
    const amTitle = amharicTitleFor(found.id);
    return pageMetadata({
      title: `${amTitle} — ነጻ ትምህርት፣ የተሰራ ምሳሌ እና ልምምድ`,
      description: `${amharicBlurbFor(found.id) ?? cblurb("am", found.id)} ሙሉ ትምህርት፦ ሐሳቡ ተብራርቷል፣ ከመመሪያ ጋር ልምምድ፣ ራሱን የቻለ ግምገማ እና የማስተላለፍ ተግባር። ለማንበብ ነጻ፣ መለያ አያስፈልግም። የአማርኛ ስሪት ረቂቅ ሲሆን የአማርኛ ተወላጅ መምህር ምርመራ ይጠብቃል።`,
      path: `/concepts/${found.id}?lang=am`,
      type: "article",
    });
  }

  return pageMetadata({
    title: `${found.title} — free lesson, worked example and practice`,
    description: `${found.blurb} The complete lesson: the idea explained, guided practice with authored feedback, an independent assessment and a transfer task. Free, no account needed to read.`,
    path: `/concepts/${found.id}`,
    type: "article",
  });
}

/** A link to the public door for a related concept. All authored lessons are
 *  public now; the fallback stays because a related concept without one must
 *  still lead somewhere useful rather than to a 404. */
function relatedHref(concept: Concept, lang = "en"): string {
  if (!hasPublicLesson(concept.id)) return `/try/${concept.id}`;
  if (lang === "es" && !spanishLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "fr" && !frenchLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "pt" && !portugueseLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "sw" && !swahiliLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "ar" && !arabicLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "hi" && !hindiLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "bn" && !bengaliLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "ha" && !hausaLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "id" && !indonesianLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "vi" && !vietnameseLessonFor(concept.id)) return `/concepts/${concept.id}`;
  if (lang === "am" && !amharicLessonFor(concept.id)) return `/concepts/${concept.id}`;
  return `/concepts/${concept.id}${lang === "es" ? "?lang=es" : lang === "fr" ? "?lang=fr" : lang === "pt" ? "?lang=pt" : lang === "sw" ? "?lang=sw" : lang === "ar" ? "?lang=ar" : lang === "hi" ? "?lang=hi" : lang === "bn" ? "?lang=bn" : lang === "ha" ? "?lang=ha" : lang === "am" ? "?lang=am" : lang === "id" ? "?lang=id" : lang === "vi" ? "?lang=vi" : ""}`;
}

function RelatedList({ title, concepts, lang = "en" }: { title: string; concepts: Concept[]; lang?: string }) {
  // A translated page lists only concepts that have a lesson in its language.
  // Sending a learner to a `?lang=xx` URL with no lesson serves English.
  const visible = lang === "es"
    ? concepts.filter((concept) => Boolean(spanishLessonFor(concept.id)))
    : lang === "fr"
      ? concepts.filter((concept) => Boolean(frenchLessonFor(concept.id)))
      : lang === "pt"
        ? concepts.filter((concept) => Boolean(portugueseLessonFor(concept.id)))
        : lang === "sw"
          ? concepts.filter((concept) => Boolean(swahiliLessonFor(concept.id)))
          : lang === "ar"
            ? concepts.filter((concept) => Boolean(arabicLessonFor(concept.id)))
            : lang === "hi"
              ? concepts.filter((concept) => Boolean(hindiLessonFor(concept.id)))
              : lang === "bn"
                ? concepts.filter((concept) => Boolean(bengaliLessonFor(concept.id)))
                : lang === "ha"
                  ? concepts.filter((concept) => Boolean(hausaLessonFor(concept.id)))
                  : lang === "am"
                    ? concepts.filter((concept) => Boolean(amharicLessonFor(concept.id)))
                    : lang === "id"
                      ? concepts.filter((concept) => Boolean(indonesianLessonFor(concept.id)))
                      : lang === "vi"
                        ? concepts.filter((concept) => Boolean(vietnameseLessonFor(concept.id)))
                        : concepts;
  if (visible.length === 0) return null;
  return (
    <section style={{ marginTop: 22 }}>
      <h2 className="visually-small" style={{ fontSize: "1.05rem" }}>{title}</h2>
      <ul className="lesson-list">
        {visible.map((concept) => (
          <li key={concept.id}>
            <Link href={relatedHref(concept, lang)}>{lang === "es" ? ctitle("es", concept.id) : lang === "fr" ? ctitle("fr", concept.id) : lang === "pt" ? (portugueseTitleFor(concept.id) ?? ctitle("pt", concept.id)) : lang === "sw" ? (swahiliTitleFor(concept.id) ?? ctitle("sw", concept.id)) : lang === "ar" ? (arabicTitleFor(concept.id) ?? ctitle("ar", concept.id)) : lang === "hi" ? (hindiTitleFor(concept.id) ?? ctitle("hi", concept.id)) : lang === "bn" ? (bengaliTitleFor(concept.id) ?? ctitle("bn", concept.id)) : lang === "ha" ? (hausaTitleFor(concept.id) ?? ctitle("ha", concept.id)) : lang === "am" ? (amharicTitleFor(concept.id) ?? ctitle("am", concept.id)) : lang === "id" ? (indonesianTitleFor(concept.id) ?? ctitle("id", concept.id)) : lang === "vi" ? (vietnameseTitleFor(concept.id) ?? ctitle("vi", concept.id)) : concept.title}</Link>
            <span className="small muted"> · {lang === "es" ? cblurb("es", concept.id) : lang === "fr" ? cblurb("fr", concept.id) : lang === "pt" ? cblurb("pt", concept.id) : lang === "sw" ? cblurb("sw", concept.id) : lang === "ar" ? cblurb("ar", concept.id) : lang === "hi" ? cblurb("hi", concept.id) : lang === "bn" ? cblurb("bn", concept.id) : lang === "ha" ? (hausaBlurbFor(concept.id) ?? cblurb("ha", concept.id)) : lang === "am" ? (amharicBlurbFor(concept.id) ?? cblurb("am", concept.id)) : lang === "id" ? (indonesianBlurbFor(concept.id) ?? cblurb("id", concept.id)) : lang === "vi" ? (vietnameseBlurbFor(concept.id) ?? cblurb("vi", concept.id)) : concept.blurb}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}


/** Round 15: the short words the lesson page needs above the fold and on the
 *  optional sections. Kept beside the page like the rest of its localized
 *  chrome, keyed by the LESSON language. */
const COPY15: Record<string, {
  freeLine: string;
  checkLink: string;
  moreTitle: string;
  moreLead: string;
  studySummary: string;
  cardsSummary: string;
  quickSummary: string;
  listenSummary: string;
  readSummary: string;
  howSummary: string;
  pictureTitle: string;
}> = {
  en: {
    freeLine: "Free. No account needed. Draft: no subject teacher has checked this lesson yet.",
    checkLink: "Now try the marked check \u2192",
    moreTitle: "More ways to study this lesson",
    moreLead: "Optional. Open only what helps you.",
    studySummary: "Flashcards and a quick check",
    cardsSummary: "Flashcards",
    quickSummary: "Quick check (not marked)",
    listenSummary: "Listen to the lesson",
    readSummary: "Read the full lesson",
    howSummary: "How this page works",
    pictureTitle: "The idea in a picture",
  },
  es: {
    freeLine: "Gratis. No hace falta cuenta. Borrador: ning\u00fan profesor de la materia la ha revisado todav\u00eda.",
    checkLink: "Ahora haz la comprobaci\u00f3n calificada \u2192",
    moreTitle: "M\u00e1s formas de estudiar esta lecci\u00f3n",
    moreLead: "Opcional. Abre solo lo que te ayude.",
    studySummary: "Tarjetas y una comprobaci\u00f3n r\u00e1pida",
    cardsSummary: "Tarjetas de memoria",
    quickSummary: "Comprobaci\u00f3n r\u00e1pida (sin nota)",
    listenSummary: "Escuchar la lecci\u00f3n",
    readSummary: "Leer la lecci\u00f3n completa",
    howSummary: "C\u00f3mo funciona esta p\u00e1gina",
    pictureTitle: "La idea en una imagen",
  },
  fr: {
    freeLine: "Gratuit. Aucun compte n\u00e9cessaire. Brouillon : aucun enseignant de la mati\u00e8re ne l'a encore relu.",
    checkLink: "Fais maintenant la v\u00e9rification not\u00e9e \u2192",
    moreTitle: "D'autres fa\u00e7ons d'\u00e9tudier cette le\u00e7on",
    moreLead: "Facultatif. Ouvre seulement ce qui t'aide.",
    studySummary: "Cartes m\u00e9moire et v\u00e9rification rapide",
    cardsSummary: "Cartes m\u00e9moire",
    quickSummary: "V\u00e9rification rapide (non not\u00e9e)",
    listenSummary: "\u00c9couter la le\u00e7on",
    readSummary: "Lire la le\u00e7on compl\u00e8te",
    howSummary: "Comment fonctionne cette page",
    pictureTitle: "L'id\u00e9e en image",
  },
  pt: {
    freeLine: "Gr\u00e1tis. N\u00e3o precisa de conta. Rascunho: nenhum professor da mat\u00e9ria o revisou ainda.",
    checkLink: "Agora fa\u00e7a a verifica\u00e7\u00e3o avaliada \u2192",
    moreTitle: "Mais formas de estudar esta li\u00e7\u00e3o",
    moreLead: "Opcional. Abra s\u00f3 o que ajuda.",
    studySummary: "Cart\u00f5es e uma verifica\u00e7\u00e3o r\u00e1pida",
    cardsSummary: "Cart\u00f5es de mem\u00f3ria",
    quickSummary: "Verifica\u00e7\u00e3o r\u00e1pida (n\u00e3o avaliada)",
    listenSummary: "Ouvir a li\u00e7\u00e3o",
    readSummary: "Ler a li\u00e7\u00e3o completa",
    howSummary: "Como esta p\u00e1gina funciona",
    pictureTitle: "A ideia numa imagem",
  },
  sw: {
    freeLine: "Bila malipo. Hakuna akaunti inayohitajika. Rasimu: hakuna mwalimu wa somo aliyelikagua bado.",
    checkLink: "Sasa fanya ukaguzi wa alama \u2192",
    moreTitle: "Njia zingine za kusoma somo hili",
    moreLead: "Si lazima. Fungua kinachokusaidia tu.",
    studySummary: "Kadi na ukaguzi wa haraka",
    cardsSummary: "Kadi za kumbukumbu",
    quickSummary: "Ukaguzi wa haraka (bila alama)",
    listenSummary: "Sikiliza somo",
    readSummary: "Soma somo kamili",
    howSummary: "Jinsi ukurasa huu unavyofanya kazi",
    pictureTitle: "Wazo katika picha",
  },
  ar: {
    freeLine: "\u0645\u062c\u0627\u0646\u064a. \u0644\u0627 \u062d\u0627\u062c\u0629 \u0625\u0644\u0649 \u062d\u0633\u0627\u0628. \u0645\u0633\u0648\u062f\u0629: \u0644\u0645 \u064a\u062a\u062d\u0642\u0642 \u0645\u0646\u0647\u0627 \u0623\u064a \u0645\u0639\u0644\u0645 \u0645\u0627\u062f\u0629 \u0628\u0639\u062f.",
    checkLink: "\u062c\u0631\u0651\u0628 \u0627\u0644\u0627\u062e\u062a\u0628\u0627\u0631 \u0627\u0644\u0645\u064f\u0635\u062d\u064e\u0651\u062d \u0627\u0644\u0622\u0646 \u2190",
    moreTitle: "\u0637\u0631\u0642 \u0623\u062e\u0631\u0649 \u0644\u062f\u0631\u0627\u0633\u0629 \u0647\u0630\u0627 \u0627\u0644\u062f\u0631\u0633",
    moreLead: "\u0627\u062e\u062a\u064a\u0627\u0631\u064a. \u0627\u0641\u062a\u062d \u0645\u0627 \u064a\u0633\u0627\u0639\u062f\u0643 \u0641\u0642\u0637.",
    studySummary: "\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062a \u0648\u0627\u062e\u062a\u0628\u0627\u0631 \u0633\u0631\u064a\u0639",
    cardsSummary: "\u0627\u0644\u0628\u0637\u0627\u0642\u0627\u062a",
    quickSummary: "\u0627\u062e\u062a\u0628\u0627\u0631 \u0633\u0631\u064a\u0639 (\u0628\u0644\u0627 \u0639\u0644\u0627\u0645\u0627\u062a)",
    listenSummary: "\u0627\u0633\u062a\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u062f\u0631\u0633",
    readSummary: "\u0627\u0642\u0631\u0623 \u0627\u0644\u062f\u0631\u0633 \u0643\u0627\u0645\u0644\u064b\u0627",
    howSummary: "\u0643\u064a\u0641 \u062a\u0639\u0645\u0644 \u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062d\u0629",
    pictureTitle: "\u0627\u0644\u0641\u0643\u0631\u0629 \u0641\u064a \u0635\u0648\u0631\u0629",
  },
  hi: {
    freeLine: "\u092e\u0941\u092b\u093c\u094d\u0924\u0964 \u0915\u094b\u0908 \u0916\u093e\u0924\u093e \u091c\u093c\u0930\u0942\u0930\u0940 \u0928\u0939\u0940\u0902\u0964 \u092e\u0938\u094c\u0926\u093e: \u0915\u093f\u0938\u0940 \u0935\u093f\u0937\u092f-\u0936\u093f\u0915\u094d\u0937\u0915 \u0928\u0947 \u0905\u092d\u0940 \u0907\u0938\u0947 \u091c\u093e\u0901\u091a\u093e \u0928\u0939\u0940\u0902 \u0939\u0948\u0964",
    checkLink: "\u0905\u092c \u0905\u0902\u0915\u093f\u0924 \u091c\u093e\u0901\u091a \u0915\u0940\u091c\u093f\u090f \u2192",
    moreTitle: "\u0907\u0938 \u092a\u093e\u0920 \u0915\u094b \u092a\u0922\u093c\u0928\u0947 \u0915\u0947 \u0914\u0930 \u0924\u0930\u0940\u0915\u0947",
    moreLead: "\u0935\u0948\u0915\u0932\u094d\u092a\u093f\u0915\u0964 \u0938\u093f\u0930\u094d\u092b\u093c \u0935\u0939\u0940 \u0916\u094b\u0932\u093f\u090f \u091c\u094b \u092e\u0926\u0926 \u0915\u0930\u0947\u0964",
    studySummary: "\u092b\u093c\u094d\u0932\u0948\u0936\u0915\u093e\u0930\u094d\u0921 \u0914\u0930 \u0924\u094d\u0935\u0930\u093f\u0924 \u091c\u093e\u0901\u091a",
    cardsSummary: "\u092b\u093c\u094d\u0932\u0948\u0936\u0915\u093e\u0930\u094d\u0921",
    quickSummary: "\u0924\u094d\u0935\u0930\u093f\u0924 \u091c\u093e\u0901\u091a (\u092c\u093f\u0928\u093e \u0905\u0902\u0915)",
    listenSummary: "\u092a\u093e\u0920 \u0938\u0941\u0928\u093f\u090f",
    readSummary: "\u092a\u0942\u0930\u093e \u092a\u093e\u0920 \u092a\u0922\u093c\u093f\u090f",
    howSummary: "\u092f\u0939 \u092a\u0943\u0937\u094d\u0920 \u0915\u0948\u0938\u0947 \u0915\u093e\u092e \u0915\u0930\u0924\u093e \u0939\u0948",
    pictureTitle: "\u091a\u093f\u0924\u094d\u0930 \u092e\u0947\u0902 \u0935\u093f\u091a\u093e\u0930",
  },
  bn: {
    freeLine: "\u09ac\u09bf\u09a8\u09be\u09ae\u09c2\u09b2\u09cd\u09af\u09c7\u0964 \u0995\u09cb\u09a8\u09cb \u0985\u09cd\u09af\u09be\u0995\u09be\u0989\u09a8\u09cd\u099f \u09b2\u09be\u0997\u09c7 \u09a8\u09be\u0964 \u0996\u09b8\u09dc: \u0995\u09cb\u09a8\u09cb \u09ac\u09bf\u09b7\u09df\u09b6\u09bf\u0995\u09cd\u09b7\u0995 \u098f\u0996\u09a8\u0993 \u098f\u099f\u09bf \u09af\u09be\u099a\u09be\u0987 \u0995\u09b0\u09c7\u09a8\u09a8\u09bf\u0964",
    checkLink: "\u098f\u0996\u09a8 \u09a8\u09ae\u09cd\u09ac\u09b0\u09b8\u09b9 \u09af\u09be\u099a\u09be\u0987 \u0995\u09b0\u09c1\u09a8 \u2192",
    moreTitle: "\u098f\u0987 \u09aa\u09be\u09a0\u099f\u09bf \u09aa\u09dc\u09be\u09b0 \u0986\u09b0\u0993 \u0989\u09aa\u09be\u09df",
    moreLead: "\u0990\u099a\u09cd\u099b\u09bf\u0995\u0964 \u09af\u09be \u09b8\u09be\u09b9\u09be\u09af\u09cd\u09af \u0995\u09b0\u09c7 \u09b6\u09c1\u09a7\u09c1 \u09a4\u09be\u0987 \u0996\u09c1\u09b2\u09c1\u09a8\u0964",
    studySummary: "\u09ab\u09cd\u09b2\u09cd\u09af\u09be\u09b6\u0995\u09be\u09b0\u09cd\u09a1 \u0993 \u09a6\u09cd\u09b0\u09c1\u09a4 \u09af\u09be\u099a\u09be\u0987",
    cardsSummary: "\u09ab\u09cd\u09b2\u09cd\u09af\u09be\u09b6\u0995\u09be\u09b0\u09cd\u09a1",
    quickSummary: "\u09a6\u09cd\u09b0\u09c1\u09a4 \u09af\u09be\u099a\u09be\u0987 (\u09a8\u09ae\u09cd\u09ac\u09b0 \u09b9\u09c0\u09a8)",
    listenSummary: "\u09aa\u09be\u09a0\u099f\u09bf \u09b6\u09c1\u09a8\u09c1\u09a8",
    readSummary: "\u09aa\u09c1\u09b0\u09cb \u09aa\u09be\u09a0 \u09aa\u09dc\u09c1\u09a8",
    howSummary: "\u098f\u0987 \u09aa\u09be\u09a4\u09be\u099f\u09bf \u0995\u09c0\u09ad\u09be\u09ac\u09c7 \u0995\u09be\u099c \u0995\u09b0\u09c7",
    pictureTitle: "\u099b\u09ac\u09bf\u09a4\u09c7 \u09ad\u09be\u09ac\u099f\u09bf",
  },
  ha: {
    freeLine: "Kyauta. Ba a bu\u0199atar asusu. Rubutu ne na farko: babu malamin Hausa da ya duba shi tukuna.",
    checkLink: "Yanzu gwada gwajin da aka yi wa alama \u2192",
    moreTitle: "Hanyoyi da yawa na koyon wannan darasi",
    moreLead: "Na za\u0253i. Bu\u0257e abin da zai taimaka kawai.",
    studySummary: "Katunan karatu da gwaji mai sauri",
    cardsSummary: "Katunan karatu",
    quickSummary: "Gwaji mai sauri (ba a yi wa alama ba)",
    listenSummary: "Saurari darasin",
    readSummary: "Karanta cikakken darasin",
    howSummary: "Yadda wannan shafi yake aiki",
    pictureTitle: "Ra'ayin a cikin hoto",
  },
  am: {
    freeLine: "\u1290\u133b \u1290\u12cd\u1362 \u1218\u1208\u12eb \u12ab\u12eb\u1235\u1348\u120d\u130d\u121d\u1362 \u1228\u1242\u1245\u1375 \u12e8\u1263\u1208\u1219\u12ab \u1218\u121d\u1205\u122d \u12a5\u1235\u12ab\u1201\u1295 \u12a0\u120d\u1308\u1218\u1308\u1218\u12cd\u121d\u1362",
    checkLink: "\u12a0\u1201\u1295 \u12e8\u1290\u1325\u1265 \u121d\u122d\u1218\u122b\u12cd\u1295 \u12ed\u121e\u12ad\u1229 \u2192",
    moreTitle: "\u12ed\u1205\u1295 \u1275\u121d\u1205\u122d\u1275 \u12e8\u121a\u12eb\u1320\u1291\u1260\u1275 \u1270\u1328\u121b\u122a \u1218\u1295\u1308\u12f6\u127d",
    moreLead: "\u12a0\u121b\u122b\u133d\u1362 \u12e8\u121a\u1228\u12f3\u12ce\u1295 \u1265\u127d \u12ed\u12ad\u1348\u1271\u1362",
    studySummary: "\u12ab\u122d\u12f6\u12cd\u1293 \u1348\u1323\u1295 \u121b\u1228\u130b\u1308\u1358",
    cardsSummary: "\u12ab\u122d\u12f6\u12cd",
    quickSummary: "\u1348\u1323\u1295 \u121b\u1228\u130b\u1308\u1358 (\u12e8\u12a0\u12ad\u1275\u121d \u12e8\u1208\u121d)",
    listenSummary: "\u1275\u121d\u1205\u122d\u1271\u1295 \u12eb\u12f3\u121d\u1329",
    readSummary: "\u1219\u1209\u12cd\u1295 \u1275\u121d\u1205\u122d\u1275 \u12eb\u1295\u1265\u1261",
    howSummary: "\u12ed\u1205 \u1308\u133d \u12a5\u1295\u12f4\u1275 \u12a5\u1295\u12f0\u121a\u1230\u122b",
    pictureTitle: "\u1200\u1233\u1261 \u1260\u1235\u12d5\u120d",
  },
  id: {
    freeLine: "Gratis. Tidak perlu akun. Draf: guru penutur asli bahasa Indonesia belum meninjaunya.",
    checkLink: "Sekarang coba pemeriksaan bertanda \u2192",
    moreTitle: "Cara lain mempelajari pelajaran ini",
    moreLead: "Opsional. Buka hanya yang membantu Anda.",
    studySummary: "Kartu dan pemeriksaan cepat",
    cardsSummary: "Kartu ingatan",
    quickSummary: "Pemeriksaan cepat (tidak dinilai)",
    listenSummary: "Dengarkan pelajaran",
    readSummary: "Baca pelajaran lengkap",
    howSummary: "Cara halaman ini bekerja",
    pictureTitle: "Gagasan dalam gambar",
  },
  vi: {
    freeLine: "Mi\u1ec5n ph\u00ed. Kh\u00f4ng c\u1ea7n t\u00e0i kho\u1ea3n. B\u1ea3n nh\u00e1p: gi\u00e1o vi\u00ean ng\u01b0\u1eddi Vi\u1ec7t b\u1ea3n ng\u1eef ch\u01b0a ki\u1ec3m tra b\u00e0i n\u00e0y.",
    checkLink: "Gi\u1edd h\u00e3y l\u00e0m ph\u1ea7n ki\u1ec3m tra c\u00f3 ch\u1ea5m \u0111i\u1ec3m \u2192",
    moreTitle: "C\u00e1ch kh\u00e1c \u0111\u1ec3 h\u1ecdc b\u00e0i n\u00e0y",
    moreLead: "T\u00f9y ch\u1ecdn. Ch\u1ec9 m\u1edf ph\u1ea7n gi\u00fap \u00edch cho b\u1ea1n.",
    studySummary: "Th\u1ebb ghi nh\u1edb v\u00e0 ki\u1ec3m tra nhanh",
    cardsSummary: "Th\u1ebb ghi nh\u1edb",
    quickSummary: "Ki\u1ec3m tra nhanh (kh\u00f4ng ch\u1ea5m \u0111i\u1ec3m)",
    listenSummary: "Nghe b\u00e0i h\u1ecdc",
    readSummary: "\u0110\u1ecdc to\u00e0n b\u1ed9 b\u00e0i h\u1ecdc",
    howSummary: "Trang n\u00e0y ho\u1ea1t \u0111\u1ed9ng nh\u01b0 th\u1ebf n\u00e0o",
    pictureTitle: "\u00dd t\u01b0\u1edfng trong m\u1ed9t h\u00ecnh",
  },
};

export default async function PublicLessonPage(
  { params, searchParams }: {
    params: Promise<{ concept: string }>;
    searchParams?: Promise<{ lang?: string | string[] }>;
  },
) {
  const { concept } = await params;
  const query = searchParams ? await searchParams : {};
  const requestedLang = (typeof query.lang === "string" ? query.lang : "").trim().toLowerCase();
  const c = getConcept(concept);
  const englishLesson = c ? authoredLessonFor(c.id) : null;
  const swLesson = c && requestedLang === "sw" ? swahiliLessonFor(c.id) : null;
  const frLesson = c && requestedLang === "fr" ? frenchLessonFor(c.id) : null;
  const ptLesson = c && requestedLang === "pt" ? portugueseLessonFor(c.id) : null;
  const esLesson = c && requestedLang === "es" ? spanishLessonFor(c.id) : null;
  const arLesson = c && requestedLang === "ar" ? arabicLessonFor(c.id) : null;
  const hiLesson = c && requestedLang === "hi" ? hindiLessonFor(c.id) : null;
  const bnLesson = c && requestedLang === "bn" ? bengaliLessonFor(c.id) : null;
  const haLesson = c && requestedLang === "ha" ? hausaLessonFor(c.id) : null;
  const amLesson = c && requestedLang === "am" ? amharicLessonFor(c.id) : null;
  const idLesson = c && requestedLang === "id" ? indonesianLessonFor(c.id) : null;
  const viLesson = c && requestedLang === "vi" ? vietnameseLessonFor(c.id) : null;
  const lesson = bnLesson ?? viLesson ?? idLesson ?? amLesson ?? haLesson ?? arLesson ?? hiLesson ?? esLesson ?? ptLesson ?? frLesson ?? swLesson ?? englishLesson;
  const lessonLang = bnLesson ? "bn" : viLesson ? "vi" : idLesson ? "id" : amLesson ? "am" : haLesson ? "ha" : arLesson ? "ar" : hiLesson ? "hi" : esLesson ? "es" : ptLesson ? "pt" : frLesson ? "fr" : swLesson ? "sw" : "en";
  const ui = lessonUi(lessonLang);
  const pageTitle = bnLesson && c
    ? bengaliTitleFor(c.id) ?? c.title
    : viLesson && c
    ? vietnameseTitleFor(c.id) ?? c.title
    : idLesson && c
    ? indonesianTitleFor(c.id) ?? c.title
    : amLesson && c
    ? amharicTitleFor(c.id) ?? c.title
    : haLesson && c
    ? hausaTitleFor(c.id) ?? c.title
    : arLesson && c
    ? arabicTitleFor(c.id) ?? c.title
    : hiLesson && c
    ? hindiTitleFor(c.id) ?? c.title
    : esLesson && c
    ? spanishTitleFor(c.id) ?? c.title
    : ptLesson && c
      ? portugueseTitleFor(c.id) ?? c.title
      : frLesson && c
        ? frenchTitleFor(c.id) ?? c.title
        : swLesson && c
          ? swahiliTitleFor(c.id) ?? c.title
          : c?.title ?? "";
  const path = c ? publicLessonPath(c.id) : null;
  const plan = c ? planFor(c.id) : null;

  if (!c || !lesson || !path) notFound();
  const audioFigure = audioFigureFor(
    lesson,
    lessonLang === "sw"
      ? swahiliPlanFigure(c?.id ?? "", plan?.figure ?? null)
      : lessonLang === "ar"
        ? arabicPlanFigure(c?.id ?? "", plan?.figure ?? null)
        : lessonLang === "hi"
          ? hindiPlanFigure(c?.id ?? "", plan?.figure ?? null)
          : lessonLang === "bn"
            ? bengaliPlanFigure(c?.id ?? "", plan?.figure ?? null)
            : lessonLang === "ha"
              ? hausaPlanFigure(c?.id ?? "", plan?.figure ?? null)
              : lessonLang === "am"
                ? amharicPlanFigure(c?.id ?? "", plan?.figure ?? null)
                : lessonLang === "id"
                  ? indonesianPlanFigure(c?.id ?? "", plan?.figure ?? null)
                  : lessonLang === "vi"
                    ? vietnamesePlanFigure(c?.id ?? "", plan?.figure ?? null)
                    : lessonLang === "es"
                      ? spanishPlanFigure(c?.id ?? "", plan?.figure ?? null)
                      : lessonLang === "fr"
                        ? frenchPlanFigure(c?.id ?? "", plan?.figure ?? null)
                        : lessonLang === "pt"
                          ? portuguesePlanFigure(c?.id ?? "", plan?.figure ?? null)
                          : lessonLang === "en" || lessonLang === "sw"
                            ? plan?.figure ?? null
                            : null,
  );
  const audioFrames = audioFigure ? audioFramesFor(lesson, audioFigure, lessonLang) : [];

  const base = siteOrigin();
  const taught = lesson.explanation.some((section) => Boolean(section.taught));
  const subjectName = subjectLabel(c.subject, lessonLang);
  const assessmentItems = gradableAssessmentRefs(lesson);
  const resourceSet = lessonResourceSet(c.id);
  const showResourceSet = lessonLang !== "es" && lessonLang !== "fr" && lessonLang !== "pt" && lessonLang !== "sw" && lessonLang !== "ar" && lessonLang !== "hi" && lessonLang !== "bn" && lessonLang !== "ha" && lessonLang !== "am" && lessonLang !== "id" && lessonLang !== "vi";
  const hasTeachingSources = showResourceSet && (resourceSet?.resources.some(
    (resource) => resource.origin === "external-teaching" && resource.id.startsWith("second:"),
  ) ?? false);
  const localizedTitle = (concept: Concept) =>
    lessonLang === "es"
      ? (spanishTitleFor(concept.id) ?? ctitle("es", concept.id))
      : lessonLang === "fr"
        ? (frenchTitleFor(concept.id) ?? ctitle("fr", concept.id))
        : lessonLang === "pt"
          ? (portugueseTitleFor(concept.id) ?? ctitle("pt", concept.id))
          : lessonLang === "sw"
            ? (swahiliTitleFor(concept.id) ?? ctitle("sw", concept.id))
            : lessonLang === "ar"
              ? (arabicTitleFor(concept.id) ?? ctitle("ar", concept.id))
              : lessonLang === "hi"
                ? (hindiTitleFor(concept.id) ?? ctitle("hi", concept.id))
                : lessonLang === "bn"
                  ? (bengaliTitleFor(concept.id) ?? ctitle("bn", concept.id))
                  : lessonLang === "ha"
                    ? (hausaTitleFor(concept.id) ?? ctitle("ha", concept.id))
                    : lessonLang === "id"
                      ? (indonesianTitleFor(concept.id) ?? ctitle("id", concept.id))
                      : lessonLang === "vi"
                        ? (vietnameseTitleFor(concept.id) ?? ctitle("vi", concept.id))
                        : concept.title;
  const spanishNext = lessonLang === "es" ? spanishNextLesson(c.id) : null;
  const spanishPrev = lessonLang === "es" ? spanishPreviousLesson(c.id) : null;
  const frenchNext = lessonLang === "fr" ? frenchNextLesson(c.id) : null;
  const frenchPrev = lessonLang === "fr" ? frenchPreviousLesson(c.id) : null;
  const ptNext = lessonLang === "pt" ? portugueseNextLesson(c.id) : null;
  const ptPrev = lessonLang === "pt" ? portuguesePreviousLesson(c.id) : null;
  const swNext = lessonLang === "sw" ? swahiliNextLesson(c.id) : null;
  const swPrev = lessonLang === "sw" ? swahiliPreviousLesson(c.id) : null;
  const arNext = lessonLang === "ar" ? arabicNextLesson(c.id) : null;
  const arPrev = lessonLang === "ar" ? arabicPreviousLesson(c.id) : null;
  const hiNext = lessonLang === "hi" ? hindiNextLesson(c.id) : null;
  const hiPrev = lessonLang === "hi" ? hindiPreviousLesson(c.id) : null;
  const bnNext = lessonLang === "bn" ? bengaliNextLesson(c.id) : null;
  const bnPrev = lessonLang === "bn" ? bengaliPreviousLesson(c.id) : null;
  const haNext = lessonLang === "ha" ? hausaNextLesson(c.id) : null;
  const haPrev = lessonLang === "ha" ? hausaPreviousLesson(c.id) : null;
  const amNext = lessonLang === "am" ? amharicNextLesson(c.id) : null;
  const amPrev = lessonLang === "am" ? amharicPreviousLesson(c.id) : null;
  const idNext = lessonLang === "id" ? indonesianNextLesson(c.id) : null;
  const idPrev = lessonLang === "id" ? indonesianPreviousLesson(c.id) : null;
  const viNext = lessonLang === "vi" ? vietnameseNextLesson(c.id) : null;
  const viPrev = lessonLang === "vi" ? vietnamesePreviousLesson(c.id) : null;
  const previousId = lessonLang === "es" ? spanishPrev?.conceptId ?? null : lessonLang === "fr" ? frenchPrev?.conceptId ?? null : lessonLang === "pt" ? ptPrev?.conceptId ?? null : lessonLang === "sw" ? swPrev?.conceptId ?? null : lessonLang === "ar" ? arPrev?.conceptId ?? null : lessonLang === "hi" ? hiPrev?.conceptId ?? null : lessonLang === "bn" ? bnPrev?.conceptId ?? null : lessonLang === "ha" ? haPrev?.conceptId ?? null : lessonLang === "am" ? amPrev?.conceptId ?? null : lessonLang === "id" ? idPrev?.conceptId ?? null : lessonLang === "vi" ? viPrev?.conceptId ?? null : path.previous?.id ?? null;
  const nextId = lessonLang === "es" ? spanishNext?.conceptId ?? null : lessonLang === "fr" ? frenchNext?.conceptId ?? null : lessonLang === "pt" ? ptNext?.conceptId ?? null : lessonLang === "sw" ? swNext?.conceptId ?? null : lessonLang === "ar" ? arNext?.conceptId ?? null : lessonLang === "hi" ? hiNext?.conceptId ?? null : lessonLang === "bn" ? bnNext?.conceptId ?? null : lessonLang === "ha" ? haNext?.conceptId ?? null : lessonLang === "am" ? amNext?.conceptId ?? null : lessonLang === "id" ? idNext?.conceptId ?? null : lessonLang === "vi" ? viNext?.conceptId ?? null : path.next?.id ?? null;
  const langQuery = lessonLang === "es" ? "?lang=es" : lessonLang === "fr" ? "?lang=fr" : lessonLang === "pt" ? "?lang=pt" : lessonLang === "sw" ? "?lang=sw" : lessonLang === "ar" ? "?lang=ar" : lessonLang === "hi" ? "?lang=hi" : lessonLang === "bn" ? "?lang=bn" : lessonLang === "ha" ? "?lang=ha" : lessonLang === "am" ? "?lang=am" : lessonLang === "id" ? "?lang=id" : lessonLang === "vi" ? "?lang=vi" : "";
  const nextHref = nextId ? `/concepts/${nextId}${langQuery}` : undefined;
  const nextTitle = nextId
    ? lessonLang === "es"
      ? spanishTitleFor(nextId) ?? ctitle("es", nextId)
      : lessonLang === "fr"
        ? frenchTitleFor(nextId) ?? ctitle("fr", nextId)
        : lessonLang === "pt"
          ? portugueseTitleFor(nextId) ?? ctitle("pt", nextId)
          : lessonLang === "sw"
            ? swahiliTitleFor(nextId) ?? ctitle("sw", nextId)
            : lessonLang === "ar"
              ? arabicTitleFor(nextId) ?? ctitle("ar", nextId)
              : lessonLang === "hi"
                ? hindiTitleFor(nextId) ?? ctitle("hi", nextId)
                : lessonLang === "bn"
                  ? bengaliTitleFor(nextId) ?? ctitle("bn", nextId)
                  : lessonLang === "ha"
                    ? hausaTitleFor(nextId) ?? ctitle("ha", nextId)
                    : lessonLang === "am"
                      ? amharicTitleFor(nextId) ?? ctitle("am", nextId)
                      : lessonLang === "id"
                        ? indonesianTitleFor(nextId) ?? ctitle("id", nextId)
                        : lessonLang === "vi"
                          ? vietnameseTitleFor(nextId) ?? ctitle("vi", nextId)
                          : getConcept(nextId)?.title
    : undefined;
  const previousTitle = previousId
    ? lessonLang === "es"
      ? spanishTitleFor(previousId) ?? ctitle("es", previousId)
      : lessonLang === "fr"
        ? frenchTitleFor(previousId) ?? ctitle("fr", previousId)
        : lessonLang === "pt"
          ? portugueseTitleFor(previousId) ?? ctitle("pt", previousId)
          : lessonLang === "sw"
            ? swahiliTitleFor(previousId) ?? ctitle("sw", previousId)
            : lessonLang === "ar"
              ? arabicTitleFor(previousId) ?? ctitle("ar", previousId)
              : lessonLang === "hi"
                ? hindiTitleFor(previousId) ?? ctitle("hi", previousId)
                : lessonLang === "bn"
                  ? bengaliTitleFor(previousId) ?? ctitle("bn", previousId)
                  : lessonLang === "ha"
                    ? hausaTitleFor(previousId) ?? ctitle("ha", previousId)
                    : lessonLang === "am"
                      ? amharicTitleFor(previousId) ?? ctitle("am", previousId)
                      : lessonLang === "id"
                        ? indonesianTitleFor(previousId) ?? ctitle("id", previousId)
                        : lessonLang === "vi"
                          ? vietnameseTitleFor(previousId) ?? ctitle("vi", previousId)
                          : getConcept(previousId)?.title
    : "";

  const prerequisites = c.prereqs
    .map((id) => getConcept(id))
    .filter((x): x is Concept => Boolean(x))
    .slice(0, 6);

  // Keep the authored ordering of the whole genome: a concept's dependents are
  // already returned in curriculum order by the source list.
  const unlocks = CONCEPTS
    .filter((x) => x.prereqs.includes(c.id))
    .sort((a, b) => Number(hasPublicLesson(b.id)) - Number(hasPublicLesson(a.id)))
    .slice(0, 6);

  const moreInSubject = publicLessonsFor(c.subject)
    .filter((x) => x.id !== c.id)
    .slice(0, 6);

  // WHAT THE DEVICE READS ALOUD. The objectives and the summary are the claims
  // a learner should be able to hear without reading the whole page; the
  // representations carry the concrete situation. The full lesson remains for
  // reading, and every section is still visible — this is a second way in, not a
  // replacement for the text.
  const spoken = [
    ...lesson.objectives.map((objective) => objective.statement),
    ...lesson.representations.map((block) => block.body),
    ...lesson.summary,
  ].filter(Boolean).join(" ");

  const r15 = COPY15[lessonLang] ?? COPY15.en;
  const hasRecordedLesson = isAudioSubject(c.subject) && Boolean(audioFigure) && hasRecordedAudio(lessonLang) && hasRecordedLessonAudio(c.subject, c.id, lessonLang);
  const ledeText = lessonLang === "ha" ? (hausaBlurbFor(c.id) ?? cblurb("ha", c.id)) : lessonLang === "am" ? (amharicBlurbFor(c.id) ?? cblurb("am", c.id)) : lessonLang === "id" ? (indonesianBlurbFor(c.id) ?? cblurb("id", c.id)) : lessonLang === "vi" ? (vietnameseBlurbFor(c.id) ?? cblurb("vi", c.id)) : cblurb(lessonLang, c.id);

  return (
    <main className="page-shell" style={{ maxWidth: 900 }} lang={lessonLang} dir={lessonLang === "ar" ? "rtl" : "ltr"}>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Lessons", path: "/concepts" },
        { name: c.title, path: `/concepts/${c.id}` },
      ])} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: pageTitle,
        description: lessonLang === "ha" ? (hausaBlurbFor(c.id) ?? cblurb("ha", c.id)) : lessonLang === "am" ? (amharicBlurbFor(c.id) ?? cblurb("am", c.id)) : lessonLang === "id" ? (indonesianBlurbFor(c.id) ?? cblurb("id", c.id)) : lessonLang === "vi" ? (vietnameseBlurbFor(c.id) ?? cblurb("vi", c.id)) : cblurb(lessonLang, c.id),
        url: `${base}/concepts/${c.id}`,
        learningResourceType: "Lesson",
        teaches: pageTitle,
        about: { "@type": "Thing", name: subjectName },
        isAccessibleForFree: true,
        inLanguage: lessonLang,
        provider: { "@type": "EducationalOrganization", name: "OpenMind", url: `${base}/` },
      }} />

      <p className="eyebrow">
        <Link href="/concepts">{lessonLang === "es" ? "Lecciones" : lessonLang === "fr" ? "Leçons" : lessonLang === "pt" ? "Lições" : lessonLang === "sw" ? "Masomo" : lessonLang === "ar" ? "الدروس" : lessonLang === "hi" ? "पाठ" : lessonLang === "bn" ? "পাঠ" : lessonLang === "ha" ? "Darussai" : lessonLang === "am" ? "ትምህርቶች" : lessonLang === "id" ? "Pelajaran" : lessonLang === "vi" ? "Bài học" : "Lessons"}</Link> · {subjectName}
      </p>
      <h1 lang={lessonLang}>{pageTitle}</h1>
      <p className="lesson-hero-line">{r15.freeLine}</p>
      {lessonLang !== "en" && <DraftNoticeDetails lessonLang={lessonLang} />}

      {/* THE FIRST SCREEN IS THE LESSON. The guided walkthrough comes first,
          with its picture, and the marked check follows it directly with a
          one-tap door at the foot of the walkthrough. The options that used to
          sit above the teaching (how to use this page, read or listen, three
          study modes) are folded below under clear optional headings. */}
      <LessonStudio studio={lessonStudioFor(lesson, lessonLang, frameFigureFor(c.id, lessonLang))} mode="walk" checkHref="#lesson-assessment" checkLabel={r15.checkLink} />

      <div id="lesson-assessment">
        <AssessmentBlock
          lesson={clientAssessmentView(lesson)}
          learnerId={null}
          anonymous
          language={lessonLang}
          nextHref={nextHref}
          nextTitle={nextTitle}
        />
      </div>

      {/* THE RESULT COMES AFTER THE WORK. The route used to show a reading
          checkpoint above the lesson and a second, unconditional Next link at
          the bottom. A learner could mark the page read, get half the marked
          questions wrong, and still be handed the next topic. This card now
          reads the marked assessment and is the route's only next-step control;
          the bottom navigation no longer carries a competing Next link. Related
          concept lists remain browseable on purpose: the gate stops the route
          advancing, not a learner choosing another door. */}
      <PublicLessonProgress
        conceptId={c.id}
        assessmentItems={assessmentItems}
        nextHref={nextHref}
        nextTitle={nextTitle}
      />

      {lessonLang === "en" && plan?.figure && !lesson.representations.some((block) =>
        block.figure?.spec.kind === plan.figure?.spec.kind
      ) && (
        <section className="card lesson-picture" aria-label={r15.pictureTitle} style={{ marginBottom: 18 }}>
          <p className="eyebrow" style={{ margin: 0 }}>{r15.pictureTitle}</p>
          <LessonPlanFigure spec={plan.figure.spec} caption={plan.figure.caption} />
        </section>
      )}

      <section className="card soft lesson-more" aria-label={r15.moreTitle}>
        <p className="eyebrow" style={{ margin: 0 }}>{r15.moreTitle}</p>
        <p className="small muted lesson-more-lead">{r15.moreLead}</p>

        <details id="lesson-study-modes" className="lesson-more-item">
          <summary className="lesson-more-summary">{r15.studySummary}</summary>
          <div className="lesson-more-body">
            <div className="lesson-more-modes">
              <details id="lesson-flashcards" className="lesson-more-item lesson-more-nested">
                <summary className="lesson-more-summary">{r15.cardsSummary}</summary>
                <div className="lesson-more-body">
                  <LessonStudio studio={lessonStudioFor(lesson, lessonLang, frameFigureFor(c.id, lessonLang))} mode="cards" />
                </div>
              </details>
              <details id="lesson-quick-check" className="lesson-more-item lesson-more-nested">
                <summary className="lesson-more-summary">{r15.quickSummary}</summary>
                <div className="lesson-more-body">
                  <LessonStudio studio={lessonStudioFor(lesson, lessonLang, frameFigureFor(c.id, lessonLang))} mode="check" />
                </div>
              </details>
            </div>
          </div>
        </details>

        {(hasRecordedLesson || !taught) && (
          <details id="lesson-listen" className="lesson-more-item">
            <summary className="lesson-more-summary">{r15.listenSummary}</summary>
            <div className="lesson-more-body">
              {/* the recorded player and the transcript live in the folded section below */}
              {hasRecordedLesson && audioFigure && (
                <SubjectLesson lesson={lesson} figure={audioFigure} lang={lessonLang} showTranscript={false} showIntro={false} />
              )}
              {hasRecordedLesson && (
                <p className="small muted lesson-voice-line">{audioPlayerLabels(lessonLang).unverified}</p>
              )}
              {!taught && (
                <AudioTranscript
                  frames={audioFrames}
                  lang={lessonLang}
                  heading={lessonLang === "bn" ? "বলা পাঠ পড়ুন" : lessonLang === "id" ? "Baca pelajaran lisan" : lessonLang === "ha" ? "Karanta darasin magana" : lessonLang === "am" ? "የተነገረውን ትምህርት ያንብቡ" : lessonLang === "hi" ? "बोला गया पाठ पढ़िए" : lessonLang === "vi" ? "Đọc bài học bằng lời" : lessonLang === "ar" ? "اقرأ الدرس المنطوق" : lessonLang === "es" ? "Leer la lección hablada" : lessonLang === "pt" ? "Ler a lição falada" : lessonLang === "fr" ? "Lire la leçon parlée" : lessonLang === "sw" ? "Soma somo la kusikiliza" : "Read the spoken lesson"}
                />
              )}
            </div>
          </details>
        )}

        <details id="lesson-full-read" className="lesson-more-item">
          <summary className="lesson-more-summary">{r15.readSummary}</summary>
          <div className="lesson-more-body">
      {taught ? (
        <TaughtLessonReading
          lesson={lesson}
          language={lessonLang}
          nextHref={nextHref}
          nextTitle={nextTitle}
          showAssessment={false}
        />
      ) : (
        <AuthoredLessonReading
          lesson={lesson}
          learnerId={null}
          anonymous
          complete
          language={lessonLang}
          nextHref={nextHref}
          nextTitle={nextTitle}
          showAssessment={false}
        />
      )}

          </div>
        </details>

      <details id="how-this-page-works" className="card soft public-lesson-note" aria-label={lessonLang === "vi" ? "Cách dùng bài học này" : lessonLang === "es" ? "Cómo usar esta lección" : lessonLang === "pt" ? "Como usar esta lição" : lessonLang === "sw" ? "Jinsi ya kutumia somo hili" : lessonLang === "ar" ? "كيف تستعمل هذا الدرس" : lessonLang === "hi" ? "इस पाठ को कैसे पढ़ें" : lessonLang === "bn" ? "এই পাঠটি কীভাবে ব্যবহার করবেন" : lessonLang === "ha" ? "Yadda ake amfani da wannan darasi" : lessonLang === "am" ? "ይህን ትምህርት እንዴት እንደሚጠቀሙ" : lessonLang === "id" ? "Cara menggunakan pelajaran ini" : lessonLang === "fr" ? "Comment utiliser cette leçon" : "How to use this lesson"}>
        <summary className="lesson-more-summary">{r15.howSummary}</summary>
      <p className="lede" style={{ maxWidth: 760 }}>{lessonLang === "ha" ? (hausaBlurbFor(c.id) ?? cblurb("ha", c.id)) : lessonLang === "am" ? (amharicBlurbFor(c.id) ?? cblurb("am", c.id)) : lessonLang === "id" ? (indonesianBlurbFor(c.id) ?? cblurb("id", c.id)) : lessonLang === "vi" ? (vietnameseBlurbFor(c.id) ?? cblurb("vi", c.id)) : cblurb(lessonLang, c.id)}</p>
        {lessonLang === "en" && <DraftNoticeDetails lessonLang="en" />}

        <p className="reading" style={{ margin: 0 }}>
          {lessonLang === "bn" ? (
            <>
              <strong>বিনামূল্যে। কোনো অ্যাকাউন্ট লাগে না।</strong> এই পাঠটি একটি খসড়া। কোনো
              বিষয়শিক্ষক এখনও এটি যাচাই করেননি। নিচের ধাপে ধাপে হেঁটে দেখাটি দিয়ে শুরু করুন,
              একবারে একটি ছোট ধাপ। শেষের নম্বরসহ যাচাই পরের পাঠ খোলে: প্রতিটি নম্বরসহ প্রশ্নের
              উত্তর দিন এবং {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% নম্বর পান।
            </>
          ) : lessonLang === "id" ? (
            <>
              <strong>Gratis. Tidak perlu akun.</strong> Pelajaran ini adalah draf. Guru penutur
              asli bahasa Indonesia belum meninjaunya. Mulai penelusuran langkah demi langkah
              dengan panduan di bawah, satu langkah kecil setiap kali. Pemeriksaan bertanda di
              akhir membuka pelajaran berikutnya: jawab semua soal bertanda dan dapatkan{" "}
              {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% benar.
            </>
          ) : lessonLang === "vi" ? (
            <>
              <strong>Miễn phí. Không cần tài khoản.</strong> Bài học này là bản nháp. Giáo viên
              người Việt bản ngữ chưa kiểm tra bài này. Hãy bắt đầu xem từng bước với phần hướng
              dẫn bên dưới, mỗi lần một bước nhỏ. Phần kiểm tra có chấm điểm ở cuối sẽ mở bài học
              tiếp theo: trả lời mọi câu hỏi có chấm điểm và đạt{" "}
              {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% đúng.
            </>
          ) : lessonLang === "am" ? (
            <>
              <strong>ነጻ ነው። መለያ አያስፈልግም።</strong> ይህ ትምህርት ረቂቅ ነው። የባለሙያ መምህር
              እስካሁን አልገመገመውም። ከዚህ በታች ባለው መመሪያ ያለው የአካሄድ ጉዞ ይጀምሩ፣ በአንድ ጊዜ
              አንድ ትንሽ ደረጃ። በመጨረሻው የነጥብ ምርመራ ቀጣዩን ትምህርት ይከፍታል፦ ሁሉንም የነጥብ
              ጥያቄዎች መልሰው {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% ትክክል ያግኙ።
            </>
          ) : lessonLang === "ha" ? (
            <>
              <strong>Kyauta. Ba a buƙatar asusu.</strong> Wannan darasi rubutu ne na farko. Wani
              malamin Hausa na asali bai duba shi ba tukuna. Fara da tafiyar mataki-mataki a ƙasa,
              ɗan mataki kaɗan a lokaci ɗaya. Gwajin da aka yi wa alama a ƙarshe yana buɗe darasi
              na gaba: amsa kowane tambaya mai alama ka sami {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}%
              daidai.
            </>
          ) : lessonLang === "hi" ? (
            <>
              <strong>मुफ़्त। कोई खाता ज़रूरी नहीं।</strong> यह पाठ एक मसौदा है। किसी विषय-शिक्षक ने
              अभी इसे जाँचा नहीं है। नीचे दिए निर्देशित भ्रमण से शुरू कीजिए, एक बार में एक छोटा कदम।
              अंतिम अंकित जाँच अगला पाठ खोलती है: हर अंकित प्रश्न का उत्तर दीजिए और{" "}
              {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% अंक पाइए।
            </>
          ) : lessonLang === "ar" ? (
            <>
              <strong>مجاني. لا حاجة إلى حساب.</strong> هذا الدرس مسودة. لم يتحقق منه أي معلم مادة
              بعد. ابدأ بالجولة الموجّهة أدناه، خطوة صغيرة في كل مرة. الاختبار المُصحَّح في
              النهاية يفتح الدرس التالي: أجب عن كل سؤال مُصحَّح واحصل على{" "}
              {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% من العلامات.
            </>
          ) : lessonLang === "es" ? (
            <>
              <strong>Gratis. No hace falta cuenta.</strong> Esta lección es un borrador. Ningún
              profesor de la materia la ha revisado todavía. Empieza por el recorrido guiado de
              abajo, un paso pequeño cada vez. La comprobación calificada del final abre la lección
              siguiente: responde a todas las preguntas calificadas y acierta el{" "}
              {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)} % de los puntos.
            </>
          ) : lessonLang === "pt" ? (
            <>
              <strong>Grátis. Não precisa de conta.</strong> Esta lição é um rascunho. Nenhum
              professor da matéria a revisou ainda. Comece pelo percurso guiado abaixo, um passo
              pequeno por vez. A verificação avaliada no final abre a próxima lição: responda a todas
              as perguntas avaliadas e acerte {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% dos pontos.
            </>
          ) : lessonLang === "fr" ? (
            <>
              <strong>Gratuit. Aucun compte nécessaire.</strong> Cette leçon est un brouillon.
              Aucun enseignant francophone natif ne l&apos;a encore relue. Commence par le parcours guidé
              ci-dessous, une petite étape à la fois. La vérification notée à la fin ouvre la leçon
              suivante : réponds à toutes les questions notées et obtiens{" "}
              {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)} % des points.
            </>
          ) : lessonLang === "sw" ? (
            <>
              <strong>Bila malipo. Hakuna akaunti inayohitajika.</strong> Somo hili ni rasimu.
              Hakuna mwalimu wa somo aliyelikagua bado. Anza na mwongozo wa hatua kwa hatua chini,
              hatua moja ndogo kwa wakati. Ukaguzi wa alama mwishoni unafungua somo linalofuata:
              jibu kila swali la alama na upate {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% ya alama.
            </>
          ) : (
            <>
              <strong>Free. No account needed.</strong> This lesson is a draft. No subject
              teacher has checked it yet. Start with the guided walkthrough below, one small step
              at a time. The marked check at the end opens the next lesson: answer every marked
              question and get {Math.round(PUBLIC_REVIEW_THRESHOLD * 100)}% of the marks right.
            </>
          )}</p>
        <div className="actions" style={{ marginTop: 10 }}>
          <a className="btn" href="#lesson-studio">{lessonLang === "bn" ? "হেঁটে দেখা শুরু করুন →" : lessonLang === "id" ? "Mulai penelusuran →" : lessonLang === "vi" ? "Bắt đầu xem từng bước →" : lessonLang === "am" ? "የአካሄድ ጉዞውን ይጀምሩ →" : lessonLang === "ha" ? "Fara tafiyar mataki-mataki →" : lessonLang === "hi" ? "भ्रमण शुरू करें →" : lessonLang === "ar" ? "ابدأ الجولة →" : lessonLang === "es" ? "Empezar el recorrido →" : lessonLang === "pt" ? "Começar o percurso →" : lessonLang === "fr" ? "Commencer le parcours →" : lessonLang === "sw" ? "Anza mwongozo →" : "Start the walkthrough →"}</a>
          <Link className="btn secondary" href={lessonLang === "en" ? `/try/${c.id}` : "#lesson-assessment"}>{lessonLang === "bn" ? "আরেকটি নম্বরসহ প্রশ্ন চেষ্টা করুন →" : lessonLang === "id" ? "Coba soal bertanda lain →" : lessonLang === "vi" ? "Thử một câu hỏi có chấm điểm khác →" : lessonLang === "am" ? "ሌላ የነጥብ ጥያቄ ይሞክሩ →" : lessonLang === "ha" ? "Gwada wata tambaya mai alama →" : lessonLang === "hi" ? "एक और अंकित प्रश्न आज़माइए →" : lessonLang === "ar" ? "جرّب سؤالًا مُصحَّحًا آخر →" : lessonLang === "es" ? "Probar otra pregunta calificada →" : lessonLang === "pt" ? "Tentar outra pergunta avaliada →" : lessonLang === "fr" ? "Essayer une autre question notée →" : lessonLang === "sw" ? "Jaribu swali lingine la alama →" : "Try another marked question →"}</Link>
          {spoken && (
            <SpeakButton
              text={spoken}
              lang={lessonLang}
              label={lessonLang === "bn" ? "মূল ভাবটি বাংলায় শুনুন" : lessonLang === "id" ? "Dengarkan gagasan utama dalam bahasa Indonesia" : lessonLang === "vi" ? "Nghe ý tưởng chính bằng tiếng Việt" : lessonLang === "am" ? "ዋናውን ሐሳብ በአማርኛ ያዳምጡ" : lessonLang === "ha" ? "Saurari babban ra'ayi a Hausa" : lessonLang === "hi" ? "मुख्य विचार हिंदी में सुनिए" : lessonLang === "ar" ? "استمع إلى الفكرة الرئيسة بالعربية" : lessonLang === "es" ? "Escuchar la idea principal en español" : lessonLang === "pt" ? "Ouvir a ideia principal em português" : lessonLang === "fr" ? "Écouter l'idée clé en français" : lessonLang === "sw" ? "Sikiliza wazo kuu kwa Kiswahili" : "Listen to the key idea in English"}
              fallback
            />
          )}
          <PublicLessonAccountCta />
        </div>
        <details style={{ marginTop: 10 }}>
          <summary className="small disclosure-row">{lessonLang === "bn" ? "এই পাতাটি কীভাবে কাজ করে" : lessonLang === "id" ? "Cara halaman ini bekerja" : lessonLang === "vi" ? "Trang này hoạt động như thế nào" : lessonLang === "am" ? "ይህ ገጽ እንዴት እንደሚሠራ" : lessonLang === "ha" ? "Yadda wannan shafi yake aiki" : lessonLang === "hi" ? "यह पृष्ठ कैसे काम करता है" : lessonLang === "ar" ? "كيف تعمل هذه الصفحة" : lessonLang === "es" ? "Cómo funciona esta página" : lessonLang === "pt" ? "Como esta página funciona" : lessonLang === "sw" ? "Jinsi ukurasa huu unavyofanya kazi" : lessonLang === "fr" ? "Comment fonctionne cette page" : "How this page works"}</summary>
          <div className="small muted" style={{ marginTop: 4 }}>
            {lessonLang === "bn" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  প্রতিটি পাঠে ভাবটি, একটি সমাধান করা উদাহরণ, সাধারণ ভুল ধাপ এবং একটি ছোট
                  যাচাই দেওয়া আছে। আগে ধাপে ধাপে হেঁটে দেখা, ফ্ল্যাশকার্ড ও দ্রুত যাচাই আসে;
                  পুরো শেখানোর পাঠ তার নিচে আসে।
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  নম্বরসহ প্রশ্নের প্রতিটির একটি সঠিক উত্তর থাকে। সার্ভার সেগুলো এই ডিভাইসে,
                  বা সাইন ইন করলে আপনার অ্যাকাউন্টে যাচাই করে এবং কারণ দেখায়। লেখা উত্তরের
                  সঙ্গে তার নিয়ম মেলানো হয়। কোনো নম্বর অনুমান করে দেওয়া হয় না।
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  পাঠটি লিখেছে OpenMind। প্রকাশকের লিংকগুলো দ্বিতীয় ব্যাখ্যা, উৎস নয়। এখনও
                  কেউ শিক্ষার্থীদের সঙ্গে এই পাঠটি পরখ করেনি, তাই কেউ দাবি করতে পারে না
                  যে এটি শেখা বাড়ায়।
                </p>
                <p style={{ margin: 0 }}>
                  এই পাঠটি বাংলা খসড়া। এর জন্য কম্পিউটারে তৈরি বাংলা অডিও ফ্রেম আছে; কোনো
                  মাতৃভাষী বাংলা শিক্ষক বা শ্রোতা এখনও সেগুলো যাচাই করেননি।{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>দ্বিতীয় ব্যাখ্যা দেখুন।</a>
                  )}
                </p>
              </>
            ) : lessonLang === "id" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Setiap pelajaran memberi gagasan, satu contoh yang dikerjakan, kesalahan umum
                  yang sering terjadi, dan latihan singkat. Pertama penelusuran langkah demi
                  langkah, kartu ingatan, dan pemeriksaan cepat; teks pengajaran lengkap menyusul
                  di bawah.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Setiap soal bertanda punya satu jawaban benar. Server memeriksanya di perangkat
                  ini atau di akun Anda bila masuk, dan menunjukkan alasannya. Jawaban tertulis
                  dinilai dengan kriteria. Tidak ada nilai yang ditebak.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Teks pelajaran ini milik OpenMind. Tautan penerbit adalah penjelasan kedua, bukan
                  sumber. Pelajaran ini belum diuji dengan pelajar, jadi tidak ada yang dapat
                  menyatakan bahwa pelajaran ini meningkatkan pembelajaran.
                </p>
                <p style={{ margin: 0 }}>
                  Pelajaran bahasa Indonesia ini adalah draf mesin. Pelajaran ini hanya ditampilkan
                  di layar: tidak ada audio pelajaran berbahasa Indonesia, dan belum ada penutur
                  asli yang memeriksanya.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Lihat penjelasan kedua.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "vi" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Mỗi bài học đưa ra một ý tưởng, một ví dụ đã giải, những lỗi thường gặp và
                  một bài luyện ngắn. Bắt đầu bằng phần xem từng bước, thẻ ghi nhớ và một
                  bài kiểm tra nhanh; toàn bộ văn bản dạy học nằm bên dưới.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Mỗi câu hỏi có chấm điểm có đúng một đáp án. Máy chủ kiểm tra câu trả lời ngay
                  trên thiết bị này hoặc trong tài khoản của bạn nếu bạn đăng nhập, và chỉ ra lý do.
                  Câu trả lời viết được đánh giá theo tiêu chí. Không có điểm nào được đoán.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Văn bản bài học này thuộc về OpenMind. Các liên kết tới nhà xuất bản là lời giải
                  thích thứ hai, không phải nguồn. Bài học này chưa được thử với người học, nên
                  không ai có thể khẳng định nó làm tăng kết quả học tập.
                </p>
                <p style={{ margin: 0 }}>
                  Bài học tiếng Việt này là bản nháp của máy. Bài học chỉ hiển thị trên màn hình:
                  không có âm thanh bài học bằng tiếng Việt và chưa có người bản ngữ nào kiểm tra.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Xem lời giải thích thứ hai.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "am" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  እያንዳንዱ ትምህርት ሐሳቡን፣ አንድ የተሰራ ምሳሌ፣ የተለመደውን ስህተትና ትንሽ
                  ልምምድ ይሰጣል። መጀመሪያ የአካሄድ ጉዞ፣ የማስታወሻ ካርዶችና ፈጣን ማረጋገጫ
                  ይመጣሉ፤ ሙሉው የማስተማሪያ ጽሑፍ ከዚህ በታች ይከተላል።
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  እያንዳንዱ የነጥብ ጥያቄ አንድ ትክክል መልስ አለው። አገልጋዩ በዚህ መሣሪያ ላይ ወይም
                  ከገቡ በመለያዎ ውስጥ ይመረምራቸዋል፣ ምክንያቱንም ያሳያል። የተጻፈው መልስ ከመስፈርቶቹ
                  ጋር ይነጻጸራል። ምንም ነጥብ በግምት አይሰጥም።
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  የትምህርቱ ጽሑፍ የOpenMind ነው። የአታሚዎቹ አገናኞች ሁለተኛ ማብራሪያ ናቸው፣
                  ምንጭ አይደሉም። እስካሁን ይህን ትምህርት ከተማሪዎች ጋር የፈተነ የለም፣ ስለዚህ
                  መማርን ያሻሽላል ብሎ ማንም ሊናገር አይችልም።
                </p>
                <p style={{ margin: 0 }}>
                  ይህ የአማርኛ ረቂቅ ትምህርት ነው። ትምህርቱ በማያ ገጽ ላይ ብቻ ይታያል፤ የአማርኛ የተቀዳ
                  ድምጽ የለም፤ የአማርኛ ተወላጅ መምህርም እስካሁን አልመረመረውም።{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>ሁለተኛውን ማብራሪያ ይመልከቱ።</a>
                  )}
                </p>
              </>
            ) : lessonLang === "ha" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Kowane darasi yana ba da ra&apos;ayin, misali da aka warware, kuskuren da aka saba
                  yi, da ɗan gwaji kaɗan. Da farko ana zuwa da tafiyar mataki-mataki, katunan
                  karatu da saurin gwaji; cikakken rubutun koyarwa yana biyo a ƙasa.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Kowane tambaya mai alama yana da amsa ɗaya daidai. Uwar garken yana duba su a wannan
                  na&apos;urar, ko a asusunka idan ka shiga, kuma yana nuna dalilin. Ana kwatanta
                  rubutaccen amsa da ka&apos;idodin sa. Ba a ƙirƙira kowane maki ba.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Rubutun darasin OpenMind ne suka rubuta. Hanyoyin haɗi na masu bugawa bayani ne na
                  biyu, ba tushe ba. Har yanzu babu wanda ya gwada wannan darasin da ɗalibai, don haka
                  babu wanda zai iya cewa yana inganta koyo.
                </p>
                <p style={{ margin: 0 }}>
                  Wannan darasin Hausa ne na farko. Ana da firam ɗin sauti na Hausa da
                  na&apos;ura ta haɗa; wani malamin Hausa na asali ko mai sauraro bai duba su ba
                  tukuna.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Duba bayani na biyu.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "hi" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  हर पाठ में विचार, एक हल किया उदाहरण, आम गलत कदम और एक छोटी जाँच दी गई है। पहले
                  निर्देशित भ्रमण, फ़्लैशकार्ड और त्वरित जाँच आते हैं; पूरा शिक्षण-पाठ उनके नीचे आता है।
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  अंकित प्रश्नों का एक ही सही उत्तर होता है। सर्वर इन्हें इस डिवाइस पर, या साइन इन
                  होने पर आपके खाते पर, जाँचता है और तर्क दिखाता है। लिखे उत्तर की तुलना उसके
                  मानदंडों से होती है। किसी अंक को अंदाज़ से नहीं दिया जाता।
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  पाठ OpenMind ने लिखा है। प्रकाशकों के लिंक दूसरी व्याख्या हैं, स्रोत नहीं। अभी किसी
                  ने इस पाठ को शिक्षार्थियों के साथ परखा नहीं है, इसलिए कोई यह दावा नहीं कर सकता कि
                  यह सीखना सुधारता है।
                </p>
                <p style={{ margin: 0 }}>
                  यह पाठ हिंदी का मसौदा है। इसके लिए कंप्यूटर से बने हिंदी ऑडियो फ़्रेम हैं; किसी मूल
                  हिंदी शिक्षक या श्रोता ने उन्हें अभी नहीं जाँचा है।{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>दूसरी व्याख्या देखिए।</a>
                  )}
                </p>
              </>
            ) : lessonLang === "ar" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  يعطي كل درس الفكرة ومثالًا محلولًا والأخطاء الشائعة واختبارًا قصيرًا. تأتي الجولة
                  الموجّهة والبطاقات والاختبار السريع أولًا، ثم يأتي نص الدرس الكامل بعدها.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  لكل سؤال مُصحَّح إجابة صحيحة واحدة. يصحّحه الخادم على هذا الجهاز، أو على حسابك
                  عند تسجيل الدخول، ويعرض الاستدلال. وتُقارن الإجابة المكتوبة بمعاييرها. ولا تُختلق
                  أي درجة.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  نص الدرس من تأليف OpenMind. وروابط الناشرين شرح ثانٍ لا المصدر. ولم يتعلم أحد بعد
                  هذا الدرس مع متعلمين، فلا يستطيع أحد أن يزعم أنه يحسّن التعلم.
                </p>
                <p style={{ margin: 0 }}>
                  النص ترجمة عربية أولية. أما صوت القراءة فيعتمد على أصوات جهازك؛ ولا يوجد تسجيل
                  صوتي عربي مُتحقَّق منه.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>انظر إلى الشرح الثاني.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "es" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Cada lección da la idea, un ejemplo resuelto, los errores frecuentes y una
                  comprobación corta. El recorrido guiado, las tarjetas y la comprobación rápida
                  vienen primero; el texto completo de la lección viene debajo.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Cada pregunta calificada tiene una sola respuesta correcta. El servidor la corrige
                  en este dispositivo, o en tu cuenta cuando inicias sesión, y muestra el
                  razonamiento. Una respuesta escrita se compara con sus criterios. No se inventa
                  ninguna nota.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  El texto de la lección lo escribe OpenMind. Nadie ha probado esta lección con
                  estudiantes todavía; por eso nadie puede afirmar que mejora el aprendizaje.
                </p>
                <p style={{ margin: 0 }}>
                  El texto es una traducción provisional al español. Hay grabaciones de audio en
                  español generadas por ordenador; ninguna está verificada por un profesor nativo.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Ver la segunda explicación.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "pt" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Cada lição traz a ideia, um exemplo resolvido, os erros comuns e uma verificação
                  curta. O percurso guiado, os cartões e a verificação rápida vêm primeiro; o texto
                  completo da lição vem abaixo.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Cada pergunta avaliada tem uma única resposta certa. O servidor a corrige neste
                  aparelho, ou na sua conta quando você entra, e mostra o raciocínio. Uma resposta
                  escrita é comparada com seus critérios. Nenhuma nota é inventada.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  O texto da lição é escrito pela OpenMind. Os links para editoras são uma segunda
                  explicação, não a fonte. Ninguém testou esta lição com estudantes ainda; por isso,
                  ninguém pode afirmar que ela melhora a aprendizagem.
                </p>
                <p style={{ margin: 0 }}>
                  O texto é uma tradução provisória para português. Existem gravações de áudio em
                  português geradas por computador; nenhuma foi verificada por um professor nativo
                  de português.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Ver a segunda explicação.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "fr" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Chaque leçon donne l&apos;idée, un exemple résolu, les erreurs fréquentes et une
                  courte vérification. Le parcours guidé, les cartes mémoire et la vérification
                  rapide viennent d&apos;abord ; le texte complet de la leçon suit en dessous.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Chaque question notée a une seule bonne réponse. Le serveur la corrige sur cet
                  appareil, ou sur ton compte si tu es connecté, et montre le raisonnement. Une
                  réponse écrite est comparée à ses critères. Aucun score n&apos;est inventé.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Le texte de la leçon est écrit par OpenMind. Les liens vers les éditeurs sont
                  une seconde explication, pas la source. Personne n&apos;a encore testé cette
                  leçon avec des élèves ; personne ne peut donc affirmer qu&apos;elle améliore
                  l&apos;apprentissage.
                </p>
                <p style={{ margin: 0 }}>
                  Le texte est une traduction française provisoire. Des enregistrements audio en
                  français générés par ordinateur existent ; aucun n&apos;a été vérifié par un
                  enseignant francophone natif.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Voir la seconde explication.</a>
                  )}
                </p>
              </>
            ) : lessonLang === "sw" ? (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Kila somo linatoa wazo, mfano mmoja uliotatuliwa, makosa ya kawaida na ukaguzi
                  mfupi. Mwongozo wa hatua kwa hatua, kadi za kumbukumbu na ukaguzi wa haraka huja
                  kwanza; maandishi kamili ya kufundisha yanafuata chini.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Kila swali la alama lina jibu moja sahihi. Seva hulikagua kwenye kifaa hiki, au
                  kwenye akaunti yako ukiingia, na huonyesha sababu. Jibu lililoandikwa hulinganishwa
                  na vigezo vyake. Hakuna alama inayobuniwa.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  Maandishi ya somo yameandikwa na OpenMind. Viungo vya wachapishaji ni maelezo ya
                  pili, si chanzo. Hakuna aliyelitumia somo hili na wanafunzi bado, kwa hiyo hakuna
                  anayeweza kudai kwamba linaboresha kujifunza.
                </p>
                <p style={{ margin: 0 }}>
                  Maandishi ni rasimu ya Kiswahili. Kuna rekodi za sauti za Kiswahili zilizotengenezwa
                  na kompyuta; hakuna mwalimu asilia wa Kiswahili aliyekagua hizi.{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>Tazama maelezo ya pili.</a>
                  )}
                </p>
              </>
            ) : (
              <>
                <p style={{ margin: "0 0 6px" }}>
                  Each lesson gives the idea, a worked example, the common wrong moves and a
                  short check. The walkthrough, the flashcards and the quick check come first,
                  and the full teaching text follows below them.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  The marked questions have one right answer each. The server marks them on this
                  device, or on your account when you are signed in, and shows the reasoning. A
                  written answer is compared with its criteria. Nothing is given a made-up score.
                </p>
                <p style={{ margin: "0 0 6px" }}>
                  The lesson text is written by OpenMind. The publisher links are a second
                  explanation, not the source. Nobody has tested this lesson with learners yet,
                  so no one can claim it improves learning.
                </p>
                <p style={{ margin: 0 }}>
                  <span lang="en">The teaching text on this page is in English, and the read-aloud voice speaks English. Full lesson text is also translated into 11 languages: Spanish, French, Portuguese, Swahili, Arabic, Hindi, Bengali, Hausa, Amharic, Indonesian and Vietnamese. Those translations are machine drafts; no teacher has reviewed them. Recorded lesson audio exists in English and 8 of those languages: Spanish, French, Portuguese, Swahili, Arabic, Hindi, Bengali and Hausa. Amharic, Indonesian and Vietnamese read on screen only.</span>{" "}
                  {hasTeachingSources && (
                    <a href={`#teaching-sources-${c.id}`}>See the second explanation.</a>
                  )}
                </p>
              </>
            )}
          </div>
        </details>
      </details>
      </section>

      {showResourceSet && <LessonResourceSet conceptId={c.id} />}


      <section className="card" style={{ marginTop: 22 }} aria-label={lessonLang === "bn" ? "শেখা চালিয়ে যান" : lessonLang === "id" ? "Lanjutkan belajar" : lessonLang === "vi" ? "Tiếp tục học" : lessonLang === "am" ? "መማርን ይቀጥሉ" : lessonLang === "ha" ? "Ci gaba da koyo" : lessonLang === "hi" ? "सीखना जारी रखिए" : lessonLang === "ar" ? "واصل التعلم" : lessonLang === "es" ? "Sigue aprendiendo" : lessonLang === "pt" ? "Continue aprendendo" : lessonLang === "sw" ? "Endelea kujifunza" : lessonLang === "fr" ? "Continuer à apprendre" : "Keep learning"}>
        <p className="eyebrow" style={{ margin: 0 }}>{lessonLang === "bn" ? "শেখা চালিয়ে যান" : lessonLang === "id" ? "Lanjutkan belajar" : lessonLang === "vi" ? "Tiếp tục học" : lessonLang === "am" ? "መማርን ይቀጥሉ" : lessonLang === "ha" ? "Ci gaba da koyo" : lessonLang === "hi" ? "सीखना जारी रखिए" : lessonLang === "ar" ? "واصل التعلم" : lessonLang === "es" ? "Sigue aprendiendo" : lessonLang === "pt" ? "Continue aprendendo" : lessonLang === "sw" ? "Endelea kujifunza" : lessonLang === "fr" ? "Continuer à apprendre" : "Keep learning"}</p>
        <p className="reading" style={{ marginTop: 8 }}>
          {lessonLang === "bn"
            ? "একটি নম্বরসহ প্রশ্ন সার্ভার যাচাই করে এবং অ্যাকাউন্ট ছাড়াও উত্তর দেওয়া যায়। ইন্টারঅ্যাক্টিভ পাঠে অভিযোজিত অনুশীলন ও রেকর্ড যোগ হয়; তার জন্য বিনামূল্যের প্রোফাইল লাগে। প্রোফাইল বানালে এই ডিভাইসের বেনামি নম্বরসহ উত্তর আপনার সঙ্গে আসতে পারে।"
            : lessonLang === "id"
            ? "Soal bertanda diperiksa oleh server dan dapat dijawab tanpa akun. Pelajaran interaktif menambah latihan adaptif dan catatan; itu membutuhkan profil gratis. Membuat profil dapat membawa jawaban bertanda anonim di perangkat ini bersama Anda."
            : lessonLang === "vi"
            ? "Câu hỏi có chấm điểm được máy chủ kiểm tra và có thể trả lời mà không cần tài khoản. Bài học tương tác bổ sung phần luyện tập thích ứng và hồ sơ học tập; việc đó cần một hồ sơ miễn phí. Tạo hồ sơ có thể mang theo các câu trả lời có chấm điểm ẩn danh trên thiết bị này."
            : lessonLang === "am"
            ? "የነጥብ ጥያቄ በአገልጋዩ ይመረመራል፤ ያለ መለያም መመለስ ይቻላል። በይነተገናኝ ትምህርቱ ተስማሚ ልምምድና መዝገብ ይጨምራል፤ ነጻ መገለጫ ይፈልጋል። መገለጫ መፍጠር በዚህ መሣሪያ ላይ ያሉትን ስማቸው ያልተጠቀሰ የነጥብ መልሶች አብሮ ሊያመጣ ይችላል።"
            : lessonLang === "ha"
            ? "Ana duba tambaya mai alama a uwar garken kuma ana iya amsa ta ba tare da asusu ba. Darasi mai mu'amala yana ƙara atisaye masu dacewa da rikodi; yana buƙatar bayanin martaba kyauta. Ƙirƙirar ɗaya na iya ɗaukar amsoshin da ba a sani ba da aka yi wa alama a wannan na'ura tare da kai."
            : lessonLang === "hi"
            ? "अंकित प्रश्न सर्वर जाँचता है और उसका उत्तर बिना खाते के दिया जा सकता है। इंटरैक्टिव पाठ अनुकूली अभ्यास और रिकॉर्ड जोड़ता है; उसके लिए मुफ़्त प्रोफ़ाइल चाहिए। प्रोफ़ाइल बनाने पर इस डिवाइस के बिना-नाम वाले अंकित उत्तर साथ आ सकते हैं।"
            : lessonLang === "ar"
            ? "يتحقق الخادم من السؤال المُصحَّح ويمكن الإجابة عنه بلا حساب. ويضيف الدرس التفاعلي تدريبًا متكيفًا وسجلًا، ويحتاج إلى ملف مجاني. وإنشاء الملف ينقل معك الإجابات المجهولة المُصحَّحة على هذا الجهاز."
            : lessonLang === "es"
            ? "El servidor corrige cada pregunta calificada y se puede responder sin cuenta. La lección interactiva añade práctica adaptativa y un registro; para eso hace falta un perfil gratuito. Si creas uno, las respuestas calificadas anónimas de este dispositivo pueden acompañarte."
            : lessonLang === "pt"
            ? "O servidor corrige uma pergunta avaliada e ela pode ser respondida sem conta. A lição interativa acrescenta prática adaptativa e um registro; para isso é preciso um perfil gratuito. Criar um perfil pode levar as respostas avaliadas anônimas deste aparelho com você."
            : lessonLang === "sw"
            ? "Swali la alama hukaguliwa na seva na linaweza kujibiwa bila akaunti. Somo shirikishi linaongeza mazoezi yanayofaa na kumbukumbu; hilo linahitaji wasifu bila malipo. Kutengeneza wasifu kunaweza kuchukua majibu ya alama yasiyojulikana ya kifaa hiki pamoja nawe."
            : lessonLang === "fr"
            ? "Le serveur corrige chaque question notée et on peut répondre sans compte. La leçon interactive ajoute un entraînement adaptatif et un suivi ; cela demande un profil gratuit. En créer un peut emporter les réponses notées anonymes de cet appareil."
            : "A marked question is checked by the server and can be answered without an account. The interactive lesson adds adaptive practice and a record; it needs a free profile. Creating one can bring this device's anonymous marked answers with you."}
        </p>
        <div className="actions" style={{ marginTop: 10 }}>
          <Link className="btn" href={`/try/${c.id}`}>{lessonLang === "bn" ? "এই ভাবটি অনুশীলন করুন →" : lessonLang === "id" ? "Latih gagasan ini →" : lessonLang === "vi" ? "Luyện ý tưởng này →" : lessonLang === "am" ? "ይህን ሐሳብ ይለማመዱ →" : lessonLang === "ha" ? "Yi aiki a kan wannan ra'ayi →" : lessonLang === "hi" ? "इस विचार का अभ्यास कीजिए →" : lessonLang === "ar" ? "تدرّب على هذه الفكرة →" : lessonLang === "es" ? "Practica esta idea →" : lessonLang === "pt" ? "Praticar esta ideia →" : lessonLang === "sw" ? "Jifunze dhana hii →" : lessonLang === "fr" ? "Pratiquer cette idée →" : "Practise this idea →"}</Link>
          <Link className="btn secondary" href={`/learn/${c.subject}/${c.id}`}>
            {lessonLang === "bn" ? "ইন্টারঅ্যাক্টিভ পাঠ ও রেকর্ড" : lessonLang === "id" ? "Pelajaran interaktif dan catatan" : lessonLang === "vi" ? "Bài học tương tác và hồ sơ học tập" : lessonLang === "am" ? "በይነተገናኝ ትምህርትና መዝገብ" : lessonLang === "ha" ? "Darasi mai mu'amala da rikodi" : lessonLang === "hi" ? "इंटरैक्टिव पाठ और रिकॉर्ड" : lessonLang === "ar" ? "الدرس التفاعلي والسجل" : lessonLang === "es" ? "Lección interactiva y registro" : lessonLang === "pt" ? "Lição interativa e registro" : lessonLang === "sw" ? "Somo shirikishi na kumbukumbu" : lessonLang === "fr" ? "Leçon interactive et suivi" : "Adaptive lesson and record"}
          </Link>
          <Link className="btn ghost" href={`/print/${c.subject}/${c.id}`}>
            {lessonLang === "bn" ? "ছাপার মতো কর্মপত্র" : lessonLang === "id" ? "Lembar kerja yang dapat dicetak" : lessonLang === "vi" ? "Phiếu bài tập có thể in" : lessonLang === "am" ? "ሊታተም የሚችል የሥራ ወረቀት" : lessonLang === "ha" ? "Takardar aiki da za a buga" : lessonLang === "hi" ? "प्रिंट करने योग्य कार्यपत्रक" : lessonLang === "ar" ? "ورقة عمل للطباعة" : lessonLang === "es" ? "Hoja de trabajo para imprimir" : lessonLang === "pt" ? "Folha de exercícios para imprimir" : lessonLang === "sw" ? "Karatasi ya kazi ya kuchapisha" : lessonLang === "fr" ? "Fiche à imprimer" : "Printable worksheet"}
          </Link>
        </div>
      </section>

      <p className="small muted" style={{ margin: "0 0 10px" }}>
        {path.route
          ? lessonLang === "es"
            ? `Paso ${path.index + 1} de ${path.total} en la ruta para principiantes · ${subjectName}`
            : lessonLang === "pt"
              ? `Passo ${path.index + 1} de ${path.total} na rota para iniciantes · ${subjectName}`
              : lessonLang === "sw"
                ? `Hatua ${path.index + 1} ya ${path.total} kwenye njia ya wanaoanza · ${subjectName}`
                : lessonLang === "ar"
                  ? `الخطوة ${path.index + 1} من ${path.total} على المسار المبتدئ · ${subjectName}`
                  : lessonLang === "hi"
                    ? `शुरुआती रास्ते पर चरण ${path.index + 1} / ${path.total} · ${subjectName}`
                  : lessonLang === "bn"
                    ? `শুরুর পথে ধাপ ${path.index + 1}/${path.total} · ${subjectName}`
                  : lessonLang === "ha"
                    ? `Mataki ${path.index + 1} na ${path.total} kan hanyar masu farawa · ${subjectName}`
                    : lessonLang === "am"
                    ? `በመነሻ መንገድ ደረጃ ${path.index + 1}/${path.total} · ${subjectName}`
                    : lessonLang === "id"
                    ? `Langkah ${path.index + 1} dari ${path.total} di jalur pemula · ${subjectName}`
                    : lessonLang === "vi"
                    ? `Bước ${path.index + 1} trong ${path.total} trên lộ trình người mới · ${subjectName}`
                    : lessonLang === "fr"
                    ? `Étape ${path.index + 1} sur ${path.total} du parcours débutant · ${subjectName}`
                    : `Step ${path.index + 1} of ${path.total} on the beginner route · ${subjectName}`
          : lessonLang === "es"
            ? `${path.index + 1} de ${path.total} en ${subjectName} · orden de enseñanza`
            : lessonLang === "pt"
              ? `${path.index + 1} de ${path.total} em ${subjectName} · ordem de ensino`
              : lessonLang === "sw"
                ? `${path.index + 1} ya ${path.total} katika ${subjectName} · mpangilio wa kufundisha`
                : lessonLang === "ar"
                  ? `${path.index + 1} من ${path.total} في ${subjectName} · ترتيب التدريس`
                  : lessonLang === "hi"
                    ? `${path.index + 1} / ${path.total} · ${subjectName} में पढ़ाने का क्रम`
                    : lessonLang === "bn"
                    ? `${path.index + 1}/${path.total} · ${subjectName} · শেখানোর ক্রম`
                    : lessonLang === "ha"
                    ? `${path.index + 1}/${path.total} · ${subjectName} · tsarin koyarwa`
                    : lessonLang === "am"
                    ? `${path.index + 1}/${path.total} · ${subjectName} · የማስተማሪያ ቅደም ተከተል`
                    : lessonLang === "id"
                    ? `${path.index + 1}/${path.total} · ${subjectName} · urutan pengajaran`
                    : lessonLang === "vi"
                    ? `${path.index + 1}/${path.total} · ${subjectName} · thứ tự giảng dạy`
                    : lessonLang === "fr"
                    ? `${path.index + 1} sur ${path.total} en ${subjectName} · ordre d'enseignement`
                    : `${path.index + 1} of ${path.total} in ${subjectName} · teaching order`}
      </p>

      {/* THE PATH, NOT A DEAD END. The previous/next links are the whole
          difference between a library of pages and a course a person can
          follow without already knowing what to search for. */}
      <nav className="actions" aria-label={lessonLang === "bn" ? "পাঠের পথ" : lessonLang === "id" ? "Jalur pelajaran" : lessonLang === "vi" ? "Lộ trình bài học" : lessonLang === "am" ? "የትምህርት መንገድ" : lessonLang === "ha" ? "Hanyar darasi" : lessonLang === "hi" ? "पाठ का मार्ग" : lessonLang === "ar" ? "مسار الدرس" : lessonLang === "es" ? "Ruta de la lección" : lessonLang === "pt" ? "Caminho da lição" : lessonLang === "sw" ? "Njia ya somo" : lessonLang === "fr" ? "Parcours de la leçon" : "Lesson path"} style={{ marginTop: 20, flexWrap: "wrap" }}>
        {previousId && (
          <Link className="btn ghost" href={`/concepts/${previousId}${langQuery}`}>
            ← {previousTitle}
          </Link>
        )}
        {/* NO SECOND NEXT LINK. The progress card above owns the gate; a
            competing link here was how a learner could skip the check without
            noticing there was one. */}
        <Link className="btn ghost" href="/concepts">{lessonLang === "bn" ? "সব পাঠ" : lessonLang === "id" ? "Semua pelajaran" : lessonLang === "vi" ? "Tất cả bài học" : lessonLang === "am" ? "ሁሉም ትምህርቶች" : lessonLang === "ha" ? "Duk darusai" : lessonLang === "hi" ? "सभी पाठ" : lessonLang === "ar" ? "كل الدروس" : lessonLang === "es" ? "Todas las lecciones" : lessonLang === "pt" ? "Todas as lições" : lessonLang === "sw" ? "Masomo yote" : lessonLang === "fr" ? "Toutes les leçons" : "All lessons"}</Link>
        <a className="btn ghost" href="#lesson-assessment">{lessonLang === "bn" ? "নম্বরসহ যাচাইয়ে ফিরুন ↑" : lessonLang === "id" ? "Kembali ke pemeriksaan bertanda ↑" : lessonLang === "vi" ? "Quay lại phần kiểm tra có chấm điểm ↑" : lessonLang === "am" ? "ወደ ነጥብ ማረጋገጫው ይመለሱ ↑" : lessonLang === "ha" ? "Koma zuwa gwajin da aka yi wa alama ↑" : lessonLang === "hi" ? "अंकित जाँच पर लौटें ↑" : lessonLang === "ar" ? "عُد إلى الاختبار المُصحَّح ↑" : lessonLang === "es" ? "Volver a la comprobación calificada ↑" : lessonLang === "pt" ? "Voltar à verificação avaliada ↑" : lessonLang === "sw" ? "Rudi kwenye ukaguzi wa alama ↑" : lessonLang === "fr" ? "Retour à la vérification notée ↑" : "Back to the marked check ↑"}</a>
      </nav>

      <RelatedList title={lessonLang === "bn" ? "এর আগে" : lessonLang === "id" ? "Sebelum ini" : lessonLang === "vi" ? "Trước bài này" : lessonLang === "am" ? "ከዚህ በፊት" : lessonLang === "ha" ? "Kafin wannan" : lessonLang === "hi" ? "इससे पहले" : lessonLang === "ar" ? "قبل هذا" : lessonLang === "es" ? "Antes de esto" : lessonLang === "pt" ? "Antes disto" : lessonLang === "sw" ? "Kabla ya hili" : lessonLang === "fr" ? "Avant cela" : "Before this"} concepts={prerequisites} lang={lessonLang} />
      <RelatedList title={lessonLang === "bn" ? "এটি কী খোলে" : lessonLang === "id" ? "Yang dibuka oleh ini" : lessonLang === "vi" ? "Những bài mở ra từ đây" : lessonLang === "am" ? "ይህ የሚከፍተው" : lessonLang === "ha" ? "Abin da wannan yake buɗewa" : lessonLang === "hi" ? "यह क्या खोलता है" : lessonLang === "ar" ? "ما يفتحه هذا" : lessonLang === "es" ? "Qué desbloquea esto" : lessonLang === "pt" ? "O que isto desbloqueia" : lessonLang === "sw" ? "Hili linafungua nini" : lessonLang === "fr" ? "Ce que cela débloque" : "What this unlocks"} concepts={unlocks} lang={lessonLang} />
      <RelatedList title={lessonLang === "bn" ? `${subjectName}-এ আরও` : lessonLang === "id" ? `Lainnya dalam ${subjectName}` : lessonLang === "vi" ? `Mục khác trong ${subjectName}` : lessonLang === "am" ? `ተጨማሪ በ${subjectName}` : lessonLang === "ha" ? `Ƙari a cikin ${subjectName}` : lessonLang === "hi" ? `${subjectName} में और` : lessonLang === "ar" ? `المزيد في ${subjectName}` : lessonLang === "es" ? `Más en ${subjectName}` : lessonLang === "pt" ? `Mais em ${subjectName}` : lessonLang === "sw" ? `Zaidi katika ${subjectName}` : lessonLang === "fr" ? `Plus en ${subjectName}` : `More in ${subjectName}`} concepts={moreInSubject} lang={lessonLang} />

      <p className="small muted" style={{ marginTop: 28 }}>
        <Link href="/concepts">{lessonLang === "bn" ? "সব পাঠ" : lessonLang === "id" ? "Semua pelajaran" : lessonLang === "vi" ? "Tất cả bài học" : lessonLang === "am" ? "ሁሉም ትምህርቶች" : lessonLang === "ha" ? "Duk darusai" : lessonLang === "hi" ? "सभी पाठ" : lessonLang === "ar" ? "كل الدروس" : lessonLang === "es" ? "Todas las lecciones" : lessonLang === "pt" ? "Todas as lições" : lessonLang === "sw" ? "Masomo yote" : lessonLang === "fr" ? "Toutes les leçons" : "All lessons"}</Link> · <Link href={`/try/${c.id}`}>{lessonLang === "bn" ? "এই ধারণাটি অনুশীলন করুন" : lessonLang === "id" ? "Latih konsep ini" : lessonLang === "vi" ? "Luyện khái niệm này" : lessonLang === "am" ? "ይህን ሐሳብ ይለማመዱ" : lessonLang === "ha" ? "Yi aiki a kan wannan ra'ayi" : lessonLang === "hi" ? "इस अवधारणा का अभ्यास कीजिए" : lessonLang === "ar" ? "تدرّب على هذا المفهوم" : lessonLang === "es" ? "Practica este concepto" : lessonLang === "pt" ? "Praticar este conceito" : lessonLang === "sw" ? "Jifunze dhana hii" : lessonLang === "fr" ? "Pratiquer ce concept" : "Practise this concept"}</Link> ·{" "}
        <Link href="/print">{lessonLang === "bn" ? "কর্মপত্র" : lessonLang === "id" ? "Lembar kerja" : lessonLang === "vi" ? "Phiếu bài tập" : lessonLang === "am" ? "የሥራ ወረቀቶች" : lessonLang === "ha" ? "Takardun aiki" : lessonLang === "hi" ? "कार्यपत्रक" : lessonLang === "ar" ? "أوراق العمل" : lessonLang === "es" ? "Hojas de trabajo" : lessonLang === "pt" ? "Folhas de exercícios" : lessonLang === "sw" ? "Karatasi za kazi" : lessonLang === "fr" ? "Fiches de travail" : "Worksheets"}</Link>
      </p>
    </main>
  );
}
