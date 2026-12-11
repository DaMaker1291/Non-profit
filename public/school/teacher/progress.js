/* Printable class progress sheet from local records only. */
(function () {
  "use strict";
  var data = window.OpenMindTeacherData;
  var params = new URLSearchParams(window.location.search);
  var rawGroup = params.get("group");
  var all = rawGroup === null;
  var group = all ? 0 : Number(rawGroup);
  if (!Number.isFinite(group) || group < 0) all = true;
  var GROUP_ROWS = 20;
  var FIRST_PAGE_ROWS = 28;
  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function render() {
    var host = document.getElementById("progress-sheet");
    if (!host || !window.OpenMindClass) return;
    var learners = window.OpenMindClass.learners();
    var chosen = all ? learners : learners.slice(group * GROUP_ROWS, group * GROUP_ROWS + GROUP_ROWS);
    var rows = window.OpenMindClass.summary(chosen.map(function (item) { return item.id; }));
    var split = all && rows.length > 30 ? FIRST_PAGE_ROWS : rows.length;
    var pages = [rows.slice(0, split)];
    if (rows.length > split) pages.push(rows.slice(split));
    if (!pages.length) pages.push([]);
    var total = pages.length;
    var firstIndex = all ? 0 : group * GROUP_ROWS;
    var firstNumbers = [];
    var nextNumber = firstIndex + 1;
    for (var p = 0; p < pages.length; p++) {
      firstNumbers.push(nextNumber);
      nextNumber += pages[p].length;
    }
    var reviews = (data.lessons || []).map(function (lesson) {
      return lesson.shortTitle + ": " + (window.OpenMindTeacher ? window.OpenMindTeacher.statusLine(lesson.id) : "unreviewed");
    }).join(" · ");
    var due = rows.reduce(function (n, row) { return n + row.due; }, 0);
    var date = new Date().toLocaleDateString();
    host.innerHTML = pages.map(function (pageRows, pageIndex) {
      var first = firstNumbers[pageIndex];
      var last = first + pageRows.length - 1;
      var range = pageRows.length ? first + "–" + last : "0";
      var continued = pageIndex > 0;
      var head = '<div class="progress-head' + (continued ? " progress-head-continued" : "") + '">' +
        "<h1>Class progress" + (continued ? " (continued)" : "") + "</h1>" +
        "<p>" + (all ? "All " + rows.length + " learners · showing " + range : "Learners " + range) +
        " · " + due + " review items due · " + date + "</p>" +
        (continued ? "" : "<p>" + esc(reviews) + "</p>" +
          '<p class="signatures"><span>Teacher: ____________________</span><span>Head of department: ____________________</span></p>') +
        '<p class="progress-page-no">Page ' + (pageIndex + 1) + " of " + total + "</p></div>";
      var table = '<table class="teacher-table"><thead><tr><th>#</th><th>Learner</th><th>Place in course</th><th>Skills mastered</th><th>Due today</th></tr></thead><tbody>' +
        pageRows.map(function (row, index) {
          var number = first + index;
          return '<tr data-learner="' + esc(row.id) + '" data-due="' + row.due + '"><td data-label="#">' + number + '</td><td data-label="Learner">' + esc(row.name) + '</td><td data-label="Place">' +
            esc(row.place) + '</td><td data-label="Skills mastered">' + esc(row.mastered.length ? row.mastered.join(", ") : "None yet") + '</td><td data-label="Due today">' + row.due + '</td></tr>';
        }).join("") + "</tbody></table>";
      var note = pageIndex === total - 1
        ? '<p class="progress-note">This sheet uses only the records saved on this phone. It is not a learning-gain claim.</p>'
        : "";
      return '<section class="progress-page" aria-label="Page ' + (pageIndex + 1) + " of " + total + '">' + head + table + note + "</section>";
    }).join("");
    document.title = "Class progress · OpenMind School";
  }
  render();
  var button = document.getElementById("print-progress");
  if (button) button.addEventListener("click", function () { window.print(); });
})();
