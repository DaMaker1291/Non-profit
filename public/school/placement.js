/* Placement check: a few entry questions choose a starting lesson. */
(function () {
  "use strict";

  var PLACEMENT_KEY = "openmind:school:placement:v1";

  function placementKey() {
    var id = window.OpenMindClass && typeof window.OpenMindClass.activeId === "function"
      ? window.OpenMindClass.activeId()
      : "";
    return id ? PLACEMENT_KEY + ":learner:" + id : PLACEMENT_KEY;
  }
  var DATA = "lessons.json";
  var app = document.getElementById("placement-app");
  var lessons = [];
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

  function letterFor(index) {
    return String.fromCharCode(65 + index);
  }

  function questionById(data, id) {
    for (var i = 0; i < data.steps.length; i++) {
      var qs = data.steps[i].questions || [];
      for (var j = 0; j < qs.length; j++) {
        if (qs[j].id === id) return qs[j];
      }
    }
    return null;
  }

  function placementQuestions(data) {
    var graph = data.graph || {};
    var placement = graph.placement || {};
    var ids = Array.isArray(placement.questionIds) ? placement.questionIds : [];
    var found = [];
    var i;
    for (i = 0; i < ids.length; i++) {
      var q = questionById(data, ids[i]);
      if (q) found.push(q);
    }
    if (!found.length) {
      for (i = 0; i < data.steps.length; i++) {
        if (data.steps[i].type === "check" && Array.isArray(data.steps[i].questions)) {
          found = data.steps[i].questions.slice(0, 2);
          break;
        }
      }
    }
    return found;
  }

  function passMarkFor(data) {
    var p = data.graph && data.graph.placement;
    var mark = p && typeof p.passMark === "number" ? p.passMark : 0;
    return Math.max(1, mark);
  }

  function totalScore() {
    var n = 0;
    for (var i = 0; i < questions.length; i++) {
      if (state.answers[questions[i].q.id] === questions[i].q.answer) n++;
    }
    return n;
  }

  function secureSkills() {
    var secure = {};
    for (var i = 0; i < questions.length; i++) {
      if (state.answers[questions[i].q.id] === questions[i].q.answer) {
        secure[questions[i].q.skill] = true;
      }
    }
    return secure;
  }

  function eligible(result, secure) {
    if (!result.passed) return false;
    var requires = result.data.graph && Array.isArray(result.data.graph.requires)
      ? result.data.graph.requires
      : [];
    for (var i = 0; i < requires.length; i++) {
      if (!secure[requires[i].skill]) return false;
    }
    return true;
  }

  function renderQuestion() {
    var item = questions[state.index];
    var chosen = state.answers[item.q.id] || "";
    var options = displayOptions(item.q).map(function (opt, index) {
      var selected = opt.id === chosen;
      return '<button type="button" class="option' + (selected ? " is-selected" : "") + '" data-option="' + esc(opt.id) + '" aria-pressed="' + (selected ? "true" : "false") + '">' +
        '<span class="option-letter">' + letterFor(index) + "</span>" +
        '<span class="option-text">' + math(opt.text) + "</span>" +
        "</button>";
    }).join("");

    app.setAttribute("aria-busy", "false");
    app.innerHTML =
      '<div class="lesson-meta"><span>Question ' + (state.index + 1) + " of " + questions.length + "</span><span>" + esc(item.data.shortTitle || "Entry check") + "</span></div>" +
      '<p class="eyebrow">Entry check</p>' +
      '<h2 id="placement-question" tabindex="-1">' + math(item.q.prompt) + "</h2>" +
      '<div class="options" role="group" aria-labelledby="placement-question">' + options + "</div>" +
      '<div class="actions"><button type="button" class="btn" id="placement-next"' + (chosen ? "" : " disabled") + ">" +
      (state.index === questions.length - 1 ? "See my start" : "Next question") +
      "</button></div>" +
      '<p class="small muted">Your answer is not shown as right or wrong here. The next screen shows the rule and your start.</p>';

    var buttons = app.querySelectorAll("[data-option]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", choose);
    }
    var next = document.getElementById("placement-next");
    if (next) next.addEventListener("click", advance);
    var heading = document.getElementById("placement-question");
    if (heading) heading.focus({ preventScroll: true });
  }

  function choose(event) {
    var id = event.currentTarget.getAttribute("data-option");
    state.answers[questions[state.index].q.id] = id;
    renderQuestion();
  }

  function advance() {
    var item = questions[state.index];
    if (!state.answers[item.q.id]) return;
    if (state.index < questions.length - 1) {
      state.index++;
      renderQuestion();
    } else {
      finish();
    }
  }

  function finish() {
    var results = lessons.map(function (entry) {
      var score = 0;
      for (var i = 0; i < entry.questions.length; i++) {
        if (state.answers[entry.questions[i].id] === entry.questions[i].answer) score++;
      }
      return {
        entry: entry.entry,
        data: entry.data,
        title: entry.data.title,
        shortTitle: entry.data.shortTitle || entry.data.title,
        score: score,
        total: entry.questions.length,
        passMark: passMarkFor(entry.data),
        passed: score >= passMarkFor(entry.data)
      };
    });

    var secure = secureSkills();
    var placedIndex = -1;
    for (var i = results.length - 1; i >= 0; i--) {
      if (eligible(results[i], secure)) {
        placedIndex = i;
        break;
      }
    }
    if (placedIndex < 0) placedIndex = 0;

    var placed = results[placedIndex];
    var highest = results[results.length - 1];
    var lowest = results[0];
    var rule;
    var beginning = "Rule: start at the highest lesson whose entry check you pass and whose earlier skills you have shown. ";

    if (placedIndex === results.length - 1) {
      rule = beginning + "You passed the entry check for " + placed.title + " and showed the skill it needs first, so you start there.";
      if (results.length > 1) {
        rule += " You did not start at " + lowest.title + " because you already showed the skill " + placed.shortTitle + " needs first.";
      }
    } else if (placed.passed) {
      rule = beginning + "You passed the entry check for " + placed.title + ", but not for " + highest.title + ", so you start at " + placed.title + ".";
    } else {
      rule = beginning + "You did not pass the entry check for " + highest.title + ", so you start at " + placed.title + ", the first lesson. Its first check will repair what is missing.";
    }

    var scoreHtml = results.map(function (result) {
      return "<li><span>" + esc(result.title) + "</span><span>" + result.score + " of " + result.total + (result.passed ? " · passed" : "") + "</span></li>";
    }).join("");

    var saved = {
      v: 1,
      lessonId: placed.entry.id,
      at: Date.now(),
      score: totalScore(),
      total: questions.length,
      rule: rule,
      results: results.map(function (result) {
        return { lessonId: result.entry.id, score: result.score, total: result.total, passed: result.passed };
      })
    };
    try {
      window.localStorage.setItem(placementKey(), JSON.stringify(saved));
    } catch (error) {
      /* The result screen still works without storage. */
    }

    app.innerHTML =
      '<p class="eyebrow">Your start</p>' +
      '<h2 id="placement-result" tabindex="-1">' + esc(placed.title) + "</h2>" +
      '<p class="score-line">' + totalScore() + " of " + questions.length + " entry questions correct.</p>" +
      '<ul class="placement-scores">' + scoreHtml + "</ul>" +
      '<p class="placement-rule">' + esc(rule) + "</p>" +
      '<p class="small muted">This is a starting point, not a mark. The lesson still has its own exit check.</p>' +
      '<div class="actions">' +
      '<a class="btn" href="' + esc(placed.entry.href) + '">Start ' + esc(placed.shortTitle) + "</a>" +
      '<button type="button" class="btn secondary" id="placement-again">Check again</button>' +
      '<a class="btn secondary" href="./">Back to lessons</a>' +
      "</div>";

    document.getElementById("placement-again").addEventListener("click", restart);
    document.getElementById("placement-result").focus({ preventScroll: true });
  }

  function restart() {
    state = { index: 0, answers: {} };
    renderQuestion();
  }

  function showError(message) {
    app.setAttribute("aria-busy", "false");
    app.innerHTML =
      '<p class="eyebrow">Could not load</p>' +
      "<h2>The entry questions are not on this phone yet.</h2>" +
      "<p>" + esc(message) + "</p>" +
      '<p>Open the school once with a signal, then try again.</p>' +
      '<div class="actions"><a class="btn" href="./">Back to lessons</a></div>';
  }

  function load() {
    var indexPromise = window.OpenMindSchoolIndex
      ? Promise.resolve(window.OpenMindSchoolIndex)
      : fetch(DATA, { cache: "no-cache" }).then(function (response) {
        if (!response.ok) throw new Error("The lesson list returned " + response.status + ".");
        return response.json();
      });
    indexPromise
      .then(function (index) {
        if (!index || !Array.isArray(index.lessons) || !index.lessons.length) {
          throw new Error("The lesson list is empty.");
        }
        return Promise.all(index.lessons.map(function (entry) {
          var dataPromise = window.OpenMindLessonData && window.OpenMindLessonData[entry.data]
            ? Promise.resolve(window.OpenMindLessonData[entry.data])
            : fetch(entry.data, { cache: "no-cache" }).then(function (response) {
              if (!response.ok) throw new Error(entry.title + " returned " + response.status + ".");
              return response.json();
            });
          return dataPromise
            .then(function (data) {
              return { entry: entry, data: data, questions: placementQuestions(data) };
            });
        }));
      })
      .then(function (loaded) {
        lessons = loaded.filter(function (entry) { return entry.questions.length > 0; });
        if (!lessons.length) throw new Error("No lesson has entry questions.");
        questions = [];
        for (var i = 0; i < lessons.length; i++) {
          for (var j = 0; j < lessons[i].questions.length; j++) {
            questions.push({ data: lessons[i].data, q: lessons[i].questions[j] });
          }
        }
        renderQuestion();
      })
      .catch(function (error) {
        showError(error && error.message ? error.message : "Unknown error.");
      });
  }

  load();
})();
