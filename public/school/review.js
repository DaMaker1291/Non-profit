/* One due skill, reviewed locally. It changes the review schedule, not the lesson's place. */
(function () {
  "use strict";

  var app = document.getElementById("review-app");
  var params = {};
  try { params = new URLSearchParams(window.location.search); } catch (error) { params = {}; }
  var lessonId = params.get ? params.get("lesson") : "";
  var skill = params.get ? params.get("skill") : "";
  var returnTo = safeReturn(params.get ? params.get("return") : "");
  var entry = null;
  var data = null;
  var questions = [];
  var state = { index: 0, answers: {} };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function math(value) {
    return esc(value).replace(/(\d+)\/(\d+)/g, function (_, top, bottom) {
      return '<span class="frac" role="math" aria-label="' + top + " over " + bottom + '">' +
        "<span>" + top + "</span><span>" + bottom + "</span></span>";
    });
  }

  function safeReturn(value) {
    if (!value) return "./";
    try {
      var url = new URL(value, window.location.href);
      if (url.origin === window.location.origin) return url.href;
    } catch (error) { /* not a URL */ }
    return "./";
  }

  function hashString(value) {
    var h = 2166136261;
    for (var i = 0; i < value.length; i++) {
      h ^= value.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function displayOptions(q) {
    if (!q.options || !q.options.length) return [];
    var offset = hashString(q.id) % q.options.length;
    return q.options.slice(offset).concat(q.options.slice(0, offset));
  }

  function optionById(q, id) {
    for (var i = 0; i < (q.options || []).length; i++) {
      if (q.options[i].id === id) return q.options[i];
    }
    return null;
  }

  function label() {
    return data && data.skills && data.skills[skill] ? data.skills[skill].label : skill;
  }

  function lessonUrl() {
    return entry && entry.href ? new URL(entry.href, window.location.href).href : "./";
  }

  function shortDate(ts) {
    try {
      return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short" });
    } catch (error) {
      return "later";
    }
  }

  function renderQuestion() {
    var q = questions[state.index];
    var answered = state.answers[q.id] || null;
    var chosen = answered ? optionById(q, answered.choice) : null;
    var display = displayOptions(q);
    var options = display.map(function (opt, index) {
      var cls = "option";
      var mark = "";
      if (answered && answered.choice === opt.id) cls += " is-selected";
      if (answered) {
        if (opt.correct) { cls += " is-correct"; mark = "✓"; }
        else if (answered.choice === opt.id) { cls += " is-wrong"; mark = "✕"; }
      }
      return '<button type="button" class="' + cls + '" data-option="' + esc(opt.id) + '"' +
        (answered ? ' aria-disabled="true"' : "") + ">" +
        '<span class="option-letter" aria-hidden="true">' + String.fromCharCode(65 + index) + "</span>" +
        '<span class="option-text">' + math(opt.text) + "</span>" +
        '<span class="option-mark" aria-hidden="true">' + mark + "</span></button>";
    }).join("");

    var html = '<div class="lesson-meta"><span>Review · question ' + (state.index + 1) + " of " + questions.length + "</span><span>" +
      esc(data.shortTitle || data.title || "Lesson") + "</span></div>" +
      '<p class="eyebrow">Review due</p>' +
      '<h2 id="review-question" tabindex="-1">' + math(q.prompt) + "</h2>" +
      '<p class="small muted">' + esc(label()) + "</p>" +
      '<div class="card"><div class="options" role="group" aria-labelledby="review-question">' + options + "</div>";

    if (answered) {
      var right = optionById(q, q.answer);
      html += '<div class="feedback ' + (answered.correct ? "ok" : "no") + '" id="review-feedback" tabindex="-1" role="status">' +
        '<span class="verdict">' + (answered.correct ? "Correct" : "Not yet") + "</span>";
      if (!answered.correct) {
        html += "<p><b>The right answer is " + math(right ? right.text : q.answer) + ".</b></p>";
      }
      html += "<p>" + math(q.explanation) + "</p>";
      if (!answered.correct && chosen && chosen.misconception && data.misconceptions && data.misconceptions[chosen.misconception]) {
        var slip = data.misconceptions[chosen.misconception];
        html += '<div class="slip"><p><strong>Common slip: ' + esc(slip.label) + "</strong></p><p>" +
          math(chosen.why) + "</p><p><b>Try this instead:</b> " + math(slip.repair) + "</p></div>";
      }
      html += "</div>";
    }
    html += "</div>";

    if (answered) {
      html += '<div class="actions"><button type="button" class="btn" id="review-next">' +
        (state.index === questions.length - 1 ? "Finish review" : "Next review question") + "</button></div>";
    } else {
      html += '<p class="small muted">Choose one answer. It is marked on this phone.</p>';
    }

    app.setAttribute("aria-busy", "false");
    app.innerHTML = html;
    var buttons = app.querySelectorAll("[data-option]");
    for (var i = 0; i < buttons.length; i++) {
      if (!answered) buttons[i].addEventListener("click", choose);
    }
    var next = document.getElementById("review-next");
    if (next) next.addEventListener("click", advance);
  }

  function choose(event) {
    var q = questions[state.index];
    if (state.answers[q.id]) return;
    var opt = optionById(q, event.currentTarget.getAttribute("data-option"));
    if (!opt) return;
    state.answers[q.id] = { choice: opt.id, correct: !!opt.correct };
    if (window.OpenMindReview) {
      window.OpenMindReview.recordAnswer({
        lessonId: data.id,
        skill: skill,
        label: label(),
        href: lessonUrl(),
        correct: !!opt.correct,
        advance: false
      });
    }
    if (window.OpenMindClass) {
      window.OpenMindClass.recordReview({
        lessonId: data.id,
        lessonTitle: data.shortTitle || data.title,
        skill: skill,
        label: label(),
        href: lessonUrl(),
        correct: !!opt.correct,
        advance: false
      });
    }
    renderQuestion();
    var feedback = document.getElementById("review-feedback");
    if (feedback) feedback.focus({ preventScroll: false });
  }

  function advance() {
    if (!state.answers[questions[state.index].id]) return;
    if (state.index < questions.length - 1) {
      state.index++;
      renderQuestion();
    } else {
      finish();
    }
  }

  function finish() {
    var correct = 0;
    for (var i = 0; i < questions.length; i++) {
      if (state.answers[questions[i].id] && state.answers[questions[i].id].correct) correct++;
    }
    var done = correct === questions.length;
    if (done && window.OpenMindReview) {
      // One review session moves the skill one step, even when it asks two
      // questions. A wrong answer has already reset the item to tomorrow.
      window.OpenMindReview.recordAnswer({
        lessonId: data.id,
        skill: skill,
        label: label(),
        href: lessonUrl(),
        correct: true,
        advance: true
      });
    }
    if (done && window.OpenMindClass) {
      window.OpenMindClass.recordReview({
        lessonId: data.id,
        lessonTitle: data.shortTitle || data.title,
        skill: skill,
        label: label(),
        href: lessonUrl(),
        correct: true,
        advance: true
      });
    }
    var back = returnTo || "./";
    var html = '<p class="eyebrow">Review finished</p>' +
      '<h2 id="review-result" tabindex="-1">' + correct + " of " + questions.length + "</h2>" +
      '<p>' + (done
        ? "This skill moved on. The next review is on a later day."
        : "This skill will come back tomorrow. Read the repair in the feedback, then try again.") + "</p>" +
      '<p class="small muted">Your lesson place was not changed.</p>' +
      '<div class="actions">' +
      '<a class="btn" href="' + esc(back) + '">Back to lessons</a>' +
      '<a class="btn secondary" href="' + esc(lessonUrl()) + '">Open the lesson</a>' +
      "</div>";
    app.innerHTML = html;
    var heading = document.getElementById("review-result");
    if (heading) heading.focus({ preventScroll: true });
  }

  function showError(message) {
    app.setAttribute("aria-busy", "false");
    app.innerHTML = '<p class="eyebrow">Could not open the review</p>' +
      "<h2>This review is not on this phone yet.</h2>" +
      "<p>" + esc(message) + "</p>" +
      '<div class="actions"><a class="btn" href="./">Back to lessons</a></div>';
  }

  function pickQuestions(lesson) {
    var wanted = [];
    var order = ["independent_practice", "mastery_gate", "check"];
    for (var k = 0; k < order.length; k++) {
      for (var i = 0; i < lesson.steps.length; i++) {
        var step = lesson.steps[i];
        if (step.type !== order[k]) continue;
        for (var j = 0; j < (step.questions || []).length; j++) {
          var q = step.questions[j];
          if (q.skill === skill && q.kind === "choice" && q.options && q.options.length) {
            if (!wanted.some(function (seen) { return seen.id === q.id; })) wanted.push(q);
            if (wanted.length >= 2) return wanted;
          }
        }
      }
    }
    return wanted;
  }

  function load() {
    if (!lessonId || !skill) {
      showError("The review link is missing the lesson or skill.");
      return;
    }
    fetch("./lessons.json").then(function (response) {
      if (!response.ok) throw new Error("The lesson list returned " + response.status + ".");
      return response.json();
    }).then(function (index) {
      for (var i = 0; i < (index.lessons || []).length; i++) {
        if (index.lessons[i].id === lessonId) { entry = index.lessons[i]; break; }
      }
      if (!entry) throw new Error("The lesson is no longer in the list.");
      return fetch(entry.data).then(function (response) {
        if (!response.ok) throw new Error("The lesson returned " + response.status + ".");
        return response.json();
      });
    }).then(function (lesson) {
      data = lesson;
      questions = pickQuestions(lesson);
      if (!questions.length) {
        app.setAttribute("aria-busy", "false");
        app.innerHTML = '<p class="eyebrow">No review question</p>' +
          "<h2>" + esc(label()) + "</h2>" +
          "<p>This skill has no review question in this lesson yet. Open the lesson and use its short repair.</p>" +
          '<div class="actions"><a class="btn" href="' + esc(returnTo) + '">Back to lessons</a>' +
          '<a class="btn secondary" href="' + esc(lessonUrl()) + '">Open the lesson</a></div>';
        return;
      }
      renderQuestion();
    }).catch(function (error) {
      showError(error && error.message ? error.message : "Unknown error.");
    });
  }

  load();
})();
