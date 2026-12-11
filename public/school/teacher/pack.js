/* THE TEACHER PACK.

   One A4 page a teacher can photocopy: the lesson outline, the answers, and a
   sheet for the pre test and post test marks. It reads the lesson file itself,
   so the answers are computed from the same data the learner's page marks —
   not retyped here.

   The option order matters. The lesson shows the four options in a rotated
   order seeded by the question id, so "the answer is B" is only true if this
   page rotates them the same way. `hashString`, `displayOptions` and
   `answerLetter` below are the lesson's own functions, copied exactly; the
   build script and the answer key page are the two places that must agree.

   No account, no network call, no colour. If the lesson file is not on this
   phone yet, the page says so and still prints the mark sheet. */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var wanted = params.get("lesson") || "";
  var sheet = document.getElementById("pack-sheet");
  var hint = document.getElementById("pack-hint");
  var pick = document.getElementById("pack-pick");
  var index = null;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // ── the lesson's own option order ────────────────────────────────────────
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

  function answerLetter(q) {
    if (q.kind !== "choice") return String(q.answer);
    var display = displayOptions(q);
    for (var i = 0; i < display.length; i++) {
      if (display[i].id === q.answer) return letterFor(i);
    }
    return "?";
  }

  function answerText(q) {
    if (q.kind !== "choice") return String(q.answer);
    for (var i = 0; i < q.options.length; i++) if (q.options[i].id === q.answer) return q.options[i].text;
    return "";
  }

  // ── what the teacher does at each step ───────────────────────────────────
  var STEP_ACTION = {
    check: "Ask the questions. A wrong answer sends the learner to the short repair.",
    teach: "Read the idea, then point at the picture and the bars.",
    worked_example: "Show every step and say why each step is allowed.",
    guided_practice: "The first step is given. The learner fills the one blank.",
    independent_practice: "The learner answers alone. Each answer gets its reason.",
    mastery_gate: "No hints. A miss names the skill to review."
  };

  var STEP_LABEL = {
    check: "Check",
    teach: "Teach",
    worked_example: "Worked example",
    guided_practice: "Guided",
    independent_practice: "Practice",
    mastery_gate: "Exit check"
  };

  function stepById(lesson, id) {
    for (var i = 0; i < lesson.steps.length; i++) if (lesson.steps[i].id === id) return lesson.steps[i];
    return null;
  }

  function answerList(questions) {
    var out = [];
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var text = answerText(q);
      out.push((i + 1) + " " + answerLetter(q) + (text && text.length <= 16 ? " " + text : ""));
    }
    return out.join(" · ");
  }

  function outline(lesson) {
    var html = '<ol class="pack-steps">';
    var n = 0;
    for (var i = 0; i < lesson.steps.length; i++) {
      var step = lesson.steps[i];
      if (!STEP_ACTION[step.type]) continue;
      n += 1;
      // CONSECUTIVE TEACHING SCREENS ARE ONE ROW. Six idea titles are a
      // sequence a teacher reads at a glance, and six rows of the same
      // instruction pushed this sheet onto a second A4 page.
      if (step.type === "teach") {
        var titles = [];
        while (i < lesson.steps.length && lesson.steps[i].type === "teach") {
          titles.push(lesson.steps[i].title || lesson.steps[i].id);
          i += 1;
        }
        i -= 1;
        html += '<li><span class="n">' + n + '.</span><span class="t">Teaching <span class="k">(' +
          esc(STEP_LABEL.teach) + ')</span><span class="a">' + esc(STEP_ACTION.teach + " " + titles.join(" · ")) + "</span></span></li>";
        continue;
      }
      var action = STEP_ACTION[step.type];
      if (step.type === "mastery_gate" && lesson.masteryRule) {
        var total = step.questions ? step.questions.length : lesson.masteryRule.questions;
        var need = Math.ceil(total * (step.passMark || 0.8));
        action = need + " of " + total + " correct, no hints. A miss names the skill to review.";
      }
      if (step.type === "independent_practice" && step.questions) {
        action = step.questions.length + " questions. The learner answers alone; each answer gets its reason.";
      }
      html += '<li><span class="n">' + n + '.</span><span class="t">' + esc(step.title || step.id) +
        ' <span class="k">(' + esc(STEP_LABEL[step.type]) + ')</span>' +
        '<span class="a">' + esc(action) + "</span></span></li>";
    }
    return html + "</ol>";
  }

  /* THIRTY ROWS, IN TWO BLOCKS OF FIFTEEN.
     One 30-row table is 147mm tall and pushed the longer lesson onto a second
     A4 page — measured, not guessed. Two blocks side by side keep the same 30
     rows at a height a teacher can write in, and the whole pack stays one
     sheet. The row numbers run 1–15 then 16–30, so a teacher reads down one
     block and then the next. */
  function recordTable(from, to) {
    var rows = "";
    for (var i = from; i <= to; i++) {
      rows += "<tr><td>" + i + "</td><td></td><td></td><td></td><td></td><td></td></tr>";
    }
    return '<table class="pack-table"><thead><tr>' +
      '<th class="c-no">No.</th><th class="c-name">Learner</th>' +
      '<th class="c-mark">Pre /10</th><th class="c-mark">Post /10</th>' +
      '<th class="c-change">Change</th><th class="c-note">Note</th>' +
      "</tr></thead><tbody>" + rows + "</tbody></table>";
  }

  function recordSheet() {
    return '<section class="pack-record"><h2>Pre test and post test marks</h2>' +
      '<p class="how">Write the learner\u2019s name or number in the second column. Each test is 10 marks: write the mark out of 10. ' +
      "Change = post test minus pre test. Leave a row blank if the learner did not sit both tests.</p>" +
      '<div class="pack-record-tables">' + recordTable(1, 15) + recordTable(16, 30) + "</div></section>";
  }

  function foot(lesson) {
    return '<p class="pack-foot">Local only. No account, no network, no tracking. ' +
      "One A4 page, black and white. Version " + esc(lesson.version || "1.0.0") + ". " +
      "Unreviewed content: a teacher should check the wording and the answers before a learner uses it.</p>";
  }

  function render(lesson) {
    var practice = stepById(lesson, "practice");
    var guided = stepById(lesson, "guided-one-step");
    var gate = stepById(lesson, "mastery");
    var print = lesson.print || {};
    var status = lesson.status === "unreviewed"
      ? "Unreviewed: not checked by a person. Check the wording and the answers before a learner uses it."
      : "Status: " + (lesson.status || "unreviewed") + ".";

    var html = '<header class="pack-head"><h1>' + esc(lesson.title) + "</h1>" +
      '<p class="pack-meta">' + esc((lesson.subject || "Lesson").charAt(0).toUpperCase() + (lesson.subject || "lesson").slice(1)) +
      (lesson.timeMinutes ? " · " + esc(lesson.timeMinutes) + " minutes" : "") +
      " · " + esc(lesson.id) + "</p>" +
      '<p class="pack-meta"><b>By the end, the learner can:</b> ' + esc(lesson.objective || "") + "</p>" +
      '<p class="pack-status">' + esc(status) + "</p></header>";

    html += '<div class="pack-body"><div>';
    html += '<section class="pack-block"><h2>Lesson outline</h2>' + outline(lesson) + "</section>";
    if (Array.isArray(print.teach) && print.teach.length) {
      html += '<section class="pack-block"><h2>Key teaching points</h2><ul class="pack-list">';
      for (var t = 0; t < print.teach.length; t++) html += "<li>" + esc(print.teach[t]) + "</li>";
      html += "</ul></section>";
    }
    html += "</div><div>";
    if (Array.isArray(print.worked) && print.worked.length) {
      html += '<section class="pack-block"><h2>Worked example</h2><ul class="pack-list">';
      for (var w = 0; w < print.worked.length; w++) html += "<li>" + esc(print.worked[w]) + "</li>";
      html += "</ul></section>";
    }
    html += '<section class="pack-block pack-answers"><h2>Answers</h2><dl>';
    if (practice && practice.questions) {
      html += "<dt>Your turn (" + practice.questions.length + ")</dt><dd class=\"ans\">" + esc(answerList(practice.questions)) + "</dd>";
    }
    if (guided) {
      html += "<dt>Guided step</dt><dd class=\"ans\">" + esc(guided.answer) + "</dd>";
    }
    if (gate && gate.questions) {
      html += "<dt>Exit check (" + gate.questions.length + ")</dt><dd class=\"ans\">" + esc(answerList(gate.questions)) + "</dd>";
    }
    html += "</dl></section>";
    if (print.check) {
      html += '<section class="pack-block"><h2>Before the lesson</h2><p class="pack-list" style="font-size:6.6pt">' + esc(print.check) + "</p></section>";
    }
    html += "</div></div>";
    html += recordSheet();
    html += foot(lesson);

    sheet.innerHTML = html;
    sheet.setAttribute("aria-busy", "false");
    sheet.setAttribute("data-ready", "1");
    sheet.setAttribute("data-lesson", lesson.id);
    document.title = "Teacher pack · " + (lesson.shortTitle || lesson.title);
  }

  function renderMissing(entry) {
    var title = entry ? entry.title : "Lesson";
    sheet.innerHTML = '<header class="pack-head"><h1>' + esc(title) + "</h1>" +
      '<p class="pack-meta">Teacher pack · one A4 page</p>' +
      '<p class="pack-status">The lesson file is not on this phone yet. Open the lesson once while online, then print this pack again.</p></header>' +
      recordSheet() +
      '<p class="pack-foot">Local only. No account, no network, no tracking. One A4 page, black and white.</p>';
    sheet.setAttribute("aria-busy", "false");
    sheet.setAttribute("data-ready", "1");
    if (hint) hint.textContent = "The lesson file could not be read. The mark sheet still prints.";
  }

  function lessonLinks(lessons, current) {
    if (!pick || !lessons.length) return;
    var html = "<span>Pack:</span>";
    for (var i = 0; i < lessons.length; i++) {
      var item = lessons[i];
      var on = item.id === current;
      html += '<a href="./pack.html?lesson=' + encodeURIComponent(item.id) + '"' + (on ? ' aria-current="page"' : "") + ">" +
        esc(item.shortTitle || item.title) + "</a>";
    }
    pick.innerHTML = html;
  }

  function readJson(url) {
    return fetch(url, { cache: "no-cache" }).then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    });
  }

  function start() {
    readJson("../lessons.json").then(function (data) {
      index = data;
      var lessons = Array.isArray(data.lessons) ? data.lessons : [];
      var entry = null;
      for (var i = 0; i < lessons.length; i++) {
        if (lessons[i].id === wanted || lessons[i].data === wanted || lessons[i].href === wanted) entry = lessons[i];
      }
      if (!entry) entry = lessons[0];
      if (!entry) throw new Error("no lessons");
      lessonLinks(lessons, entry.id);
      return readJson("../" + entry.data).then(function (lesson) {
        render(lesson);
      }).catch(function () {
        renderMissing(entry);
      });
    }).catch(function () {
      renderMissing(null);
    });
  }

  var button = document.getElementById("print-pack");
  if (button) button.addEventListener("click", function () { window.print(); });

  start();
})();
