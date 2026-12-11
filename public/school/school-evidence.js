/* Local pre/post evidence. No account, no network, no analytics.
   Every result is stored on this phone under the active learner id. */
(function () {
  "use strict";
  var KEY = "openmind:school:evidence:v1";

  function activeId() {
    return window.OpenMindClass && typeof window.OpenMindClass.activeId === "function"
      ? window.OpenMindClass.activeId() : "";
  }
  function learnerKey(id) {
    return KEY + (id ? ":learner:" + id : "");
  }
  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      var value = raw ? JSON.parse(raw) : null;
      return value && typeof value === "object" ? value : fallback;
    } catch (error) { return fallback; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { return false; }
  }
  function empty(id) { return { v: 1, learnerId: id || "", results: {} }; }
  function rosterList() {
    return window.OpenMindClass && typeof window.OpenMindClass.learners === "function"
      ? window.OpenMindClass.learners() : [];
  }
  function rosterMember(id) {
    if (!id) return null;
    var list = rosterList();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  /** A phone with no class still has one learner: the person holding it.
   *  The lesson already writes one local record in that case. The pre and post
   *  test must not be the only door that needs a teacher to open it. An explicit
   *  phone id keeps a later class from inheriting an anonymous result. */
  function localId() {
    var id = activeId();
    if (id) return id;
    return rosterList().length ? "" : "phone";
  }
  function store(id) {
    var data = read(learnerKey(id), null);
    if (!data) return empty(id);
    if (!data.results) data.results = {};
    return data;
  }
  function testFor(lessonId) {
    return window.OpenMindTests && window.OpenMindTests.lessons
      ? window.OpenMindTests.lessons[lessonId] || null : null;
  }
  function resultFor(lessonId, learnerId) {
    var id = learnerId == null ? localId() : learnerId;
    var result = store(id).results[lessonId];
    return result && typeof result === "object" ? result : null;
  }
  function preFor(lessonId, learnerId) {
    var result = resultFor(lessonId, learnerId);
    return result && result.pre ? result.pre : null;
  }
  function postFor(lessonId, learnerId) {
    var result = resultFor(lessonId, learnerId);
    return result && result.post ? result.post : null;
  }
  function lessonStateKey(test) {
    var id = activeId();
    return test.storageKey + (id ? ":learner:" + id : "");
  }
  function lessonStarted(lessonId, stateKey) {
    var key = stateKey || "";
    if (!key) {
      var test = testFor(lessonId);
      if (!test) return false;
      key = lessonStateKey(test);
    }
    var state = read(key, null);
    return !!(state && (state.startedAt || state.updatedAt));
  }
  function gatePassed(lessonId) {
    var test = testFor(lessonId);
    if (!test) return false;
    var state = read(lessonStateKey(test), null);
    return !!(state && state.mastery && state.mastery.passed);
  }
  function normal(value) {
    return String(value == null ? "" : value).trim().toLowerCase()
      .replace(/\s+/g, "").replace(/\u2212/g, "-");
  }
  function scoreAnswers(test, answers) {
    var score = 0;
    for (var i = 0; i < test.items.length; i++) {
      var item = test.items[i];
      var accepted = [item.answer].concat(item.accept || []);
      if (accepted.some(function (value) { return normal(value) === normal(answers[i]); })) score++;
    }
    return score;
  }
  function record(phase, lessonId, answers, learnerId, nowTs) {
    var test = testFor(lessonId);
    if (!test) return { ok: false, reason: "notest" };
    if (phase !== "pre" && phase !== "post") return { ok: false, reason: "phase" };
    if (!Array.isArray(answers) || answers.length !== test.items.length) return { ok: false, reason: "answers" };
    var id = learnerId == null || learnerId === "" ? localId() : String(learnerId);
    var member = rosterMember(id);
    if (!member && id === "phone" && !rosterList().length) member = { id: "phone", name: "This phone" };
    if (!member) return { ok: false, reason: "learner" };
    if (learnerId != null && learnerId !== "" && activeId() !== id) return { ok: false, reason: "learner" };
    var data = store(id);
    var result = data.results[lessonId] || {};
    if (result[phase]) return { ok: false, reason: "already" };
    if (phase === "pre" && lessonStarted(lessonId)) return { ok: false, reason: "started" };
    if (phase === "post" && !gatePassed(lessonId)) return { ok: false, reason: "gate" };
    var score = scoreAnswers(test, answers);
    var at = typeof nowTs === "number" && isFinite(nowTs) ? nowTs : Date.now();
    result[phase] = {
      answers: answers.map(function (value) { return String(value == null ? "" : value); }),
      score: score,
      total: test.items.length,
      at: at,
      learnerName: member.name || ""
    };
    data.results[lessonId] = result;
    data.learnerId = id;
    if (!write(learnerKey(id), data)) return { ok: false, reason: "storage" };
    return { ok: true, result: result[phase], score: score };
  }
  function mean(values) {
    if (!values.length) return null;
    var sum = 0;
    for (var i = 0; i < values.length; i++) sum += values[i];
    return sum / values.length;
  }
  function report(lessonId) {
    var test = testFor(lessonId);
    if (!test) return null;
    var list = rosterList();
    if (!list.length) {
      var phone = store("phone");
      if (phone.results && Object.keys(phone.results).length) list = [{ id: "phone", name: "This phone" }];
    }
    var rows = list.map(function (member) {
      var result = resultFor(lessonId, member.id) || {};
      var pre = result.pre && (!result.pre.learnerName || result.pre.learnerName === member.name) ? result.pre : null;
      var post = result.post && (!result.post.learnerName || result.post.learnerName === member.name) ? result.post : null;
      var gain = pre && post ? post.score - pre.score : null;
      return {
        id: member.id,
        name: member.name || member.id,
        pre: pre,
        post: post,
        gain: gain,
        above: gain != null ? gain >= test.error.items : null
      };
    });
    var preScores = rows.filter(function (row) { return row.pre; }).map(function (row) { return row.pre.score; });
    var postScores = rows.filter(function (row) { return row.post; }).map(function (row) { return row.post.score; });
    var paired = rows.filter(function (row) { return row.pre && row.post; });
    var gains = paired.map(function (row) { return row.gain; });
    var noPost = rows.filter(function (row) { return row.pre && !row.post; }).length;
    var noPre = rows.filter(function (row) { return !row.pre; }).length;
    return {
      lesson: test,
      rows: rows,
      total: test.items.length,
      error: test.error,
      summary: {
        learners: rows.length,
        withPre: preScores.length,
        withPost: postScores.length,
        paired: paired.length,
        gained: paired.filter(function (row) { return row.gain > 0; }).length,
        didNot: paired.filter(function (row) { return row.gain <= 0; }).length,
        noPost: noPost,
        noPre: noPre,
        meanPre: mean(preScores),
        meanPost: mean(postScores),
        meanGain: mean(gains)
      }
    };
  }

  window.OpenMindEvidence = {
    key: KEY,
    learnerKey: learnerKey,
    testFor: testFor,
    resultFor: resultFor,
    preFor: preFor,
    postFor: postFor,
    lessonStarted: lessonStarted,
    gatePassed: gatePassed,
    scoreAnswers: scoreAnswers,
    record: record,
    report: report
  };
})();
