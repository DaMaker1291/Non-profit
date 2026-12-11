/* ─────────────────────────────────────────────────────────────────────────────
   READING TOOLS, FOR A LEARNER WHO FINDS THE PAGE HARD.

   Four controls, all local:
     · Smaller/Bigger text — three steps, saved on this phone;
     · Easy reading — wider letters and lines, and a shorter line length;
     · One idea at a time — the lesson teaches steps, not a wall of text;
     · Read aloud — the browser's own speech, with a spoken fallback if it is
       missing or does not start. A button that does nothing is not a fallback.

   Nothing here is downloaded. The preference is one localStorage record, read
   before the first paint by an inline script on each lesson page, so the text
   does not jump from small to large when this file loads.

   The module owns no lesson state. It announces a change with a DOM event; the
   lesson renderer re-reads the preference and redraws its own screen.
   ───────────────────────────────────────────────────────────────────────────── */
(function () {
  "use strict";

  var KEY = "openmind:school:reader:v1";
  var SIZES = ["normal", "bigger", "biggest"];
  var prefs = { size: 0, easy: false, oneIdea: false };
  var speech = window.speechSynthesis || null;
  var Utterance = window.SpeechSynthesisUtterance || null;
  var supported = !!(speech && Utterance);
  var mount = null;
  var statusEl = null;
  var readBtn = null;
  var speaking = false;
  var started = false;
  var ended = false;
  var startTimer = null;

  function T(key, fallback) {
    return window.OpenMindI18n ? window.OpenMindI18n.t(key, fallback) : fallback;
  }

  function readPrefs() {
    try {
      var saved = JSON.parse(window.localStorage.getItem(KEY) || "null");
      if (saved && typeof saved === "object") {
        prefs.size = Math.max(0, Math.min(SIZES.length - 1, Number(saved.size) || 0));
        prefs.easy = !!saved.easy;
        prefs.oneIdea = !!saved.oneIdea;
      }
    } catch (error) {
      /* a locked store keeps the defaults; the page still works */
    }
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(prefs));
    } catch (error) {
      /* best effort. The current screen still changes. */
    }
  }

  function apply() {
    var root = document.documentElement;
    root.setAttribute("data-reader-size", String(prefs.size));
    if (prefs.easy) root.setAttribute("data-reader-easy", "on");
    else root.removeAttribute("data-reader-easy");
    if (prefs.oneIdea) root.setAttribute("data-one-idea", "on");
    else root.removeAttribute("data-one-idea");
    root.style.setProperty("--reader-scale", [1, 1.16, 1.34][prefs.size]);
  }

  function announce(text, stateName) {
    if (!statusEl) return;
    statusEl.textContent = text || "";
    statusEl.setAttribute("data-state", stateName || "");
  }

  function setSpeaking(value) {
    speaking = value;
    if (!readBtn) return;
    readBtn.textContent = value ? T("a11y.stop", "Stop reading") : T("a11y.read", "Read aloud");
    readBtn.setAttribute("data-speaking", value ? "true" : "false");
  }

  /** Everything a learner can see on this screen, as one string.
   *
   *  It reads `main` only: the header save note and the footer buttons are not
   *  the lesson. The reading toolbar is removed (it would read its own labels),
   *  hidden print sheets are removed, and a stacked fraction is read as
   *  "3 over 4" — the aria-label already written for a screen reader. Options
   *  stay in, because an option is part of the question. Other buttons are
   *  control labels, not teaching, and are removed.
   */
  function pageText() {
    var main = document.querySelector("main");
    if (!main) return "";
    var clone = main.cloneNode(true);
    var drop = clone.querySelectorAll(
      "#reader-tools, .reader-tools, .print-sheet, .worksheet-sheet, .visually-hidden, [aria-hidden='true'], script, style, noscript"
    );
    for (var i = 0; i < drop.length; i++) drop[i].parentNode.removeChild(drop[i]);
    var fractions = clone.querySelectorAll(".frac");
    for (var f = 0; f < fractions.length; f++) {
      var label = fractions[f].getAttribute("aria-label");
      if (!label) {
        var parts = fractions[f].querySelectorAll("span");
        label = parts.length === 2 ? parts[0].textContent + " over " + parts[1].textContent : fractions[f].textContent;
      }
      fractions[f].parentNode.replaceChild(document.createTextNode(" " + label + " "), fractions[f]);
    }
    var buttons = clone.querySelectorAll("button, a.btn");
    for (var b = 0; b < buttons.length; b++) {
      if (!buttons[b].classList.contains("option")) buttons[b].parentNode.removeChild(buttons[b]);
    }
    return String(clone.textContent || "").replace(/\s+/g, " ").trim();
  }

  function stopSpeech() {
    if (startTimer) { clearTimeout(startTimer); startTimer = null; }
    if (speech) {
      try { speech.cancel(); } catch (error) { /* old browser */ }
    }
    setSpeaking(false);
    started = false;
  }

  function readPage() {
    if (!supported) {
      announce(T("a11y.noSpeech", "This browser cannot read aloud. Use Bigger text, or ask for help."), "error");
      return;
    }
    if (speaking) {
      stopSpeech();
      announce(T("a11y.stopped", "Reading stopped."), "");
      return;
    }
    var text = pageText();
    if (!text) {
      announce(T("a11y.nothing", "There is nothing to read on this screen."), "");
      return;
    }
    stopSpeech();
    started = false;
    ended = false;
    var spoken = new Utterance(text);
    spoken.lang = (document.documentElement.lang || "en").slice(0, 5) || "en";
    spoken.rate = 0.9;
    spoken.onstart = function () {
      started = true;
      setSpeaking(true);
      announce(T("a11y.reading", "Reading aloud. Press Stop reading to stop."), "ok");
    };
    spoken.onend = function () {
      ended = true;
      setSpeaking(false);
      announce(T("a11y.finished", "Finished reading."), "ok");
    };
    spoken.onerror = function () {
      ended = true;
      setSpeaking(false);
      announce(T("a11y.noStart", "This browser did not start reading. Use Bigger text, or ask for help."), "error");
    };
    try {
      speech.speak(spoken);
    } catch (error) {
      ended = true;
      setSpeaking(false);
      announce(T("a11y.noStart", "This browser did not start reading. Use Bigger text, or ask for help."), "error");
      return;
    }
    setSpeaking(true);
    announce(T("a11y.starting", "Starting to read aloud… If nothing happens, use Bigger text."), "");
    // A speech engine that exists but never starts is the silent failure this
    // control must not have. If no `start` event arrives, say so on screen.
    startTimer = setTimeout(function () {
      startTimer = null;
      if (started || ended) return;
      setSpeaking(false);
      announce(T("a11y.noStart", "This browser did not start reading. Use Bigger text, or ask for help."), "error");
      try { speech.cancel(); } catch (error) { /* old browser */ }
    }, 2500);
  }

  function setToggle(button, on) {
    if (!button) return;
    button.setAttribute("aria-pressed", on ? "true" : "false");
    var state = button.querySelector(".reader-state");
    if (state) state.textContent = on ? T("a11y.on", "on") : T("a11y.off", "off");
  }

  function updateControls() {
    if (!mount) return;
    var smaller = mount.querySelector('[data-reader="smaller"]');
    var bigger = mount.querySelector('[data-reader="bigger"]');
    var easy = mount.querySelector('[data-reader="easy"]');
    var one = mount.querySelector('[data-reader="one"]');
    var sizeLabel = mount.querySelector('[data-reader="size"]');
    if (smaller) smaller.disabled = prefs.size === 0;
    if (bigger) bigger.disabled = prefs.size === SIZES.length - 1;
    if (sizeLabel) sizeLabel.textContent = T("a11y.size", "Text size: {size}").replace("{size}", T("a11y.size." + SIZES[prefs.size], SIZES[prefs.size]));
    setToggle(easy, prefs.easy);
    setToggle(one, prefs.oneIdea);
    setSpeaking(speaking);
  }

  function build() {
    mount = document.getElementById("reader-tools");
    if (!mount) return;
    mount.innerHTML =
      '<div class="reader-bar" role="group" aria-labelledby="reader-bar-title">' +
      '<p class="reader-bar-title" id="reader-bar-title">' + T("a11y.title", "Reading tools") + "</p>" +
      '<button type="button" class="btn secondary small" data-reader="smaller">' + T("a11y.smaller", "Smaller text") + "</button>" +
      '<button type="button" class="btn secondary small" data-reader="bigger">' + T("a11y.bigger", "Bigger text") + "</button>" +
      '<span class="reader-size" data-reader="size" aria-live="polite"></span>' +
      '<button type="button" class="btn secondary small switch" data-reader="easy" aria-pressed="false">' +
      '<span>' + T("a11y.easy", "Easy reading") + '</span><span class="reader-state"></span></button>' +
      '<button type="button" class="btn secondary small switch" data-reader="one" aria-pressed="false">' +
      '<span>' + T("a11y.one", "One idea at a time") + '</span><span class="reader-state"></span></button>' +
      '<button type="button" class="btn secondary small" data-reader="read">' + T("a11y.read", "Read aloud") + "</button>" +
      '<p class="reader-status" role="status" aria-live="polite"></p>' +
      "</div>";
    statusEl = mount.querySelector(".reader-status");
    readBtn = mount.querySelector('[data-reader="read"]');
    if (!supported) {
      readBtn.disabled = true;
      announce(T("a11y.noSpeech", "This browser cannot read aloud. Use Bigger text, or ask for help."), "error");
    }
    mount.addEventListener("click", function (event) {
      var button = event.target && event.target.closest ? event.target.closest("[data-reader]") : null;
      if (!button || button.disabled) return;
      var action = button.getAttribute("data-reader");
      if (action === "smaller" && prefs.size > 0) {
        prefs.size--;
        apply(); savePrefs(); updateControls();
        announce(T("a11y.sizeChanged", "Text size is now {size}.").replace("{size}", T("a11y.size." + SIZES[prefs.size], SIZES[prefs.size])), "ok");
      } else if (action === "bigger" && prefs.size < SIZES.length - 1) {
        prefs.size++;
        apply(); savePrefs(); updateControls();
        announce(T("a11y.sizeChanged", "Text size is now {size}.").replace("{size}", T("a11y.size." + SIZES[prefs.size], SIZES[prefs.size])), "ok");
      } else if (action === "easy") {
        prefs.easy = !prefs.easy;
        apply(); savePrefs(); updateControls();
        announce(T("a11y.easyChanged", "Easy reading is {state}.").replace("{state}", prefs.easy ? T("a11y.on", "on") : T("a11y.off", "off")), "ok");
      } else if (action === "one") {
        prefs.oneIdea = !prefs.oneIdea;
        apply(); savePrefs(); updateControls();
        announce(T("a11y.oneChanged", "One idea at a time is {state}.").replace("{state}", prefs.oneIdea ? T("a11y.on", "on") : T("a11y.off", "off")), "ok");
      } else if (action === "read") {
        readPage();
      }
      document.dispatchEvent(new CustomEvent("openmind:reader-change", { detail: { size: prefs.size, easy: prefs.easy, oneIdea: prefs.oneIdea } }));
    });
    updateControls();
  }

  readPrefs();
  apply();
  build();
  window.addEventListener("pagehide", stopSpeech);
  window.OpenMindA11y = {
    key: KEY,
    prefs: function () { return { size: prefs.size, easy: prefs.easy, oneIdea: prefs.oneIdea }; },
    scale: function () { return [1, 1.16, 1.34][prefs.size]; },
    supported: supported,
    read: readPage,
    stop: stopSpeech,
    text: pageText
  };
})();
