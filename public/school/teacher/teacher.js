/* Teacher page. Reads local records only. No fetch, account or analytics. */
(function () {
  "use strict";
  var data = window.OpenMindTeacherData;
  var group = 0;
  var $ = function (id) { return document.getElementById(id); };
  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function lesson(id) {
    for (var i = 0; i < (data.lessons || []).length; i++) if (data.lessons[i].id === id) return data.lessons[i];
    return null;
  }
  function status(lessonId) {
    return window.OpenMindTeacher ? window.OpenMindTeacher.statusLine(lessonId) : "Unreviewed: not checked by a person.";
  }
  function renderReviews() {
    var host = $("review-cards");
    if (!host) return;
    host.innerHTML = (data.lessons || []).map(function (lesson) {
      var review = window.OpenMindTeacher ? window.OpenMindTeacher.reviewFor(lesson.id) : null;
      var line = status(lesson.id);
      var form = review ? '<p class="small muted">This review is locked on this device. A learner page has no control to change it.</p>' :
        '<form class="review-form" data-review-form="' + esc(lesson.id) + '">' +
        '<label class="field"><span>Teacher name</span><input class="input" name="name" required minlength="2" maxlength="80"></label>' +
        '<label class="field"><span>Date</span><input class="input" name="date" type="date" required max="' + esc(today()) + '" value="' + esc(today()) + '"></label>' +
        '<button type="submit" class="btn">Mark reviewed</button>' +
        '</form>';
      return '<article class="card teacher-review-card" data-lesson-review="' + esc(lesson.id) + '" data-reviewed="' + (review ? "true" : "false") + '">' +
        '<h3>' + esc(lesson.shortTitle) + '</h3>' +
        '<p class="review-state badge" data-review-state data-reviewed="' + (review ? "true" : "false") + '">' + esc(line) + '</p>' +
        '<p class="small muted">' + (review ? "Content has a named review." : "Content is not checked by a person.") + '</p>' +
        form +
        '<p><a class="teacher-answer-link" href="./answer-key.html?lesson=' + encodeURIComponent(lesson.id) + '">Print answer key (one A4 page)</a></p>' +
        '</article>';
    }).join("");
    var forms = host.querySelectorAll("[data-review-form]");
    for (var i = 0; i < forms.length; i++) forms[i].addEventListener("submit", saveReview);
  }
  function saveReview(event) {
    event.preventDefault();
    var form = event.currentTarget;
    var id = form.getAttribute("data-review-form");
    var name = form.querySelector('[name="name"]').value;
    var date = form.querySelector('[name="date"]').value;
    var lessonData = lesson(id);
    if (!window.OpenMindTeacher || !lessonData) return;
    var review = window.OpenMindTeacher.mark({ lessonId: id, name: name, date: date, version: lessonData.version });
    if (review && review.locked) {
      // A second tab may still show the form. The first review stays; redraw
      // this tab so the stale form is gone.
      renderReviews();
      return;
    }
    if (!review) {
      var note = form.querySelector(".review-error") || document.createElement("p");
      note.className = "small review-error";
      note.textContent = "Add a teacher name and a date that is not in the future.";
      form.appendChild(note);
      return;
    }
    renderReviews();
  }
  function renderRoster() {
    var list = window.OpenMindClass ? window.OpenMindClass.learners() : [];
    var input = $("roster-input");
    if (input && !input.value) input.value = list.map(function (item) { return item.name; }).join("\n");
    var select = $("active-learner");
    if (!select) return;
    select.innerHTML = list.map(function (item) {
      return '<option value="' + esc(item.id) + '">' + esc(item.name) + '</option>';
    }).join("");
    var active = window.OpenMindClass ? window.OpenMindClass.activeId() : "";
    if (active) select.value = active;
    select.disabled = !list.length;
    var statusEl = $("class-status");
    if (statusEl) statusEl.textContent = list.length ? list.length + " learners saved. Summary loads 20 at a time." : "No class saved yet.";
    var tabs = $("group-tabs");
    if (tabs) {
      var groups = Math.ceil(list.length / 20) || 1;
      tabs.innerHTML = "";
      for (var i = 0; i < groups; i++) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "btn secondary small";
        button.textContent = (i * 20 + 1) + "–" + Math.min((i + 1) * 20, list.length);
        button.setAttribute("aria-pressed", i === group ? "true" : "false");
        button.addEventListener("click", (function (index) {
          return function () { group = index; renderSummary(); };
        })(i));
        tabs.appendChild(button);
      }
    }
    renderSummary();
  }
  function renderSummary() {
    var host = $("class-body");
    if (!host || !window.OpenMindClass) return;
    var list = window.OpenMindClass.learners();
    var start = group * 20;
    var rows = window.OpenMindClass.summary(list.slice(start, start + 20).map(function (item) { return item.id; }));
    host.innerHTML = rows.map(function (row) {
      return '<tr data-learner="' + esc(row.id) + '" data-due="' + row.due + '">' +
        '<td data-label="Learner">' + esc(row.name) + '</td><td data-label="Place">' + esc(row.place) + '</td>' +
        '<td data-label="Skills mastered">' + esc(row.mastered.length ? row.mastered.join(", ") : "None yet") + '</td>' +
        '<td class="num" data-label="Due today">' + row.due + '</td></tr>';
    }).join("") || '<tr><td colspan="4">Save a class to see learners.</td></tr>';
    var tabs = $("group-tabs");
    if (tabs) {
      for (var i = 0; i < tabs.children.length; i++) tabs.children[i].setAttribute("aria-pressed", i === group ? "true" : "false");
    }
    renderReteach();
  }
  function renderReteach() {
    var host = $("reteach-list");
    if (!host || !window.OpenMindClass) return;
    var rows = window.OpenMindClass.reteach();
    if (!rows.length) {
      host.innerHTML = '<li>No wrong answers recorded yet.</li>';
      return;
    }
    host.innerHTML = rows.map(function (row) {
      var lessonData = lesson(row.lessonId);
      var href = lessonData ? lessonData.href : "../";
      var url = new URL(href, new URL("../", window.location.href));
      url.searchParams.set("repair", row.skill);
      url.searchParams.set("return", window.location.href);
      return '<li><b>' + esc(row.label) + '</b> — ' + row.learners + ' learner' + (row.learners === 1 ? "" : "s") +
        ' got this wrong. <a href="' + esc(url.href) + '">Short repair</a></li>';
    }).join("");
  }
  function init() {
    if (!data || !data.lessons) {
      document.getElementById("review-cards").innerHTML = '<p class="error-card">The teacher data file is missing.</p>';
      return;
    }
    renderReviews();
    renderRoster();
    var save = $("save-class");
    if (save) save.addEventListener("click", function () {
      var names = ($("roster-input").value || "").split(/\r?\n/)
        .map(function (name) { return name.trim().replace(/\s+/g, " "); }).filter(Boolean);
      var statusEl = $("class-status");
      var limit = window.OpenMindClass && window.OpenMindClass.max ? window.OpenMindClass.max : 60;
      if (names.length > limit) {
        if (statusEl) statusEl.textContent = "A class has at most " + limit + " learners. Nothing was saved.";
        return;
      }
      var seen = {};
      for (var i = 0; i < names.length; i++) {
        var key = names[i].toLowerCase();
        if (seen[key]) {
          if (statusEl) statusEl.textContent = "Use a different name for each learner. Nothing was saved.";
          return;
        }
        seen[key] = true;
      }
      window.OpenMindClass.setRoster(names);
      group = 0;
      $("roster-input").value = window.OpenMindClass.learners().map(function (item) { return item.name; }).join("\n");
      renderRoster();
      renderReteach();
    });
    var select = $("active-learner");
    if (select) select.addEventListener("change", function () {
      window.OpenMindClass.setActive(select.value);
      renderSummary();
    });
    var print = $("print-progress");
    if (print) print.href = "./progress.html";
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
