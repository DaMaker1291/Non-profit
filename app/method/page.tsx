"use client";

// THE FIVE-STAGE ROUTE: Learn → Prove → Teach → Defend → Master.
//
// Everything on this screen is local. Authored topics and figures are bundled
// with the page; marking is a pure function in lib/five-stage.mjs; progress
// lives in this browser only. Free writing is saved but never passed to the
// marker. A seal is derived from checkable probe evidence, not from a stored
// flag, and an old topic version cannot keep a seal.
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/client";
import { fill } from "@/lib/i18n-core";
import {
  deriveSeal,
  emptyProgress,
  ideaRepaired,
  markQuestion,
  restoreProgress,
  startNewProveRun,
  workingAt,
} from "@/lib/five-stage.mjs";
import type { FiveProgress, FiveQuestion, FiveTopic } from "@/lib/five-stage.mjs";
import { FIVE_STAGE_CURRICULA, FIVE_STAGE_FIGURES, FIVE_STAGE_TOPICS, curriculumForTopic } from "@/lib/five-stage-content";

const STAGES = ["learn", "prove", "teach", "defend", "master"] as const;
type Stage = (typeof STAGES)[number];
type TFn = (key: string) => string;
type SavedTry = { selected: number[]; correct: boolean };

const STAGE_LABEL_KEYS: Record<Stage, string> = {
  learn: "method.stage.learn",
  prove: "method.stage.prove",
  teach: "method.stage.teach",
  defend: "method.stage.defend",
  master: "method.stage.master",
};

const TOPIC_KEY = "openmind.method.v1.topic";
const progressKey = (topicId: string) => `openmind.method.v1.${topicId}`;

function Reteach({ text, points, t }: { text: string; points?: string[]; t: TFn }) {
  return (
    <div className="card soft" style={{ borderInlineStart: "4px solid var(--mark-wrong)", marginTop: "var(--s2)" }}>
      <p style={{ margin: 0, fontWeight: 700 }}>{t("method.reteach")}</p>
      <p style={{ margin: "6px 0 0" }}>{text}</p>
      {points && points.length > 0 && (
        <ul style={{ margin: "8px 0 0", paddingInlineStart: "22px" }}>
          {points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      )}
    </div>
  );
}

function MarkFeedback({ question, selected, t }: { question: FiveQuestion; selected: number[]; t: TFn }) {
  const mark = markQuestion(question, selected);
  if (mark.correct) {
    return (
      <div role="status" className="card soft" style={{ borderInlineStart: "4px solid var(--mark-correct)", marginTop: "var(--s2)" }}>
        <p style={{ margin: 0, fontWeight: 700, color: "var(--mark-correct)" }}>{t("method.correct")}</p>
        <p style={{ margin: "6px 0 0" }}>{question.explanation}</p>
      </div>
    );
  }
  return (
    <div role="status" className="card soft" style={{ borderInlineStart: "4px solid var(--mark-wrong)", marginTop: "var(--s2)" }}>
      <p style={{ margin: 0, fontWeight: 700, color: "var(--mark-wrong)" }}>{t("method.notYet")}</p>
      <ul style={{ margin: "6px 0 0", paddingInlineStart: "22px" }}>
        {mark.extra.map((index) => (
          <li key={`extra-${index}`}>{question.options[index].why}</li>
        ))}
        {mark.missing.map((index) => (
          <li key={`missing-${index}`}>{question.options[index].why}</li>
        ))}
      </ul>
    </div>
  );
}

function QuestionForm({
  question,
  selected,
  onSelect,
  onSubmit,
  submitLabel,
  namePrefix,
  t,
}: {
  question: FiveQuestion;
  selected: number[];
  onSelect: (question: FiveQuestion, index: number) => void;
  onSubmit: () => void;
  submitLabel: string;
  namePrefix: string;
  t: TFn;
}) {
  const isChoice = question.kind === "choice";
  const promptId = `${namePrefix}-${question.id}-prompt`;
  return (
    <div>
      <p id={promptId} style={{ margin: 0, fontWeight: 700 }}>{question.prompt}</p>
      <p className="small muted" style={{ margin: "4px 0 0" }}>{isChoice ? t("method.chooseOne") : t("method.chooseAll")}</p>
      <div
        role={isChoice ? "radiogroup" : "group"}
        aria-labelledby={promptId}
        className="choices"
        style={{ marginTop: "var(--s2)" }}
      >
        {question.options.map((option, index) => {
          const checked = selected.includes(index);
          return (
            <label
              key={index}
              className={`choice${checked ? " sel" : ""}`}
              style={{ alignItems: "flex-start", fontWeight: 500, fontSize: "var(--t15)", lineHeight: 1.5 }}
            >
              <input
                type={isChoice ? "radio" : "checkbox"}
                name={`${namePrefix}-${question.id}`}
                value={index}
                checked={checked}
                onChange={() => onSelect(question, index)}
                style={{ flex: "none", width: "18px", height: "18px", marginTop: "3px", accentColor: "var(--accent)" }}
              />
              <span>{option.text}</span>
            </label>
          );
        })}
      </div>
      <div className="actions" style={{ marginTop: "var(--s2)" }}>
        <button type="button" className="btn" onClick={onSubmit} disabled={selected.length === 0}>{submitLabel}</button>
      </div>
    </div>
  );
}

function FigureBlock({ figure, t }: { figure: (typeof FIVE_STAGE_FIGURES)[string]; t: TFn }) {
  return (
    <figure className="card soft" style={{ margin: "0 0 var(--s2)", minWidth: 0 }}>
      <figcaption>
        <p style={{ margin: 0, fontWeight: 700 }}>{t("method.figure")}: {figure.title}</p>
        <p className="small" style={{ margin: "6px 0 0" }}>{figure.caption}</p>
        <p className="small muted" style={{ margin: "4px 0 0" }}>{t("method.figureNote")}</p>
      </figcaption>
      <div style={{ overflowX: "auto", marginTop: "var(--s2)" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--t14)" }}>
          <thead>
            <tr>
              {figure.columns.map((column) => (
                <th key={column} scope="col" style={{ textAlign: "start", padding: "8px 10px", borderBottom: "1.5px solid var(--line)" }}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {figure.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)", verticalAlign: "top" }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export default function MethodPage() {
  const { t } = useI18n();
  const [hydrated, setHydrated] = useState(false);
  const [topicId, setTopicId] = useState(FIVE_STAGE_TOPICS[0].id);
  const [allProgress, setAllProgress] = useState<Record<string, FiveProgress>>({});
  const [active, setActive] = useState<Stage>("learn");
  const [proveIndex, setProveIndex] = useState(0);
  const [selections, setSelections] = useState<Record<string, number[]>>({});
  const [online, setOnline] = useState(true);
  const [offlineNote, setOfflineNote] = useState<"idle" | "saving" | "saved" | "saveUnavailable" | "saveFailed">("idle");
  const [storageError, setStorageError] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);

  useEffect(() => {
    const loaded: Record<string, FiveProgress> = {};
    for (const item of FIVE_STAGE_TOPICS) {
      let raw: string | null = null;
      try {
        raw = window.localStorage.getItem(progressKey(item.id));
      } catch {
        raw = null;
      }
      loaded[item.id] = restoreProgress(raw, item.version);
    }
    try {
      const remembered = window.localStorage.getItem(TOPIC_KEY);
      if (remembered && FIVE_STAGE_TOPICS.some((item) => item.id === remembered)) setTopicId(remembered);
    } catch {
      /* storage may be blocked; the page still works without saving */
    }
    setAllProgress(loaded);
    setHydrated(true);
    setOnline(navigator.onLine);
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      for (const item of FIVE_STAGE_TOPICS) {
        const progress = allProgress[item.id];
        if (progress) window.localStorage.setItem(progressKey(item.id), JSON.stringify(progress));
      }
      window.localStorage.setItem(TOPIC_KEY, topicId);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [allProgress, hydrated, topicId]);

  const topic = FIVE_STAGE_TOPICS.find((item) => item.id === topicId) ?? FIVE_STAGE_TOPICS[0];
  const curriculum = curriculumForTopic(topic.curriculumId);
  const progress = allProgress[topic.id] ?? emptyProgress(topic.version);
  const seal = deriveSeal(topic, progress);
  const figure = topic.figureId ? FIVE_STAGE_FIGURES[topic.figureId] : undefined;
  const stageOpen: Record<Stage, boolean> = {
    learn: true,
    prove: true,
    teach: seal.prove.passed,
    defend: seal.prove.passed && seal.teach.passed,
    master: seal.prove.passed && seal.teach.passed && seal.defend.passed,
  };
  const firstIncomplete: Stage = !seal.prove.passed ? "prove" : !seal.teach.passed ? "teach" : !seal.defend.passed ? "defend" : "master";

  if (!hydrated) {
    return (
      <main className="container page">
        <p className="muted">{t("common.loading")}</p>
      </main>
    );
  }

  const setTopicProgress = (update: (current: FiveProgress) => FiveProgress) => {
    setAllProgress((previous) => {
      const current = previous[topic.id] ?? emptyProgress(topic.version);
      return { ...previous, [topic.id]: update(current) };
    });
  };

  const selectAnswer = (question: FiveQuestion, index: number) => {
    setSelections((previous) => {
      const current = previous[question.id] ?? [];
      if (question.kind === "choice") return { ...previous, [question.id]: [index] };
      const next = current.includes(index) ? current.filter((value) => value !== index) : [...current, index].sort((a, b) => a - b);
      return { ...previous, [question.id]: next };
    });
  };

  const clearSelection = (questionId: string) => {
    setSelections((previous) => {
      const next = { ...previous };
      delete next[questionId];
      return next;
    });
  };

  const goToStage = (stage: Stage) => {
    setActive(stage);
    setSelections({});
    setResetArmed(false);
  };

  const switchTopic = (nextId: string) => {
    setTopicId(nextId);
    setAllProgress((previous) => ({ ...previous }));
    setActive("learn");
    setProveIndex(0);
    setSelections({});
    setOfflineNote("idle");
    setResetArmed(false);
  };

  const saveForOffline = () => {
    if (!online) {
      setOfflineNote("saveUnavailable");
      return;
    }
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) {
      setOfflineNote("saveUnavailable");
      return;
    }
    setOfflineNote("saving");
    const ready = navigator.serviceWorker.ready.then((registration) => registration.active).catch(() => null);
    const timeout = new Promise<null>((resolve) => {
      window.setTimeout(() => resolve(null), 6000);
    });
    void Promise.race([ready, timeout]).then((worker) => {
      if (!worker) {
        setOfflineNote("saveUnavailable");
        return;
      }
      const channel = new MessageChannel();
      channel.port1.onmessage = (event: MessageEvent) => {
        setOfflineNote(event.data?.ok === true ? "saved" : "saveFailed");
      };
      worker.postMessage({ type: "cache-page", path: "/method" }, [channel.port2]);
    });
  };

  const nextStageButton = (next: Stage) => (
    <div className="actions" style={{ marginTop: "var(--s3)" }}>
      <button type="button" className="btn" onClick={() => goToStage(next)}>
        {fill(t("method.nextStage"), { stage: t(STAGE_LABEL_KEYS[next]) })} →
      </button>
    </div>
  );

  const lockedPanel = () => (
    <div className="stack">
      <p style={{ margin: 0 }}>{t("method.locked")}</p>
      <div className="actions">
        <button type="button" className="btn" onClick={() => goToStage(firstIncomplete)}>
          {t(STAGE_LABEL_KEYS[firstIncomplete])} →
        </button>
      </div>
    </div>
  );

  const renderLearn = () => (
    <div className="stack">
      <p style={{ margin: 0 }}>{t("method.learnIntro")}</p>
      {topic.learn.sections.map((section) => (
        <section key={section.heading} className="stack tight">
          <h2 className="h2" style={{ margin: 0 }}>{section.heading}</h2>
          {section.body.map((paragraph) => <p key={paragraph} style={{ margin: 0 }}>{paragraph}</p>)}
        </section>
      ))}
      {topic.learn.examTip && (
        <div className="card soft">
          <p style={{ margin: 0 }}>{topic.learn.examTip}</p>
        </div>
      )}
      {nextStageButton("prove")}
    </div>
  );

  const renderProve = () => {
    const items = topic.prove.items;
    const index = Math.min(proveIndex, items.length - 1);
    const item = items[index];
    const record = progress.prove.run.items[item.id];
    const first = record?.first;
    const retries = Array.isArray(record?.retry) ? record.retry : [];
    const lastRetry = retries[retries.length - 1];
    const retrySolved = retries.some((attempt) => attempt.correct === true);
    const itemDone = ideaRepaired(record);
    const allDone = items.every((candidate) => ideaRepaired(progress.prove.run.items[candidate.id]));
    const retryQuestion = item.retryQuestion;
    const retrySelected = selections[retryQuestion.id] ?? [];
    const firstSelected = selections[item.id] ?? [];

    const submitFirst = () => {
      if (firstSelected.length === 0) return;
      const mark = markQuestion(item, firstSelected);
      setTopicProgress((current) => {
        const existing = current.prove.run.items[item.id] ?? {};
        return {
          ...current,
          prove: {
            ...current.prove,
            run: {
              items: {
                ...current.prove.run.items,
                [item.id]: { ...existing, first: { selected: mark.selected, correct: mark.correct } },
              },
            },
          },
        };
      });
      clearSelection(item.id);
    };

    const submitRetry = () => {
      if (retrySelected.length === 0) return;
      const mark = markQuestion(retryQuestion, retrySelected);
      setTopicProgress((current) => {
        const existing = current.prove.run.items[item.id] ?? {};
        const previousRetries = Array.isArray(existing.retry) ? existing.retry : [];
        return {
          ...current,
          prove: {
            ...current.prove,
            run: {
              items: {
                ...current.prove.run.items,
                [item.id]: { ...existing, retry: [...previousRetries, { selected: mark.selected, correct: mark.correct }] },
              },
            },
          },
        };
      });
      clearSelection(retryQuestion.id);
    };

    return (
      <div className="stack">
        <p style={{ margin: 0 }}>{t("method.proveIntro")}</p>
        <div className="row">
          <span className="chip">{t("method.firstTry")}: {seal.prove.firstTryCorrect}/{seal.prove.total}</span>
          {seal.prove.passed && <span className="chip good">{t("method.stageComplete")}</span>}
          {itemDone && !first?.correct && <span className="chip good">{t("method.repaired")}</span>}
        </div>
        <p className="small muted mono" style={{ margin: 0 }}>
          {fill(t("method.questionOf"), { n: index + 1, m: items.length })} · {item.level} · {item.commandWord} · {item.marks} {item.marks === 1 ? "mark" : "marks"}
        </p>

        {!first && (
          <QuestionForm
            question={item}
            selected={firstSelected}
            onSelect={selectAnswer}
            onSubmit={submitFirst}
            submitLabel={t("method.submit")}
            namePrefix="prove-first"
            t={t}
          />
        )}

        {first?.correct && (
          <>
            <MarkFeedback question={item} selected={first.selected} t={t} />
          </>
        )}

        {first && !first.correct && (
          <>
            <MarkFeedback question={item} selected={first.selected} t={t} />
            {!retrySolved && (
              <>
                <Reteach text={item.reteach} points={item.points} t={t} />
                <div style={{ marginTop: "var(--s3)" }}>
                  <p className="small muted mono" style={{ margin: "0 0 4px" }}>{t("method.retryLabel")}</p>
                  {lastRetry && !lastRetry.correct && (
                    <MarkFeedback question={retryQuestion} selected={lastRetry.selected} t={t} />
                  )}
                  <div style={{ marginTop: "var(--s2)" }}>
                    <QuestionForm
                      question={retryQuestion}
                      selected={retrySelected}
                      onSelect={selectAnswer}
                      onSubmit={submitRetry}
                      submitLabel={lastRetry ? t("method.tryAgain") : t("method.submit")}
                      namePrefix={`prove-retry-${retries.length}`}
                      t={t}
                    />
                  </div>
                </div>
              </>
            )}
            {retrySolved && lastRetry && (
              <div style={{ marginTop: "var(--s2)" }}>
                <Reteach text={item.reteach} points={item.points} t={t} />
                <MarkFeedback question={retryQuestion} selected={lastRetry.selected} t={t} />
              </div>
            )}
          </>
        )}

        <div className="row" style={{ marginTop: "var(--s1)" }}>
          {index < items.length - 1 && itemDone && (
            <button
              type="button"
              className="btn"
              onClick={() => {
                setProveIndex(index + 1);
                setSelections({});
              }}
            >
              {t("common.next")} →
            </button>
          )}
          {index === items.length - 1 && seal.prove.passed && (
            <button type="button" className="btn" onClick={() => goToStage("teach")}>
              {fill(t("method.nextStage"), { stage: t(STAGE_LABEL_KEYS.teach) })} →
            </button>
          )}
          {index === items.length - 1 && !seal.prove.passed && allDone && (
            <>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setTopicProgress((current) => startNewProveRun(current));
                  setProveIndex(0);
                  setSelections({});
                }}
              >
                {t("method.newRun")}
              </button>
              <span className="small muted">{t("method.newRunNote")}</span>
            </>
          )}
        </div>
      </div>
    );
  };

  const renderTeach = () => {
    if (!stageOpen.teach) return lockedPanel();
    return (
      <div className="stack">
        <p style={{ margin: 0 }}>{t("method.teachIntro")}</p>
        <label htmlFor="method-draft" style={{ fontWeight: 650 }}>{t("method.draftLabel")}</label>
        <textarea
          id="method-draft"
          aria-describedby="method-draft-note"
          value={progress.teach.draft}
          onChange={(event) => {
            const draft = event.target.value;
            setTopicProgress((current) => ({ ...current, teach: { ...current.teach, draft } }));
          }}
          rows={7}
          style={{
            width: "100%",
            padding: "var(--s2)",
            border: "1.5px solid var(--line)",
            borderRadius: "var(--radius-input)",
            background: "var(--surface)",
            color: "var(--text)",
            fontFamily: "var(--font-read)",
            fontSize: "var(--t16)",
            lineHeight: 1.6,
          }}
        />
        <p id="method-draft-note" className="small muted" style={{ margin: 0 }}>{t("method.draftNote")}</p>
        <div className="row">
          <button
            type="button"
            className="btn"
            disabled={progress.teach.draft.trim().length === 0}
            onClick={() => setTopicProgress((current) => ({ ...current, teach: { ...current.teach, draftSubmitted: true } }))}
          >
            {t("method.draftSave")}
          </button>
          {progress.teach.draftSubmitted && <span className="chip good">{t("method.draftSaved")}</span>}
          {seal.teach.passed && <span className="chip good">{t("method.stageComplete")}</span>}
        </div>

        {progress.teach.draftSubmitted && (
          <section className="stack" style={{ marginTop: "var(--s2)" }} aria-label={t("method.pupilAsks")}>
            <h2 className="h2" style={{ margin: 0 }}>{t("method.pupilAsks")}</h2>
            {topic.teach.probes.map((probe) => {
              const rec = progress.teach.probes[probe.id];
              const tries = Array.isArray(rec?.tries) ? rec.tries : [];
              const last = tries[tries.length - 1];
              const solved = tries.some((attempt) => attempt.correct === true);
              const selected = selections[probe.id] ?? [];
              return (
                <div key={probe.id} className="card soft" style={{ minWidth: 0 }}>
                  {solved && last ? (
                    <>
                      <p style={{ margin: 0, fontWeight: 700, color: "var(--mark-correct)" }}>{t("method.correct")}</p>
                      <p style={{ margin: "6px 0 0" }}>{probe.explanation}</p>
                    </>
                  ) : (
                    <>
                      {last && !last.correct && (
                        <>
                          <MarkFeedback question={probe} selected={last.selected} t={t} />
                          <Reteach text={probe.reteach} t={t} />
                        </>
                      )}
                      <div style={{ marginTop: last ? "var(--s3)" : 0 }}>
                        <QuestionForm
                          question={probe}
                          selected={selected}
                          onSelect={selectAnswer}
                          onSubmit={() => {
                            if (selected.length === 0) return;
                            const mark = markQuestion(probe, selected);
                            setTopicProgress((current) => {
                              const existing = current.teach.probes[probe.id];
                              const previousTries = Array.isArray(existing?.tries) ? existing.tries : [];
                              return {
                                ...current,
                                teach: {
                                  ...current.teach,
                                  probes: {
                                    ...current.teach.probes,
                                    [probe.id]: {
                                      tries: [...previousTries, { selected: mark.selected, correct: mark.correct }],
                                    },
                                  },
                                },
                              };
                            });
                            clearSelection(probe.id);
                          }}
                          submitLabel={last ? t("method.tryAgain") : t("method.submit")}
                          namePrefix={`teach-${tries.length}`}
                          t={t}
                        />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </section>
        )}
        {seal.teach.passed && nextStageButton("defend")}
      </div>
    );
  };

  const renderDefend = () => {
    if (!stageOpen.defend) return lockedPanel();
    return (
      <div className="stack">
        <p style={{ margin: 0 }}>{t("method.defendIntro")}</p>
        <div>
          <h2 className="h2" style={{ margin: 0 }}>{t("method.claim")}</h2>
          <p style={{ margin: "4px 0 0" }}>{topic.defend.claim}</p>
        </div>
        <div>
          <h2 className="h2" style={{ margin: 0 }}>{t("method.descriptors")}</h2>
          <ul style={{ margin: "6px 0 0", paddingInlineStart: "22px" }}>
            {topic.defend.descriptors.map((descriptor) => (
              <li key={descriptor.id}><strong>{descriptor.label}.</strong> {descriptor.text}</li>
            ))}
          </ul>
        </div>
        {figure ? <FigureBlock figure={figure} t={t} /> : <p className="small muted" style={{ margin: 0 }}>{t("method.noFigure")}</p>}
        {topic.defend.rounds.map((round, roundIndex) => {
          const rec = progress.defend.rounds[round.id];
          const tries = Array.isArray(rec?.tries) ? rec.tries : [];
          const last = tries[tries.length - 1];
          const solved = tries.some((attempt) => attempt.correct === true);
          const selected = selections[round.id] ?? [];
          return (
            <section key={round.id} className="card soft stack" style={{ minWidth: 0 }} aria-label={fill(t("method.round"), { n: roundIndex + 1, m: topic.defend.rounds.length })}>
              <p className="small muted mono" style={{ margin: 0 }}>
                {fill(t("method.round"), { n: roundIndex + 1, m: topic.defend.rounds.length })}
              </p>
              {solved && last ? (
                <>
                  <p style={{ margin: 0, fontWeight: 700, color: "var(--mark-correct)" }}>{t("method.correct")}</p>
                  <p style={{ margin: 0 }}>{round.explanation}</p>
                </>
              ) : (
                <>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700 }}>{t("method.opponent")}: {round.opponent}</p>
                    <p style={{ margin: "4px 0 0", fontStyle: "italic" }}>“{round.objection}”</p>
                    <p style={{ margin: "6px 0 0" }}>{round.task}</p>
                  </div>
                  {last && !last.correct && (
                    <>
                      <MarkFeedback question={round} selected={last.selected} t={t} />
                      <Reteach text={round.reteach} t={t} />
                    </>
                  )}
                  <QuestionForm
                    question={round}
                    selected={selected}
                    onSelect={selectAnswer}
                    onSubmit={() => {
                      if (selected.length === 0) return;
                      const mark = markQuestion(round, selected);
                      setTopicProgress((current) => {
                        const existing = current.defend.rounds[round.id];
                        const previousTries = Array.isArray(existing?.tries) ? existing.tries : [];
                        return {
                          ...current,
                          defend: {
                            rounds: {
                              ...current.defend.rounds,
                              [round.id]: {
                                tries: [...previousTries, { selected: mark.selected, correct: mark.correct }],
                              },
                            },
                          },
                        };
                      });
                      clearSelection(round.id);
                    }}
                    submitLabel={last ? t("method.tryAgain") : t("method.submit")}
                    namePrefix={`defend-${tries.length}`}
                    t={t}
                  />
                </>
              )}
            </section>
          );
        })}
        {seal.defend.passed && nextStageButton("master")}
      </div>
    );
  };

  const renderMaster = () => {
    if (!stageOpen.master) return lockedPanel();
    const authoredTopics = FIVE_STAGE_TOPICS.filter((item) => item.curriculumId === topic.curriculumId).length;
    const wa = curriculum ? workingAt(curriculum, authoredTopics) : null;
    const confirmReset = () => {
      setAllProgress((previous) => ({ ...previous, [topic.id]: emptyProgress(topic.version) }));
      setActive("learn");
      setProveIndex(0);
      setSelections({});
      setResetArmed(false);
      setOfflineNote("idle");
    };
    return (
      <div className="stack">
        <p style={{ margin: 0 }}>{t("method.masterIntro")}</p>
        {seal.sealed ? (
          <div className="card" style={{ borderInlineStart: "4px solid var(--mark-correct)" }}>
            <p className="chip good" style={{ fontSize: "var(--t16)", padding: "7px 14px", display: "inline-flex" }}>{t("method.sealed")}</p>
            <p className="small muted" style={{ margin: "8px 0 0" }}>
              {t("method.stage.master")} · {topic.title} · v{seal.version}
            </p>
            <p style={{ margin: "8px 0 0" }}>{t("method.sealNote")}</p>
          </div>
        ) : (
          <p style={{ margin: 0, fontWeight: 700 }}>{t("method.notSealedYet")}</p>
        )}

        <div>
          <h2 className="h2" style={{ margin: 0 }}>{t("method.checklist")}</h2>
          <ul style={{ margin: "6px 0 0", paddingInlineStart: "22px" }}>
            <li>
              {t("method.stage.prove")}: {seal.prove.firstTryCorrect}/{seal.prove.total} {t("method.firstTry")} · {t("method.repaired")}: {seal.prove.repaired ? "✓" : "—"}
            </li>
            <li>{t("method.stage.teach")}: {seal.teach.solved}/{seal.teach.total}</li>
            <li>{t("method.stage.defend")}: {seal.defend.solved}/{seal.defend.total}</li>
          </ul>
        </div>

        {wa && (
          <p style={{ margin: 0 }}>
            {wa.showsGrade
              ? <><strong>{t("method.workingAt")}: {wa.grade}</strong> — {wa.sourceRef}</>
              : fill(t("method.coverageOnly"), { n: wa.coverage })}
          </p>
        )}

        <div>
          <h2 className="h2" style={{ margin: 0 }}>{t("method.sources")}</h2>
          <ul style={{ margin: "6px 0 0", paddingInlineStart: "22px" }}>
            {topic.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a>
                {" — "}{source.publisher}
                {source.note && <span className="small muted"> {source.note}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          {!resetArmed ? (
            <button type="button" className="btn ghost small" onClick={() => setResetArmed(true)}>{t("method.reset")}</button>
          ) : (
            <>
              <p style={{ margin: 0 }}>{t("method.resetConfirm")}</p>
              <div className="actions" style={{ marginTop: "var(--s2)" }}>
                <button
                  type="button"
                  className="btn small"
                  style={{ background: "var(--mark-wrong)", borderColor: "var(--mark-wrong)", color: "var(--text-on-strong)" }}
                  onClick={confirmReset}
                >
                  {t("method.reset")}
                </button>
                <button type="button" className="btn ghost small" onClick={() => setResetArmed(false)}>{t("common.close")}</button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const offlineMessage = offlineNote === "saved"
    ? t("method.savedOffline")
    : offlineNote === "saveUnavailable"
      ? t("method.saveUnavailable")
      : offlineNote === "saveFailed"
        ? t("method.saveFailed")
        : "";

  return (
    <main className="container page">
      <div className="page-head">
        <p className="eyebrow">{t("method.eyebrow")}</p>
        <h1>{t("method.title")}</h1>
        <p className="lead">{t("method.lead")}</p>
        <p className="small muted" style={{ marginBottom: 0 }}>{t("method.contentEnglish")}</p>
      </div>

      <section aria-labelledby="method-pick-heading" style={{ marginBottom: "var(--s2)" }}>
        <h2 id="method-pick-heading" className="h2">{t("method.pick")}</h2>
        <div className="grid cols3" role="group" aria-labelledby="method-pick-heading">
          {FIVE_STAGE_TOPICS.map((candidate) => {
            const candidateCurriculum = curriculumForTopic(candidate.curriculumId);
            const selected = candidate.id === topic.id;
            return (
              <button
                key={candidate.id}
                type="button"
                aria-pressed={selected}
                className="card soft"
                onClick={() => switchTopic(candidate.id)}
                style={{
                  textAlign: "start",
                  cursor: "pointer",
                  borderColor: selected ? "var(--accent)" : undefined,
                  boxShadow: selected ? "0 0 0 2px var(--accent-soft)" : undefined,
                  color: "var(--text)",
                  fontFamily: "var(--font)",
                  minWidth: 0,
                }}
              >
                <span className="small muted mono" style={{ display: "block" }}>{candidateCurriculum?.shortTitle ?? candidate.curriculumId}</span>
                <span style={{ display: "block", fontWeight: 700, marginTop: "4px" }}>{candidate.title}</span>
                <span className="small muted" style={{ display: "block", marginTop: "4px" }}>{candidate.sourceRef}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="row" style={{ marginBottom: "var(--s1)" }}>
        <span className={`chip${online ? "" : " good"}`}>{online ? t("method.online") : t("method.offline")}</span>
        <button
          type="button"
          className="btn ghost small"
          onClick={saveForOffline}
          disabled={!online || offlineNote === "saving"}
        >
          {offlineNote === "saving" ? t("method.saving") : t("method.saveOffline")}
        </button>
        {!storageError && <span className="small muted">{t("method.saved")}</span>}
        {storageError && <span className="small" role="alert" style={{ color: "var(--mark-wrong)" }}>{t("common.error")}</span>}
      </div>
      <p className="small" role="status" aria-live="polite" style={{ margin: "0 0 var(--s2)", color: offlineNote === "saved" ? "var(--mark-correct)" : "var(--mark-wrong)" }}>
        {offlineMessage || "\u00a0"}
      </p>

      <nav aria-label={t("method.eyebrow")} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {STAGES.map((stage, index) => (
          <button
            key={stage}
            type="button"
            className={`btn ghost small${active === stage ? " sel" : ""}`}
            aria-current={active === stage ? "step" : undefined}
            aria-disabled={stageOpen[stage] ? undefined : true}
            title={stageOpen[stage] ? undefined : t("method.locked")}
            onClick={() => goToStage(stage)}
          >
            {index + 1}. {t(STAGE_LABEL_KEYS[stage])}
          </button>
        ))}
      </nav>

      <section className="card" style={{ marginTop: "var(--s2)", minWidth: 0 }} aria-label={t(STAGE_LABEL_KEYS[active])}>
        <h2 className="h2" style={{ marginTop: 0 }}>{t(STAGE_LABEL_KEYS[active])}</h2>
        {active === "learn" && renderLearn()}
        {active === "prove" && renderProve()}
        {active === "teach" && renderTeach()}
        {active === "defend" && renderDefend()}
        {active === "master" && renderMaster()}
      </section>
    </main>
  );
}
