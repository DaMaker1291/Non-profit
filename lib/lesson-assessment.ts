import type { AssessmentItem, AuthoredLesson } from "./lesson-contract";
import { foldDigits } from "./answer";
import { gradeStructuredParts, type StructuredGrade, type StructuredPart } from "./structured-items";

// ─────────────────────────────────────────────────────────────────────────────
// GRADING A LESSON'S OWN ASSESSMENT.
//
// A lesson assessment is not a bank item: it has no generated tolerance and no
// distractors, so it needs its own rule, and that rule has to be small enough to
// be obviously correct.
//
// WHAT THIS DELIBERATELY DOES NOT DO. It does not mark prose. An item with no
// `check` returns null and the page offers the marking criteria for the learner
// to judge their own answer against — which is what a teacher does with a
// constructed response, and what lib/peer-review.ts proves a word-matching
// scorer cannot replace.
//
// The normalisation below is for TYPED answers and is deliberately conservative:
// it folds case, spacing, a trailing full stop, a British or American thousands
// comma, the Unicode minus sign and the multiplication signs, because a learner
// typing "3,040" has given the right answer and should not be marked wrong for
// the keyboard. It does not strip units, because in physics the unit IS part of
// the answer.
// ─────────────────────────────────────────────────────────────────────────────

/** One answer, in the form the comparison uses. */
export function normaliseAnswer(raw: string): string {
  return foldDigits(raw)
    .normalize("NFKC")
    .replace(/\u2212/g, "-") // Unicode minus
    .replace(/[×✕✖]/g, "*")
    .replace(/[÷]/g, "/")
    .replace(/(\d),(\d{3})\b/g, "$1$2") // 3,040 → 3040
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.!;]+$/, "")
    .toLowerCase();
}

/** True / false when the item is gradable, null when it is not.
 *
 *  Null is a real answer: a constructed response has no key, and pretending the
 *  model answer's words are the key would mark a correct explanation wrong. */
export function gradeAuthoredAssessment(item: AssessmentItem, raw: string): boolean | null {
  // An unscored reflection has no mark even if a key was accidentally added.
  // The exclusion is structural, not a UI convention.
  if (item.scored === false) return null;
  if (!item.check) return null;
  const given = normaliseAnswer(raw);
  if (!given) return false;
  return item.check.accepted.some((accepted) => normaliseAnswer(accepted) === given);
}

/** Mark a multi-mark authored item through the SAME pure engine the
 *  assessment app uses. Each part is awarded independently, so a correct method
 *  with a wrong final answer keeps its method mark.
 *
 *  The item's total is the sum of its parts; there is no second marks field to
 *  drift away from the scheme. */
export function gradeStructuredAssessment(
  item: AssessmentItem,
  answers: readonly string[],
  working: readonly string[] = [],
  language = "en",
): StructuredGrade | null {
  if (item.scored === false) return null;
  if (!item.structured || item.structured.parts.length === 0) return null;
  const grade = gradeStructuredParts([...item.structured.parts], [...answers], [...working]);
  return language === "es"
    ? localizeStructuredSpanish(grade)
    : language === "fr"
      ? localizeStructuredFrench(grade)
      : language === "pt"
        ? localizeStructuredPortuguese(grade)
        : language === "sw"
          ? localizeStructuredSwahili(grade)
          : language === "ar"
            ? localizeStructuredArabic(grade)
            : language === "hi"
              ? localizeStructuredHindi(grade)
              : language === "bn"
                ? localizeStructuredBengali(grade)
                : language === "ha"
                  ? localizeStructuredHausa(grade)
                  : language === "am"
                    ? localizeStructuredAmharic(grade)
                    : language === "vi"
                      ? localizeStructuredVietnamese(grade)
                      : language === "id"
                      ? localizeStructuredIndonesian(grade)
                      : grade;
}

/** The structured marker writes its generic criterion text in English. A
 *  Spanish lesson keeps its own model answer and marking criteria, so the
 *  verdict around them must be Spanish too. Authored labels, such as a method
 *  name or a short-answer label, are already in the lesson language and pass
 *  through unchanged. */
function localizeStructuredSpanish(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "respuesta correcta",
    "No answer was given.": "No se dio ninguna respuesta.",
    "The answer is correct.": "La respuesta es correcta.",
    "The answer is not correct.": "La respuesta no es correcta.",
    "No working was shown, so the method mark could not be awarded.":
      "No se mostró el desarrollo, así que no se pudo otorgar el punto de método.",
    "This cell was left blank.": "Esta celda quedó en blanco.",
    "The value in this cell is correct.": "El valor de esta celda es correcto.",
    "The value in this cell is not correct.": "El valor de esta celda no es correcto.",
    "This cell is not correct.": "Esta celda no es correcta.",
  };
  const whyEs = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `A la respuesta le falta la unidad (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `El desarrollo muestra ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `El desarrollo no coincide con ninguna forma de ${workingMismatch[1]} que esta pregunta pueda comprobar.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `La respuesta incluye ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `La respuesta no incluye ${notIncludes[1]}.`;
    return why;
  };
  const labelEs = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `celda ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelEs(criterion.label),
        why: whyEs(criterion.why),
      })),
    })),
  };
}

/** Same contract as the Spanish localiser: the surrounding verdict and
 *  generic criterion text must be French, while authored labels already in
 *  French pass through unchanged. */
function localizeStructuredFrench(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "réponse correcte",
    "No answer was given.": "Aucune réponse n'a été donnée.",
    "The answer is correct.": "La réponse est correcte.",
    "The answer is not correct.": "La réponse n'est pas correcte.",
    "No working was shown, so the method mark could not be awarded.":
      "Aucune démarche n'a été montrée, donc le point de méthode n'a pas pu être accordé.",
    "This cell was left blank.": "Cette case a été laissée vide.",
    "The value in this cell is correct.": "La valeur de cette case est correcte.",
    "The value in this cell is not correct.": "La valeur de cette case n'est pas correcte.",
    "This cell is not correct.": "Cette case n'est pas correcte.",
  };
  const whyFr = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `Il manque l'unité à la réponse (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `La démarche montre ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `La démarche ne correspond à aucune forme de ${workingMismatch[1]} que cette question peut vérifier.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `La réponse inclut ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `La réponse n'inclut pas ${notIncludes[1]}.`;
    return why;
  };
  const labelFr = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `case ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelFr(criterion.label),
        why: whyFr(criterion.why),
      })),
    })),
  };
}

/** Same contract as the Spanish and French localisers: the surrounding verdict
 *  and generic criterion text must be Portuguese, while authored labels already
 *  in Portuguese pass through unchanged. */
function localizeStructuredPortuguese(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "resposta correta",
    "No answer was given.": "Nenhuma resposta foi dada.",
    "The answer is correct.": "A resposta está correta.",
    "The answer is not correct.": "A resposta não está correta.",
    "No working was shown, so the method mark could not be awarded.":
      "Nenhum desenvolvimento foi mostrado, então o ponto de método não pôde ser atribuído.",
    "This cell was left blank.": "Esta célula ficou em branco.",
    "The value in this cell is correct.": "O valor desta célula está correto.",
    "The value in this cell is not correct.": "O valor desta célula não está correto.",
    "This cell is not correct.": "Esta célula não está correta.",
  };
  const whyPt = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `A resposta está sem a unidade (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `O desenvolvimento mostra ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `O desenvolvimento não corresponde a nenhuma forma de ${workingMismatch[1]} que esta pergunta pode conferir.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `A resposta inclui ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `A resposta não inclui ${notIncludes[1]}.`;
    return why;
  };
  const labelPt = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `célula ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelPt(criterion.label),
        why: whyPt(criterion.why),
      })),
    })),
  };
}

/** Same contract as the Spanish, French and Portuguese localisers: the
 *  surrounding verdict and generic criterion text must be Swahili, while
 *  authored labels already in Swahili pass through unchanged. */
function localizeStructuredSwahili(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "jibu sahihi",
    "No answer was given.": "Hakuna jibu lililotolewa.",
    "The answer is correct.": "Jibu ni sahihi.",
    "The answer is not correct.": "Jibu si sahihi.",
    "No working was shown, so the method mark could not be awarded.":
      "Hakuna kazi iliyoonyeshwa, kwa hiyo alama ya mbinu haikuweza kutolewa.",
    "This cell was left blank.": "Kisanduku hiki kiliachwa wazi.",
    "The value in this cell is correct.": "Thamani katika kisanduku hiki ni sahihi.",
    "The value in this cell is not correct.": "Thamani katika kisanduku hiki si sahihi.",
    "This cell is not correct.": "Kisanduku hiki si sahihi.",
  };
  const whySw = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `Jibu halina kipimo chake (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `Kazi inaonyesha ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `Kazi hailingani na namna yoyote ya ${workingMismatch[1]} ambayo swali hili linaweza kukagua.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `Jibu linajumuisha ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `Jibu halijumuishi ${notIncludes[1]}.`;
    return why;
  };
  const labelSw = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `kisanduku ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelSw(criterion.label),
        why: whySw(criterion.why),
      })),
    })),
  };
}

/** Same contract as the other localisers: the surrounding verdict and generic
 *  criterion text must be Arabic, while authored labels already in Arabic pass
 *  through unchanged. */
function localizeStructuredArabic(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "الإجابة الصحيحة",
    "No answer was given.": "لم تُعطَ أي إجابة.",
    "The answer is correct.": "الإجابة صحيحة.",
    "The answer is not correct.": "الإجابة غير صحيحة.",
    "No working was shown, so the method mark could not be awarded.":
      "لم يُعرض أي حل، لذلك لم تُمنح علامة الطريقة.",
    "This cell was left blank.": "تُركت هذه الخلية فارغة.",
    "The value in this cell is correct.": "القيمة في هذه الخلية صحيحة.",
    "The value in this cell is not correct.": "القيمة في هذه الخلية غير صحيحة.",
    "This cell is not correct.": "هذه الخلية غير صحيحة.",
  };
  const whyAr = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `الإجابة تنقصها وحدتها (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `الحل يعرض ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `الحل لا يطابق أي صيغة من ${workingMismatch[1]} يمكن لهذا السؤال التحقق منها.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `تتضمن الإجابة ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `لا تتضمن الإجابة ${notIncludes[1]}.`;
    return why;
  };
  const labelAr = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `خلية ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelAr(criterion.label),
        why: whyAr(criterion.why),
      })),
    })),
  };
}

/** Same contract as the other localisers: the surrounding verdict and generic
 *  criterion text must be Hindi, while authored labels already in Hindi pass
 *  through unchanged. */
function localizeStructuredHindi(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "सही उत्तर",
    "No answer was given.": "कोई उत्तर नहीं दिया गया।",
    "The answer is correct.": "उत्तर सही है।",
    "The answer is not correct.": "उत्तर सही नहीं है।",
    "No working was shown, so the method mark could not be awarded.":
      "कोई हल नहीं दिखाया गया, इसलिए विधि का अंक नहीं दिया जा सका।",
    "This cell was left blank.": "यह कोष्ठक खाली छोड़ा गया।",
    "The value in this cell is correct.": "इस कोष्ठक का मान सही है।",
    "The value in this cell is not correct.": "इस कोष्ठक का मान सही नहीं है।",
    "This cell is not correct.": "यह कोष्ठक सही नहीं है।",
  };
  const whyHi = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `उत्तर में उसकी इकाई (${missingUnit[1]}) नहीं है।`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `हल दिखाता है ${workingShows[1]}।`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `हल ${workingMismatch[1]} के किसी भी उस रूप से मेल नहीं खाता जिसे यह प्रश्न जाँच सकता है।`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `उत्तर में ${includes[1]} शामिल है।`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `उत्तर में ${notIncludes[1]} शामिल नहीं है।`;
    return why;
  };
  const labelHi = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `कोष्ठक ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelHi(criterion.label),
        why: whyHi(criterion.why),
      })),
    })),
  };
}

/** Same contract as the other localisers: the surrounding verdict and generic
 *  criterion text must be Bengali, while authored labels already in Bengali
 *  pass through unchanged. */
function localizeStructuredBengali(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "সঠিক উত্তর",
    "No answer was given.": "কোনো উত্তর দেওয়া হয়নি।",
    "The answer is correct.": "উত্তর সঠিক।",
    "The answer is not correct.": "উত্তর সঠিক নয়।",
    "No working was shown, so the method mark could not be awarded.":
      "কোনো সমাধান দেখানো হয়নি, তাই পদ্ধতির নম্বর দেওয়া যায়নি।",
    "This cell was left blank.": "এই ঘরটি খালি রাখা হয়েছিল।",
    "The value in this cell is correct.": "এই ঘরের মান সঠিক।",
    "The value in this cell is not correct.": "এই ঘরের মান সঠিক নয়।",
    "This cell is not correct.": "এই ঘরটি সঠিক নয়।",
  };
  const whyBn = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \\((.+)\\)\\.$/.exec(why);
    if (missingUnit) return `উত্তরে তার একক (${missingUnit[1]}) নেই।`;
    const workingShows = /^The working shows (.+)\\.$/.exec(why);
    if (workingShows) return `সমাধান দেখায় ${workingShows[1]}।`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\\.$/.exec(why);
    if (workingMismatch) return `সমাধান ${workingMismatch[1]}-এর কোনো রূপের সঙ্গে মেলে না, যা এই প্রশ্ন যাচাই করতে পারে।`;
    const includes = /^The response includes (.+)\\.$/.exec(why);
    if (includes) return `উত্তরে ${includes[1]} আছে।`;
    const notIncludes = /^The response does not include (.+)\\.$/.exec(why);
    if (notIncludes) return `উত্তরে ${notIncludes[1]} নেই।`;
    return why;
  };
  const labelBn = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\\d+)$/.exec(label);
    return cell ? `ঘর ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelBn(criterion.label),
        why: whyBn(criterion.why),
      })),
    })),
  };
}

/** Same contract as the other localisers: the surrounding verdict and generic
 *  criterion text must be Hausa, while authored labels already in Hausa pass
 *  through unchanged. */
function localizeStructuredHausa(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "amsa daidai",
    "No answer was given.": "Ba a ba da amsa ba.",
    "The answer is correct.": "Amsar daidai ce.",
    "The answer is not correct.": "Amsar ba daidai ba ce.",
    "No working was shown, so the method mark could not be awarded.":
      "Ba a nuna aiki ba, saboda haka ba a iya ba da alamar hanyar ba.",
    "This cell was left blank.": "An bar wannan gidan babu komai.",
    "The value in this cell is correct.": "Darajar wannan gidan daidai ce.",
    "The value in this cell is not correct.": "Darajar wannan gidan ba daidai ba ce.",
    "This cell is not correct.": "Wannan gidan ba daidai ba ne.",
  };
  const whyHa = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `Amsar ba ta da raka'arta (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `Aikin yana nuna ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `Aikin bai dace da wani siffa na ${workingMismatch[1]} da wannan tambaya za ta iya dubawa ba.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `Amsar tana \u0257auke da ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `Amsar ba ta \u0257auke da ${notIncludes[1]} ba.`;
    return why;
  };
  const labelHa = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `gida ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelHa(criterion.label),
        why: whyHa(criterion.why),
      })),
    })),
  };
}

/** Same contract as the other localisers: the surrounding verdict and generic
 *  criterion text must be Amharic, while authored labels already in Amharic
 *  pass through unchanged. */
function localizeStructuredAmharic(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "ትክክለኛ መልስ",
    "No answer was given.": "ምንም መልስ አልተሰጠም።",
    "The answer is correct.": "መልሱ ትክክል ነው።",
    "The answer is not correct.": "መልሱ ትክክል አይደለም።",
    "No working was shown, so the method mark could not be awarded.":
      "ምንም ስሌት አልታየም፤ ስለዚህ የዘዴ ነጥቡ ሊሰጥ አልቻለም።",
    "This cell was left blank.": "ይህ ሕዋስ ባዶ ተይዟል።",
    "The value in this cell is correct.": "በዚህ ሕዋስ ያለው እሴት ትክክል ነው።",
    "The value in this cell is not correct.": "በዚህ ሕዋስ ያለው እሴት ትክክል አይደለም።",
    "This cell is not correct.": "ይህ ሕዋስ ትክክል አይደለም።",
  };
  const whyAm = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `መልሱ አሃዱን (${missingUnit[1]}) አልያዘም።`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `ስሌቱ ${workingShows[1]} ያሳያል።`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `ስሌቱ ይህ ጥያቄ ሊያረጋግጠው ከሚችለው የ${workingMismatch[1]} ቅርጽ ጋር አይመሳሰልም።`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `መልሱ ${includes[1]} ያካትታል።`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `መልሱ ${notIncludes[1]} አልያዘም።`;
    return why;
  };
  const labelAm = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `ሕዋስ ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelAm(criterion.label),
        why: whyAm(criterion.why),
      })),
    })),
  };
}

/** Vietnamese localiser for the generic structured-feedback text. Authored
 *  Vietnamese labels pass through unchanged. */
function localizeStructuredVietnamese(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "đáp án đúng",
    "No answer was given.": "Không có câu trả lời nào.",
    "The answer is correct.": "Đáp án đúng.",
    "The answer is not correct.": "Đáp án chưa đúng.",
    "No working was shown, so the method mark could not be awarded.":
      "Không trình bày cách làm nên không thể cho điểm phương pháp.",
    "This cell was left blank.": "Ô này bỏ trống.",
    "The value in this cell is correct.": "Giá trị trong ô này đúng.",
    "The value in this cell is not correct.": "Giá trị trong ô này chưa đúng.",
    "This cell is not correct.": "Ô này chưa đúng.",
  };
  const whyVi = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `Đáp án thiếu đơn vị (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `Cách làm cho thấy ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `Cách làm không khớp với dạng ${workingMismatch[1]} mà bài này có thể kiểm tra.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `Câu trả lời có ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `Câu trả lời không có ${notIncludes[1]}.`;
    return why;
  };
  const labelVi = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `ô ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelVi(criterion.label),
        why: whyVi(criterion.why),
      })),
    })),
  };
}

/** Indonesian localiser for the generic structured-feedback text. Authored
 *  Indonesian labels pass through unchanged. */
function localizeStructuredIndonesian(grade: StructuredGrade): StructuredGrade {
  const exact: Record<string, string> = {
    "correct answer": "jawaban benar",
    "No answer was given.": "Tidak ada jawaban yang diberikan.",
    "The answer is correct.": "Jawabannya benar.",
    "The answer is not correct.": "Jawabannya tidak benar.",
    "No working was shown, so the method mark could not be awarded.":
      "Tidak ada cara kerja yang ditunjukkan, jadi nilai metode tidak dapat diberikan.",
    "This cell was left blank.": "Sel ini dibiarkan kosong.",
    "The value in this cell is correct.": "Nilai di sel ini benar.",
    "The value in this cell is not correct.": "Nilai di sel ini tidak benar.",
    "This cell is not correct.": "Sel ini tidak benar.",
  };
  const whyId = (why: string): string => {
    if (exact[why]) return exact[why];
    const missingUnit = /^The answer is missing its unit \((.+)\)\.$/.exec(why);
    if (missingUnit) return `Jawabannya kehilangan satuan (${missingUnit[1]}).`;
    const workingShows = /^The working shows (.+)\.$/.exec(why);
    if (workingShows) return `Cara kerjanya menunjukkan ${workingShows[1]}.`;
    const workingMismatch = /^The working does not match a form of (.+) this question can check\.$/.exec(why);
    if (workingMismatch) return `Cara kerjanya tidak cocok dengan salah satu bentuk ${workingMismatch[1]} yang dapat diperiksa soal ini.`;
    const includes = /^The response includes (.+)\.$/.exec(why);
    if (includes) return `Jawabannya mencakup ${includes[1]}.`;
    const notIncludes = /^The response does not include (.+)\.$/.exec(why);
    if (notIncludes) return `Jawabannya tidak mencakup ${notIncludes[1]}.`;
    return why;
  };
  const labelId = (label: string): string => {
    if (exact[label]) return exact[label];
    const cell = /^cell (\d+)$/.exec(label);
    return cell ? `sel ${cell[1]}` : label;
  };
  return {
    ...grade,
    parts: grade.parts.map((part) => ({
      ...part,
      criteria: part.criteria.map((criterion) => ({
        ...criterion,
        label: labelId(criterion.label),
        why: whyId(criterion.why),
      })),
    })),
  };
}

/** Whether this assessment can be graded by the server at all. The page uses it
 *  to decide between an answer box and the self-marking criteria. */
export function isGradable(item: AssessmentItem): boolean {
  if (item.scored === false) return false;
  // A client view has no key but must still render as a marked control. The
  // flag is produced by clientAssessmentView from the real key, on the server.
  if (item.markable === true) return true;
  if (item.markable === false) return false;
  // INTERACTION ITEMS ARE MARKED TOO. This predicate used to know only
  // structured parts and a simple `check`, so a gap-fill, matching, ordering or
  // diagram item counted as ungraded on the server even though the client view
  // marked it `markable` and the /api/progress route graded it. The route then
  // reported a false "1/1" (fractions: short answer + diagram) or "no marked
  // check" (photosynthesis: two interaction items) and advanced on reading.
  // These thresholds mirror `gradeLessonInteraction`: an item below the
  // grader's minimum is not a marked item, and counting it would offer the
  // learner a control that can never earn a mark.
  if (item.gaps && item.gaps.gaps.length > 0) return true;
  if (item.matching && item.matching.left.length >= 2) return true;
  if (item.ordering && item.ordering.items.length >= 3) return true;
  if (item.diagram && item.diagram.labels.length >= 2) return true;
  if (item.structured) return item.structured.parts.length > 0;
  return Array.isArray(item.check?.accepted) && item.check!.accepted.length > 0;
}

/** The marks this authored item can award, from the item itself rather than
 *  from a stored verdict. A content edit that raises an item's marks must raise
 *  the readiness denominator too, or a stale 1/1 would still read 100%. */
export function assessmentItemMarks(item: AssessmentItem): number {
  if (item.structured) return item.structured.parts.reduce((sum, part) => sum + part.marks, 0);
  if (item.gaps) return item.gaps.gaps.length;
  if (item.matching) return item.matching.left.length;
  if (item.ordering) return item.ordering.items.length;
  if (item.diagram) return item.diagram.labels.length;
  return item.check ? 1 : 0;
}

/** One owner for the current marked item IDs AND their current marks. Every
 *  page passes this to the device record; the summary compares against these
 *  refs, not against a stored count or a stored denominator. */
export function gradableAssessmentRefs(lesson: AuthoredLesson): { id: string; marks: number }[] {
  return gradableAssessmentItems(lesson).map((item) => ({ id: item.id, marks: assessmentItemMarks(item) }));
}

/** One owner for "which assessment items does this lesson actually mark?".
 *  Every page that counts readiness calls this rather than re-deriving the
 *  rule; the interaction omission above survived because four pages each had a
 *  slightly different idea of what counted. */
export function gradableAssessmentItems(lesson: AuthoredLesson): AssessmentItem[] {
  return lesson.assessment.filter(isGradable);
}

/**
 * THE CLIENT-SIDE SHAPE OF A MARKED ASSESSMENT — no keys, no model answers.
 *
 * Hiding a key behind a disclosure is not hiding it from the browser. The whole
 * lesson object was serialised into the React payload for the interactive
 * assessment, which put `check.accepted`, the constructed model answers and
 * every structured part's answer in the initial HTML. A learner could open
 * View Source and read tomorrow's test.
 *
 * This view is produced on the SERVER. It keeps everything the controls need —
 * prompts, marks, graph bounds, table cells and which cells are editable — and
 * removes every field that IS the answer. Marked items carry `markable: true`
 * so `isGradable` still chooses the right control; the verdict returns the
 * model answer and criteria after the server has marked the attempt.
 *
 * Constructed responses keep their model answer: they are not marked, and the
 * model answer and criteria are the feedback the learner is meant to compare
 * against. Even they are rebuilt from named fields rather than spread, so a new
 * answer-bearing property cannot ride into the browser just because nobody
 * remembered to strip it.
 */
export function clientAssessmentView(lesson: AuthoredLesson): AuthoredLesson {
  const viewed = lesson.assessment.map(clientAssessmentItem);
  return {
    ...lesson,
    // MARKED QUESTIONS COME FIRST. A learner starts on a question the computer
    // can mark, not on a long written answer; the written self-check items
    // stay in their authored order after the marked ones.
    assessment: [...viewed.filter(isGradable), ...viewed.filter((item) => !isGradable(item))],
  };
}

/** The same order on the server (plain HTML metadata) and in the client view. */
export function orderedAssessmentItems(lesson: AuthoredLesson): AssessmentItem[] {
  return [...lesson.assessment.filter(isGradable), ...lesson.assessment.filter((item) => !isGradable(item))];
}

function clientAssessmentItem(item: AssessmentItem): AssessmentItem {
  // Start from an explicit allowlist. Every field below is one the controls
  // read; anything added to the contract later is withheld until someone names
  // it here on purpose.
  const base: AssessmentItem = {
    id: item.id,
    kind: item.kind,
    ...(item.scored === false ? { scored: false } : {}),
    prompt: item.prompt,
    modelAnswer: item.modelAnswer,
    marking: item.marking,
    ...(item.numericAnswer === true || /^[£$€]?\s*-?\d+(?:\.\d+)?\s*%?$/.test((item.modelAnswer ?? "").trim())
      ? { numericAnswer: true }
      : {}),
    ...(item.code ? { code: item.code } : {}),
    ...(item.markable === undefined ? {} : { markable: item.markable }),
    // A non-marked item (constructed response or unkeyed short answer) keeps
    // its feedback beside its model answer: SelfCheck reveals both together.
    // A marked item's feedback stays on the server and arrives in the verdict.
    ...(item.feedback && !carriesServerKey(item) ? { feedback: item.feedback } : {}),
  };
  if (!carriesServerKey(item)) return base;

  const { structured, gaps, matching, ordering, diagram } = item;
  return {
    ...base,
    markable: true,
    modelAnswer: "",
    marking: [],
    ...(structured ? { structured: { parts: structured.parts.map(clientStructuredPart) } } : {}),
        ...(gaps ? {
          gaps: {
            template: gaps.template,
            gaps: gaps.gaps.map(({ id, label, size, numeric, unit }) => ({ id, label, size, numeric, unit, accepted: [] })),
            wordBank: gaps.wordBank,
          },
        } : {}),
        ...(matching ? {
          matching: {
            left: matching.left,
            right: matching.right,
            leftHeading: matching.leftHeading,
            rightHeading: matching.rightHeading,
            pairs: {},
          },
        } : {}),
        ...(ordering ? { ordering: { items: ordering.items, correctOrder: [] } } : {}),
        ...(diagram ? {
          diagram: {
            ...diagram,
            labels: diagram.labels.map(({ id, text }) => ({ id, text, targetId: "" })),
          },
        } : {}),
  };
}

/** A marked item is one the server grades. Code practice is deliberately not
 *  here: its checks are browser-side practice evidence, not a recorded mark. */
function carriesServerKey(item: AssessmentItem): boolean {
  if (item.scored === false) return false;
  return Boolean(
    item.check ||
    item.structured ||
    (item.gaps && item.gaps.gaps.length > 0) ||
    (item.matching && item.matching.left.length >= 2) ||
    (item.ordering && item.ordering.items.length >= 3) ||
    (item.diagram && item.diagram.labels.length >= 2),
  );
}

function clientStructuredPart(part: StructuredPart): StructuredPart {
  const {
    answer: _answer, accepted: _accepted, tolerance: _tolerance, answerId: _answerId,
    method, graph, plot, readOff, algebra, table, short: _short, explanation: _explanation, ...rest
  } = part;
  return {
    ...rest,
    // Required by the contract; never rendered. It is the post-attempt
    // explanation, and the server's verdict is its only route to the page.
    explanation: "",
    ...(method ? { method: { id: method.id, marks: method.marks, prompt: method.prompt, label: method.label, accept: [] } } : {}),
    ...(graph ? {
      graph: { xMin: graph.xMin, xMax: graph.xMax, yMin: graph.yMin, yMax: graph.yMax, m: 0, c: 0, tolerance: { m: 0, c: 0 } },
    } : {}),
    ...(plot ? {
      plot: { xMin: plot.xMin, xMax: plot.xMax, yMin: plot.yMin, yMax: plot.yMax, points: [], tolerance: 0, partialMin: 0, m: 0, c: 0, lineTolerance: { m: 0, c: 0 } },
    } : {}),
    ...(readOff ? { readOff: { from: readOff.from, at: readOff.at, tolerance: 0 } } : {}),
    ...(algebra ? { algebra: { variable: algebra.variable, requireExpanded: algebra.requireExpanded, accepted: [] } } : {}),
    ...(table ? {
      table: {
        columns: table.columns,
        rows: table.rows.map((row) => ({
          label: row.label,
          cells: row.cells.map((cell) => ({
            given: cell.given,
            editable: cell.answer !== undefined,
            unit: cell.unit,
          })),
        })),
      },
    } : {}),
  };
}
