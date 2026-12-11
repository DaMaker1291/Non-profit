/* One short pre/post test page. It never shows a correct answer. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(window.location.search);
  var lessonId = params.get("lesson") || "fractions-foundation";
  var phase = params.get("phase") === "post" ? "post" : "pre";
  var test = window.OpenMindTests && window.OpenMindTests.lessons
    ? window.OpenMindTests.lessons[lessonId] : null;
  var learner = window.OpenMindClass && typeof window.OpenMindClass.current === "function"
    ? window.OpenMindClass.current() : null;
  var hasClass = window.OpenMindClass && typeof window.OpenMindClass.learners === "function"
    ? window.OpenMindClass.learners().length > 0 : false;
  var learnerId = learner ? learner.id : "";
  var learnerName = learner ? learner.name : "";
  var noClassAtLoad = !learner && !hasClass;
  var boundId = learner ? learnerId : (noClassAtLoad ? "phone" : "");
  var draftKey = "openmind:school:test-draft:v1:" + lessonId + ":" + phase + ":" + (boundId || "none");

  function esc(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function math(value) {
    return esc(value).replace(/(\d+)\/(\d+)/g, function (_, top, bottom) {
      return '<span class="frac" role="math" aria-label="' + top + " over " + bottom + '">' +
        "<span>" + top + "</span><span>" + bottom + "</span></span>";
    });
  }
  function when(ts) {
    try { return new Date(ts).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }); }
    catch (error) { return "saved"; }
  }
  function setNote(text, stateName) {
    var note = $("test-note");
    if (!note) return;
    note.textContent = text;
    note.setAttribute("data-state", stateName || "");
    note.hidden = !text;
  }
  function lessonLink(label, primary) {
    return '<a class="btn' + (primary ? "" : " secondary") + '" href="' + esc(test.href) + '">' + esc(label) + "</a>";
  }
  function reportLink() {
    return '<a class="btn secondary" href="./report.html?lesson=' + encodeURIComponent(lessonId) + '">Open learning gain report</a>';
  }
  function saved(result) {
    clearDraft();
    var body = $("test-body");
    body.innerHTML = '<div class="card evidence-saved" id="test-saved">' +
      '<p class="eyebrow">Saved on this phone</p>' +
      "<h2>" + (phase === "pre" ? "Pre test saved" : "Post test saved") + "</h2>" +
      "<p>Your answers are saved. Correct answers are not shown. The score and the gain stay on this phone.</p>" +
      (result && result.at ? '<p class="small muted">Saved ' + esc(when(result.at)) + ".</p>" : "") +
      '<div class="actions">' + lessonLink("Back to the lesson", true) + reportLink() + "</div></div>";
    setNote("", "");
    var heading = $("test-saved");
    if (heading) heading.setAttribute("tabindex", "-1");
    if (heading) { try { heading.focus(); } catch (error) { /* old browser */ } }
  }
  function blocked(title, text, action) {
    clearDraft();
    $("test-body").innerHTML = '<div class="card evidence-blocked" id="test-blocked">' +
      '<p class="eyebrow">Not open</p><h2>' + esc(title) + "</h2><p>" + text + "</p>" +
      '<div class="actions">' + (action || lessonLink("Back to the lesson")) + "</div></div>";
    var block = $("test-blocked");
    if (block) block.setAttribute("tabindex", "-1");
    if (block) { try { block.focus(); } catch (error) { /* old browser */ } }
  }
  function pickChoice(button) {
    var q = button.getAttribute("data-test-choice");
    var input = $("answer-" + q);
    if (!input) return;
    input.value = button.getAttribute("data-value") || "";
    input.removeAttribute("aria-invalid");
    syncChoices(input);
    setNote("", "");
    saveDraft();
  }
  function readDraft() {
    try {
      var raw = window.localStorage.getItem(draftKey);
      var value = raw ? JSON.parse(raw) : null;
      return value && value.answers && typeof value.answers === "object" ? value : null;
    } catch (error) { return null; }
  }
  function saveDraft() {
    var inputs = Array.prototype.slice.call(document.querySelectorAll("#evidence-form [data-q]"));
    if (!inputs.length) return;
    var answers = {};
    var any = false;
    for (var i = 0; i < inputs.length; i++) {
      answers[inputs[i].getAttribute("data-q")] = String(inputs[i].value || "");
      if (inputs[i].value) any = true;
    }
    try {
      if (any) window.localStorage.setItem(draftKey, JSON.stringify({ v: 1, answers: answers, at: Date.now() }));
      else window.localStorage.removeItem(draftKey);
    } catch (error) { /* storage can be full; the form still works */ }
  }
  function clearDraft() {
    try { window.localStorage.removeItem(draftKey); } catch (error) { /* best effort */ }
  }
  function restoreDraft() {
    var draft = readDraft();
    if (!draft) return false;
    var inputs = Array.prototype.slice.call(document.querySelectorAll("#evidence-form [data-q]"));
    var any = false;
    for (var i = 0; i < inputs.length; i++) {
      var value = draft.answers[inputs[i].getAttribute("data-q")];
      if (typeof value !== "string") continue;
      inputs[i].value = value;
      syncChoices(inputs[i]);
      if (value) any = true;
    }
    if (any) setNote("Your earlier answers on this phone were put back.", "");
    return any;
  }
  function syncChoices(input) {
    var item = input.closest ? input.closest(".evidence-item") : null;
    if (!item) return;
    var buttons = item.querySelectorAll("[data-test-choice]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-value") === input.value ? "true" : "false");
    }
  }
  function renderForm() {
    var body = $("test-body");
    var marking = window.OpenMindTests && window.OpenMindTests.marking ? window.OpenMindTests.marking : "";
    var optional = phase === "pre"
      ? '<p class="evidence-optional">' + lessonLink("Start learning", true) + '<span>You do not need this test.</span></p>'
      : "";
    var html = optional + '<form id="evidence-form" novalidate>' +
      '<div class="card soft evidence-rule"><p><b>How to answer.</b> ' + esc(marking) + "</p>" +
      '<p class="small muted">Do not use the lesson while you take this test. There are ' + test.items.length + " questions.</p></div>" +
      '<ol class="evidence-list">';
    for (var i = 0; i < test.items.length; i++) {
      var item = test.items[i];
      var promptId = "prompt-" + item.id;
      var helpId = "help-" + item.id;
      var help = phase === "pre" && item.help
        ? '<p class="evidence-help" id="' + esc(helpId) + '">' + math(item.help) + "</p>"
        : "";
      var choices = "";
      if (Array.isArray(item.choices) && item.choices.length) {
        choices = '<div class="evidence-choices" role="group" aria-labelledby="' + esc(promptId) + '"' +
          (help ? ' aria-describedby="' + esc(helpId) + '"' : "") + ">" +
          item.choices.map(function (choice) {
            return '<button type="button" class="evidence-choice" data-test-choice="' + esc(item.id) +
              '" data-value="' + esc(choice) + '" aria-pressed="false">' + math(choice) + "</button>";
          }).join("") + "</div>";
      }
      html += '<li class="evidence-item">' +
        '<div class="evidence-label"><span class="evidence-number">' + (i + 1) + ".</span>" +
        '<span class="evidence-prompt" id="' + esc(promptId) + '">' + math(item.prompt) + "</span></div>" +
        '<span class="evidence-skill">' + esc(item.skill) + "</span>" +
        help + choices +
        '<label class="field evidence-type" for="answer-' + esc(item.id) + '"><span>Or type your answer</span>' +
        '<input class="input evidence-input" id="answer-' + esc(item.id) + '" data-q="' + esc(item.id) + '" type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="Answer for question ' + (i + 1) + '"' +
        (help ? ' aria-describedby="' + esc(helpId) + '"' : "") + ">" +
        "</label></li>";
    }
    html += '</ol><div class="actions"><button type="submit" class="btn" id="submit-test">Save my answers</button>' +
      lessonLink("Leave without saving") + "</div></form>";
    body.innerHTML = html;
    var form = $("evidence-form");
    form.addEventListener("submit", submit);
    form.addEventListener("click", function (event) {
      var button = event.target.closest ? event.target.closest("[data-test-choice]") : null;
      if (!button) return;
      event.preventDefault();
      pickChoice(button);
    });
    form.addEventListener("input", function (event) {
      if (event.target && event.target.matches && event.target.matches("[data-q]")) {
        syncChoices(event.target);
        saveDraft();
      }
    });
    restoreDraft();
  }
  function submit(event) {
    event.preventDefault();
    var inputs = Array.prototype.slice.call(document.querySelectorAll("#evidence-form [data-q]"));
    var answers = [];
    var firstEmpty = null;
    for (var i = 0; i < inputs.length; i++) {
      var value = String(inputs[i].value || "").trim();
      answers.push(value);
      if (!value && !firstEmpty) firstEmpty = inputs[i];
    }
    if (firstEmpty) {
      setNote("Answer all " + test.items.length + " questions before you save.", "error");
      firstEmpty.focus();
      return;
    }
    // The form was opened with no class. If a class was saved in another tab,
    // the result must not silently become the first learner in that class.
    if (noClassAtLoad && window.OpenMindClass && window.OpenMindClass.learners().length) {
      setNote("A class was saved on this phone in another tab. This test was not saved. Open it again for the current learner.", "error");
      return;
    }
    var result = window.OpenMindEvidence.record(phase, lessonId, answers, learner ? learnerId : undefined);
    if (result.ok) {
      if (phase === "pre") setNote("Pre test saved. Start learning when you are ready.", "saved");
      else setNote("Post test saved.", "saved");
      saved(result.result);
      return;
    }
    if (result.reason === "already") {
      setNote("This test is already saved. It cannot be changed.", "error");
      saved(phase === "pre" ? window.OpenMindEvidence.preFor(lessonId) : window.OpenMindEvidence.postFor(lessonId));
    } else if (result.reason === "started") {
      blocked("The lesson has started", "This test is only for before the lesson. You have already started, so this phone will not save it. Your lesson is still open.", lessonLink("Back to the lesson", true));
    } else if (result.reason === "gate") {
      blocked("Pass the exit check first", "The post test is taken after the lesson exit check. It measures what you can do after the lesson.", lessonLink("Back to the lesson", true));
    } else if (result.reason === "learner") {
      setNote("The active learner changed or is no longer in the class. This result was not saved. Open the test again for the current learner.", "error");
    } else if (result.reason === "storage") {
      setNote("This phone could not save the result. Check that storage is available, then try again.", "error");
    } else {
      setNote("The answers were not saved. Check that all questions have an answer.", "error");
    }
  }
  function init() {
    if (!test) {
      $("test-title").textContent = "Test not found";
      $("test-body").innerHTML = '<div class="error-card"><p>This lesson has no pre or post test on this phone.</p><a class="btn secondary" href="../">Back to lessons</a></div>';
      return;
    }
    if (!learner && hasClass) {
      $("test-title").textContent = "Choose a learner first";
      $("test-learner").hidden = true;
      blocked("No learner is active", "This test saves to one learner. Open Teacher tools, select a learner, then return to the lesson.", '<a class="btn" href="../teacher/">Open teacher tools</a>');
      return;
    }
    // NO CLASS IS NOT A LOCKED DOOR. The lesson already keeps one record for
    // the person holding the phone; the test saves to the same place and is
    // labelled on screen, so nobody has to add a class before they can learn.
    $("test-learner").textContent = learner ? "Learner: " + learnerName : "This phone · no class saved";
    $("test-learner").hidden = false;
    $("test-title").textContent = (phase === "pre" ? "Before the lesson: " : "After the lesson: ") + test.title;
    $("test-eyebrow").textContent = phase === "pre" ? "Optional pre test" : "After the exit check";
    $("test-intro").textContent = phase === "pre"
      ? "This test is optional. It uses different numbers from the lesson. Correct answers are not shown."
      : "Do this after you pass the exit check. It uses different numbers from the lesson. Correct answers are not shown.";
    if (phase === "pre") {
      var pre = window.OpenMindEvidence.preFor(lessonId);
      if (pre) { saved(pre); return; }
      if (window.OpenMindEvidence.lessonStarted(lessonId)) {
        blocked("The lesson has started", "This test is only for before the lesson. You have already started, so this phone will not save it. Your lesson is still open.", lessonLink("Back to the lesson", true));
        return;
      }
      renderForm();
      return;
    }
    if (!window.OpenMindEvidence.gatePassed(lessonId)) {
      blocked("Pass the exit check first", "The post test is taken after the lesson exit check. It measures what you can do after the lesson.", lessonLink("Back to the lesson", true));
      return;
    }
    var post = window.OpenMindEvidence.postFor(lessonId);
    if (post) { saved(post); return; }
    if (!window.OpenMindEvidence.preFor(lessonId)) {
      setNote("No pre test is saved. You can still take this test. The report will show your score.", "");
    }
    renderForm();
  }
  window.addEventListener("storage", function (event) {
    if (!window.OpenMindClass || event.key !== window.OpenMindClass.key) return;
    var now = window.OpenMindClass.activeId();
    if (!now && !window.OpenMindClass.learners().length) now = "phone";
    if (now !== boundId) window.location.reload();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
