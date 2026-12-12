/* ─────────────────────────────────────────────────────────────────────────────
   THE SCHOOL LESSON RENDERER.

   This file is the only renderer. The teaching, questions, answers,
   misconceptions and print notes are all in `lesson.json`. The `renderer` block
   in that file names the storage key, cache name, files and main steps, so an
   author can write lesson 2 without touching this file if they keep the standard
   step ids listed in `content/school-lessons/README.md`.

   There is no account and no API call. The lesson is fetched once as a static
   file, then every answer is marked in this browser and every answer is stored
   in localStorage. The service worker beside it caches the same files so the
   page opens with no signal after one visit.

   Marking is local on purpose: a shared phone in a classroom may have no
   network for weeks, and a lesson that needs a round trip to say "right" is not
   a lesson in that room. Nothing here reports a learning gain. It reports what
   the learner answered on this device and nothing more.
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var STORAGE_KEY = "openmind:school:lesson:v1";
  var CACHE_NAME = "openmind-school-lesson-v1";
  var SERVICE_WORKER = "../sw.js";
  // The URL the learner actually opened, captured before any redirect, so the
  // offline copy answers that exact address on the next visit.
  var ENTRY_URL = window.location.href;
  var ASSETS = ["./", "./index.html", "./lesson.json", "../lesson.css", "../lesson.js"];
  var MAIN_STEPS = [];

  var lesson = null;
  var dataPath = "./lesson.json";
  var lessonUrl = null;
  var lessonBase = null;
  var state = null;
  var app = null;
  var focusId = null;
  var lastStepId = null;
  var justLoaded = true;
  var storageOk = true;
  var repairMode = false;
  var repairSkill = null;
  var repairReturn = null;
  var boundLearnerId = "";
  var lastStepAt = 0;
  var lastChooseAt = 0;
  var STEP_ACTIONS = {
    "skip-pre": 1, "next": 1, "next-question": 1, "go": 1, "gate-next": 1, "guided-check": 1,
    "retry-check": 1, "review": 1, "retry-gate": 1, "start-over": 1,
    "slow-start": 1, "slow-next": 1, "slow-back": 1, "slow-try": 1, "slow-again": 1, "slow-done": 1,
    "idea-next": 1, "idea-all": 1
  };

  // ── small helpers ─────────────────────────────────────────────────────────
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /** Print 3/4 as a stacked fraction, not as a keyboard slash. The content is
   *  authored in plain text so an author can read it; the learner sees maths. */
  function math(value) {
    return esc(value).replace(/(\d+)\/(\d+)/g, function (_, top, bottom) {
      return '<span class="frac" role="math" aria-label="' + top + " " + T("lesson.over") + " " + bottom + '">' +
        "<span>" + top + "</span><span>" + bottom + "</span></span>";
    });
  }

  function T(key, fallback) {
    return window.OpenMindI18n ? window.OpenMindI18n.t(key, fallback) : fallback;
  }

  function Tf(key, vars, fallback) {
    var text = T(key, fallback);
    for (var name in vars) if (Object.prototype.hasOwnProperty.call(vars, name)) text = text.replace("{" + name + "}", vars[name]);
    return text;
  }

  function applyLessonConfig(data) {
    var cfg = data.renderer || {};
    lessonUrl = new URL(dataPath, window.location.href);
    lessonBase = new URL("./", lessonUrl);
    if (typeof cfg.storageKey === "string" && cfg.storageKey) STORAGE_KEY = cfg.storageKey;
    if (typeof cfg.cacheName === "string" && cfg.cacheName) CACHE_NAME = cfg.cacheName;
    if (typeof cfg.serviceWorker === "string" && cfg.serviceWorker) SERVICE_WORKER = cfg.serviceWorker;
    if (Array.isArray(cfg.assets) && cfg.assets.length) ASSETS = cfg.assets;
    if (Array.isArray(cfg.mainSteps) && cfg.mainSteps.length) MAIN_STEPS = cfg.mainSteps;
    var learnerId = window.OpenMindClass && typeof window.OpenMindClass.activeId === "function"
      ? window.OpenMindClass.activeId()
      : "";
    boundLearnerId = learnerId;
    if (learnerId) STORAGE_KEY = STORAGE_KEY + ":learner:" + learnerId;
    if (repairMode) STORAGE_KEY = STORAGE_KEY + ":repair:" + repairSkill;
    applyLessonChrome(data);
  }

  /** The one generic viewer has no lesson title in its HTML. The data supplies
   *  it. The per-lesson page keeps its own static heading; these elements are
   *  absent there, so this is a no-op. */
  function applyLessonChrome(data) {
    var title = document.getElementById("lesson-title");
    if (title) title.textContent = data.title || T("lesson.fallback");
    var meta = document.getElementById("lesson-meta");
    if (meta) {
      var bits = [];
      if (data.subject) bits.push(data.subject.charAt(0).toUpperCase() + data.subject.slice(1));
      if (data.timeMinutes) bits.push(Tf("lesson.minutes", { n: data.timeMinutes }));
      meta.textContent = bits.join(" · ") || T("lesson.fallback");
    }
    var objective = document.getElementById("lesson-objective");
    var objectiveText = document.getElementById("lesson-objective-text");
    if (objective && objectiveText && data.objective) {
      // The toggle is already on screen; only its text arrives with the lesson.
      // Showing the whole row after the load moved everything under it: the
      // browser measured the page's layout shift at 0.81.
      objectiveText.textContent = data.objective;
      objective.hidden = false;
    }
    if (data.title) document.title = data.title + " · OpenMind School";
  }

  function stepById(id) {
    if (!lesson) return null;
    for (var i = 0; i < lesson.steps.length; i++) {
      if (lesson.steps[i].id === id) return lesson.steps[i];
    }
    return null;
  }

  function questionById(id) {
    for (var i = 0; i < lesson.steps.length; i++) {
      var step = lesson.steps[i];
      var qs = (step.questions || []).concat(step.retryQuestions || []);
      for (var j = 0; j < qs.length; j++) {
        if (qs[j].id === id) return qs[j];
      }
    }
    return null;
  }

  function skillLabel(q) {
    var skill = lesson.skills && lesson.skills[q.skill];
    return skill ? skill.label : q.skill;
  }

  function noteAnswer(q, correct) {
    if (repairMode || !q || !q.skill) return;
    // The lesson belongs to the learner who opened it. If a class was added or
    // its active learner changed in this tab, do not credit these answers to a
    // different learner; the other tab's roster write also reloads this page.
    if (window.OpenMindClass && typeof window.OpenMindClass.activeId === "function" &&
        window.OpenMindClass.activeId() !== boundLearnerId) return;
    var entry = lesson.skills && lesson.skills[q.skill];
    if (window.OpenMindReview) {
      window.OpenMindReview.recordAnswer({
        lessonId: lesson.id,
        skill: q.skill,
        label: entry ? entry.label : q.skill,
        href: window.location.href.split("#")[0],
        correct: !!correct
      });
    }
    if (window.OpenMindClass) {
      window.OpenMindClass.recordAttempt({
        lessonId: lesson.id,
        lessonTitle: lesson.shortTitle || lesson.title,
        skill: q.skill,
        label: skillLabel(q),
        href: window.location.href.split("#")[0],
        correct: !!correct
      });
    }
  }

  function readRepairParams() {
    try {
      var params = new URLSearchParams(window.location.search);
      repairSkill = params.get("repair");
      var returnTo = params.get("return");
      if (returnTo) {
        var url = new URL(returnTo, window.location.href);
        if (url.origin === window.location.origin) repairReturn = url.href;
      }
    } catch (e) {
      repairSkill = null;
      repairReturn = null;
    }
    repairMode = !!repairSkill;
  }

  function evidenceHref(page, query) {
    var root = new URL("../", lessonBase);
    var url = new URL("evidence/" + page, root);
    if (query) for (var key in query) if (Object.prototype.hasOwnProperty.call(query, key)) url.searchParams.set(key, query[key]);
    return url.href;
  }

  function evidenceCard() {
    if (!window.OpenMindEvidence || !lesson || repairMode || (state && state.preSkipped)) return "";
    var pre = window.OpenMindEvidence.preFor(lesson.id);
    var started = window.OpenMindEvidence.lessonStarted(lesson.id, STORAGE_KEY);
    var start = '<button type="button" class="btn secondary" data-action="skip-pre">' + esc(T("lesson.preSkip")) + '</button>';
    if (pre) {
      return '<div class="card soft evidence-callout"><p class="eyebrow">' + esc(T("lesson.evidenceBefore")) + '</p>' +
        '<p>' + esc(T("lesson.evidencePre")) + '</p>' +
        '<div class="actions">' + start + '</div></div>';
    }
    if (started) {
      return '<div class="card soft evidence-callout"><p class="eyebrow">' + esc(T("lesson.evidenceBefore")) + '</p>' +
        '<p><b>' + esc(T("lesson.evidenceNoPre")) + '</b> ' + esc(T("lesson.evidenceNoPreBody")) + '</p>' +
        '<div class="actions">' + start + '</div></div>';
    }
    // The lesson comes first. The pre test is the optional second action, and
    // its sentence is after the main button so nobody has to read past a test
    // to find the way in.
    return '<div class="card soft evidence-callout"><p class="eyebrow">' + esc(T("lesson.evidenceBefore")) + '</p>' +
      '<h2>' + esc(T("lesson.evidencePreTitle")) + '</h2>' +
      '<p>' + esc(T("lesson.evidencePreBody")) + '</p>' +
      '<div class="actions">' + start + '</div>' +
      '<p class="small muted">' + esc(T("lesson.preSkipBody")) + '</p>' +
      '<p><a class="btn secondary" href="' + esc(evidenceHref("test.html", { lesson: lesson.id, phase: "pre" })) + '">' + esc(T("lesson.startPre")) + '</a></p></div>';
  }

  function repairBanner() {
    var entry = lesson.skills && lesson.skills[repairSkill];
    var label = entry ? entry.label : repairSkill;
    var back = repairReturn || new URL("./", lessonBase).href;
    var backLabel = repairReturn ? T("lesson.backMy") : T("lesson.backLessons");
    return '<div class="card repair-banner" role="note">' +
      '<p class="eyebrow">' + esc(T("lesson.shortRepair")) + '</p>' +
      '<p><b>' + esc(T("lesson.missingSkill")) + '</b> ' + esc(label) + '</p>' +
      '<p>' + esc(T("lesson.repairBody")) + '</p>' +
      '<a class="btn" href="' + esc(back) + '">' + backLabel + '</a>' +
      '</div>';
  }

  function repairHref(entry, skill) {
    try {
      var url = new URL(entry.href, window.location.href);
      url.searchParams.set("repair", entry.repair || skill);
      url.searchParams.set("return", window.location.href.split("#")[0]);
      return url.href;
    } catch (e) {
      return "";
    }
  }

  function correctCount(questions, answers) {
    var n = 0;
    for (var i = 0; i < questions.length; i++) {
      if (answers[questions[i].id] && answers[questions[i].id].correct) n++;
    }
    return n;
  }

  function optionById(q, id) {
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].id === id) return q.options[i];
    }
    return null;
  }

  /** A stable, deterministic display order. The data keeps the authored order;
   *  the learner must not meet the correct option in position A every time. The
   *  seed is the question id, so a reload shows the same order and the print
   *  sheet can use the same order as the screen. */
  function hashString(value) {
    var h = 2166136261;
    for (var i = 0; i < value.length; i++) {
      h ^= value.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function displayOptions(q) {
    var offset = hashString(q.id) % q.options.length;
    return q.options.slice(offset).concat(q.options.slice(0, offset));
  }

  function letterFor(index) {
    return String.fromCharCode(65 + index);
  }

  function answerText(q) {
    if (q.kind === "choice") {
      var opt = optionById(q, q.answer);
      return opt ? opt.text : "";
    }
    return q.answer;
  }

  function optionTextById(q, id) {
    var opt = optionById(q, id);
    return opt ? opt.text : "";
  }

  /** The tries BEFORE the answer on screen. An old saved answer has no list:
   *  it is one try, and the question has nothing earlier to show. */
  function earlierTries(answer) {
    return answer && Array.isArray(answer.attempts) ? answer.attempts : [];
  }

  function attemptHistoryHtml(q, answer) {
    var list = earlierTries(answer);
    if (!list.length) return "";
    var head = list.length === 1 ? T("lesson.firstTry") : T("lesson.earlierTries");
    var html = '<div class="attempt-history" id="attempt-history"><p class="small"><b>' + esc(head) + '</b></p>';
    for (var i = 0; i < list.length; i++) {
      var text = q.kind === "choice" ? optionTextById(q, list[i].choice) : String(list[i].value == null ? "" : list[i].value);
      html += '<p>' + math(text) + (list[i].correct ? "" : esc(T("lesson.notRight")) + esc(T("lesson.answerStays"))) + "</p>";
    }
    return html + "</div>";
  }

  function guidedHistoryHtml(step, answer) {
    var list = earlierTries(answer);
    if (!list.length) return "";
    var head = list.length === 1 ? T("lesson.firstTry") : T("lesson.earlierTries");
    var html = '<div class="attempt-history" id="attempt-history"><p class="small"><b>' + esc(head) + '</b></p>';
    for (var i = 0; i < list.length; i++) {
      html += '<p>' + math(String(list[i].value == null ? "" : list[i].value)) + (list[i].correct ? "" : esc(T("lesson.notRight")) + esc(T("lesson.answerStays"))) + "</p>";
    }
    return html + "</div>";
  }

  function noteMiss(q, correct) {
    if (repairMode || !q || !q.skill) return;
    if (!state.skillMisses) state.skillMisses = {};
    if (!correct) state.skillMisses[q.skill] = (state.skillMisses[q.skill] || 0) + 1;
  }

  function wrongDetail(q, answer) {
    if (!answer || answer.correct) return null;
    if (q.kind === "choice") {
      var opt = optionById(q, answer.choice);
      return opt ? { text: opt.text, why: opt.why || "" } : null;
    }
    var wrongs = q.wrongAnswers || [];
    for (var i = 0; i < wrongs.length; i++) {
      if (String(wrongs[i].value) === String(answer.value)) return { text: String(answer.value), why: wrongs[i].why || "" };
    }
    return { text: String(answer.value == null ? "" : answer.value), why: "" };
  }

  /** One sentence is one slow step. A full stop ends a sentence only when a
   *  space follows and the next word starts a sentence, so `2.5` and `e.g.`
   *  stay whole. The same guard the lesson plans use. */
  function splitSentences(text) {
    var source = String(text || "");
    var out = [];
    var buffer = "";
    for (var i = 0; i < source.length; i++) {
      buffer += source[i];
      if (!/[.!?]/.test(source[i])) continue;
      if (i + 1 < source.length && !/\s/.test(source[i + 1])) continue;
      var rest = source.slice(i + 1).replace(/^\s+/, "");
      if (rest && !/^[A-Z0-9(“"'\-]/.test(rest)) continue;
      if (buffer.trim()) out.push(buffer.trim());
      buffer = "";
    }
    if (buffer.trim()) out.push(buffer.trim());
    return out;
  }

  // ── one idea per screen ───────────────────────────────────────────────────
  // A teaching screen carries about four lines of prose at 360 px and no more.
  // Prose is cut at sentence boundaries and packed up to this many characters,
  // which is what four lines holds on the smallest phone this app supports.
  var PAGE_CHARS = 120;
  // A move and the reason it is allowed share one page, so a reason is never
  // shown with nothing to explain. A longer pair is set entirely in the reason's
  // smaller type, which still holds four lines at 360 px; past that the move is
  // shortened, never the reason.
  var PAGE_PAIR_CHARS = 110;
  var PAGE_PAIR_COMPACT_CHARS = 150;

  function packPages(sentences, budget) {
    var pages = [];
    var current = "";
    for (var i = 0; i < sentences.length; i++) {
      var s = String(sentences[i] || "").trim();
      if (!s) continue;
      if (current && current.length + 1 + s.length > budget) {
        pages.push(current);
        current = s;
      } else {
        current = current ? current + " " + s : s;
      }
    }
    if (current) pages.push(current);
    return pages;
  }

  /** Where this screen sits in its step. The screen-line check reads it, so a
   *  test can walk every screen of a lesson without copying the packing rule. */
  function pageMarker(page, total) {
    return '<span id="page-marker" hidden data-page="' + page + '" data-pages="' + total + '"></span>';
  }

  function pageIndex(step) {
    if (!state.page) state.page = {};
    var n = state.page[step.id];
    return typeof n === "number" && n > 0 ? n : 0;
  }

  /** The screens of a teach step: the lead line, then the idea in four-line
   *  pages. The lead keeps its own screen so a page never mixes two voices. */
  function teachPages(step) {
    var pages = [];
    if (step.intro) pages.push({ lead: step.intro });
    var sentences = [];
    for (var i = 0; i < (step.body || []).length; i++) {
      var parts = splitSentences(step.body[i]);
      for (var j = 0; j < parts.length; j++) sentences.push(parts[j]);
    }
    var chunks = packPages(sentences, PAGE_CHARS);
    for (var c = 0; c < chunks.length; c++) pages.push({ text: chunks[c] });
    return pages.length ? pages : [{ text: "" }];
  }

  /** The screens of a worked example: the prompt, then each step with its why
   *  packed into four-line pages, then the answer.
   *
   *  A REASON NEVER STANDS ALONE. A learner can stop on any page, so every page
   *  shows the move it talks about, and the reason follows that move on the same
   *  page. When a step has more reasons than moves, the last move is shown again
   *  above the next reason rather than a page carrying a reason with no working. */
  function workedPages(step) {
    var pages = [];
    if (step.prompt) pages.push({ lead: step.prompt });
    for (var i = 0; i < (step.steps || []).length; i++) {
      var item = step.steps[i];
      var work = splitSentences(item.text);
      var reasons = item.why ? splitSentences(item.why) : [];
      var count = Math.max(work.length, reasons.length);
      for (var k = 0; k < count; k++) {
        if (k >= reasons.length) {
          // A move with no reason of its own keeps its own page.
          if (work[k]) pages.push({ text: work[k], n: i + 1 });
          continue;
        }
        // The move this reason explains. Past the last move, the last one is
        // repeated, so the page still names what it is talking about.
        var move = work[k] || work[work.length - 1] || "";
        var pair = pairWhy(move, reasons[k]);
        pages.push({ text: pair.move, why: pair.why, compact: pair.compact, n: i + 1 });
      }
    }
    if (step.answer) pages.push({ answer: step.answer });
    return pages.length ? pages : [{ text: "" }];
  }

  /** The move and the reason it is allowed, for one page.
   *
   *  The reason is rendered inside the numbered move, so a page can never be a
   *  reason with nothing to explain. When the pair is too long for one screen,
   *  the whole page is set in the reason's smaller type: the move is still
   *  above the reason, and nothing is cut. Only a pair that would still run
   *  past four lines is shortened, and the cut is marked. */
  function pairWhy(move, reason) {
    if (!move) return { move: "", why: reason, compact: false };
    var together = move.length + reason.length;
    if (together <= PAGE_PAIR_CHARS) return { move: move, why: reason, compact: false };
    if (together <= PAGE_PAIR_COMPACT_CHARS) return { move: move, why: reason, compact: true };
    var room = PAGE_PAIR_COMPACT_CHARS - reason.length;
    var short = String(move).slice(0, Math.max(0, room));
    var cut = short.lastIndexOf(" ");
    if (cut > 10) short = short.slice(0, cut) + "…";
    return { move: short, why: reason, compact: true };
  }

  function guidedPages(step) {
    var pages = [];
    if (step.prompt) pages.push({ lead: step.prompt });
    var shown = step.shown || [];
    for (var i = 0; i < shown.length; i++) pages.push({ shown: shown[i], n: i + 1 });
    if (!pages.length) pages.push({ shown: "" });
    return pages;
  }

  function stepPageCount(step) {
    if (!step) return 1;
    if (step.type === "teach") return teachPages(step).length;
    if (step.type === "worked_example") return workedPages(step).length;
    if (step.type === "guided_practice") return guidedPages(step).length;
    return 1;
  }

  /** Turn the page of the current step. False on the last page, so the caller
   *  moves to the next step instead. */
  function advancePage(step) {
    var count = stepPageCount(step);
    var page = pageIndex(step);
    if (page + 1 >= count) return false;
    if (!state.page) state.page = {};
    state.page[step.id] = page + 1;
    saveState();
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
    return true;
  }

  function slowSteps(q) {
    var list = [];
    var answered = state.answers[q.id];
    var wrong = answered ? wrongDetail(q, answered) : null;
    if (wrong && wrong.why) list.push({ label: T("slow.whyWrong"), text: wrong.why });
    var sentences = splitSentences(q.explanation);
    for (var i = 0; i < sentences.length; i++) {
      list.push({ label: Tf("slow.step", { n: i + 1, m: sentences.length }), text: sentences[i] });
    }
    list.push({ label: T("slow.answer"), text: " " + answerText(q) + "." });
    return list;
  }

  function slowOfferHtml(q) {
    return '<div class="slower-offer"><p class="eyebrow">' + esc(T("slow.eyebrow")) + '</p><p>' + esc(T("lesson.slowOffer")) + '</p>' +
      '<button type="button" class="btn" data-action="slow-start" data-q="' + esc(q.id) + '">' + esc(T("lesson.slowGo")) + '</button></div>';
  }

  // ── saved state ───────────────────────────────────────────────────────────
  function freshState() {
    return {
      v: 1,
      lessonId: "",
      lessonVersion: "",
      stepId: "start-check",
      cursors: { "start-check": 0, "repair-check": 0, practice: 0 },
      page: {},
      answers: {},
      hintUsed: {},
      gate: { answers: {}, index: 0, submitted: false, score: 0, passed: false, failedSkills: [], seen: {}, set: [], repeat: false },
      hintLevel: {},
      reviewReturn: null,
      mastery: null,
      completed: false,
      skillMisses: {},
      reveal: {},
      preSkipped: false,
      retry: null,
      slow: null,
      updatedAt: 0
    };
  }

  function testStorage() {
    try {
      window.localStorage.setItem("openmind:school:test", "1");
      window.localStorage.removeItem("openmind:school:test");
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadState() {
    state = freshState();
    if (storageOk) {
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var saved = JSON.parse(raw);
          if (saved && saved.lessonId === lesson.id && saved.lessonVersion === lesson.version) {
            state = saved;
            if (!state.cursors) state.cursors = { "start-check": 0, "repair-check": 0, practice: 0 };
            if (!state.answers) state.answers = {};
            if (!state.hintUsed) state.hintUsed = {};
            if (!state.gate) state.gate = { answers: {}, index: 0, submitted: false, score: 0, passed: false, failedSkills: [] };
            if (!state.gate.seen) state.gate.seen = {};
            if (!state.gate.set) state.gate.set = [];
            if (!state.hintLevel) state.hintLevel = {};
            if (!state.skillMisses) state.skillMisses = {};
            if (!state.reveal) state.reveal = {};
            if (!state.page) state.page = {};
            if (!("retry" in state)) state.retry = null;
            if (!("slow" in state)) state.slow = null;
            if (!("preSkipped" in state)) state.preSkipped = false;
          }
        }
      } catch (e) {
        state = freshState();
      }
    }
    if (!("mastery" in state)) state.mastery = null;
    if (state.stepId === "slow" && !state.slow) state.stepId = "start-check";
    if (repairMode) {
      var repairEntry = lesson.skills && lesson.skills[repairSkill];
      state.stepId = repairEntry && repairEntry.repairStep ? repairEntry.repairStep : "repair";
      state.reviewReturn = null;
    }
  }

  function saveState() {
    state.lessonId = lesson.id;
    state.lessonVersion = lesson.version;
    state.updatedAt = Date.now();
    if (!storageOk) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      storageOk = false;
      setStorageNote();
    }
  }

  function setStorageNote() {
    var note = document.getElementById("storage-note");
    if (!note) return;
    if (!storageOk) {
      note.textContent = T("lesson.storageError");
      note.setAttribute("data-state", "error");
    } else if (repairMode) {
      note.textContent = T("lesson.storageRepair");
      note.setAttribute("data-state", "saved");
    } else if (state && state.updatedAt) {
      note.textContent = T("lesson.storageSaved");
      note.setAttribute("data-state", "saved");
    } else {
      note.textContent = T("lesson.storageDefault");
      note.setAttribute("data-state", "");
    }
  }

  // ── step navigation ───────────────────────────────────────────────────────
  function go(id) {
    state.stepId = id;
    if (!state.page) state.page = {};
    state.page[id] = 0;
    saveState();
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function startOver() {
    var ok = window.confirm(T("lesson.startOverConfirm"));
    if (!ok) return;
    state = freshState();
    if (storageOk) {
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* best effort */ }
    }
    saveState();
    justLoaded = false;
    go("start-check");
  }

  function nextFromTeach(step) {
    if (state.reviewReturn === "mastery") {
      state.reviewReturn = null;
      saveState();
      go("mastery");
      return;
    }
    if (step.next) {
      go(step.next);
    } else if (step.id === "teach-parts") {
      go("teach-compare");
    } else if (step.id === "teach-compare") {
      go("worked-compare");
    }
  }

  // ── figures ───────────────────────────────────────────────────────────────
  function figureHtml(figure) {
    if (!figure) return "";
    if (figure.kind === "bars") {
      var width = 320;
      var barX = 16;
      var barW = 288;
      var barH = 28;
      var y1 = 22;
      var y2 = 76;
      var parts = [];
      function bar(y, item) {
        var piece = barW / item.parts;
        var out = '<text x="' + barX + '" y="' + (y - 6) + '" class="bar-label">' + esc(item.label) + "</text>";
        out += '<rect x="' + barX + '" y="' + y + '" width="' + barW + '" height="' + barH + '" class="bar-outline" rx="2"></rect>';
        for (var i = 0; i < item.parts; i++) {
          out += '<rect x="' + (barX + i * piece) + '" y="' + y + '" width="' + piece + '" height="' + barH +
            '" class="' + (i < item.shaded ? "bar-shaded" : "bar-piece") + '"></rect>';
        }
        return out;
      }
      if (figure.bars[0]) parts.push(bar(y1, figure.bars[0]));
      if (figure.bars[1]) parts.push(bar(y2, figure.bars[1]));
      // One bar does not need the height of two: the empty band under it read
      // as a broken picture on a phone.
      var boxH = figure.bars[1] ? 120 : 62;
      return '<figure class="figure">' +
        '<svg viewBox="0 0 ' + width + " " + boxH + '" aria-hidden="true" focusable="false">' + parts.join("") + "</svg>" +
        "<figcaption>" + math(figure.caption) + "</figcaption></figure>";
    }
    return "";
  }

  // ── question rendering ────────────────────────────────────────────────────
  function optionHtml(q, opt, answered, hideResult, index) {
    var cls = "option";
    var mark = "";
    if (answered) {
      if (answered.choice === opt.id) cls += " is-selected";
      if (!hideResult) {
        if (opt.correct) { cls += " is-correct"; mark = "✓"; }
        else if (answered.choice === opt.id) { cls += " is-wrong"; mark = "✕"; }
      }
    }
    return '<button type="button" class="' + cls + '" data-action="choose" data-q="' + esc(q.id) +
      '" data-option="' + esc(opt.id) + '" aria-disabled="' + (answered && !hideResult ? "true" : "false") + '">' +
      '<span class="option-letter" aria-hidden="true">' + letterFor(index) + "</span>" +
      '<span class="option-text">' + math(opt.text) + "</span>" +
      '<span class="option-mark" aria-hidden="true">' + mark + "</span></button>";
  }

  /* A PICTURE BESIDE EVERY INSTRUCTION. A learner who cannot read the English
     still has to know what to do, so each step and each question carries one
     drawn action: no words inside the drawing, one action per drawing. The
     kind is chosen from the skill the question tests, so a new question gets
     the right picture without new data. */
  var PICTURES = {
    share: '<circle cx="14" cy="20" r="5"/><circle cx="32" cy="20" r="5"/><circle cx="50" cy="20" r="5"/><circle cx="14" cy="44" r="5"/><circle cx="32" cy="44" r="5"/><circle cx="50" cy="44" r="5"/>',
    read: '<rect x="6" y="24" width="52" height="18" rx="2"/><path d="M19 24v18M32 24v18M45 24v18"/><rect x="6" y="24" width="13" height="18" rx="2" class="pic-fill"/>',
    size: '<rect x="6" y="14" width="52" height="14" rx="2"/><path d="M19 14v14M32 14v14M45 14v14"/><rect x="6" y="14" width="13" height="14" rx="2" class="pic-fill"/><rect x="6" y="38" width="52" height="14" rx="2"/><path d="M12.5 38v14M19 38v14M25.5 38v14M32 38v14M38.5 38v14M45 38v14M51.5 38v14"/><rect x="6" y="38" width="6.5" height="14" rx="1" class="pic-fill"/>',
    compare: '<rect x="6" y="16" width="40" height="12" rx="2"/><rect x="6" y="16" width="30" height="12" rx="2" class="pic-fill"/><rect x="6" y="38" width="40" height="12" rx="2"/><rect x="6" y="38" width="20" height="12" rx="2" class="pic-fill"/><path d="M52 18l6 14-6 14"/>',
    same: '<rect x="6" y="14" width="52" height="14" rx="2"/><path d="M19 14v14M32 14v14M45 14v14"/><rect x="6" y="14" width="39" height="14" rx="2" class="pic-fill"/><rect x="6" y="38" width="52" height="14" rx="2"/><path d="M12.5 38v14M19 38v14M25.5 38v14M32 38v14M38.5 38v14M45 38v14M51.5 38v14"/><rect x="6" y="38" width="39" height="14" rx="2" class="pic-fill"/>',
    write: '<rect x="8" y="10" width="34" height="44" rx="3"/><path d="M15 22h20M15 31h20M15 40h12"/><path d="M46 40l10-10 6 6-10 10-8 2z"/>',
    tap: '<rect x="10" y="26" width="44" height="22" rx="4"/><path d="M32 6v14"/><circle cx="32" cy="24" r="4" class="pic-fill"/>',
    steps: '<path d="M12 12h40M12 30h40M12 48h26"/><path d="M44 42l6 6 6-6"/>',
    flag: '<path d="M16 6v52"/><path d="M16 10h32l-6 10 6 10H16z" class="pic-fill"/>'
  };
  function pictureHtml(kind) {
    var body = PICTURES[kind] || PICTURES.read;
    return '<svg class="step-pic" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + body + "</svg>";
  }
  function skillPicture(skill) {
    if (skill === "prerequisite-division") return "share";
    if (skill === "read-parts") return "read";
    if (skill === "compare-same" || skill === "compare-different") return "compare";
    return "same";
  }
  function stepPicture(step) {
    if (step.picture) return step.picture;
    if (step.type === "check") return "tap";
    if (step.type === "worked_example") return "steps";
    if (step.type === "guided_practice") return "write";
    if (step.type === "independent_practice") return "write";
    if (step.type === "mastery_gate") return "flag";
    return "read";
  }
  function leadHtml(text, kind) {
    if (!text) return "";
    return '<div class="lead-row">' + pictureHtml(kind) + '<p class="lead">' + math(text) + "</p></div>";
  }

  /* THREE HINTS, NEVER THE ANSWER. Hint 1 names the kind of problem, hint 2 is
     the authored first move, hint 3 is the first line of the working. The
     ladder stops there: a learner can still get it wrong, and that is the
     point of an exit check. */
  // Letters and digits only, so a fraction drawn as a stack and the same
  // fraction typed as 3/4 compare equal.
  function flatText(value) {
    return String(value == null ? "" : value).toLowerCase().replace(/[^a-z0-9]/g, "");
  }
  function hintAnswerText(q) {
    if (q.kind === "choice") {
      var o = optionById(q, q.answer);
      return o ? o.text : "";
    }
    return q.answer == null ? "" : String(q.answer);
  }
  function hintSteps(q) {
    var list = [];
    var kind = lesson.skillHints && lesson.skillHints[q.skill];
    if (kind) list.push(kind);
    if (q.hint) list.push(q.hint);
    // The third rung is the first line of the working, but never a line that
    // prints the answer itself: the third hint must still leave work to do.
    var answer = flatText(hintAnswerText(q));
    var sentences = splitSentences(q.explanation);
    var line = null;
    for (var i = 0; i < sentences.length; i++) {
      var flat = flatText(sentences[i]);
      if (answer.length < 3 || flat.indexOf(answer) === -1) { line = sentences[i]; break; }
    }
    if (!line && sentences.length) {
      // Every line of the working prints the answer, so the third rung keeps
      // the blank: the learner still has to fill it in.
      var raw = sentences[0];
      var answerText = hintAnswerText(q);
      if (answerText && raw.indexOf(answerText) !== -1) raw = raw.split(answerText).join("?");
      line = raw;
    }
    if (line && flatText(line) !== flatText(list[list.length - 1])) list.push(line);
    return list.slice(0, 3);
  }
  function hintLevel(q) {
    return Math.min(hintSteps(q).length, (state.hintLevel && state.hintLevel[q.id]) || 0);
  }
  function hintHtml(q) {
    var steps = hintSteps(q);
    if (!steps.length) return "";
    var level = hintLevel(q);
    var html = "";
    if (level > 0) {
      html += '<div class="hint-box" id="hint-box" tabindex="-1"><strong>' + esc(Tf("lesson.hintOf", { n: level, m: steps.length })) + "</strong>";
      for (var i = 0; i < level; i++) html += "<p>" + math(steps[i]) + "</p>";
      html += "</div>";
    }
    if (level < steps.length) {
      html += '<p><button type="button" class="btn secondary small" data-action="hint" data-q="' + esc(q.id) + '">' +
        esc(Tf("lesson.hintNext", { n: level + 1, m: steps.length })) + "</button></p>";
    }
    return html;
  }

  function feedbackHtml(q, answered) {
    var chosen = q.kind === "choice" ? optionById(q, answered.choice) : null;
    var wrong = null;
    if (!answered.correct && q.kind === "number") {
      for (var i = 0; i < (q.wrongAnswers || []).length; i++) {
        if (String(q.wrongAnswers[i].value) === String(answered.value)) { wrong = q.wrongAnswers[i]; break; }
      }
    } else if (!answered.correct && chosen && chosen.misconception) {
      wrong = chosen;
    }
    var html = '<div class="feedback ' + (answered.correct ? "ok" : "no") + '" id="feedback" tabindex="-1" role="status">' +
      '<span class="verdict">' + esc(answered.correct ? T("lesson.correct") : T("lesson.notYet")) + "</span>";
    if (!answered.correct) {
      html += "<p><b>" + esc(T("lesson.rightAnswer")) + math(answerText(q)) + ".</b></p>";
    }
    html += "<p>" + math(q.explanation) + "</p>";
    if (wrong && wrong.misconception && lesson.misconceptions[wrong.misconception]) {
      var m = lesson.misconceptions[wrong.misconception];
      html += '<div class="slip"><p><strong>' + esc(T("lesson.commonSlip")) + esc(m.label) + "</strong></p>" +
        "<p>" + math(wrong.why) + "</p>" +
        "<p><b>" + esc(T("lesson.nextStep")) + "</b> " + math(m.repair) + "</p>";
      var repairSkill = lesson.skills && lesson.skills[q.skill];
      if (repairSkill && repairSkill.repairStep && state.stepId !== repairSkill.repairStep && !repairMode) {
        html += '<p><button type="button" class="btn secondary small" data-action="go" data-next="' + esc(repairSkill.repairStep) +
          '">' + esc(Tf("lesson.goToStep", { where: repairSkill.label })) + "</button></p>";
      }
      html += "</div>";
    }
    if (!answered.correct && !repairMode && state.stepId !== "slow" &&
        state.skillMisses && state.skillMisses[q.skill] >= 2) {
      html += slowOfferHtml(q);
    }
    html += "</div>";
    return html;
  }

  function questionView(q, opts) {
    var answered = opts.answered || null;
    var html = '<div class="question">';
    if (opts.index) {
      html += '<p class="lesson-meta"><span>' + esc(Tf("lesson.questionOf", { n: opts.index, m: opts.total })) + "</span><span>" +
        esc(skillLabel(q)) + "</span></p>";
    } else {
      html += '<p class="lesson-meta"><span>' + esc(skillLabel(q)) + "</span></p>";
    }
    html += '<div class="prompt-row">' + pictureHtml(skillPicture(q.skill)) +
      '<h3 class="question-prompt" id="q-prompt" tabindex="-1">' + math(q.prompt) + "</h3></div>";
    html += attemptHistoryHtml(q, answered);
    if (opts.showHint) html += hintHtml(q);
    html += '<div class="options" role="group" aria-labelledby="q-prompt">';
    var display = displayOptions(q);
    for (var i = 0; i < display.length; i++) {
      html += optionHtml(q, display[i], answered, !!opts.hideResult, i);
    }
    html += "</div>";
    if (answered && !opts.hideResult) html += feedbackHtml(q, answered);
    html += "</div>";
    return html;
  }

  // ── check steps ───────────────────────────────────────────────────────────
  function renderCheck(step) {
    var qs = step.questions;
    var i = state.cursors[step.id] || 0;
    var html = '<p class="eyebrow">' + esc(step.eyebrow) + "</p>" +
      '<h2 id="step-title" tabindex="-1">' + esc(step.title) + "</h2>" +
      leadHtml(step.intro, stepPicture(step));

    if (i >= qs.length) {
      var score = correctCount(qs, state.answers);
      var pass = score >= step.passMark;
      html += '<div class="card ' + (pass ? "" : "soft") + '">' +
        '<p class="eyebrow">' + esc(T("lesson.checkResult")) + '</p>' +
        '<p class="score">' + score + esc(T("lesson.of")) + qs.length + "</p>" +
        "<p>" + (pass ? esc(T("lesson.bothRight")) : esc(T("lesson.needBoth"))) +
        "</p>";
      if (pass) {
        html += '<div class="actions"><button type="button" class="btn" data-action="next">' + esc(T("lesson.startLesson")) + '</button></div>';
      } else if (step.isRepairCheck) {
        html += '<div class="actions">' +
          '<button type="button" class="btn" data-action="retry-check" data-step="' + esc(step.id) + '">' + esc(T("lesson.tryCheckAgain")) + '</button>' +
          '<button type="button" class="btn secondary" data-action="go" data-next="repair">' + esc(T("lesson.readRepairAgain")) + '</button>' +
          "</div>";
      } else {
        html += '<div class="actions"><button type="button" class="btn" data-action="go" data-next="repair">' + esc(T("lesson.goRepair")) + '</button></div>';
      }
      html += "</div>";
      return html;
    }

    var q = qs[i];
    var answered = state.answers[q.id] || null;
    html += '<div class="card">' + questionView(q, {
      index: i + 1,
      total: qs.length,
      answered: answered,
      showHint: true
    }) + "</div>";
    if (answered) {
      html += '<div class="actions"><button type="button" class="btn" data-action="next-question" data-step="' + esc(step.id) + '">' +
        (i + 1 === qs.length ? esc(T("lesson.seeResult")) : esc(T("lesson.nextQuestion"))) + "</button></div>";
    }
    return html;
  }

  // ── teach and worked example ──────────────────────────────────────────────
  function nextLabel(step) {
    if (state.reviewReturn === "mastery") return T("lesson.backExit");
    if (step.nextLabel) return step.nextLabel;
    if (step.id === "repair") return T("lesson.checkRepair");
    if (step.id === "teach-parts") return T("lesson.compareFractions");
    if (step.id === "teach-compare") return T("lesson.seeWorked");
    if (step.id === "worked-compare") return T("lesson.tryOneStep");
    return T("lesson.continue");
  }

  function renderTeach(step) {
    var html = '<p class="eyebrow">' + esc(step.eyebrow) + "</p>" +
      '<h2 id="step-title" tabindex="-1">' + esc(step.title) + "</h2>";
    var one = document.documentElement.getAttribute("data-one-idea") === "on" && step.body.length > 1;
    if (one) {
      // Reading tools: one paragraph at a time, with the earlier ideas behind
      // a deliberate “Show all ideas”.
      if (step.intro) html += leadHtml(step.intro, stepPicture(step));
      html += '<div class="card">';
      var all = !!(state.all && state.all[step.id]);
      var shown = Math.max(1, Math.min(step.body.length, state.reveal[step.id] || 1));
      var first = all ? 0 : shown - 1;
      for (var i = first; i < shown; i++) {
        html += '<p class="lesson-idea"' + (all ? "" : ' id="idea-' + (i + 1) + '" tabindex="-1"') + '>' + math(step.body[i]) + "</p>";
      }
      html += '<p class="idea-progress">' + esc(Tf("lesson.oneIdeaProgress", { n: shown, m: step.body.length })) + "</p>";
      if (shown < step.body.length) {
        html += '<div class="actions">' +
          '<button type="button" class="btn secondary small" data-action="idea-next" data-step="' + esc(step.id) + '">' + esc(T("lesson.oneIdeaNext")) + "</button>" +
          '<button type="button" class="btn secondary small" data-action="idea-all" data-step="' + esc(step.id) + '">' + esc(T("lesson.oneIdeaAll")) + "</button>" +
          "</div>";
      }
      html += figureHtml(step.figure);
      html += "</div>";
      html += '<div class="actions"><button type="button" class="btn" data-action="next">' + esc(nextLabel(step)) + "</button></div>";
      return html;
    }
    // Default: one page of prose at a time. The step title stays, so the
    // learner always knows which idea they are on and how much is left.
    var pages = teachPages(step);
    var page = Math.min(pageIndex(step), pages.length - 1);
    var current = pages[page];
    html += pageMarker(page, pages.length);
    if (current.lead) html += leadHtml(current.lead, stepPicture(step));
    html += '<div class="card">';
    if (current.text) html += '<p class="lesson-idea">' + math(current.text) + "</p>";
    var drawn = stepPicture(step);
    if (page === 0 && step.figure) html += figureHtml(step.figure);
    else if (page === 0 && !drawn) html += '<div class="prompt-row">' + pictureHtml("read") + "</div>";
    // EVERY TEACHING SCREEN CARRIES A DRAWING. The figure and the drawn action
    // were on the first page only, so pages two onward were words alone — the
    // play-through walk counted 38 of them, and a learner who cannot read well
    // had nothing to look at on most of the lesson.
    else html += '<div class="prompt-row">' + pictureHtml(drawn || "read") + "</div>";
    html += "</div>";
    html += '<div class="actions"><button type="button" class="btn" data-action="next">' +
      esc(page < pages.length - 1 ? T("lesson.continue") : nextLabel(step)) + "</button></div>";
    return html;
  }

  function renderWorked(step) {
    var html = '<p class="eyebrow">' + esc(step.eyebrow) + "</p>" +
      '<h2 id="step-title" tabindex="-1">' + esc(step.title) + "</h2>";
    var pages = workedPages(step);
    var page = Math.min(pageIndex(step), pages.length - 1);
    var current = pages[page];
    html += pageMarker(page, pages.length);
    if (current.lead) html += leadHtml(current.lead, stepPicture(step));
    html += '<div class="card">';
    if (page === 0) html += figureHtml(step.figure);
    if (current.why && current.compact) {
      // A move and its reason that need more room are one smaller block: the
      // move stays above the reason, so the page still names what it explains.
      html += '<ol class="steps" start="' + (current.n || 1) + '"><li><span class="why">' +
        math((current.text ? current.text + " " : "") + T("lesson.why") + current.why) + "</span></li></ol>";
    } else if (current.text || current.why) {
      html += '<ol class="steps" start="' + (current.n || 1) + '"><li>' + math(current.text || "") +
        (current.why ? '<span class="why">' + math(T("lesson.why") + current.why) + "</span>" : "") + "</li></ol>";
    }
    // A worked page that carries no numbered move still shows the action it
    // asks for, so no page of the lesson is words alone.
    if (!current.text && !current.why) html += '<div class="prompt-row">' + pictureHtml(stepPicture(step) || "write") + "</div>";
    if (current.answer) html += '<p class="answer-line">' + esc(T("lesson.answer")) + " " + math(current.answer) + "</p>";
    html += "</div>";
    html += '<div class="actions"><button type="button" class="btn" data-action="next">' +
      esc(page < pages.length - 1 ? T("lesson.continue") : nextLabel(step)) + "</button></div>";
    return html;
  }

  // ── guided practice (one missing step) ────────────────────────────────────
  function renderGuided(step) {
    var previous = state.answers[step.id] || null;
    var done = previous && previous.correct;
    var html = '<p class="eyebrow">' + esc(step.eyebrow) + "</p>" +
      '<h2 id="step-title" tabindex="-1">' + esc(step.title) + "</h2>";
    var pages = guidedPages(step);
    var page = Math.min(pageIndex(step), pages.length - 1);
    var last = page >= pages.length - 1;
    var current = pages[page];
    html += pageMarker(page, pages.length);
    if (current.lead) html += leadHtml(current.lead, stepPicture(step));
    html += '<div class="card">';
    if (current.shown) html += '<ol class="steps" start="' + (current.n || 1) + '"><li>' + math(current.shown) + "</li></ol>";
    if (!last) {
      html += "</div>";
      html += '<div class="actions"><button type="button" class="btn" data-action="next">' + esc(T("lesson.continue")) + "</button></div>";
      return html;
    }
    if (done) {
      html += '<p class="answer-line">' + math(step.explanation) + "</p>";
    } else {
      if (previous && !previous.correct) {
        var wrong = null;
        for (var j = 0; j < step.wrongAnswers.length; j++) {
          if (String(step.wrongAnswers[j].value) === String(previous.value)) { wrong = step.wrongAnswers[j]; break; }
        }
        html += '<div class="feedback no" id="feedback" tabindex="-1" role="status"><span class="verdict">' + esc(T("lesson.notYet")) + "</span>" +
          "<p>" + esc(T("lesson.lookBottom")) + "</p>" +
          (wrong ? '<div class="slip"><p><strong>' + esc(T("lesson.commonSlip")) + esc(lesson.misconceptions[wrong.misconception].label) + "</strong></p><p>" +
            math(wrong.why) + "</p></div>" : "") + "</div>";
      }
      html += hintHtml(step);
      html += guidedHistoryHtml(step, previous);
      if (Array.isArray(step.choices) && step.choices.length) {
        html += '<div class="guided-choices" role="group" aria-label="' + esc(step.label) + '">';
        for (var c = 0; c < step.choices.length; c++) {
          var choice = String(step.choices[c]);
          var picked = previous && String(previous.value) === choice;
          html += '<button type="button" class="guided-choice" data-action="guided-choice" data-step="' + esc(step.id) +
            '" data-value="' + esc(choice) + '" aria-pressed="' + (picked ? "true" : "false") + '">' + math(choice) + "</button>";
        }
        html += '</div><p class="small muted guided-help">' + esc(T("lesson.guidedTap")) + "</p>";
      }
      // The picture stays beside the box the learner fills, so the action is
      // still shown on the screen where the action happens.
      html += '<div class="prompt-row">' + pictureHtml(stepPicture(step)) + "</div>";
      html += '<label class="field" for="guided-input"><span>' + esc(step.label) + "</span>" +
        '<input class="input" id="guided-input" type="text" inputmode="numeric" autocomplete="off" value="' +
        esc(previous ? previous.value : "") + '"' + (previous && !previous.correct ? ' aria-invalid="true"' : "") + "></label>" +
        '<div class="actions"><button type="button" class="btn" data-action="guided-check" data-step="' + esc(step.id) + '">' + esc(T("lesson.checkMyStep")) + '</button></div>';
    }
    html += "</div>";
    if (done) html += '<div class="actions"><button type="button" class="btn" data-action="next">' + esc(nextLabel(step)) + '</button></div>';
    return html;
  }

  // ── independent practice ──────────────────────────────────────────────────
  function renderPractice(step) {
    var qs = step.questions;
    var i = state.cursors[step.id] || 0;
    var html = '<p class="eyebrow">' + esc(step.eyebrow) + "</p>" +
      '<h2 id="step-title" tabindex="-1">' + esc(step.title) + "</h2>";
    if (i < qs.length) {
      html += leadHtml(step.intro, stepPicture(step)) + dots(qs, state.answers, i);
      var q = qs[i];
      var answered = state.answers[q.id] || null;
      html += '<div class="card">' + questionView(q, {
        index: i + 1,
        total: qs.length,
        answered: answered,
        showHint: true
      }) + "</div>";
      if (answered) {
        html += '<div class="actions"><button type="button" class="btn" data-action="next-question" data-step="' + esc(step.id) + '">' +
          (i + 1 === qs.length ? esc(step.next ? nextLabel(step) : T("lesson.seeSummary")) : esc(T("lesson.nextQuestion"))) + "</button></div>";
      }
      return html;
    }
    if (step.next && qs.length === 1) {
      var done = correctCount(qs, state.answers);
      html += '<div class="card soft"><p class="eyebrow">' + esc(T("lesson.oneQuestionDone")) + '</p>' +
        '<p class="score">' + done + esc(T("lesson.of")) + qs.length + "</p>" +
        '<div class="actions"><button type="button" class="btn" data-action="next">' + esc(nextLabel(step)) + "</button></div></div>";
      return html;
    }
    var score = correctCount(qs, state.answers);
    var gateStep = stepById("mastery");
    var gateTotal = gateStep ? gateStep.questions.length : 6;
    var gateNeeded = gateStep ? Math.ceil(gateTotal * gateStep.passMark) : 5;
    html += '<div class="card soft"><p class="eyebrow">' + esc(T("lesson.practiceSummary")) + '</p>' +
      '<p class="score">' + score + esc(T("lesson.of")) + qs.length + "</p>" +
      "<p>" + esc(Tf("lesson.practiceBody", { n: gateTotal, m: gateNeeded })) + "</p>" +
      '<div class="actions"><button type="button" class="btn" data-action="next">' + esc(T("lesson.startExit")) + '</button></div></div>';
    return html;
  }

  function dots(qs, answers, current) {
    var html = '<div class="dots" aria-hidden="true">';
    for (var i = 0; i < qs.length; i++) {
      html += '<span class="' + (answers[qs[i].id] ? "done" : "") + (i === current ? " now" : "") + '"></span>';
    }
    return html + "</div>";
  }

  // ── mastery gate ──────────────────────────────────────────────────────────
  /* MASTERY IS MARKED ON QUESTIONS THE LEARNER HAS NOT ANSWERED. The gate has
     a pool: the first six items plus a second six. An attempt takes six the
     learner has not answered in this lesson, in practice or in an earlier
     attempt. Only when the whole pool is used does a set repeat, and the
     screen says so instead of quietly counting a remembered answer. */
  function gateQuestions(step) {
    if (state.gate.set && state.gate.set.length) {
      var pool = step.questions.concat(step.retryQuestions || []);
      var out = [];
      for (var i = 0; i < state.gate.set.length; i++) {
        for (var j = 0; j < pool.length; j++) {
          if (pool[j].id === state.gate.set[i]) { out.push(pool[j]); break; }
        }
      }
      if (out.length) return out;
    }
    return step.questions;
  }

  function chooseGateSet(step) {
    var pool = step.questions.concat(step.retryQuestions || []);
    var seen = state.gate.seen || {};
    var fresh = [];
    var rest = [];
    for (var i = 0; i < pool.length; i++) {
      var q = pool[i];
      if (seen[q.id] || state.answers[q.id]) rest.push(q);
      else fresh.push(q);
    }
    var want = step.questions.length;
    var set = fresh.slice(0, want);
    var repeat = false;
    if (set.length < want) {
      repeat = true;
      set = set.concat(rest.slice(0, want - set.length));
    }
    state.gate.set = [];
    for (var j = 0; j < set.length; j++) state.gate.set.push(set[j].id);
    state.gate.repeat = repeat;
    return set;
  }

  function gateScore() {
    var step = stepById("mastery");
    var qs = gateQuestions(step);
    var n = 0;
    for (var i = 0; i < qs.length; i++) {
      var picked = state.gate.answers[qs[i].id];
      if (picked && picked === qs[i].answer) n++;
    }
    return n;
  }

  function gateFailedSkills() {
    var step = stepById("mastery");
    var qs = gateQuestions(step);
    var seen = {};
    var list = [];
    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      if (state.gate.answers[q.id] !== q.answer && !seen[q.skill]) {
        seen[q.skill] = true;
        list.push(q.skill);
      }
    }
    return list;
  }

  function submitGate() {
    var step = stepById("mastery");
    var qs = gateQuestions(step);
    var score = gateScore();
    var needed = Math.ceil(qs.length * step.passMark);
    var pass = score >= needed;
    if (!state.gate.seen) state.gate.seen = {};
    for (var i = 0; i < qs.length; i++) {
      var q = qs[i];
      state.gate.seen[q.id] = true;
      noteAnswer(q, state.gate.answers[q.id] === q.answer);
    }
    state.gate.submitted = true;
    state.gate.score = score;
    state.gate.passed = pass;
    state.gate.failedSkills = pass ? [] : gateFailedSkills();
    var attempts = state.mastery && state.mastery.attempts ? state.mastery.attempts : 0;
    state.mastery = {
      passed: pass,
      score: score,
      total: qs.length,
      needed: needed,
      attempts: attempts + 1,
      at: Date.now()
    };
    state.completed = pass;
    if (window.OpenMindClass) {
      window.OpenMindClass.recordGate({
        lessonId: lesson.id,
        title: lesson.shortTitle || lesson.title,
        score: score,
        total: qs.length,
        passed: pass,
        failedSkills: state.gate.failedSkills,
        skills: ((lesson.graph && lesson.graph.teaches) || []).map(function (id) {
          var skill = lesson.skills && lesson.skills[id];
          return skill ? skill.label : id;
        })
      });
    }
    saveState();
    focusId = "step-title";
  }

  function gateResult(step) {
    var qs = gateQuestions(step);
    var total = qs.length;
    var needed = Math.ceil(total * step.passMark);
    var pass = state.gate.passed;
    var rule = lesson.masteryRule || {};
    var nearMiss = !pass && state.gate.score === needed - 1;
    var required = {};
    var reqs = lesson.graph && Array.isArray(lesson.graph.requires) ? lesson.graph.requires : [];
    for (var r = 0; r < reqs.length; r++) if (reqs[r].skill) required[reqs[r].skill] = reqs[r];

    var html = '<p class="eyebrow">' + esc(T("lesson.exitResult")) + '</p>' +
      '<h2 id="step-title" tabindex="-1">' + (pass ? esc(T("lesson.passed")) : esc(T("lesson.notYet"))) + "</h2>" +
      '<p class="score">' + state.gate.score + esc(T("lesson.of")) + total + "</p>" +
      '<p class="lead">' + (pass
        ? esc(Tf("lesson.passedBody", { n: needed, m: state.gate.score }))
        : esc(Tf("lesson.notMasteryBody", { n: needed, m: state.gate.score }))) + "</p>" +
      '<p class="small muted">' + esc(T("lesson.masteryRule")) + esc(rule.evidence || (needed + " of " + total + " correct, no hints.")) +
      (state.mastery && state.mastery.attempts ? esc(Tf("lesson.attempt", { n: state.mastery.attempts })) : "") + "</p>";

    if (nearMiss) {
      html += '<p class="near-miss"><b>' + esc(T("lesson.nearMiss")) + '</b> ' + esc(rule.nearMissText || T("lesson.nearMissDefault")) + "</p>";
    }

    html += '<div class="card">';
    if (pass) {
      var post = window.OpenMindEvidence ? window.OpenMindEvidence.postFor(lesson.id) : null;
      var postTarget = post
        ? evidenceHref("report.html", { lesson: lesson.id })
        : evidenceHref("test.html", { lesson: lesson.id, phase: "post" });
      html += "<p>" + esc(T("lesson.exitAnswered")) + "</p>" +
        "<p>" + esc(T("lesson.postSeparate")) + "</p>" +
        '<div class="actions">' +
        '<a class="btn" href="' + esc(postTarget) + '">' + (post ? esc(T("lesson.postSaved")) : esc(T("lesson.takePost"))) + '</a>' +
        '<button type="button" class="btn secondary" data-action="print">' + esc(T("lesson.printLesson")) + '</button>' +
        '<button type="button" class="btn secondary" data-action="start-over">' + esc(T("lesson.startAgain")) + '</button>' +
        "</div>";
    } else {
      var names = [];
      for (var n = 0; n < state.gate.failedSkills.length; n++) {
        var failedSkill = lesson.skills && lesson.skills[state.gate.failedSkills[n]];
        names.push(failedSkill ? failedSkill.label : state.gate.failedSkills[n]);
      }
      if (names.length) {
        html += "<p><b>" + esc(names.length > 1 ? T("lesson.missingSkills") : T("lesson.missingSkillOne")) + "</b> " + esc(names.join(", ")) + "</p>";
      }
      html += '<p><b>' + esc(T("lesson.goBackTo")) + '</b></p><ul class="review-list">';
      for (var i = 0; i < qs.length; i++) {
        var q = qs[i];
        if (state.gate.answers[q.id] !== q.answer) {
          html += "<li>" + esc(Tf("lesson.question", { n: i + 1 })) + esc(skillLabel(q)) + "</li>";
        }
      }
      html += "</ul>";
      if (state.gate.failedSkills.length) {
        html += '<div class="actions">';
        for (var j = 0; j < state.gate.failedSkills.length; j++) {
          var skillId = state.gate.failedSkills[j];
          var requirement = required[skillId];
          var href = requirement && requirement.href && !requirement.local ? repairHref(requirement, skillId) : "";
          if (href) {
            html += '<a class="btn" href="' + esc(href) + '">' + esc(T("lesson.shortRepairLink")) + esc(requirement.label || skillId) + "</a>";
          } else {
            var localSkill = lesson.skills && lesson.skills[skillId];
            if (localSkill) {
              html += '<button type="button" class="btn" data-action="review" data-step="' + esc(localSkill.repairStep) + '">' + esc(T("lesson.review")) + esc(localSkill.label) + "</button>";
            }
          }
        }
        html += "</div>";
      }
      html += '<div class="actions">' +
        '<button type="button" class="btn secondary" data-action="retry-gate">' + esc(T("lesson.tryGateAgain")) + '</button>' +
        '<button type="button" class="btn secondary" data-action="print">' + esc(T("lesson.printLesson")) + '</button>' +
        "</div>";
    }
    html += "</div>";
    return html;
  }

  function renderMastery(step) {
    if (state.gate.submitted) {
      return gateResult(step);
    }
    if (!state.gate.set || !state.gate.set.length) chooseGateSet(step);
    var qs = gateQuestions(step);
    var i = state.gate.index || 0;
    if (i >= qs.length) {
      submitGate();
      return gateResult(step);
    }
    var q = qs[i];
    var picked = state.gate.answers[q.id] || null;
    var needed = Math.ceil(qs.length * step.passMark);
    var rule = lesson.masteryRule || {};
    var html = '<p class="eyebrow">' + esc(step.eyebrow) + "</p>" +
      '<h2 id="step-title" tabindex="-1">' + esc(step.title) + "</h2>" +
      leadHtml(step.intro, stepPicture(step)) +
      (state.gate.repeat ? '<p class="small muted">' + esc(T("lesson.repeatSet")) + "</p>" : "") +
      dots(qs, state.gate.answers, i) +
      '<div class="card">' + questionView(q, {
        index: i + 1,
        total: qs.length,
        answered: picked ? { choice: picked } : null,
        showHint: false,
        hideResult: true
      }) + "</div>";
    // The rule is guidance, not the question: under the item it cannot push
    // the question the learner must read below the fold of a phone.
    html += '<p class="small muted">' + esc(T("lesson.masteryRule")) + esc(rule.evidence || (needed + " of " + qs.length + " correct, no hints.")) + "</p>" +
      '<div class="actions"><button type="button" class="btn" id="gate-next" data-action="gate-next"' + (picked ? "" : " disabled") + ">" +
      (i + 1 === qs.length ? esc(T("lesson.finishExit")) : esc(T("lesson.nextQuestion"))) + "</button></div>";
    if (!picked) html += '<p class="small muted">' + esc(T("lesson.chooseOne")) + '</p>';
    return html;
  }

  // ── the slower route ──────────────────────────────────────────────────────
  // A learner who has not got the same idea twice gets a different shape, not
  // the same screen with a louder colour: one worked example, then the same
  // working one sentence at a time, then the same question again. The earlier
  // answer is printed above the new one and is never deleted.
  function renderSlow() {
    var s = state.slow;
    var q = questionById(s.qid);
    if (!q) return "";
    var skill = lesson.skills && lesson.skills[s.skill];
    var label = skill ? skill.label : s.skill;
    var html = '<p class="eyebrow">' + esc(T("slow.eyebrow")) + '</p>' +
      '<h2 id="step-title" tabindex="-1">' + esc(T("slow.title")) + '</h2>' +
      '<p class="lead">' + esc(Tf("slow.intro", { skill: label })) + '</p>';

    if (s.stage === "watch") {
      // The example has to be the same kind of question the learner missed.
      // Reusing the compare worked example for a read-a-fraction miss teaches
      // the wrong idea first, and the screen would say “one like yours” about
      // a different question. The failed question is shown with its answer and
      // its authored explanation, then the working is split one step at a time.
      var right = answerText(q);
      html += '<div class="card"><p class="eyebrow">' + esc(T("slow.watch")) + '</p>' +
        '<p>' + esc(T("slow.watchLead")) + '</p>' +
        '<p><b>' + math(q.prompt) + '</b></p>' +
        (right ? '<p class="answer-line">' + esc(T("lesson.rightAnswer")) + math(right) + "</p>" : "") +
        '<p>' + math(q.explanation) + '</p>' +
        '<div class="actions"><button type="button" class="btn" data-action="slow-next">' + esc(T("slow.next")) + "</button></div></div>";
      return html;
    }

    var steps = slowSteps(q);
    if (s.stage === "steps") {
      var index = Math.max(0, Math.min(steps.length - 1, s.index || 0));
      var current = steps[index];
      html += '<div class="slow-step"><p class="slow-progress">' + esc(Tf("slow.step", { n: index + 1, m: steps.length })) + "</p>" +
        '<span class="slow-label">' + esc(current.label) + "</span>" +
        '<p>' + math(current.text) + "</p></div>";
      html += '<div class="actions">';
      if (index > 0) html += '<button type="button" class="btn secondary" data-action="slow-back">' + esc(T("slow.back")) + "</button>";
      if (index < steps.length - 1) html += '<button type="button" class="btn" data-action="slow-next">' + esc(T("slow.next")) + "</button>";
      else html += '<button type="button" class="btn" data-action="slow-try">' + esc(T("slow.try")) + "</button>";
      html += "</div>";
      return html;
    }

    // Retry: the same question, with the earlier answer already on the page.
    var answered = state.answers[q.id] || null;
    var fresh = answered && earlierTries(answered).length > (s.baseTries || 0) ? answered : null;
    html += '<p class="small muted">' + esc(T("slow.retryLead")) + "</p>";
    html += '<div class="card">' + questionView(q, { index: 0, answered: fresh, showHint: true }) + "</div>";
    if (fresh) {
      if (fresh.correct) {
        html += '<p class="answer-line">' + esc(T("slow.correct")) + '</p>' +
          '<div class="actions"><button type="button" class="btn" data-action="slow-done">' + esc(T("slow.done")) + "</button></div>";
      } else {
        html += '<div class="actions"><button type="button" class="btn secondary" data-action="slow-again">' + esc(T("slow.again")) + "</button></div>";
      }
    }
    return html;
  }

  function startSlow(qid) {
    var q = questionById(qid);
    if (!q) return;
    var step = stepById(state.stepId);
    state.slow = { qid: qid, skill: q.skill, stage: "watch", index: 0, returnStep: step ? step.id : "practice", baseAt: 0 };
    state.stepId = "slow";
    state.retry = null;
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function slowNext() {
    if (!state.slow) return;
    if (state.slow.stage === "watch") {
      state.slow.stage = "steps";
      state.slow.index = 0;
    } else {
      state.slow.index = (state.slow.index || 0) + 1;
    }
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function slowBack() {
    if (!state.slow) return;
    state.slow.index = Math.max(0, (state.slow.index || 0) - 1);
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function slowTry() {
    if (!state.slow) return;
    var answered = state.answers[state.slow.qid];
    state.slow.stage = "retry";
    state.slow.baseTries = earlierTries(answered).length;
    state.slow.baseAt = answered ? answered.at : 0;
    state.retry = state.slow.qid;
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function slowAgain() {
    if (!state.slow) return;
    state.slow.stage = "steps";
    state.slow.index = 0;
    state.slow.baseAt = 0;
    state.slow.baseTries = 0;
    state.retry = null;
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function slowDone() {
    var back = state.slow && state.slow.returnStep ? state.slow.returnStep : "practice";
    state.slow = null;
    state.retry = null;
    state.stepId = back;
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function ideaNext(stepId) {
    var step = stepById(stepId);
    if (!step || !step.body) return;
    var n = Math.min(step.body.length, (state.reveal[stepId] || 1) + 1);
    state.reveal[stepId] = n;
    saveState();
    focusId = "idea-" + n;
    render();
  }

  function ideaAll(stepId) {
    var step = stepById(stepId);
    if (!step || !step.body) return;
    if (!state.all) state.all = {};
    state.all[stepId] = true;
    state.reveal[stepId] = step.body.length;
    saveState();
    focusId = "step-title";
    render();
  }

  function skipPre() {
    state.preSkipped = true;
    saveState();
    focusId = "q-prompt";
    render();
  }

  // ── top-level render ──────────────────────────────────────────────────────
  function render() {
    if (!lesson || !state) return;
    var slow = state.stepId === "slow" && state.slow && questionById(state.slow.qid) ? state.slow : null;
    var step = slow ? { id: "slow", type: "slow", title: T("slow.title") } : (stepById(state.stepId) || stepById("start-check"));
    if (!step) return;

    if (lastStepId !== step.id) {
      focusId = "step-title";
      lastStepId = step.id;
    }

    var mainIndex = MAIN_STEPS.indexOf(step.id);
    var label = T("lesson.start");
    var percent = 0;
    if (slow) {
      label = T("slow.eyebrow");
    } else if (mainIndex >= 0) {
      label = Tf("lesson.step", { n: mainIndex + 1, m: MAIN_STEPS.length });
      percent = Math.round(((mainIndex + 1) / MAIN_STEPS.length) * 100);
    } else if (step.id === "repair" || step.id === "repair-check") {
      label = T("lesson.shortRepair");
    }
    if (repairMode) {
      label = T("lesson.shortRepair");
      percent = 0;
    }
    var progressLabel = document.getElementById("progress-label");
    var progressFill = document.getElementById("progress-fill");
    if (progressLabel) progressLabel.textContent = label;
    if (progressFill) progressFill.style.width = percent + "%";
    var progressBar = document.querySelector(".progress");
    if (progressBar) progressBar.setAttribute("aria-valuenow", String(percent));

    var html = "";
    // THE OPTIONAL TEST SITS BELOW THE FIRST QUESTIONS, NOT ABOVE THEM. The
    // callout was 400px of text before the lesson's own question, so at 360px
    // the first question began at 877px and a learner had to scroll past an
    // optional test to find what the screen was actually asking.
    var callout = (step.id === "start-check" && !repairMode) ? evidenceCard() : "";
    if (repairMode) html += repairBanner();
    // The saved-place note comes AFTER the step, not above it: the learner
    // came here to read, and the reset is the second action.
    var resumeNote = "";
    if (justLoaded && state.updatedAt && step.id !== "start-check" && !slow && !state.completed && !repairMode) {
      var where = step.title;
      resumeNote = '<div class="card soft resume-note"><p class="small">' +
        esc(Tf("lesson.savedPlace", { where: where })) + "</p>" +
        '<button type="button" class="btn secondary small" data-action="start-over">' + esc(T("lesson.startAgain")) + '</button></div>';
    }
    justLoaded = false;

    if (step.type === "check") html += renderCheck(step);
    else if (step.type === "teach") html += renderTeach(step);
    else if (step.type === "worked_example") html += renderWorked(step);
    else if (step.type === "guided_practice") html += renderGuided(step);
    else if (step.type === "independent_practice") html += renderPractice(step);
    else if (step.type === "mastery_gate") html += renderMastery(step);
    else if (step.type === "slow") html += renderSlow();
    else html += '<p>' + esc(T("lesson.unknownStep")) + '</p>';
    html += callout;
    html += resumeNote;

    app.innerHTML = html;
    if (repairMode) {
      var hideActions = app.querySelectorAll('[data-action="next"], [data-action="next-question"], [data-action="start-over"]');
      for (var h = 0; h < hideActions.length; h++) hideActions[h].hidden = true;
    }
    setStorageNote();

    if (focusId) {
      var target = document.getElementById(focusId);
      if (target) {
        try { target.focus({ preventScroll: false }); } catch (e) { target.focus(); }
      }
      focusId = null;
    }
  }

  // ── answers ───────────────────────────────────────────────────────────────
  function choose(qid, optionId) {
    var q = questionById(qid);
    if (!q || q.kind !== "choice") return;
    var step = stepById(state.stepId);
    // The slower route is not one of the lesson's steps. Its retry is the same
    // question, and it must mark like any other question.
    var onSlowRetry = state.stepId === "slow" && state.slow && state.slow.qid === qid;
    if (!step && !onSlowRetry) return;

    if (step && step.type === "mastery_gate") {
      if (state.gate.submitted) return;
      var current = gateQuestions(step)[state.gate.index];
      if (!current || current.id !== qid) return;
      state.gate.answers[qid] = optionId;
      saveState();
      focusId = "gate-next";
      render();
      return;
    }

    if (state.answers[qid] && state.retry !== qid) return;
    var opt = optionById(q, optionId);
    if (!opt) return;
    var prev = state.answers[qid] || null;
    var attempts = earlierTries(prev).slice();
    if (prev) attempts.push({ choice: prev.choice, correct: prev.correct, at: prev.at });
    state.answers[qid] = {
      choice: optionId,
      correct: !!opt.correct,
      attempts: attempts,
      at: Date.now()
    };
    noteMiss(q, !!opt.correct);
    noteAnswer(q, !!opt.correct);
    saveState();
    lastChooseAt = Date.now();
    focusId = "feedback";
    render();
  }

  function markGuided(step) {
    var input = document.getElementById("guided-input");
    if (!input) return;
    var value = String(input.value || "").trim();
    if (!value) {
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    var prevGuided = state.answers[step.id] || null;
    var guidedAttempts = earlierTries(prevGuided).slice();
    if (prevGuided) guidedAttempts.push({ value: prevGuided.value, correct: prevGuided.correct, at: prevGuided.at });
    state.answers[step.id] = { value: value, correct: value === String(step.answer), attempts: guidedAttempts, at: Date.now() };
    noteMiss(step, state.answers[step.id].correct);
    noteAnswer(step, state.answers[step.id].correct);
    saveState();
    focusId = state.answers[step.id].correct ? "step-title" : "guided-input";
    render();
  }

  function nextQuestion(stepId) {
    if (stepId === "practice") {
      state.cursors.practice = (state.cursors.practice || 0) + 1;
    } else {
      state.cursors[stepId] = (state.cursors[stepId] || 0) + 1;
    }
    saveState();
    focusId = "step-title";
    render();
  }

  function retryCheck(stepId) {
    var step = stepById(stepId);
    if (!step) return;
    for (var i = 0; i < step.questions.length; i++) delete state.answers[step.questions[i].id];
    state.cursors[stepId] = 0;
    saveState();
    focusId = "step-title";
    render();
  }

  function reviewSkill(stepId) {
    // Keep the gate result. A local repair returns to the same result screen,
    // not to question 1. "Try the exit check again" is the explicit reset.
    state.reviewReturn = "mastery";
    state.stepId = stepId;
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  function retryGate() {
    var seen = state.gate.seen || {};
    state.gate = { answers: {}, index: 0, submitted: false, score: 0, passed: false, failedSkills: [], seen: seen, set: [], repeat: false };
    state.completed = false;
    saveState();
    focusId = "step-title";
    render();
    try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
  }

  // ── print sheet ───────────────────────────────────────────────────────────
  function printQuestion(q, number) {
    var html = '<p class="print-q"><b>' + number + ".</b> " + math(q.prompt);
    if (q.kind === "choice") {
      html += '<span class="print-opts">';
      var display = displayOptions(q);
      for (var i = 0; i < display.length; i++) {
        html += "(" + letterFor(i) + ") " + math(display[i].text) +
          (i < display.length - 1 ? " &nbsp; " : "");
      }
      html += "</span>";
    } else {
      html += ' <span class="print-opts">' + esc(T("lesson.answerBlank")) + '</span>';
    }
    return html + "</p>";
  }

  function printAnswerLetter(q) {
    if (q.kind !== "choice") return String(q.answer);
    var display = displayOptions(q);
    for (var i = 0; i < display.length; i++) {
      if (display[i].id === q.answer) return letterFor(i);
    }
    return "?";
  }

  // One A4 page, two columns. All nine practice questions, the guided step,
  // the six-item exit check and a check-first note. Answers are letters only,
  // so a teacher can mark without the lesson open.
  function renderPrint() {
    var sheet = document.getElementById("print-sheet");
    if (!sheet) return;
    var practice = stepById("practice");
    var gate = stepById("mastery");
    var guided = stepById("guided-one-step");
    var printIds = lesson.print.practiceIds || [];
    var printPractice = [];
    for (var i = 0; i < printIds.length; i++) {
      for (var j = 0; j < practice.questions.length; j++) {
        if (practice.questions[j].id === printIds[i]) printPractice.push(practice.questions[j]);
      }
    }
    var split = Math.ceil(printPractice.length / 2);
    var html = '<div class="print-head"><h1>' + esc(lesson.title) + "</h1>" +
      "<p>" + math(lesson.objective) + " · " + esc(Tf("lesson.minutes", { n: lesson.timeMinutes })) + " · " + esc(T("lesson.teacherSheet")) + "</p>" +
      '<p class="print-name">' + esc(T("lesson.nameDate")) + '</p></div>' +
      '<div class="print-col"><p class="print-check"><b>' + esc(T("lesson.checkFirst")) + '</b> ' + math(lesson.print.check) + "</p><h2>" + esc(T("lesson.teach10")) + "</h2><ol>";
    for (var t = 0; t < lesson.print.teach.length; t++) html += "<li>" + math(lesson.print.teach[t]) + "</li>";
    html += "</ol><h2>" + esc(T("lesson.worked")) + "</h2><ol>";
    for (var w = 0; w < lesson.print.worked.length; w++) html += "<li>" + math(lesson.print.worked[w]) + "</li>";
    html += '</ol><h2>' + esc(T("lesson.doThese")) + '</h2>';
    for (var k = 0; k < split; k++) html += printQuestion(printPractice[k], k + 1);
    html += "</div><div class=\"print-col\"><h2>" + esc(T("lesson.practiceContinued")) + "</h2>";
    for (var k2 = split; k2 < printPractice.length; k2++) html += printQuestion(printPractice[k2], k2 + 1);
    var shownPrint = (guided.shown || []).map(function (line) { return math(line); }).join(" ");
    html += '<h2>' + esc(T("lesson.fillOneStep")) + '</h2><p class="print-q"><b>' + esc(T("lesson.guided")) + '</b> ' + math(guided.prompt) +
      ' <span class="print-opts">' + (shownPrint ? shownPrint + " " : "") + esc(T("lesson.answerBlank")) + '</span></p>';
    html += '<h2>' + esc(T("lesson.exit10")) + '</h2>';
    for (var m = 0; m < gate.questions.length; m++) html += printQuestion(gate.questions[m], m + 1);
    html += '<h2>' + esc(T("lesson.answers")) + '</h2><p class="print-answer-key">';
    for (var n = 0; n < printPractice.length; n++) {
      html += "P" + (n + 1) + " " + printAnswerLetter(printPractice[n]) + (n < printPractice.length - 1 ? " · " : "");
    }
    html += " &nbsp; Guided " + math(guided.answer) + " &nbsp; Exit ";
    for (var p = 0; p < gate.questions.length; p++) {
      html += "E" + (p + 1) + " " + printAnswerLetter(gate.questions[p]) + (p < gate.questions.length - 1 ? " · " : "");
    }
    html += "</p></div><div class=\"print-foot\"><b>" + esc(T("lesson.ifStuck")) + "</b>";
    for (var r = 0; r < lesson.print.stuck.length; r++) html += " " + math(lesson.print.stuck[r]);
    var reviewNote = window.OpenMindTeacher
      ? window.OpenMindTeacher.statusLine(lesson.id)
      : T("lesson.unreviewed");
    html += ' <b>' + esc(T("lesson.reviewNotePrint")) + '</b> ' + esc(reviewNote) + ' ' + esc(T("lesson.noGain")) + esc(lesson.version) + ".</div>";
    sheet.innerHTML = html;
  }

  // A worksheet for a class with no phone: every question, working space and
  // the same answer key. It is separate from the teacher sheet so a teacher
  // can hand out the questions without the teaching notes.
  function worksheetQuestion(q, number) {
    var html = '<div class="ws-q"><p><b>' + number + ".</b> " + math(q.prompt) + "</p>";
    if (q.kind === "choice") {
      html += '<p class="ws-opts">';
      var display = displayOptions(q);
      for (var i = 0; i < display.length; i++) {
        html += "(" + letterFor(i) + ") " + math(display[i].text) + (i < display.length - 1 ? " &nbsp; " : "");
      }
      html += "</p>";
    } else {
      html += '<p class="ws-opts">' + esc(T("lesson.answerBlank")) + "</p>";
    }
    html += '<div class="ws-work"></div><div class="ws-work"></div></div>';
    return html;
  }

  function renderWorksheet() {
    var sheet = document.getElementById("worksheet-sheet");
    if (!sheet) return;
    var items = [];
    for (var s = 0; s < lesson.steps.length; s++) {
      var step = lesson.steps[s];
      if (step.id === "guided-one-step") {
        items.push({ q: { kind: "number", prompt: step.prompt, answer: step.answer }, guided: true });
      } else if (Array.isArray(step.questions)) {
        for (var q = 0; q < step.questions.length; q++) items.push({ q: step.questions[q], guided: false });
      }
    }
    var html = '<div class="ws-head"><h1>' + esc(lesson.title) + "</h1>" +
      "<p>" + math(lesson.objective) + " · " + esc(Tf("lesson.minutes", { n: lesson.timeMinutes })) + " · " + esc(T("lesson.worksheet")) + "</p>" +
      '<p class="print-name">' + esc(T("lesson.nameDate")) + '</p></div><div class="ws-grid">';
    for (var i = 0; i < items.length; i++) html += worksheetQuestion(items[i].q, i + 1);
    html += '</div><div class="ws-answers"><b>' + esc(T("lesson.answerKey")) + ":</b> ";
    for (var a = 0; a < items.length; a++) {
      var item = items[a];
      html += (a + 1) + " " + (item.q.kind === "choice" ? printAnswerLetter(item.q) : math(item.q.answer)) +
        (a < items.length - 1 ? " · " : "");
    }
    html += "</div>";
    sheet.innerHTML = html;
  }

  function printMode(mode) {
    document.body.setAttribute("data-print", mode);
    try { window.print(); } catch (error) { /* old browser */ }
  }

  // ── offline ───────────────────────────────────────────────────────────────
  function setSaveNote(text, stateName) {
    var note = document.getElementById("save-note");
    if (!note) return;
    note.textContent = text;
    note.setAttribute("data-state", stateName || "");
  }

  function cacheCheck() {
    if (!("caches" in window) || !("serviceWorker" in navigator)) {
      setSaveNote(T("lesson.cannotSave"), "error");
      return;
    }
    navigator.serviceWorker.ready.then(function () {
      return caches.open(CACHE_NAME).then(function (cache) {
        var base = lessonBase || window.location.href;
        var checks = ASSETS.map(function (path) {
          return cache.match(new URL(path, base).href).then(function (hit) { return !!hit; });
        });
        return Promise.all(checks);
      });
    }).then(function (hits) {
      var complete = true;
      for (var i = 0; i < hits.length; i++) if (!hits[i]) complete = false;
      if (complete) setSaveNote(T("lesson.savedPhone"), "saved");
      else setSaveNote(T("lesson.notSaved"), "");
    }).catch(function () {
      setSaveNote(T("lesson.couldNotCheck"), "error");
    });
  }

  function saveOffline() {
    if (!("caches" in window) || !("serviceWorker" in navigator)) {
      setSaveNote(T("lesson.cannotSave"), "error");
      return;
    }
    setSaveNote(T("lesson.saving"), "");
    navigator.serviceWorker.ready.then(function () {
      return caches.open(CACHE_NAME).then(function (cache) {
        var base = lessonBase || window.location.href;
        var urls = ASSETS.map(function (path) { return new URL(path, base).href; });
        return cache.addAll(urls);
      });
    }).then(function () {
      setSaveNote(T("lesson.savedClose"), "saved");
    }).catch(function () {
      setSaveNote(T("lesson.couldNotSave"), "error");
    });
  }

  // THE LESSON THAT IS OPEN IS THE LESSON THAT IS KEPT. The first visit caches
  // the home shell only, so this lesson's own files are fetched and stored the
  // first time it is opened, and no other lesson is downloaded. That is what
  // makes a lesson open with the signal cut on the very next visit.
  function autoSaveOpenedLesson() {
    if (!("caches" in window) || !("serviceWorker" in navigator)) return;
    if (!navigator.onLine) return;
    var base = lessonBase || window.location.href;
    navigator.serviceWorker.ready.then(function () {
      return caches.open(CACHE_NAME).then(function (cache) {
        var urls = ASSETS.map(function (path) { return new URL(path, base).href; });
        if (ENTRY_URL && urls.indexOf(ENTRY_URL) === -1) urls.unshift(ENTRY_URL);
        return Promise.all(urls.map(function (url) {
          return cache.match(url).then(function (hit) {
            if (hit) return true;
            return cache.add(url).then(function () { return true; }).catch(function () { return false; });
          });
        }));
      });
    }).then(function (hits) {
      var complete = true;
      for (var i = 0; i < hits.length; i++) if (!hits[i]) complete = false;
      if (complete) setSaveNote(T("lesson.savedPhone"), "saved");
    }).catch(function () { /* the Save button still works */ });
  }

  function updateOnlineNote() {
    var el = document.getElementById("online-state");
    if (!el) return;
    el.textContent = navigator.onLine ? T("lesson.online") : T("lesson.offline");
  }

  function unregisterLessonWorker() {
    if (!navigator.serviceWorker.getRegistrations) return Promise.resolve();
    var scope = new URL("./", lessonBase || window.location.href).href;
    return navigator.serviceWorker.getRegistrations().then(function (registrations) {
      return Promise.all(registrations.map(function (registration) {
        if (registration.scope === scope) return registration.unregister();
        return false;
      }));
    });
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(window.location.protocol)) return;
    // The old per-lesson worker is replaced by the one school worker. Remove the
    // old scope first, then register the root worker. The root worker's first
    // install activates at once; later versions wait for the next open.
    unregisterLessonWorker().then(function () {
      return navigator.serviceWorker.register(new URL(SERVICE_WORKER, lessonBase || window.location.href).href);
    }).then(function (registration) {
      if (registration.update) registration.update().catch(function () { /* offline is fine */ });
      cacheCheck();
      autoSaveOpenedLesson();
    }).catch(function () {
      setSaveNote(T("lesson.offlineUnavailable"), "error");
    });
  }

  // ── events ────────────────────────────────────────────────────────────────
  document.addEventListener("click", function (event) {
    var actedAt = Date.now();
    // A double tap on a STEP control lands on whatever now sits under the
    // finger. For 250 ms after a step action, a link or any data-action is
    // ignored, so the second tap cannot answer the next question, move two
    // steps or open the optional pre-test link that just moved under it. A
    // choice on the same screen (guided choice, then Check) is not a step and
    // is not delayed.
    var stepRecently = actedAt - lastStepAt < 250;
    if (stepRecently && event.target && event.target.closest) {
      var nearLink = event.target.closest("a[href]");
      if (nearLink && !nearLink.closest(".print-sheet, .worksheet-sheet")) {
        event.preventDefault();
        return;
      }
    }
    var el = event.target && event.target.closest ? event.target.closest("[data-action]") : null;
    if (!el || !lesson) return;
    if (stepRecently) return;
    var action = el.getAttribute("data-action");
    if (STEP_ACTIONS[action]) lastStepAt = actedAt;

    if (action === "choose") {
      if (el.getAttribute("aria-disabled") === "true") return;
      choose(el.getAttribute("data-q"), el.getAttribute("data-option"));
    } else if (action === "hint") {
      var qid = el.getAttribute("data-q");
      var hintTarget = questionById(qid) || stepById(qid);
      var ladder = hintTarget ? hintSteps(hintTarget) : [];
      if (!state.hintLevel) state.hintLevel = {};
      state.hintLevel[qid] = Math.min(ladder.length, (state.hintLevel[qid] || 0) + 1);
      state.hintUsed[qid] = true;
      saveState();
      focusId = "hint-box";
      render();
    } else if (action === "next") {
      var step = stepById(state.stepId);
      // A teaching step is several screens. The same button turns the page
      // until the last one, then it moves to the next step.
      if (step && advancePage(step)) return;
      if (step && (step.type === "teach" || step.type === "worked_example")) nextFromTeach(step);
      else if (step && step.type === "check") go("teach-parts");
      else if (step && step.type === "guided_practice") go(step.next || "practice");
      else if (step && step.type === "independent_practice") go(step.next || "mastery");
    } else if (action === "next-question") {
      // The feedback draws the Next control under the finger that just answered.
      // A second tap that quick is the same tap, not a deliberate request to move
      // on; the learner must see the explanation before the next question.
      if (actedAt - lastChooseAt < 250) return;
      nextQuestion(el.getAttribute("data-step"));
    } else if (action === "go") {
      go(el.getAttribute("data-next"));
    } else if (action === "guided-check") {
      markGuided(stepById(el.getAttribute("data-step")));
    } else if (action === "guided-choice") {
      var guidedInput = document.getElementById("guided-input");
      var guidedValue = el.getAttribute("data-value") || "";
      if (guidedInput) {
        guidedInput.value = guidedValue;
        guidedInput.removeAttribute("aria-invalid");
      }
      var guidedGroup = el.closest ? el.closest(".guided-choices") : null;
      if (guidedGroup) {
        var guidedButtons = guidedGroup.querySelectorAll('[data-action="guided-choice"]');
        for (var gb = 0; gb < guidedButtons.length; gb++) {
          guidedButtons[gb].setAttribute("aria-pressed", guidedButtons[gb] === el ? "true" : "false");
        }
      }
    } else if (action === "gate-next") {
      state.gate.index = (state.gate.index || 0) + 1;
      if (state.gate.index >= stepById("mastery").questions.length) submitGate();
      saveState();
      focusId = "step-title";
      render();
      try { window.scrollTo(0, 0); } catch (e) { /* old browser */ }
    } else if (action === "retry-check") {
      retryCheck(el.getAttribute("data-step"));
    } else if (action === "review") {
      reviewSkill(el.getAttribute("data-step"));
    } else if (action === "retry-gate") {
      retryGate();
    } else if (action === "start-over") {
      startOver();
    } else if (action === "slow-start") {
      startSlow(el.getAttribute("data-q"));
    } else if (action === "slow-next") {
      slowNext();
    } else if (action === "slow-back") {
      slowBack();
    } else if (action === "slow-try") {
      slowTry();
    } else if (action === "slow-again") {
      slowAgain();
    } else if (action === "slow-done") {
      slowDone();
    } else if (action === "idea-next") {
      ideaNext(el.getAttribute("data-step"));
    } else if (action === "idea-all") {
      ideaAll(el.getAttribute("data-step"));
    } else if (action === "skip-pre") {
      skipPre();
    } else if (action === "print") {
      printMode("teacher");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Enter" || !lesson) return;
    var input = document.getElementById("guided-input");
    if (input && document.activeElement === input) {
      event.preventDefault();
      markGuided(stepById("guided-one-step"));
    }
  });

  window.addEventListener("online", updateOnlineNote);
  window.addEventListener("offline", updateOnlineNote);
  if (window.OpenMindClass) {
    window.addEventListener("storage", function (event) {
      if (event.key !== window.OpenMindClass.key) return;
      var now = window.OpenMindClass.activeId();
      if (now !== boundLearnerId) window.location.reload();
    });
  }
  document.addEventListener("openmind:reader-change", function () {
    if (lesson && state) render();
  });

  // ── boot ──────────────────────────────────────────────────────────────────
  function applyReviewNote() {
    var note = document.getElementById("lesson-review-note");
    if (!note) return;
    note.textContent = window.OpenMindTeacher
      ? window.OpenMindTeacher.statusLine(lesson.id)
      : T("lesson.unreviewedLong");
  }

  function showLoadError() {
    if (!app) return;
    app.innerHTML = '<div class="error-card"><p class="eyebrow">' + esc(T("lesson.couldNotLoad")) + '</p>' +
      "<h2>" + esc(T("lesson.notOnPhone")) + "</h2>" +
      "<p>" + esc(T("lesson.connectOnce")) + "</p>" +
      '<button type="button" class="btn" data-action="reload">' + esc(T("lesson.tryAgain")) + '</button></div>';
    var note = document.getElementById("storage-note");
    if (note) note.textContent = T("lesson.fileNotLoad");
  }

  function init() {
    app = document.getElementById("app");
    readRepairParams();
    dataPath = document.body.getAttribute("data-lesson") || "./lesson.json";
    storageOk = testStorage();
    updateOnlineNote();
    if (storageOk && state) setStorageNote();
    var ready = window.OpenMindI18n && window.OpenMindI18n.ready ? window.OpenMindI18n.ready : Promise.resolve();
    ready.then(function () {
      if (window.OpenMindLessonData && window.OpenMindLessonData[dataPath]) return window.OpenMindLessonData[dataPath];
      return fetch(dataPath).then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      });
    }).then(function (data) {
      lesson = window.OpenMindI18n ? window.OpenMindI18n.lesson(data) : data;
      var languageNote = document.getElementById("language-note");
      if (languageNote && window.OpenMindI18n && window.OpenMindI18n.sample(lesson.id)) {
        languageNote.textContent = window.OpenMindI18n.note();
        languageNote.hidden = false;
      }
      applyLessonConfig(lesson);
      loadState();
      applyReviewNote();
      renderPrint();
      renderWorksheet();
      render();
      registerServiceWorker();
      updateOnlineNote();
      setStorageNote();
    }).catch(function () {
      showLoadError();
    });
  }

  document.addEventListener("click", function (event) {
    var el = event.target && event.target.closest ? event.target.closest('[data-action="reload"]') : null;
    if (el) init();
  });

  var saveButton = document.getElementById("save-offline");
  if (saveButton) saveButton.addEventListener("click", saveOffline);
  var printButton = document.getElementById("print-lesson");
  if (printButton) printButton.addEventListener("click", function () { printMode("teacher"); });
  var worksheetButton = document.getElementById("print-worksheet");
  if (worksheetButton) worksheetButton.addEventListener("click", function () { printMode("worksheet"); });
  window.addEventListener("afterprint", function () { document.body.removeAttribute("data-print"); });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
