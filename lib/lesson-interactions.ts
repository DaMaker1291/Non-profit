import type { AssessmentItem } from "./lesson-contract";
import { normaliseAnswer } from "./lesson-assessment";
import type { StructuredCriterionMark, StructuredGrade } from "./structured-items";

// ─────────────────────────────────────────────────────────────────────────────
// THE FOUR NON-PROS E ASSESSMENT FORMATS, MARKED BY ONE PURE FUNCTION.
//
// Gap-fill, matching, ordering and diagram labelling are different ways to
// collect an answer, but they share one rule: each authored point is marked
// independently, the mark is traceable to that point, and partial credit is a
// real score with a maximum. They therefore return the SAME StructuredGrade the
// structured-item marker returns, so /api/progress and the evidence ledger do
// not need a second path.
//
// The functions here never infer a mark from a keyword. A gap is compared as a
// WHOLE answer after conservative normalisation; a matching pair is the pair
// the learner chose; an ordering mark belongs to a position; a diagram mark
// belongs to the label the learner assigned. A blank is unanswered, not wrong,
// and an invalid id is refused before anything is recorded.
// ─────────────────────────────────────────────────────────────────────────────

export type InteractionPayload = readonly string[];

function criterion(
  id: string,
  label: string,
  correct: boolean,
  why: string,
  given?: string,
  expected?: string,
  language = "en",
): StructuredCriterionMark {
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const detail = given && given.trim()
    ? expected
      ? es
        ? `${why} Diste “${given.trim()}”; la respuesta modelo es “${expected}”.`
        : pt
          ? `${why} Você respondeu “${given.trim()}”; a resposta modelo é “${expected}”.`
          : sw
            ? `${why} Ulijibu “${given.trim()}”; jibu la mfano ni “${expected}”.`
            : ar
              ? `${why} أجبت “${given.trim()}”؛ والإجابة النموذجية هي “${expected}”.`
              : fr
              ? `${why} Tu as répondu « ${given.trim()} » ; la réponse attendue est « ${expected} ».`
              : `${why} You gave “${given.trim()}”; the authored answer is “${expected}”.`
      : es
        ? `${why} Diste “${given.trim()}”.`
        : pt
          ? `${why} Você respondeu “${given.trim()}”.`
          : sw
            ? `${why} Ulijibu “${given.trim()}”.`
            : ar
              ? `${why} أجبت “${given.trim()}”.`
              : fr
              ? `${why} Tu as répondu « ${given.trim()} ».`
              : `${why} You gave “${given.trim()}”.`
    : es
      ? `${why} No se introdujo nada.`
      : pt
        ? `${why} Nada foi digitado.`
        : sw
          ? `${why} Hakuna kilichoandikwa.`
          : ar
            ? `${why} لم يُدخل شيء.`
            : fr
            ? `${why} Aucune réponse n'a été saisie.`
            : `${why} Nothing was entered.`;
  return {
    id,
    kind: "evidence",
    label,
    awarded: correct ? 1 : 0,
    marks: 1,
    met: correct,
    why: detail,
  };
}

function gradeOf(criteria: readonly StructuredCriterionMark[], answered: number): StructuredGrade {
  const marks = criteria.reduce((n, c) => n + c.marks, 0);
  const awarded = criteria.reduce((n, c) => n + c.awarded, 0);
  return {
    awarded,
    marks,
    answered,
    parts: [{
      partId: "response",
      awarded,
      marks,
      correct: awarded === marks,
      given: "",
      working: "",
      criteria: [...criteria],
    }],
  };
}

function validIds(payload: InteractionPayload, ids: readonly string[]): boolean {
  if (payload.length !== ids.length) return false;
  const seen = new Set<string>();
  for (const value of payload) {
    if (typeof value !== "string" || !ids.includes(value) || seen.has(value)) return false;
    seen.add(value);
  }
  return true;
}

/** Mark a gap-fill item. One answer per gap, in the authored gap order. */
export function gradeGapFill(item: AssessmentItem, answers: InteractionPayload, language = "en"): StructuredGrade | null {
  const spec = item.gaps;
  if (!spec || !spec.gaps.length || answers.length !== spec.gaps.length) return null;
  if (answers.some((answer) => typeof answer !== "string")) return null;
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const criteria = spec.gaps.map((gap, index) => {
    const given = normaliseAnswer(answers[index] ?? "");
    const accepted = gap.accepted.map(normaliseAnswer);
    const correct = given.length > 0 && accepted.includes(given);
    // Arabic gap-fill items keep the English accepted key (verified
    // byte-for-byte), so the feedback must not print an English expected
    // string into an Arabic page. Show the expected text only when it is in
    // Arabic; the Arabic gap label already names what the gap asks for.
    const expectedForArabic = ar && gap.accepted[0] && !/[\u0600-\u06FF]/.test(gap.accepted[0]) ? undefined : gap.accepted[0];
    return criterion(
      `gap-${gap.id}`,
      gap.label,
      correct,
      gap.feedback ?? (es
        ? "Este hueco se califica como una respuesta completa, no por si contiene una palabra clave."
        : pt
          ? "Esta lacuna é corrigida como uma resposta inteira, não por conter uma palavra-chave."
          : sw
            ? "Pengo hili hukaguliwa kama jibu kamili, si kwa kuwa na neno muhimu."
            : ar
            ? "يُصحَّح هذا الفراغ كإجابة كاملة، لا بمجرد احتوائه على كلمة مفتاحية."
            : fr
            ? "Cet emplacement est noté comme une réponse complète, et non selon la présence d'un mot-clé."
            : "This gap is marked as a whole answer, not by whether it contains a keyword."),
      answers[index],
      expectedForArabic,
      language,
    );
  });
  return gradeOf(criteria, answers.filter((answer) => answer.trim()).length);
}

/** Mark a matching item. One right-hand id per left-hand id, in left order. */
export function gradeMatching(item: AssessmentItem, answers: InteractionPayload, language = "en"): StructuredGrade | null {
  const spec = item.matching;
  if (!spec || spec.left.length < 2) return null;
  const rightIds = spec.right.map((right) => right.id);
  if (answers.length !== spec.left.length || answers.some((answer) => answer && !rightIds.includes(answer))) return null;
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  let answered = 0;
  const criteria = spec.left.map((left, index) => {
    const given = answers[index] ?? "";
    if (given) answered += 1;
    const expected = spec.pairs[left.id];
    const chosen = spec.right.find((right) => right.id === given);
    const wanted = spec.right.find((right) => right.id === expected);
    return criterion(
      `match-${left.id}`,
      `${left.text} → ${wanted?.text ?? expected}`,
      given === expected,
      es ? "Cada pareja gana su propia marca." : pt ? "Cada par ganha seu próprio ponto." : sw ? "Kila jozi inapata alama yake." : ar ? "كل زوج يحصل على علامته." : fr ? "Chaque paire gagne son propre point." : "Each pairing earns its own mark.",
      chosen?.text,
      wanted?.text,
      language,
    );
  });
  return gradeOf(criteria, answered);
}

/** Mark an ordering item. Each item earns its mark only in the correct position. */
export function gradeOrdering(item: AssessmentItem, answers: InteractionPayload, language = "en"): StructuredGrade | null {
  const spec = item.ordering;
  if (!spec || spec.items.length < 3) return null;
  const itemIds = spec.items.map((entry) => entry.id);
  if (!validIds(answers, itemIds)) return null;
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  const criteria = spec.correctOrder.map((id, position) => {
    const entry = spec.items.find((candidate) => candidate.id === id);
    const givenId = answers[position] ?? "";
    const given = spec.items.find((candidate) => candidate.id === givenId);
    return criterion(
      `order-${id}`,
      es ? `Posición ${position + 1}: ${entry?.text ?? id}` : pt ? `Posição ${position + 1}: ${entry?.text ?? id}` : sw ? `Nafasi ${position + 1}: ${entry?.text ?? id}` : ar ? `الموضع ${position + 1}: ${entry?.text ?? id}` : fr ? `Position ${position + 1} : ${entry?.text ?? id}` : `Position ${position + 1}: ${entry?.text ?? id}`,
      givenId === id,
      es
        ? "Se otorga un punto por cada elemento colocado en su posición correcta."
        : pt
          ? "Um ponto é dado para cada item colocado na posição correta."
          : sw
            ? "Alama moja hutolewa kwa kila kipengele kilichowekwa katika nafasi yake sahihi."
            : ar
            ? "تُمنح علامة واحدة لكل عنصر وُضع في موضعه الصحيح."
            : fr
            ? "Un point est accordé pour chaque élément placé à la bonne position."
            : "One mark is awarded for each item placed in its correct position.",
      given ? `${position + 1}. ${given.text}` : undefined,
      `${position + 1}. ${entry?.text ?? id}`,
      language,
    );
  });
  return gradeOf(criteria, answers.length);
}

/** Mark a diagram-labelling item. One target id per label, in label order. */
export function gradeDiagram(item: AssessmentItem, answers: InteractionPayload, language = "en"): StructuredGrade | null {
  const spec = item.diagram;
  if (!spec || spec.labels.length < 2) return null;
  const targetIds = spec.targets.map((target) => target.id);
  if (answers.length !== spec.labels.length || answers.some((answer) => answer && !targetIds.includes(answer))) return null;
  const es = language === "es";
  const fr = language === "fr";
  const pt = language === "pt";
  const sw = language === "sw";
  const ar = language === "ar";
  let answered = 0;
  const criteria = spec.labels.map((label, index) => {
    const given = answers[index] ?? "";
    if (given) answered += 1;
    const chosen = spec.targets.find((target) => target.id === given);
    const wanted = spec.targets.find((target) => target.id === label.targetId);
    const describe = (id?: string) => {
      const position = spec.targets.findIndex((target) => target.id === id);
      return position >= 0 ? `${es ? "posición" : pt ? "posição" : sw ? "nafasi" : ar ? "موضع" : "position"} ${position + 1}` : id ?? "";
    };
    return criterion(
      `diagram-${label.id}`,
      `${label.text} → ${describe(label.targetId)}`,
      given === label.targetId,
      es ? "Cada etiqueta gana su propia marca." : pt ? "Cada etiqueta ganha seu próprio ponto." : sw ? "Kila lebo inapata alama yake." : ar ? "كل تسمية تحصل على علامتها." : fr ? "Chaque étiquette gagne son propre point." : "Each label earns its own mark.",
      describe(given),
      describe(label.targetId),
      language,
    );
  });
  return gradeOf(criteria, answered);
}

/** The single entry point the lesson-check route uses. */
export function gradeLessonInteraction(
  item: AssessmentItem,
  answers: InteractionPayload,
  language = "en",
): StructuredGrade | null {
  if (item.gaps) return gradeGapFill(item, answers, language);
  if (item.matching) return gradeMatching(item, answers, language);
  if (item.ordering) return gradeOrdering(item, answers, language);
  if (item.diagram) return gradeDiagram(item, answers, language);
  return null;
}
