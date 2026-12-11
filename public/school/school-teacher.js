/* Teacher review is a separate local record. No learner page clears it. */
(function () {
  "use strict";
  var KEY = "openmind:school:teacher:v1";

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      var value = raw ? JSON.parse(raw) : null;
      return value && value.reviews && typeof value.reviews === "object" ? value : { v: 1, reviews: {} };
    } catch (error) {
      return { v: 1, reviews: {} };
    }
  }

  function reviewFor(lessonId) {
    var review = read().reviews[lessonId];
    return review && review.name && review.date ? review : null;
  }

  function mark(input) {
    if (!input || !input.lessonId) return null;
    var name = String(input.name || "").trim().replace(/\s+/g, " ");
    var date = String(input.date || "").trim();
    if (name.length < 2 || name.length > 80) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
    var now = new Date();
    var today = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
    if (date > today) return null;
    var store = read();
    // The first review is the record. A second tab with a stale form must not
    // replace the name or the date; only the first save is accepted.
    if (store.reviews[input.lessonId]) return { locked: true, review: store.reviews[input.lessonId] };
    var review = {
      lessonId: input.lessonId,
      name: name,
      date: date,
      at: Date.now(),
      version: String(input.version || "")
    };
    store.reviews[input.lessonId] = review;
    try { window.localStorage.setItem(KEY, JSON.stringify(store)); } catch (error) { return null; }
    return review;
  }

  function displayDate(date) {
    try {
      return new Date(date + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
    } catch (error) {
      return date;
    }
  }

  function statusLine(lessonId) {
    var review = reviewFor(lessonId);
    return review ? "Reviewed by " + review.name + " on " + displayDate(review.date) : "Unreviewed: not checked by a person.";
  }

  window.OpenMindTeacher = {
    key: KEY,
    read: read,
    reviewFor: reviewFor,
    mark: mark,
    statusLine: statusLine,
    displayDate: displayDate
  };
})();
