/* Local review store for OpenMind School. No account, no network, no server clock. */
(function () {
  "use strict";

  var STORE_KEY = "openmind:school:review:v1";
  var CLOCK_KEY = "openmind:school:review-clock:v1";
  var DAY = 86400000;
  var SCHEDULE = [1, 3, 7, 14];
  var BACK_GUARD = 60000;
  var FORWARD_JUMP = 7 * DAY;

  function read(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var value = JSON.parse(raw);
      return value && typeof value === "object" ? value : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* Private mode or a full phone: keep the page usable. */
    }
  }

  function startOfDay(ts) {
    var date = new Date(ts);
    date.setHours(0, 0, 0, 0);
    return date.getTime();
  }

  function addDays(ts, days) {
    var date = new Date(ts);
    date.setDate(date.getDate() + days);
    return date.getTime();
  }

  function storeKey() {
    var id = window.OpenMindClass && typeof window.OpenMindClass.activeId === "function"
      ? window.OpenMindClass.activeId()
      : "";
    return id ? STORE_KEY + ":" + id : STORE_KEY;
  }

  function readStore() {
    var store = read(storeKey(), { v: 1, items: {} });
    if (!store.items || typeof store.items !== "object") store.items = {};
    store.v = 1;
    return store;
  }

  function readClock() {
    var clock = read(CLOCK_KEY, {});
    if (typeof clock.lastSeen !== "number") clock.lastSeen = 0;
    return clock;
  }

  function learnerKey(id) {
    return STORE_KEY + (id ? ":" + id : "");
  }

  function shiftAllStores(delta) {
    // Every learner's review store moves with a corrected clock. The class
    // summary reads these stores, so there is one due-date owner.
    for (var i = 0; i < window.localStorage.length; i++) {
      var key = window.localStorage.key(i);
      if (key !== STORE_KEY && key.indexOf(STORE_KEY + ":") !== 0) continue;
      var store = read(key, null);
      if (!store || !store.items) continue;
      var changed = false;
      for (var itemKey in store.items) {
        if (!Object.prototype.hasOwnProperty.call(store.items, itemKey)) continue;
        var item = store.items[itemKey];
        if (!item) continue;
        if (typeof item.dueAt === "number") {
          item.dueAt -= delta;
          changed = true;
        }
        if (typeof item.lastAt === "number") item.lastAt -= delta;
      }
      if (changed) write(key, store);
    }
  }

  function tick(nowTs) {
    var raw = typeof nowTs === "number" && isFinite(nowTs) ? nowTs : Date.now();
    var clock = readClock();
    var ref = raw;
    var note = "";

    if (clock.lastSeen && raw < clock.lastSeen - BACK_GUARD) {
      // The clock went back. Move saved due dates back by the same amount, so
      // a future clock that was corrected cannot delay a review. Then use the
      // corrected date as the new baseline.
      shiftAllStores(clock.lastSeen - raw);
      clock.lastSeen = raw;
      note = "back";
    } else if (clock.lastSeen && raw > clock.lastSeen + FORWARD_JUMP) {
      note = "forward";
    }

    clock.lastSeen = Math.max(clock.lastSeen || 0, raw);
    clock.lastRef = ref;
    clock.note = note;
    write(CLOCK_KEY, clock);
    return { now: ref, raw: raw, note: note };
  }

  function itemKey(lessonId, skill) {
    return lessonId + "/" + skill;
  }

  function recordAnswer(input) {
    if (!input || !input.lessonId || !input.skill) return null;
    var time = tick(input.now);
    var store = readStore();
    var key = itemKey(input.lessonId, input.skill);
    var item = store.items[key];

    if (!input.correct) {
      if (!item) {
        item = {
          lessonId: input.lessonId,
          skill: input.skill,
          label: input.label || input.skill,
          href: input.href || "",
          wrongCount: 0,
          intervalIndex: 0
        };
      }
      item.label = input.label || item.label;
      item.href = input.href || item.href;
      item.wrongCount = (item.wrongCount || 0) + 1;
      item.intervalIndex = 0;
      item.dueAt = addDays(startOfDay(time.now), SCHEDULE[0]);
      item.lastResult = "wrong";
      item.lastAt = time.now;
      store.items[key] = item;
    } else if (item && input.advance === true) {
      // Only a correct answer in the review page moves the item on. A correct
      // answer during a later lesson attempt does not clear a due review; the
      // learner still meets the skill again on the review page.
      item.intervalIndex = Math.min((item.intervalIndex || 0) + 1, SCHEDULE.length - 1);
      item.dueAt = addDays(startOfDay(time.now), SCHEDULE[item.intervalIndex]);
      item.lastResult = "correct";
      item.lastAt = time.now;
      item.href = input.href || item.href;
    }

    store.updatedAt = time.now;
    write(storeKey(), store);
    return item || null;
  }

  function summaryFor(learnerId, nowTs) {
    var time = tick(nowTs);
    var store = read(learnerKey(learnerId), { v: 1, items: {} });
    if (!store.items || typeof store.items !== "object") store.items = {};
    var today = startOfDay(time.now);
    var due = [];
    var next = null;
    var key;

    for (key in store.items) {
      if (!Object.prototype.hasOwnProperty.call(store.items, key)) continue;
      var item = store.items[key];
      if (!item || typeof item.dueAt !== "number") continue;
      if (item.dueAt <= today) {
        due.push(item);
      } else if (!next || item.dueAt < next.dueAt) {
        next = item;
      }
    }

    due.sort(function (a, b) { return a.dueAt - b.dueAt; });
    return {
      now: time.now,
      raw: time.raw,
      note: time.note,
      today: today,
      due: due,
      next: next,
      count: due.length,
      schedule: SCHEDULE.slice()
    };
  }

  function summary(nowTs) {
    var id = window.OpenMindClass && typeof window.OpenMindClass.activeId === "function"
      ? window.OpenMindClass.activeId()
      : "";
    return summaryFor(id, nowTs);
  }

  function clear() {
    try {
      window.localStorage.removeItem(storeKey());
      window.localStorage.removeItem(CLOCK_KEY);
    } catch (error) {
      /* Nothing to clear. */
    }
  }

  window.OpenMindReview = {
    recordAnswer: recordAnswer,
    summary: summary,
    summaryFor: summaryFor,
    clear: clear,
    schedule: SCHEDULE.slice(),
    key: STORE_KEY,
    clockKey: CLOCK_KEY
  };
})();
