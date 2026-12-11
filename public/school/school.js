/* The school home. It reads one index, draws one card per lesson, and shows
   progress from localStorage. It makes no request outside this origin. */
(function () {
  "use strict";

  var listEl = document.getElementById("lesson-list");
  var countEl = document.getElementById("lesson-count");
  var connectionEl = document.getElementById("connection-note");
  var installBtn = document.getElementById("install-app");
  var saveBtn = document.getElementById("save-all");
  var installNote = document.getElementById("install-note");
  var deferredPrompt = null;
  var index = null;
  var PLACEMENT_KEY = "openmind:school:placement:v1";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setConnection(text, stateName) {
    if (!connectionEl) return;
    connectionEl.textContent = text;
    connectionEl.setAttribute("data-state", stateName || "");
  }

  function learnerId() {
    return window.OpenMindClass && typeof window.OpenMindClass.activeId === "function" ? window.OpenMindClass.activeId() : "";
  }

  function scopedKey(key) {
    var id = learnerId();
    return id ? key + ":learner:" + id : key;
  }

  function readProgress(key) {
    if (!key) return { state: "new", label: "Not started" };
    try {
      var raw = window.localStorage.getItem(scopedKey(key));
      if (!raw) return { state: "new", label: "Not started" };
      var saved = JSON.parse(raw);
      if (saved && saved.mastery && saved.mastery.passed) return { state: "mastered", label: "Mastered" };
      if (saved && saved.completed) return { state: "done", label: "Finished" };
      if (saved && saved.updatedAt) return { state: "progress", label: "In progress" };
    } catch (e) { /* a locked or full store is not a reason to hide the lesson */ }
    return { state: "new", label: "Not started" };
  }

  function render(data) {
    index = data;
    var lessons = Array.isArray(data.lessons) ? data.lessons : [];
    var placement = readPlacement();
    if (countEl) countEl.textContent = lessons.length + (lessons.length === 1 ? " lesson" : " lessons");
    if (!listEl) return;
    if (!lessons.length) {
      listEl.innerHTML = '<div class="card soft"><p class="eyebrow">No lessons yet</p><p>The school is empty. Add a lesson to the index.</p></div>';
      listEl.setAttribute("aria-busy", "false");
      renderReview();
      renderPlacement();
      return;
    }
    var html = "";
    for (var i = 0; i < lessons.length; i++) {
      var lesson = lessons[i];
      var progress = readProgress(lesson.storageKey);
      var isStart = placement && placement.lessonId === lesson.id;
      var href = lesson.href || "#";
      var meta = '<p class="lesson-meta"><span>' + esc(lesson.subject || "Lesson") + "</span>";
      if (lesson.timeMinutes) {
        meta += '<span class="dot" aria-hidden="true">·</span><span>' + esc(lesson.timeMinutes) + " minutes</span>";
      }
      var review = window.OpenMindTeacher ? window.OpenMindTeacher.reviewFor(lesson.id) : null;
      meta += '<span class="dot" aria-hidden="true">·</span><span>' + (review ? "Checked by " + esc(review.name) : "Unreviewed") + '</span>';
      meta += "</p>";
      html += '<article class="lesson-card">' + meta +
        '<h2><a href="' + esc(href) + '">' + esc(lesson.title) + "</a></h2>" +
        "<p>" + esc(lesson.description || "") + "</p>" +
        '<div class="lesson-card-foot">' +
        (isStart ? '<span class="badge start-badge">Start here</span>' : "") +
        '<span class="badge lesson-state" data-state="' + progress.state + '">' + esc(progress.label) + "</span>" +
        '<a class="btn" href="' + esc(href) + '">Open lesson</a>' +
        "</div></article>";
    }
    listEl.innerHTML = html;
    listEl.setAttribute("aria-busy", "false");
    renderReview();
    renderPlacement();
    cacheStatus();
  }

  function shortDate(ts) {
    try {
      return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short" });
    } catch (e) {
      return "soon";
    }
  }

  function readPlacement() {
    try {
      var id = learnerId();
      var key = scopedKey(PLACEMENT_KEY);
      var raw = window.localStorage.getItem(key);
      if (!raw && id) {
        // A result made before the class roster existed belongs to the first
        // learner on the phone. Move it once, so another learner does not see it.
        raw = window.localStorage.getItem(PLACEMENT_KEY);
        if (raw) {
          window.localStorage.setItem(key, raw);
          window.localStorage.removeItem(PLACEMENT_KEY);
        }
      }
      if (!raw) return null;
      var saved = JSON.parse(raw);
      return saved && saved.lessonId ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function lessonHref(id) {
    if (index && Array.isArray(index.lessons)) {
      for (var i = 0; i < index.lessons.length; i++) {
        if (index.lessons[i].id === id) return index.lessons[i].href || "./";
      }
    }
    return "./";
  }

  function reviewHref(item) {
    if (!item) return "./";
    if (!item.lessonId || !item.skill) return item.href || "./";
    var url = new URL("review.html", window.location.href);
    url.searchParams.set("lesson", item.lessonId);
    url.searchParams.set("skill", item.skill);
    url.searchParams.set("return", window.location.href.split("#")[0]);
    return url.href;
  }

  function renderReview() {
    var countEl = document.getElementById("review-count");
    var noteEl = document.getElementById("review-note");
    var listEl = document.getElementById("review-list");
    var startEl = document.getElementById("review-start");
    var clockEl = document.getElementById("review-clock");
    if (!noteEl || !listEl) return;
    if (!window.OpenMindReview || typeof window.OpenMindReview.summary !== "function") {
      noteEl.textContent = "Review is not available in this browser. Your lesson still works.";
      return;
    }
    var summary = window.OpenMindReview.summary();
    var due = summary.due || [];
    if (countEl) countEl.textContent = summary.count + " due";

    var html = "";
    for (var i = 0; i < due.length; i++) {
      var item = due[i];
      var href = reviewHref(item);
      html += '<li><a href="' + esc(href) + '">' + esc(item.label || item.skill) + '</a><span class="badge">Due</span></li>';
    }
    listEl.innerHTML = html;

    if (summary.count) {
      noteEl.textContent = summary.count + (summary.count === 1 ? " skill" : " skills") + " to review today. A wrong answer comes back tomorrow, then on a wider schedule.";
    } else if (summary.next) {
      noteEl.textContent = "No review due today. Next review: " + shortDate(summary.next.dueAt) + ".";
    } else {
      noteEl.textContent = "No review due today. Wrong answers will appear here tomorrow.";
    }

    if (startEl) {
      if (due.length) {
        startEl.href = reviewHref(due[0]);
        startEl.hidden = false;
      } else {
        startEl.hidden = true;
      }
    }

    if (clockEl) {
      if (summary.note === "back") {
        clockEl.textContent = "The phone clock moved backward. Saved review dates moved back with it, so a review cannot be skipped by changing the clock.";
        clockEl.hidden = false;
      } else if (summary.note === "forward") {
        clockEl.textContent = "The phone clock jumped forward by more than a week. Some reviews may show early.";
        clockEl.hidden = false;
      } else {
        clockEl.hidden = true;
      }
    }
  }

  function renderPlacement() {
    var link = document.getElementById("placement-link");
    var note = document.getElementById("placement-note");
    var placement = readPlacement();
    if (!placement) {
      if (link) link.textContent = "Find my start";
      if (note) note.hidden = true;
      return;
    }
    var title = "";
    if (index && Array.isArray(index.lessons)) {
      for (var i = 0; i < index.lessons.length; i++) {
        if (index.lessons[i].id === placement.lessonId) {
          title = index.lessons[i].title;
          break;
        }
      }
    }
    if (link) link.textContent = "Check again";
    if (note) {
      note.hidden = false;
      note.textContent = (title ? "Your start: " + title + ". " : "Your start is no longer in the lesson list. ") +
        (placement.rule || "The check chooses a starting lesson, not a mark.");
    }
  }

  function load() {
    if (!listEl) return;
    listEl.setAttribute("aria-busy", "true");
    if (window.OpenMindSchoolIndex) { render(window.OpenMindSchoolIndex); return; }
    fetch("./lessons.json").then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).then(render).catch(function () {
      if (countEl) countEl.textContent = "Could not load";
      listEl.innerHTML = '<div class="error-card"><p class="eyebrow">Could not load the lesson list</p>' +
        "<p>Open the app once with a signal, then try again.</p>" +
        '<button type="button" class="btn secondary" id="retry-lessons">Try again</button></div>';
      listEl.setAttribute("aria-busy", "false");
      var retry = document.getElementById("retry-lessons");
      if (retry) retry.addEventListener("click", load);
    });
  }

  function updateConnection() {
    if (!connectionEl) return;
    if (navigator.onLine) setConnection("Online. Save the school before you lose the signal.", "");
    else setConnection("Offline. Saved lessons still open.", "");
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      navigator.standalone === true;
  }

  function updateInstall() {
    if (!installBtn) return;
    if (isStandalone()) {
      installBtn.hidden = true;
      if (installNote) installNote.textContent = "Installed on this phone. The home page and lessons open without a signal.";
      return;
    }
    installBtn.hidden = !deferredPrompt;
  }

  /* THE NOTE MUST NOT PROMISE MORE THAN THE CACHE HOLDS.

     The first visit caches the home shell only; a lesson is saved when it is
     opened, or when the learner presses Save all lessons. So "saved" is a
     question about the LESSON FILES, not about the cache existing: a home that
     opens with no signal and a lesson that does not is the one state this note
     must never call saved. */
  function cacheStatus() {
    if (!index || !index.cacheName || !("caches" in window)) return;
    caches.open(index.cacheName).then(function (cache) {
      var lessons = index.lessons || [];
      return Promise.all(lessons.map(function (lesson) {
        var dataUrl = new URL(lesson.data || "lesson.json", new URL(lesson.href, window.location.href)).href;
        return cache.match(dataUrl).then(Boolean);
      })).then(function (saved) {
        var all = saved.length > 0 && saved.every(Boolean);
        if (all) setConnection("Saved on this phone. It opens with no signal.", "saved");
        else setConnection("The home is saved. Tap Save all lessons to save the lessons for no signal.", "");
      });
    }).catch(function () { /* the save button still works */ });
  }

  function resetSaveButton() {
    if (!saveBtn) return;
    saveBtn.disabled = false;
    saveBtn.textContent = "Save all lessons";
  }

  function saveAll() {
    if (!saveBtn) return;
    if (!("serviceWorker" in navigator)) {
      setConnection("This browser cannot save the school. Keep the page open.", "error");
      return;
    }
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving…";
    navigator.serviceWorker.ready.then(function (registration) {
      if (!registration.active) throw new Error("no active worker");
      registration.active.postMessage({ type: "CACHE_ALL" });
    }).catch(function () {
      resetSaveButton();
      setConnection("Could not save. Open the app once with a signal and try again.", "error");
    });
  }

  function register() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(window.location.protocol)) return;
    navigator.serviceWorker.register("./sw.js").then(function (registration) {
      if (registration.update) registration.update().catch(function () { /* offline is fine */ });
      navigator.serviceWorker.ready.then(cacheStatus);
    }).catch(function () {
      setConnection("Offline saving is not available here. Keep the page open.", "error");
    });
  }

  window.addEventListener("online", updateConnection);
  window.addEventListener("offline", updateConnection);
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    updateInstall();
  });
  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    updateInstall();
    setConnection("Installed on this phone.", "saved");
  });

  if (installBtn) {
    installBtn.addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () {
        deferredPrompt = null;
        updateInstall();
      });
    });
  }
  if (saveBtn) saveBtn.addEventListener("click", saveAll);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", function (event) {
      var data = event.data || {};
      if (data.type !== "CACHED") return;
      resetSaveButton();
      setConnection(data.ok
        ? "Saved on this phone. It opens with no signal."
        : "Could not save every lesson. Try again.", data.ok ? "saved" : "error");
    });
  }

  updateConnection();
  updateInstall();
  load();
  register();
})();
