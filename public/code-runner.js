/*
 * The sandboxed runner's only script.
 *
 * The document is framed with sandbox="allow-scripts" and no
 * allow-same-origin, so this code runs in an opaque origin. It cannot read the
 * parent DOM, cookies, localStorage, or an authenticated response. It can still
 * make network requests the CSP permits; next.config.mjs restricts those to the
 * pinned Pyodide CDN, not the application.
 *
 * Nothing here decides whether an answer is right. It reports stdout/stderr,
 * and the parent compares that observation with the authored test. Treat a
 * passed check as practice feedback, never as a recorded mark.
 */
(function () {
  "use strict";

  // A SANDBOX, NOT A PAGE. This document is public, so it can also be opened as
  // a top-level tab. There it would have the application's origin and a
  // postMessage handler willing to run whatever it was sent. Requiring BOTH an
  // opaque origin and a distinct parent means the handler exists only inside
  // the sandboxed frame; a direct visit is inert and never loads Pyodide.
  var embedded = false;
  try {
    var origin = window.origin || self.origin || "";
    embedded = window.parent !== window && String(origin) === "null";
  } catch (error) {
    embedded = false;
  }
  if (!embedded) {
    document.body.textContent =
      "This Python runner only runs inside a lesson's sandboxed code lab. Open a lesson to use it.";
    return;
  }

  var MAX_CODE = 20000;
  var MAX_OUTPUT = 30000;
  var runtime = null;
  var booting = null;
  var loadingScript = null;

  // The CDN loader is created HERE, after the embedded check, so a direct visit
  // to this public document does not download or initialise a Python runtime.
  function loadRuntimeScript() {
    if (typeof loadPyodide === "function") return Promise.resolve();
    if (loadingScript) return loadingScript;
    loadingScript = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
      script.onload = function () { resolve(); };
      script.onerror = function () { reject(new Error("The Python runtime could not be loaded from the CDN.")); };
      document.head.appendChild(script);
    });
    return loadingScript;
  }

  function send(message) {
    try {
      // The iframe's origin is opaque, so a concrete targetOrigin cannot match
      // it. The parent validates both the source window and event.origin.
      parent.postMessage(message, "*");
    } catch (error) {
      /* the parent is gone */
    }
  }

  function clip(text) {
    if (text.length <= MAX_OUTPUT) return text;
    return text.slice(0, MAX_OUTPUT) + "\n[output truncated by the sandbox]\n";
  }

  function boot() {
    if (runtime) return Promise.resolve(runtime);
    if (booting) return booting;
    booting = loadRuntimeScript().then(function () {
      if (typeof loadPyodide !== "function") {
        throw new Error("The Python runtime could not be loaded from the CDN.");
      }
      return loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
      });
    }).then(function (loaded) {
      runtime = loaded;
      send({ type: "ready" });
      return loaded;
    });
    return booting;
  }

  window.addEventListener("message", function (event) {
    // Only the parent lesson may drive this frame. The parent also checks the
    // source and opaque origin on the way back; this is the other half.
    if (event.source !== parent) return;
    var data = event.data;
    if (!data) return;
    // The parent pings on every iframe load. A recreated frame (after a timeout)
    // can otherwise send its one ready message before React has pointed its ref
    // at the new window, leaving the lab stuck on "loading" forever.
    if (data.type === "ping") {
      send({ type: "ready" });
      boot().catch(function (error) {
        send({ type: "error", error: String(error && error.message ? error.message : error) });
      });
      return;
    }
    if (data.type !== "run" || typeof data.code !== "string") return;
    if (data.code.length > MAX_CODE) {
      send({
        type: "result",
        stdout: "",
        stderr: "",
        error: "The program is longer than this sandbox accepts (" + MAX_CODE + " characters).",
      });
      return;
    }

    var stdout = "";
    var stderr = "";

    Promise.resolve().then(function () {
      return boot();
    }).then(function (py) {
      // Pyodide's batched callback delivers print output a line at a time, but
      // without the newline that separated one print from the next. Add it only
      // when the chunk does not already carry one, so print(3); print(None)
      // stays two lines.
      py.setStdout({
        batched: function (text) {
          if (!text || stdout.length >= MAX_OUTPUT) return;
          stdout = clip(stdout + (text.slice(-1) === "\n" ? text : text + "\n"));
        },
      });
      py.setStderr({
        batched: function (text) {
          if (!text || stderr.length >= MAX_OUTPUT) return;
          stderr = clip(stderr + (text.slice(-1) === "\n" ? text : text + "\n"));
        },
      });
      return py.runPythonAsync(data.code);
    }).then(function () {
      send({ type: "result", stdout: stdout, stderr: stderr });
    }).catch(function (error) {
      send({
        type: "result",
        stdout: stdout,
        stderr: stderr,
        error: String(error && error.message ? error.message : error),
      });
    });
  });

  boot().catch(function (error) {
    send({ type: "error", error: String(error && error.message ? error.message : error) });
  });
}());
