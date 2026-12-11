/* Local language packs. English is loaded first; a requested pack is a local
   script, so this works from file:// and with no network. A missing pack falls
   back to English and never leaves a blank page. */
(function () {
  "use strict";
  var script = document.currentScript || document.querySelector('script[src$="school-i18n.js"]');
  var base = script ? new URL("./content/", script.src) : new URL("./content/", window.location.href);
  var english = window.OpenMindContent || null;
  var pack = english;
  var requested = "";
  try {
    var params = new URLSearchParams(window.location.search);
    requested = params.get("lang") || window.localStorage.getItem("openmind:school:lang") || "en";
  } catch (error) { requested = "en"; }
  requested = String(requested || "en").toLowerCase().replace(/[^a-z-]/g, "");
  if (!requested) requested = "en";

  function clone(value) {
    if (Array.isArray(value)) return value.map(clone);
    if (value && typeof value === "object") {
      var out = {};
      for (var key in value) if (Object.prototype.hasOwnProperty.call(value, key)) out[key] = clone(value[key]);
      return out;
    }
    return value;
  }
  function merge(target, source) {
    if (!source || typeof source !== "object") return target;
    for (var key in source) {
      if (!Object.prototype.hasOwnProperty.call(source, key)) continue;
      var value = source[key];
      if (key === "steps" && Array.isArray(target[key]) && value && !Array.isArray(value)) {
        for (var id in value) {
          if (!Object.prototype.hasOwnProperty.call(value, id)) continue;
          for (var s = 0; s < target[key].length; s++) {
            if (target[key][s].id === id) { merge(target[key][s], value[id]); break; }
          }
        }
      } else if (Array.isArray(value)) target[key] = clone(value);
      else if (value && typeof value === "object") {
        if (!target[key] || typeof target[key] !== "object" || Array.isArray(target[key])) target[key] = {};
        merge(target[key], value);
      } else target[key] = value;
    }
    return target;
  }
  function apply() {
    if (!pack) return;
    document.documentElement.lang = pack.language || "en";
    var titleKey = document.documentElement.getAttribute("data-i18n-title");
    if (titleKey && pack.ui && typeof pack.ui[titleKey] === "string") document.title = pack.ui[titleKey];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      var text = pack.ui && pack.ui[key];
      if (typeof text === "string") nodes[i].textContent = text;
    }
    var placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < placeholders.length; j++) {
      var placeholderKey = placeholders[j].getAttribute("data-i18n-placeholder");
      var placeholder = pack.ui && pack.ui[placeholderKey];
      if (typeof placeholder === "string") placeholders[j].setAttribute("placeholder", placeholder);
    }
  }
  function t(key, fallback) {
    return pack && pack.ui && typeof pack.ui[key] === "string" ? pack.ui[key] : fallback;
  }
  function sample(lessonId) {
    return !!(pack && pack.sample && pack.lessons && pack.lessons[lessonId] && pack.lessons[lessonId].sample);
  }
  function lesson(data) {
    if (!data || !pack || !pack.lessons || !pack.lessons[data.id]) return data;
    return merge(clone(data), pack.lessons[data.id]);
  }
  // A sample pack may translate only some words. Fill every missing UI key
  // from English so a short pack never blanks a button or a heading.
  function withEnglish(source) {
    if (!source || !english || source.language === english.language) return source;
    return merge(clone(english), source);
  }

  var ready = new Promise(function (resolve) {
    function done() { apply(); resolve(pack); }
    if (!english) { resolve(null); return; }
    if (requested === "en" || requested === english.language) {
      pack = english;
      try { window.localStorage.removeItem("openmind:school:lang"); } catch (error) { /* private mode */ }
      done();
      return;
    }
    var loader = document.createElement("script");
    loader.src = new URL(requested + ".js", base).href;
    loader.onload = function () {
      if (window.OpenMindContent && window.OpenMindContent.language === requested) {
        pack = withEnglish(window.OpenMindContent);
        try { window.localStorage.setItem("openmind:school:lang", requested); } catch (error) { /* private mode */ }
      } else pack = english;
      done();
    };
    loader.onerror = function () {
      pack = english;
      try { window.localStorage.removeItem("openmind:school:lang"); } catch (error) { /* private mode */ }
      done();
    };
    document.head.appendChild(loader);
  });

  window.OpenMindI18n = {
    ready: ready,
    apply: apply,
    t: t,
    lesson: lesson,
    language: function () { return pack ? pack.language : "en"; },
    requested: requested,
    sample: sample,
    note: function () { return pack && pack.note ? pack.note : ""; }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
