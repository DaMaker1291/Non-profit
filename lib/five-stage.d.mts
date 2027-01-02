export const FIVE_STAGE_SCHEMA: string;
export const TOPIC_SCHEMA: string;
export const CURRICULUM_SCHEMA: string;
export const FIGURE_SCHEMA: string;
export const PROVE_ITEMS: number;
export const PROVE_FIRST_TRY_TO_OPEN_TEACH: number;
export const DEFEND_ROUNDS: number;

export type FiveOption = { text: string; correct?: boolean; why: string };
export type FiveQuestion = {
  id: string;
  prompt: string;
  kind: "choice" | "multi";
  options: FiveOption[];
  explanation: string;
};
export type FiveTry = { selected: number[]; correct: boolean };
export type FiveSolvedRecord = { tries: FiveTry[] };
export type FiveProveRecord = { first?: FiveTry; retry?: FiveTry[] };

export type FiveTopic = {
  schema: string;
  id: string;
  curriculumId: string;
  title: string;
  version: string;
  sourceRef: string;
  figureId: string | null;
  claim: string;
  learn: { sections: Array<{ heading: string; body: string[] }>; examTip?: string };
  prove: {
    items: Array<FiveQuestion & {
      level: string;
      commandWord: string;
      marks: number;
      points: string[];
      reteach: string;
      retryQuestion: FiveQuestion;
    }>;
  };
  teach: {
    draftPrompt: string;
    draftNotice: string;
    probes: Array<FiveQuestion & { reteach: string }>;
  };
  defend: {
    claim: string;
    descriptors: Array<{ id: string; label: string; text: string }>;
    rounds: Array<FiveQuestion & {
      opponent: string;
      objection: string;
      task: string;
      reteach: string;
      descriptorIds: string[];
    }>;
  };
  sources: Array<{ title: string; publisher: string; url: string; note?: string }>;
};

export type FiveCurriculum = {
  schema: string;
  id: string;
  title: string;
  shortTitle: string;
  jurisdiction: string;
  qualification: string;
  sourceRef: string;
  gradeMapping: null | { grade: string; sourceRef: string; topicsRequired: number };
  topics: Array<{ id: string; title: string; path: string }>;
};

export type FiveFigure = {
  schema: string;
  id: string;
  title: string;
  caption: string;
  attribution: string;
  columns: string[];
  rows: string[][];
};

export type FiveProgress = {
  v: 1;
  topicVersion: string;
  prove: {
    run: { items: Record<string, FiveProveRecord> };
    history: Array<{ items: Record<string, FiveProveRecord>; firstTryCorrect: number }>;
  };
  teach: { draft: string; draftSubmitted: boolean; probes: Record<string, FiveSolvedRecord> };
  defend: { rounds: Record<string, FiveSolvedRecord> };
};

export function emptyProgress(topicVersion: string): FiveProgress;
export function restoreProgress(raw: unknown, topicVersion: string): FiveProgress;
export function markQuestion(question: FiveQuestion, answer: number | number[]): {
  correct: boolean;
  selected: number[];
  required: number[];
  missing: number[];
  extra: number[];
};
export function firstTryCorrectCount(prove: FiveProgress["prove"]): number;
export function ideaRepaired(record: FiveProveRecord | undefined): boolean;
export function provePassed(topic: FiveTopic, progress: FiveProgress): { passed: boolean; firstTryCorrect: number; repaired: boolean; total: number };
export function startNewProveRun(progress: FiveProgress): FiveProgress;
export function teachPassed(topic: FiveTopic, progress: FiveProgress): { passed: boolean; solved: number; total: number };
export function defendPassed(topic: FiveTopic, progress: FiveProgress): { passed: boolean; solved: number; total: number };
export function deriveSeal(topic: FiveTopic, progress: FiveProgress): {
  sealed: boolean;
  versionMatches: boolean;
  version: string | null;
  prove: { passed: boolean; firstTryCorrect: number; repaired: boolean; total: number };
  teach: { passed: boolean; solved: number; total: number };
  defend: { passed: boolean; solved: number; total: number };
};
export function workingAt(curriculum: FiveCurriculum, authoredTopics: number): {
  showsGrade: boolean;
  grade: string | null;
  coverage: number;
  required: number | null;
  sourceRef: string | null;
};
export function validateTopic(topic: unknown): string[];
export function validateCurriculum(curriculum: unknown): string[];
export function validateFigure(figure: unknown): string[];
