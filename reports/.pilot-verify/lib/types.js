"use strict";
// ─────────────────────────────────────────────────────────────────────────────
// OpenMind — core domain types
// ─────────────────────────────────────────────────────────────────────────────
Object.defineProperty(exports, "__esModule", { value: true });
exports.DATA_PREFERENCES = exports.INSTRUCTIONAL_STAGE_LABEL_KEYS = exports.INSTRUCTIONAL_STAGE_IDS = exports.BOARD_IDS = void 0;
exports.isBoardId = isBoardId;
exports.isInstructionalStageId = isInstructionalStageId;
/** Runtime registry for the BoardId union — the single source of truth shared
 *  by the profile API, the enrolment UI and the specification layer. Without
 *  this, each call site re-listed the ids by hand and a new board could not be
 *  saved by the very API it was added for. */
exports.BOARD_IDS = [
    "cbse", "icse", "matric", "state",
    "igcse", "cambridge", "ib",
    "aqa", "edexcel", "ocr", "wjec",
    "nigerian", "kenyan", "caps",
    "gce", "minesec",
    "philippine", "bangladeshi", "indonesian", "brazilian", "mexican",
    "commoncore", "collegeboard", "acara", "canadian",
    // Africa
    "ethiopian", "egyptian", "moroccan", "rwandan", "zambian",
    "zimsec", "malawian", "malian", "senegalese", "ivorian",
    "nigerien", "burkinabe", "somali", "sudanese",
    // Asia & Middle East
    "vietnamese", "turkish", "iranian", "afghan", "chinese",
    "japanese", "korean", "yemeni", "iraqi", "syrian",
    "jordanian", "lebanese", "nepali", "srilankan", "myanmar",
    "cambodian", "lao", "mongolian", "kazakh", "uzbek",
    "moe",
    // Europe
    "spanish", "french", "german", "italian", "polish", "ukrainian",
    // Americas
    "colombian", "argentine", "peruvian", "haitian", "bolivian",
    "ecuadorian", "guatemalan", "honduran", "nicaraguan", "salvadoran",
    "dominican",
];
function isBoardId(value) {
    return typeof value === "string" && exports.BOARD_IDS.includes(value);
}
const _boardIdsCover = true;
void _boardIdsCover;
/** HOW A LEARNER WANTS TO BE TAUGHT, declared by the learner.
 *
 *  This is NOT chronological age, a school year, a curriculum stage, a
 *  qualification or a mastery level, and it is never derived from `birthYear`.
 *  An adult studying foundational mathematics and a child who has already
 *  mastered it can share a knowledge state while needing different teaching;
 *  conflating the two is the defect this field exists to prevent.
 *
 *  `general` is deliberately absent: it is the honest state of a lesson that
 *  has no declared audience, not an instructional stage a learner can choose.
 *  The list is the one runtime owner; the profile API, the settings screen and
 *  the lesson selector all validate against it. */
exports.INSTRUCTIONAL_STAGE_IDS = [
    "early-childhood",
    "early-primary",
    "upper-primary",
    "lower-secondary",
    "upper-secondary",
    "higher-education",
    "adult-foundational",
    "adult-advanced",
    "vocational",
];
function isInstructionalStageId(value) {
    return typeof value === "string" && exports.INSTRUCTIONAL_STAGE_IDS.includes(value);
}
/** Dictionary keys for the stage names. Kept beside the ids so a new stage
 *  cannot be added without the type system demanding a label for it. */
exports.INSTRUCTIONAL_STAGE_LABEL_KEYS = {
    "early-childhood": "stage.earlyChildhood",
    "early-primary": "stage.earlyPrimary",
    "upper-primary": "stage.upperPrimary",
    "lower-secondary": "stage.lowerSecondary",
    "upper-secondary": "stage.upperSecondary",
    "higher-education": "stage.higherEducation",
    "adult-foundational": "stage.adultFoundational",
    "adult-advanced": "stage.adultAdvanced",
    "vocational": "stage.vocational",
};
exports.DATA_PREFERENCES = ["text", "low", "balanced", "high"];
