/* Printable answer key. Reads the generated teacher data, so file:// works. */
(function () {
  "use strict";
  var data = window.OpenMindTeacherData;
  var params = new URLSearchParams(window.location.search);
  var wanted = params.get("lesson") || "";
  var lesson = null;
  for (var i = 0; i < (data.lessons || []).length; i++) {
    if (data.lessons[i].id === wanted || data.lessons[i].dataPath === wanted) lesson = data.lessons[i];
  }
  if (!lesson) lesson = data.lessons[0];
  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function render() {
    var host = document.getElementById("answer-sheet");
    if (!host || !lesson) return;
    var review = window.OpenMindTeacher ? window.OpenMindTeacher.reviewFor(lesson.id) : null;
    var status = window.OpenMindTeacher ? window.OpenMindTeacher.statusLine(lesson.id) : "Unreviewed: not checked by a person.";
    var sections = [];
    var current = "";
    for (var i = 0; i < lesson.answerKey.length; i++) {
      var q = lesson.answerKey[i];
      if (q.section !== current) {
        if (current) sections.push("</div>");
        current = q.section;
        sections.push('<div class="answer-section"><h2>' + esc(current) + '</h2>');
      }
      sections.push('<article class="key-q" data-q="' + esc(q.id) + '">' +
        '<p><b>' + q.number + '.</b> ' + esc(q.prompt) + '</p>' +
        '<p class="key-line">Answer: ' + esc(q.answer) + '</p>' +
        '<p class="wrong-line">' + (q.wrong.length ? "Wrong: " + q.wrong.map(function (w) { return esc(w.text) + " → " + esc(w.misconception); }).join("; ") : "No wrong options.") + '</p>' +
        '<p class="skill">' + esc(q.skillLabel) + '</p></article>');
    }
    if (current) sections.push("</div>");
    host.innerHTML = '<div class="answer-head"><h1>' + esc(lesson.title) + '</h1>' +
      '<p>Teacher answer key · one A4 page · ' + esc(lesson.answerKey.length) + ' questions</p>' +
      '<p>' + esc(status) + '</p></div>' +
      '<div class="answer-sections">' + sections.join("") + '</div>' +
      (lesson.guided ? '<div class="key-guided"><b>Guided step:</b> ' + esc(lesson.guided.prompt) +
        ' <b>Answer:</b> ' + esc(lesson.guided.answer) + '</div>' : '') +
      '<p class="progress-note">Print black and white. No account, no network. ' +
      (review ? "Review version " + esc(review.version || lesson.version) + "." : "Unreviewed content. Check it before use.") + '</p>';
    document.title = "Answer key · " + lesson.shortTitle;
  }
  render();
  var button = document.getElementById("print-answer");
  if (button) button.addEventListener("click", function () { window.print(); });
})();
