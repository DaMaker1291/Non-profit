/* The teacher's local learning gain report. It prints one page for a small class. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(window.location.search);
  var selected = params.get("lesson") || "";
  var tests = window.OpenMindTests && window.OpenMindTests.lessons ? window.OpenMindTests.lessons : {};
  var ids = Object.keys(tests);

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function pct(score, total) {
    if (score == null || !total) return "—";
    return Math.round((score / total) * 100);
  }
  function scoreText(result, total) {
    if (!result) return "No result";
    return result.score + " / " + total + " (" + pct(result.score, total) + "%)";
  }
  function gainText(gain, total) {
    if (gain == null) return "—";
    var sign = gain > 0 ? "+" : "";
    return sign + gain + " item" + (Math.abs(gain) === 1 ? "" : "s") + " (" + sign + Math.round((gain / total) * 100) + " points)";
  }
  function meanText(value, total) {
    if (value == null) return "—";
    return (Math.round(value * 10) / 10) + " / " + total + " (" + Math.round((value / total) * 100) + "%)";
  }
  function when(ts) {
    try { return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); }
    catch (error) { return ""; }
  }
  function lessonOptions() {
    var select = $("report-lesson");
    if (!select) return;
    select.innerHTML = ids.map(function (id) {
      var lesson = tests[id];
      return '<option value="' + esc(id) + '"' + (id === selected ? " selected" : "") + ">" + esc(lesson.title) + "</option>";
    }).join("");
    select.addEventListener("change", function () {
      selected = select.value;
      var url = new URL(window.location.href);
      url.searchParams.set("lesson", selected);
      window.history.replaceState({}, "", url.href);
      render();
    });
  }
  function okay(label, count) {
    return '<div class="report-stat"><b>' + esc(label) + "</b><span>" + esc(count) + "</span></div>";
  }
  function renderEmpty() {
    $("gain-report").innerHTML = '<div class="card soft report-empty"><p class="eyebrow">No class saved</p>' +
      "<h2>Save a class first</h2><p>The report reads the class roster and the local test results. It does not use a server.</p>" +
      '<div class="actions"><a class="btn" href="../teacher/">Open teacher tools</a></div></div>';
  }
  function render() {
    var test = tests[selected] || tests[ids[0]];
    if (!test) {
      $("gain-report").innerHTML = '<div class="error-card"><p>The test file is missing.</p></div>';
      return;
    }
    selected = test.id;
    var report = window.OpenMindEvidence.report(selected);
    if (!report || !report.rows.length) { renderEmpty(); return; }
    var s = report.summary;
    var aboveCount = report.rows.filter(function (row) { return row.above === true; }).length;
    var insideCount = report.rows.filter(function (row) { return row.above === false; }).length;
    var html = '<header class="report-head"><p class="eyebrow">Local learning gain report</p><h1>' + esc(test.title) + "</h1>" +
      "<p><b>" + test.items.length + " items.</b> One item is about " + Math.round(100 / test.items.length) + " points. " +
      "Printed " + esc(when(Date.now())) + ". All data stays on this phone.</p></header>" +
      '<section class="report-summary" aria-label="Class summary">' +
      okay("Learners", String(s.learners)) +
      okay("Mean pre", meanText(s.meanPre, test.items.length) + " · n=" + s.withPre) +
      okay("Mean post", meanText(s.meanPost, test.items.length) + " · n=" + s.withPost) +
      okay("Mean gain", (s.meanGain == null ? "—" : gainText(s.meanGain, test.items.length)) + " · n=" + s.paired) +
      okay("Gained", String(s.gained) + " · of " + s.paired + " with both tests") +
      okay("Did not gain", String(s.didNot) + " · of " + s.paired + " with both tests") +
      okay("No post test", String(s.noPost) + " · of " + s.withPre + " with a pre test") +
      okay("No pre test", String(s.noPre) + " · of " + s.learners + " learners") +
      "</section>" +
      '<table class="report-table"><thead><tr><th>Learner</th><th>Pre</th><th>Post</th><th>Gain</th><th>Above the 2-item rule?</th></tr></thead><tbody>';
    for (var i = 0; i < report.rows.length; i++) {
      var row = report.rows[i];
      var above = row.above === true ? '<span class="above">Above the rule</span>'
        : row.above === false ? '<span class="inside">Below the rule</span>'
        : '<span class="missing">No gain to compare</span>';
      html += '<tr data-learner="' + esc(row.id) + '">' +
        '<td data-label="Learner"><b>' + esc(row.name) + "</b></td>" +
        '<td data-label="Pre" class="num">' + esc(scoreText(row.pre, test.items.length)) + "</td>" +
        '<td data-label="Post" class="num">' + esc(scoreText(row.post, test.items.length)) + "</td>" +
        '<td data-label="Gain" class="num">' + esc(gainText(row.gain, test.items.length)) + "</td>" +
        '<td data-label="Above the 2-item rule?">' + above + "</td></tr>";
    }
    html += "</tbody></table>" +
      '<section class="report-limits" aria-labelledby="limits-title"><h2 id="limits-title">What this report does not prove</h2>' +
      "<p><b>The 2-item rule.</b> " + esc(test.error.text) + " " +
      "This report marks " + aboveCount + " learner" + (aboveCount === 1 ? "" : "s") + " above the rule and " +
      insideCount + " below it, out of " + s.paired + " with both tests.</p>" +
      "<p>This is not a controlled study. There is no control group. It is one class. The test is new and no independent person has checked it. " +
      "A gain may come from the teacher, from practice on the same questions, or from the test itself. Do not use one number as proof that the lesson caused the gain.</p>" +
      "<p>Every mean above names the count it came from. A mean with a small count is weak evidence. A learner with no post test is not a zero; the report shows “No result”.</p>" +
      "</section>";
    $("gain-report").innerHTML = html;
  }
  function init() {
    if (!selected || !tests[selected]) selected = ids[0] || "";
    lessonOptions();
    var print = $("print-report");
    if (print) print.addEventListener("click", function () { window.print(); });
    render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
