/* Local class roster and per-learner attempts. No account, no network. */
(function () {
  "use strict";
  var ROSTER_KEY = "openmind:school:class:v1";
  var LEARNER_PREFIX = "openmind:school:learner:";
  var MAX = 60;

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
  function learnerKey(id) { return LEARNER_PREFIX + id + ":v1"; }
  function emptyLearner(id, name) {
    return { v: 1, id: id, name: name || "", attempts: {}, gates: {}, mastered: [], updatedAt: 0 };
  }
  function readRoster() {
    var roster = read(ROSTER_KEY, { v: 1, activeId: "", learners: [] });
    if (!Array.isArray(roster.learners)) roster.learners = [];
    roster.learners = roster.learners.slice(0, MAX);
    roster.v = 1;
    return roster;
  }
  function roster() { return readRoster(); }
  function activeId() { return readRoster().activeId || ""; }
  function current() {
    var list = readRoster();
    for (var i = 0; i < list.learners.length; i++) {
      if (list.learners[i].id === list.activeId) return list.learners[i];
    }
    return null;
  }
  function setActive(id) {
    var list = readRoster();
    for (var i = 0; i < list.learners.length; i++) {
      if (list.learners[i].id === id) {
        list.activeId = id;
        write(ROSTER_KEY, list);
        return list.learners[i];
      }
    }
    return null;
  }
  function setRoster(names) {
    var clean = (names || []).map(function (name) { return String(name || "").trim().replace(/\s+/g, " "); })
      .filter(Boolean).slice(0, MAX);
    var old = {};
    var list = readRoster();
    for (var i = 0; i < list.learners.length; i++) {
      if (!old[list.learners[i].name]) old[list.learners[i].name] = list.learners[i];
    }
    // NEVER REUSE A LEARNER ID. A removed learner's records stay in this
    // browser; giving the id to a new learner would show the old answers as
    // the new learner's. Start above every id the roster has ever held, every
    // record still on the phone and the stored counter.
    var maxId = typeof list.nextId === "number" && isFinite(list.nextId) ? list.nextId - 1 : 0;
    for (i = 0; i < list.learners.length; i++) {
      var oldNumber = Number(String(list.learners[i].id || "").replace(/^l/, ""));
      if (isFinite(oldNumber) && oldNumber > maxId) maxId = oldNumber;
    }
    try {
      for (i = 0; i < window.localStorage.length; i++) {
        var storedKey = window.localStorage.key(i) || "";
        var found = storedKey.match(/(?:^|:)l(\d+)(?::|$)/);
        if (found && Number(found[1]) > maxId) maxId = Number(found[1]);
      }
    } catch (error) { /* storage is best effort */ }
    var nextNumber = maxId + 1;
    var used = {};
    var learners = clean.map(function (name) {
      var existing = old[name];
      if (existing && !used[existing.id]) {
        used[existing.id] = true;
        return existing;
      }
      while (used["l" + nextNumber]) nextNumber++;
      var id = "l" + nextNumber;
      nextNumber++;
      used[id] = true;
      return { id: id, name: name };
    });
    var next = { v: 1, nextId: nextNumber, activeId: learners.length ? (learners.some(function (x) { return x.id === list.activeId; }) ? list.activeId : learners[0].id) : "", learners: learners };
    write(ROSTER_KEY, next);
    return next;
  }
  function readLearner(id) {
    var found = read(learnerKey(id), null);
    if (!found) {
      var member = readRoster().learners.find(function (item) { return item.id === id; });
      return emptyLearner(id, member ? member.name : "");
    }
    if (!found.attempts) found.attempts = {};
    if (!found.gates) found.gates = {};
    if (!Array.isArray(found.mastered)) found.mastered = [];
    return found;
  }
  function saveLearner(record) {
    record.updatedAt = Date.now();
    write(learnerKey(record.id), record);
  }
  function note(item, input, correct, advance, nowTs) {
    var now = typeof nowTs === "number" && isFinite(nowTs) ? nowTs : Date.now();
    var id = input.lessonId + "/" + input.skill;
    var entry = item.attempts[id] || {
      lessonId: input.lessonId, lessonTitle: input.lessonTitle || "", skill: input.skill,
      label: input.label || input.skill, href: input.href || "", right: 0, wrong: 0
    };
    entry.lessonTitle = input.lessonTitle || entry.lessonTitle;
    entry.label = input.label || entry.label;
    entry.href = input.href || entry.href;
    if (!correct) entry.wrong++;
    else entry.right++;
    entry.lastAt = now;
    item.attempts[id] = entry;
    return entry;
  }
  function recordAttempt(input) {
    var member = current();
    if (!member || !input || !input.lessonId || !input.skill) return null;
    var item = readLearner(member.id);
    var entry = note(item, input, !!input.correct, false, input.now);
    saveLearner(item);
    return entry;
  }
  function recordReview(input) {
    var member = current();
    if (!member || !input || !input.lessonId || !input.skill) return null;
    var item = readLearner(member.id);
    var entry = note(item, input, !!input.correct, !!input.advance, input.now);
    saveLearner(item);
    return entry;
  }
  function recordGate(input) {
    var member = current();
    if (!member || !input || !input.lessonId) return null;
    var item = readLearner(member.id);
    var gate = item.gates[input.lessonId] || { attempts: 0, passed: false, failedSkills: [], at: 0 };
    gate.attempts++;
    gate.score = input.score;
    gate.total = input.total;
    gate.passed = !!input.passed;
    gate.failedSkills = input.failedSkills || [];
    gate.at = typeof input.now === "number" ? input.now : Date.now();
    gate.title = input.title || gate.title || "";
    item.gates[input.lessonId] = gate;
    if (input.passed) {
      for (var i = 0; i < (input.skills || []).length; i++) {
        if (item.mastered.indexOf(input.skills[i]) < 0) item.mastered.push(input.skills[i]);
      }
    }
    saveLearner(item);
    return gate;
  }
  function place(item) {
    var latest = null;
    var lessonId = "";
    for (var key in item.gates) {
      if (!Object.prototype.hasOwnProperty.call(item.gates, key)) continue;
      var gate = item.gates[key];
      if (!latest || gate.at > latest.at) { latest = gate; lessonId = key; }
    }
    for (var akey in item.attempts) {
      if (!Object.prototype.hasOwnProperty.call(item.attempts, akey)) continue;
      var attempt = item.attempts[akey];
      if (!latest || attempt.lastAt > latest.at) { latest = attempt; lessonId = attempt.lessonId; }
    }
    if (!latest) return "Not started";
    var lastGate = item.gates[lessonId];
    if (lastGate && lastGate.passed) return "Mastered: " + (lastGate.title || "lesson");
    if (lastGate) return "At " + (lastGate.title || "lesson");
    return "At " + (latest.lessonTitle || "lesson");
  }
  function summary(ids, nowTs) {
    var list = readRoster();
    var wanted = Array.isArray(ids) && ids.length ? ids : list.learners.map(function (item) { return item.id; });
    return wanted.map(function (id) {
      var member = list.learners.find(function (item) { return item.id === id; });
      var record = readLearner(id);
      var due = 0;
      if (window.OpenMindReview && typeof window.OpenMindReview.summaryFor === "function") {
        due = window.OpenMindReview.summaryFor(id, nowTs).count;
      }
      return {
        id: id,
        name: member ? member.name : record.name || id,
        place: place(record),
        mastered: record.mastered.slice(),
        due: due
      };
    });
  }
  function reteach(ids, nowTs) {
    var list = readRoster();
    var wanted = Array.isArray(ids) && ids.length ? ids : list.learners.map(function (item) { return item.id; });
    var bySkill = {};
    for (var i = 0; i < wanted.length; i++) {
      var record = readLearner(wanted[i]);
      for (var key in record.attempts) {
        if (!Object.prototype.hasOwnProperty.call(record.attempts, key)) continue;
        var attempt = record.attempts[key];
        if (!attempt.wrong) continue;
        var row = bySkill[key] || { skill: attempt.skill, label: attempt.label || attempt.skill, lessonId: attempt.lessonId, lessonTitle: attempt.lessonTitle, learners: 0, wrong: 0 };
        row.learners++;
        row.wrong += attempt.wrong;
        bySkill[key] = row;
      }
    }
    return Object.keys(bySkill).map(function (key) { return bySkill[key]; })
      .sort(function (a, b) { return b.learners - a.learners || b.wrong - a.wrong; })
      .slice(0, 3);
  }
  function clearLearner(id) {
    try { window.localStorage.removeItem(learnerKey(id)); } catch (error) { /* best effort */ }
  }

  window.OpenMindClass = {
    key: ROSTER_KEY,
    max: MAX,
    roster: roster,
    learners: function () { return readRoster().learners.slice(); },
    current: current,
    activeId: activeId,
    setActive: setActive,
    setRoster: setRoster,
    recordAttempt: recordAttempt,
    recordReview: recordReview,
    recordGate: recordGate,
    summary: summary,
    reteach: reteach,
    readLearner: readLearner,
    clearLearner: clearLearner
  };
})();
