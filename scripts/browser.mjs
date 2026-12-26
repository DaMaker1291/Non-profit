// ─────────────────────────────────────────────────────────────────────────────
// THE BROWSER PLUMBING, SHARED BY EVERY WALK THAT DRIVES A REAL PAGE.
//
// WHY IT IS NOT INSIDE EACH WALK. OpenMind has two products to walk: the Next
// application (scripts/ui-walk.mjs) and the published static build
// (scripts/static-page-walk.mjs), which has no server at all and is therefore
// the one a learner actually meets on GitHub Pages. Two walks need the same
// three things — a Chrome with a debug port, a CDP client, and an element
// addresser that clicks where a person would — and two copies of that is two
// chances for one walk to be driving a subtly different browser than the other.
//
// WHY REAL EVENTS AND NOT `el.click()`. React rejects a synthetic `change`
// event: dispatch one and a native `<select>` shows the new value while the
// component's state stays put, so the screen does not move. The addresses below
// therefore resolve to a POINT and the click is dispatched as browser INPUT
// (Input.dispatchMouseEvent / dispatchKeyEvent), so the browser's own event
// pipeline fires the handlers the product is listening for. A pin that cannot
// touch the control it guards is not a gate.
//
// No dependency is added: Chrome and Node's global WebSocket are enough.
// ─────────────────────────────────────────────────────────────────────────────
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export const DEFAULT_CHROME = process.platform === "darwin"
  ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  : process.platform === "win32"
    ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
    : "/usr/bin/google-chrome";

/** The binary to drive: CHROME_BIN, then a browser on PATH, then the platform default. */
export function resolveChrome() {
  if (process.env.CHROME_BIN && existsSync(process.env.CHROME_BIN)) return process.env.CHROME_BIN;
  for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome-headless-shell", "chrome"]) {
    const found = spawnSync(process.platform === "win32" ? "where" : "which", [name], { stdio: ["ignore", "pipe", "ignore"] });
    if (found.status === 0) {
      const first = String(found.stdout ?? "").split(/\r?\n/)[0].trim();
      if (first && existsSync(first)) return first;
    }
  }
  return process.env.CHROME_BIN ?? DEFAULT_CHROME;
}

/** Is there a browser to drive at all? A machine without one must be able to
 *  say so instead of failing a product check it never ran. */
export function chromeAvailable() {
  return existsSync(resolveChrome());
}

/** A minimal CDP client: one socket, one request map, promises out. */
export function client(ws, onEvent) {
  let seq = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    // CDP EVENTS (no id) are how a walk sees the wire: a Network request body
    // is the only place a submitted answer can be inspected, and asserting on
    // the DOM alone cannot prove what the page SENT.
    if (!m.id) {
      if (onEvent) { try { onEvent(m); } catch { /* a walk's listener must not break the socket */ } }
      return;
    }
    if (!pending.has(m.id)) return;
    const { resolve, reject, timer } = pending.get(m.id);
    pending.delete(m.id);
    clearTimeout(timer);
    if (m.error) reject(new Error(`${m.error.message ?? "cdp error"}`));
    else resolve(m.result);
  });
  /** `sessionId` is for a target attached through Target.attachToTarget — the
   *  service worker is a separate CDP target, and network emulation applied only
   *  to the page does not stop a service-worker fetch. */
  return (method, params = {}, sessionId = undefined) =>
    new Promise((resolve, reject) => {
      const id = ++seq;
      // A dropped CDP response must surface as a named timeout, not a walk that
      // sits at 0% CPU forever. Twenty seconds is longer than any evaluate a
      // walk legitimately runs; input events and page reads resolve in ms.
      const timer = setTimeout(() => {
        if (!pending.has(id)) return;
        pending.delete(id);
        // Say WHICH evaluation went silent. "CDP Runtime.evaluate did not
        // answer" sent a debugging run back to the product when the command that
        // hung was a navigation wait on a page that had not loaded.
        const expr = method === "Runtime.evaluate" && params?.expression
          ? ` — ${String(params.expression).replace(/\s+/g, " ").slice(0, 160)}`
          : "";
        reject(new Error(`CDP ${method} did not answer within 20s${expr}`));
      }, 20000);
      pending.set(id, { resolve, reject, timer });
      ws.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
}

/**
 * CUT THE NETWORK FOR THE PAGE **AND ITS SERVICE WORKER**.
 *
 * `Network.emulateNetworkConditions` applies to one CDP target. A page fetch
 * that the service worker handles can therefore succeed while the page believes
 * it is offline; measured in the offline walk: the answer was queued in the UI
 * and already on the server, and the queue was empty at hand-back. The walk's
 * premise was true of the page and false of the worker.
 *
 * Attach to every `service_worker` target and apply the same condition there.
 * Held in a per-caller Map because the sessions die with the browser and a
 * reopened browser needs fresh ones. New workers that appear after a re-open
 * are attached on the next call; call this again after a navigation if a worker
 * has started. While offline, a low-frequency keeper also re-scans, because a
 * navigation can create its worker after the explicit post-navigation cut.
 */
const offlineKeepers = new WeakMap();

/** Stop the re-scan before the CDP socket is closed. Otherwise every 100 ms
 *  tick starts a new 20 s CDP timeout against a dead socket, and the walk
 *  process never exits even after its browser is gone. */
function stopOfflineKeeper(send) {
  const prior = offlineKeepers.get(send);
  if (!prior) return;
  prior.stopped = true;
  clearInterval(prior.timer);
  offlineKeepers.delete(send);
}

// THE PAGE CAN TRY TO POST BEFORE THE OFFLINE EVENT SETTLES. Blocking the URL
// at the network layer is not enough while a service worker is the one holding
// the connection, so install a page-level failure for the evidence door too.
// It rejects the same way a dead network does, before the request can reach a
// worker; the queue code under test is unchanged.
// ── the one audio path no Chrome flag reaches ───────────────────────────────
// `--mute-audio` silences the tab's audio graph. `speechSynthesis` does not go
// through that graph: it asks the OS speech service to talk, so a muted browser
// still speaks — which is how the lesson walk made a noise on a real laptop
// after the flag was already in place. The player falls back to it whenever a
// file does not load, so it is stubbed before any page script runs, and media
// volume is pinned at zero as a second fence. The stub keeps `speak()` and
// `cancel()` as callable no-ops, so a page that calls them still behaves.
const SILENT_PAGE = `(() => {
  try {
    const synth = window.speechSynthesis;
    if (synth) {
      // The words are RECORDED, not discarded: a walk can still prove the page
      // handed this step's text to the engine, which is what "Next reads the
      // new step aloud" means. Nothing reaches the speakers.
      window.__silentSpeech = [];
      const record = (utterance) => {
        window.__silentSpeech.push(String(utterance?.text || ""));
        return utterance;
      };
      synth.speak = (utterance) => record(utterance);
      synth.cancel = () => {};
      synth.resume = () => {};
      synth.pause = () => {};
    }
  } catch (error) { /* a page without speech still runs */ }
  try {
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      this.muted = true;
      this.volume = 0;
      return play.apply(this, arguments);
    };
  } catch (error) { /* a page without media still runs */ }
})();`;

const EVIDENCE_FETCH_BLOCK = `(() => {
  if (window.__openmindTestFetch) { window.__openmindTestOffline = true; return; }
  const original = window.fetch.bind(window);
  window.__openmindTestFetch = original;
  window.__openmindTestOffline = true;
  window.fetch = (input, init) => {
    const url = typeof input === "string" ? input : (input && input.url) || "";
    if (window.__openmindTestOffline && /\\/api\\/evidence(?:\\?|$)/.test(url)) {
      return Promise.reject(new TypeError("Failed to fetch"));
    }
    return original(input, init);
  };
})();`;
const EVIDENCE_FETCH_RELEASE = `(() => {
  window.__openmindTestOffline = false;
  if (window.__openmindTestFetch) {
    window.fetch = window.__openmindTestFetch;
    delete window.__openmindTestFetch;
  }
})();`;

export async function setNetworkOffline(send, offline, sessions = new Map()) {
  const apply = async (shouldBeOffline = offline) => {
    const params = {
      offline: shouldBeOffline,
      latency: 0,
      downloadThroughput: shouldBeOffline ? 0 : -1,
      uploadThroughput: shouldBeOffline ? 0 : -1,
      connectionType: shouldBeOffline ? "none" : "wifi",
    };
    await send("Network.emulateNetworkConditions", params);
    // THE NETWORK CONDITION IS NOT THE ONLY DOOR. While a reload is starting,
    // navigator.onLine can still be true for a paint, and the page's mount
    // effect can post the answer before the offline condition settles. Block
    // the evidence endpoint explicitly until the cut is lifted, so "offline"
    // means the answer cannot reach the server even during that window. This is
    // scoped to the answer door, not a general mock: the page still has to
    // serve its cached lesson and the walk still checks the real queue code.
    await send("Network.setBlockedURLs", { urls: shouldBeOffline ? ["*api/evidence*"] : [] });
    let targets = [];
    try {
      targets = (await send("Target.getTargets"))?.targetInfos ?? [];
    } catch {
      // A browser without the Target domain can still offline the page; say so
      // by returning what was actually applied rather than pretending the
      // worker was covered.
      return { page: true, serviceWorkers: 0 };
    }
    let covered = 0;
    for (const target of targets) {
      if (target.type !== "service_worker") continue;
      // A BROWSER EXTENSION IS NOT THE PRODUCT. Chrome's bundled Google Docs
      // Offline worker reacts to the cut by reporting its own failure to
      // docs.google.com, and the walk then looks like the page left its origin.
      // Leave extension targets alone; the product's workers are still cut.
      if (/^chrome-extension:\/\//.test(target.url || "")) continue;
      let sessionId = sessions.get(target.targetId);
      if (!sessionId) {
        try {
          const attached = await send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
          sessionId = attached?.sessionId;
          if (!sessionId) continue;
          sessions.set(target.targetId, sessionId);
          await send("Network.enable", {}, sessionId);
        } catch {
          continue;
        }
      }
      await send("Network.emulateNetworkConditions", params, sessionId);
      await send("Network.setBlockedURLs", { urls: shouldBeOffline ? ["*api/evidence*"] : [] }, sessionId);
      covered += 1;
    }
    return { page: true, serviceWorkers: covered };
  };
  const result = await apply(offline);
  const prior = offlineKeepers.get(send);
  if (!offline) {
    if (prior) {
      prior.stopped = true;
      clearInterval(prior.timer);
      // WAIT FOR AN IN-FLIGHT SCAN, THEN RELEASE. Without this, a scan that
      // began before the release can land after it and re-block the evidence
      // door, making the next learner's sign-in intermittently offline.
      await prior.tail.catch(() => { /* closing */ });
      await apply(false).catch(() => { /* browser gone */ });
      if (prior.scriptId) {
        try { await send("Page.removeScriptToEvaluateOnNewDocument", { identifier: prior.scriptId }); } catch { /* page gone */ }
      }
      try { await send("Runtime.evaluate", { expression: EVIDENCE_FETCH_RELEASE }); } catch { /* page gone */ }
      offlineKeepers.delete(send);
    }
    return result;
  }
  // A SERVICE WORKER CAN BE CREATED AFTER THE CALL THAT CUT THE OTHERS. A
  // single scan before a navigation therefore leaves the worker that the
  // navigation itself starts online, and its fetch can drain an answer the
  // page is simultaneously displaying as local-only. Re-scan while offline so
  // every target that appears later is cut before it can forward anything.
  // The caller still calls this after each navigation; the keeper covers the
  // gap between those explicit calls.
  if (!prior) {
    let scriptId = null;
    try {
      const added = await send("Page.addScriptToEvaluateOnNewDocument", { source: EVIDENCE_FETCH_BLOCK });
      scriptId = added?.identifier ?? null;
    } catch { /* a page that cannot inject still gets the network cut */ }
    try { await send("Runtime.evaluate", { expression: EVIDENCE_FETCH_BLOCK }); } catch { /* mid-navigation */ }
    const state = { timer: null, scriptId, stopped: false, busy: false, tail: Promise.resolve() };
    state.timer = setInterval(() => {
      if (state.stopped || state.busy) return;
      state.busy = true;
      state.tail = state.tail.then(() => apply(true)).catch(() => { /* browser closing, or target already gone */ }).finally(() => { state.busy = false; });
    }, 100);
    state.timer.unref?.();
    offlineKeepers.set(send, state);
  }
  return result;
}

/**
 * Launch headless Chrome and attach to its first page target.
 *
 * The debug port is chosen by the caller (walks randomise it) so two walks can
 * run beside each other, and the profile directory is a fresh temp dir so a
 * walk never inherits a returned learner's localStorage.
 */
export async function launchChrome(opts = {}) {
  const chrome = opts.chrome ?? resolveChrome();
  const port = opts.port ?? 9333 + Math.floor(Math.random() * 400);
  const width = opts.width ?? Number(process.env.OPENMIND_VIEWPORT_WIDTH ?? 1280);
  const height = opts.height ?? Number(process.env.OPENMIND_VIEWPORT_HEIGHT ?? 900);
  // A caller may name a profile directory when it needs a browser to be closed
  // and reopened as the SAME person (the offline walk). A normal walk still
  // gets a fresh temp profile and removes it on close.
  const dir = opts.userDataDir ?? mkdtempSync(path.join(tmpdir(), "openmind-walk-"));
  const keepProfile = opts.keepProfile ?? !!opts.userDataDir;
  let stderr = "";
  const proc = spawn(chrome, [
    "--headless=new",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${dir}`,
    "--no-first-run", "--no-default-browser-check", "--disable-gpu",
    "--disable-dev-shm-usage", "--no-sandbox", `--window-size=${width},${height}`,
    // SILENT BY DEFAULT, because a test is not a listener. The lesson walk clicks
    // the audio player's play button to prove it works, and on a headless Chrome
    // that sound came out of the machine's speakers — twice. `--mute-audio` mutes
    // the tab's output and `--autoplay-policy` stops a page starting sound by
    // itself, but neither reaches `speechSynthesis`, which the player falls back
    // to when a file does not load. That path is stubbed below, and
    // `scripts/no-sound-guard.mjs` fails the suite if either half goes missing.
    "--mute-audio",
    "--autoplay-policy=user-gesture-required",
    "about:blank",
  ], { stdio: ["ignore", "ignore", "pipe"] });
  proc.stderr.on("data", (d) => { stderr += d.toString(); });

  const deadline = Date.now() + 20000;
  let target = null;
  while (Date.now() < deadline) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      target = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (target) break;
    } catch { /* not up yet */ }
    await sleep(250);
  }
  if (!target) {
    proc.kill("SIGKILL");
    if (!keepProfile) {
      try { rmSync(dir, { recursive: true, force: true }); } catch { /* best effort */ }
    }
    // ONE SLOW START MUST NOT FAIL A RELEASE. A cold CI runner can take longer
    // than the 20s above to bring Chrome up, and the gates workflow treats this
    // throw as a red build — measured on a public run: "Chrome did not expose a
    // page target on :9622", with nothing wrong with the page it was about to
    // walk. Retrying on a fresh profile (and a fresh port, unless the caller
    // pinned one) is bounded and honest: if Chrome genuinely cannot start, the
    // third failure still reports it, with the stderr of the LAST attempt.
    const attempt = (opts.attempt ?? 1) + 1;
    if (attempt <= 3) {
      return launchChrome({
        ...opts,
        attempt,
        port: Object.prototype.hasOwnProperty.call(opts, "port") ? opts.port : undefined,
      });
    }
    throw new Error(`Chrome did not expose a page target on :${port} after 3 attempts.\n${stderr.slice(-600)}`);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", () => reject(new Error("could not open the CDP socket")), { once: true });
  });
  const send = client(ws, opts.onEvent);
  await send("Page.enable");
  await send("Runtime.enable");
  // Silent before the first byte of page script: see SILENT_PAGE.
  await send("Page.addScriptToEvaluateOnNewDocument", { source: SILENT_PAGE });
  if (opts.onEvent) await send("Network.enable");
  // A headless window smaller than Chrome's own minimum is silently clamped to
  // 500 CSS px. Override the device metrics so a walk that asks for a phone
  // viewport is actually measured there, rather than at a desktop window.
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 800,
  });
  const close = async () => {
    stopOfflineKeeper(send);
    // Browser.close is ASYNCHRONOUS ON DISK: Chromium can still be flushing
    // localStorage/LevelDB after the CDP call resolves. SIGKILLing it in the
    // same tick made a real close/reopen lose the signed-in identity while the
    // service-worker cache survived — a harness failure that looked like the
    // product forgetting a learner. Give the process a bounded chance to exit.
    const exited = new Promise((resolve) => proc.once("exit", resolve));
    try { await send("Browser.close"); } catch { /* already gone */ }
    try { ws.close(); } catch { /* already closed */ }
    await Promise.race([exited, sleep(2500)]);
    try { proc.kill("SIGKILL"); } catch { /* already gone */ }
    if (!keepProfile) {
      try { rmSync(dir, { recursive: true, force: true }); } catch { /* best effort */ }
    }
  };
  return { send, close, port, dir };
}

/**
 * The generic page helpers: evaluate, navigate, wait, and address/click/type
 * with real input events. Everything app-specific (which label, which button,
 * which select) belongs to the walk that knows the product.
 */
export function pageFor(send) {
  const evaluate = async (body) => {
    const r = await send("Runtime.evaluate", {
      expression: `JSON.stringify((() => { ${body} })())`,
      awaitPromise: true, returnByValue: true,
    });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "evaluate threw");
    return r.result.value === undefined ? null : JSON.parse(r.result.value);
  };

  const goto = async (url, beforeWait) => {
    await send("Page.navigate", { url });
    // A caller that needs the network cut must do it HERE, before this waits
    // for the document. Waiting for load first gives the page a window in which
    // its service worker can forward a request the walk believes is offline.
    if (beforeWait) await beforeWait();
    // 45 s, not 20: a COLD dev-server compile of a heavy route (onboarding, a
    // lesson) can outlast a 20 s wait on a busy machine, and the failure then
    // reads as "the page never loaded" — measured twice, with the server log
    // showing a 200 a few seconds later. A route that truly hangs still fails.
    await waitFor(`return document.readyState === "complete";`, `a completed load of ${url}`, 45000);
  };

  const waitFor = async (body, what, timeout = 20000) => {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      try { if (await evaluate(body)) return true; } catch { /* mid-navigation */ }
      await sleep(200);
    }
    // A gate that says only "timed out" wastes the next run. Show what the page
    // was actually displaying, which is enough to tell a wrong selector from a
    // step that never advanced.
    let where = "(the page could not be read)";
    try {
      where = await evaluate(`const m = document.querySelector("main"); return { heading: m?.querySelector("h1")?.textContent?.trim() ?? null, step: (m?.innerText.match(/Step \\d+\\s*\\/\\s*\\d+/) || [null])[0], text: (m?.innerText || "").replace(/\\n+/g, " · ").slice(0, 220) };`);
    } catch { /* keep the generic sentence */ }
    throw new Error(`timed out waiting for ${what} — on screen: ${JSON.stringify(where)}`);
  };

  /**
   * Where to click an element — SCROLLED INTO VIEW first.
   *
   * `getBoundingClientRect()` is viewport-relative, so a control below the fold
   * returns a y past the window and a mouse event at that coordinate hits
   * nothing at all. The tall steps (two subjects, each with its own selects) put
   * `Next` below the fold, which is exactly how a real click silently did
   * nothing while the button was enabled. A user scrolls; so does this.
   */
  const rectOf = (expr) => evaluateAsync(`
    (async () => {
      const el = ${expr};
      if (!el) return null;
      // INSTANT, and then SETTLED — because the page scrolls smoothly.
      //
      // The published stylesheet sets html { scroll-behavior: smooth }, so a
      // plain scrollIntoView ANIMATES: the rect read on the very next line is
      // still the PRE-scroll position, so the mouse event is aimed at coordinates
      // the content has already left and lands on whatever has moved under them.
      // That is not theoretical — it stalled the live walk in 2 of 3 runs: the
      // "Continue learning" link on the diagnostic report was present, hit-tested
      // clean, clicked with real input, and navigated nowhere, so the walk waited
      // 20s for Home with the report still on screen. The scroll option's own
      // behaviour wins over the CSS property, so INSTANT removes the animation;
      // the settle loop below then covers everything ELSE that moves a control
      // (a CSS transition, a late render, a font swap) by requiring two
      // consecutive frames to agree before the coordinates are handed out.
      el.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
      const read = () => el.getBoundingClientRect();
      // A FRAME WAIT MUST NOT BE ABLE TO OUTLIVE THE COMMAND. On a headless tab
      // that has done a lot of work, requestAnimationFrame is throttled; forty
      // throttled frames is twenty seconds, which is exactly the CDP ceiling. The
      // walk then reported "Runtime.evaluate did not answer" while the page was
      // fine and the control was one click away (measured on probability-basics,
      // after its simulation, Venn, tree and assessment). Race every frame wait
      // against a timer, and bound the settle loop by wall-clock time.
      const frame = () => Promise.race([
        new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
        new Promise((done) => setTimeout(done, 120)),
      ]);
      let r = read();
      const deadline = performance.now() + 1500;
      for (let i = 0; i < 20 && performance.now() < deadline; i++) {
        await frame();
        const now = read();
        const same = Math.abs(now.x - r.x) < 0.5 && Math.abs(now.y - r.y) < 0.5 && Math.abs(now.width - r.width) < 0.5;
        r = now;
        if (same) break;
      }
      const vh = window.innerHeight || 900;
      if (r.top < 8 || r.bottom > vh - 8) {
        window.scrollBy({ top: r.top - (vh - r.height) / 2, behavior: "instant" });
        await frame();
        r = read();
      }
      return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height, inView: r.top >= 0 && r.bottom <= (window.innerHeight || 900) && r.left >= 0 && r.right <= (window.innerWidth || 1280), text: (el.textContent || "").trim().slice(0, 40) };
    })()
  `);

  /**
   * A real, trusted mouse click at the element's centre — not `el.click()`.
   *
   * The point is verified IMMEDIATELY BEFORE the event is dispatched, because a
   * real click goes to a POINT and anything lying over it takes the event. Where
   * the fixture-level `clickLink` does this for anchors, this covers every other
   * control (buttons, selects, fields) and turns the worst failure mode into a
   * diagnosis: previously a click that landed on something else did nothing at
   * all, and the run reported a timeout on whatever it was waiting for. A pin
   * that cannot touch the control it guards is not a gate.
   */
  const clickExpr = async (expr, what) => {
    const p = await rectOf(expr);
    if (!p || !p.w || !p.h) throw new Error(`nothing clickable for ${what}`);
    if (!p.inView) throw new Error(`${what} could not be scrolled into the viewport (x=${Math.round(p.x)}, y=${Math.round(p.y)})`);
    const at = await evaluate(`const el = ${expr};
      const hit = document.elementFromPoint(${p.x}, ${p.y});
      return hit ? { tag: hit.tagName.toLowerCase(), cls: String(hit.className || "").slice(0, 40), text: (hit.textContent || "").trim().slice(0, 40), mine: hit === el || (!!el && el.contains(hit)) } : null;`);
    if (!at?.mine) {
      throw new Error(`${what} is unreachable: the click point (${Math.round(p.x)}, ${Math.round(p.y)}) is over <${at?.tag ?? "nothing"} class="${at?.cls ?? ""}"> ("${at?.text ?? ""}")`);
    }
    // A PRESS CHROME DROPS IS PRESSED AGAIN FROM THE ELEMENT. With a second
    // browser open (the cold-start checks), the second window never takes focus
    // and CDP answers "delivered" while the page receives no click; the walk then
    // timed out on the screen the press was meant to open, and the control looked
    // broken. One click is watched here so a press that never arrived can be told
    // apart from a press the page handled, and only then is the element's own
    // click used, so the same handler still runs and the run says which happened.
    // NO TIMED REMOVAL. The listener used to remove itself after 1.5 s, so a
    // press the page handled later than that could never be seen and read as a
    // drop — the fallback press then ran as well, and two presses for one meant
    // two steps. `once` removes it on the first click, which is the only
    // removal that is needed here.
    await evaluate(`const el = ${expr};
      window.__clickSeen = 0;
      if (el) {
        const on = () => { window.__clickSeen++; };
        el.addEventListener("click", on, { once: true });
      }
      return true;`);
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: p.x, y: p.y });
    await send("Input.dispatchMouseEvent", { type: "mousePressed", x: p.x, y: p.y, button: "left", clickCount: 1 });
    await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: p.x, y: p.y, button: "left", clickCount: 1 });
    // A PRESS IS AWAITED, NOT SAMPLED. The first version slept 150 ms and read
    // the flag once, so a press the page handled late (a hydration frame, a slow
    // repaint) read as a DROP and the element's own click was sent as well. Two
    // presses for one intended press advanced two steps, and the lesson walk then
    // oscillated and reported "could not reach step 3" — the dropped-press
    // warning was the symptom, the second press was the fault. Poll for the flag
    // instead, and only fall back when it never arrives within the window.
    const pressBy = Date.now() + 2000;
    let arrived = false;
    while (!arrived && Date.now() < pressBy) {
      arrived = !!(await evaluate("return window.__clickSeen || 0"));
      if (!arrived) await sleep(60);
    }
    if (!arrived) {
      console.warn(`   ! ${what}: the browser dropped the press, so the element's own click was used`);
      await evaluate(`const el = ${expr}; if (el) el.click(); return true;`);
      await sleep(120);
    }
    return p.text;
  };

  /** One real key press (with the character, so the page sees typed input). */
  const press = async (key) => {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key, text: key, unmodifiedText: key });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key });
  };

  /** Real typing into a field: focus with a click, CLEAR it, then per-character
   *  key events.
   *
   *  The clear is not cosmetic. A person correcting a refused password selects
   *  the field and retypes; the first version of this helper did not, so a second
   *  attempt APPENDED to the first. The auth walk measured the result: the email
   *  was doubled and the password was both passwords concatenated, and the server
   *  correctly refused a credential no person had typed. A harness that cannot
   *  replace text cannot test a retry. */
  const typeInto = async (expr, text, what) => {
    await clickExpr(expr, what);
    const modifiers = process.platform === "darwin" ? 4 : 2; // Meta on macOS, Ctrl elsewhere
    await send("Input.dispatchKeyEvent", {
      type: "rawKeyDown", key: "a", code: "KeyA", windowsVirtualKeyCode: 65,
      nativeVirtualKeyCode: 65, modifiers, commands: ["selectAll"],
    });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "a", code: "KeyA", modifiers });
    await send("Input.dispatchKeyEvent", {
      type: "rawKeyDown", key: "Backspace", code: "Backspace",
      windowsVirtualKeyCode: 8, nativeVirtualKeyCode: 8,
    });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Backspace", code: "Backspace" });
    await sleep(40);
    const empty = await evaluate(`const el = ${expr}; return !!el && el.value === "";`);
    if (!empty) {
      // Fall back to the native setter React observes. This is still a test
      // instrument, not a product path: it makes the field empty before real
      // keys type the value the walk intends.
      await evaluate(`
        const el = ${expr};
        if (!el) return false;
        const set = Object.getOwnPropertyDescriptor(el.constructor.prototype, "value")?.set;
        if (set) set.call(el, ""); else el.value = "";
        el.dispatchEvent(new Event("input", { bubbles: true }));
        return el.value === "";
      `);
    }
    for (const ch of text) { await press(ch); await sleep(25); }
  };

  /**
   * Choose an option in a native select USING REAL KEYS.
   *
   * Chromium's own behaviour: a focused `<select>` responds to a typed character
   * by jumping to the matching option, and repeating the same character cycles
   * through the options that share it. So this reads the options out of the DOM,
   * presses the SHORTEST UNIQUE PREFIX of the target's label, and falls back to
   * cycling — which is what a person does. Its last act on failure is to say WHY
   * (not focused any more? no option starts with that character?) rather than
   * just "timed out".
   *
   * Shared because both products have native selects and neither may be driven
   * by a synthetic `change` event: React rejects it, and a plain listener only
   * accepts it because nothing is checking. Real keys are the honest instrument.
   */
  const pickOption = async (selectExpr, wanted, what, settle) => {
    const sel = `(() => { const s = ${selectExpr}; if (!s) return null; return { value: s.value, options: [...s.options].map(o => ({ value: o.value, text: (o.textContent || "").trim() })) }; })()`;
    const info = await evaluate(`return ${sel};`);
    if (!info) throw new Error(`the ${what} select is not on the page`);
    const target = info.options.find((o) => o.value === wanted);
    if (!target) throw new Error(`no option "${wanted}" in the ${what} select: ${info.options.map((o) => o.value || "(empty)").join(", ")}`);
    if (info.value === wanted) return target.text;
    // Blur first: Chromium keeps a select's typeahead SEARCH STRING alive while
    // the element stays focused, so typing "e" straight after a pick that ended
    // in "fr" extends that search to "fre" — never a match, and the control looks
    // unfocusable while it is working perfectly. Dropping focus resets the string.
    await evaluate(`const el = ${selectExpr}; if (el) { el.blur(); el.focus(); } return true;`);
    await sleep(150);
    // A state update on the page can move focus back to body while we sleep.
    // Re-focus before a key only when focus is elsewhere: blurring resets the
    // select's typeahead string, so never blur between characters of a prefix.
    const focusSelect = () => evaluate(`const el = ${selectExpr}; if (!el) return false; if (document.activeElement !== el) el.focus(); return document.activeElement === el;`);
    await focusSelect();
    const read = async () => (settle
      ? await evaluate(`return !!(${settle});`)
      : (await evaluate(`const el = ${selectExpr}; return el ? el.value : null;`)) === wanted);

    // TYPE THE SHORTEST UNIQUE PREFIX of the option's label. One character is
    // rarely unique — "English" and "Español" both start with E — and cycling on
    // a shared character lands on whichever match follows the current one, which
    // is how switching the interface back to English stalled on French. A prefix
    // no other option shares selects the choice outright.
    const labels = info.options.map((o) => ({ value: o.value, text: (o.text || "").trim().toLowerCase() }));
    const own = (target.text || "").trim().toLowerCase();
    let prefix = own.slice(0, 1);
    for (let n = 1; n <= own.length; n++) {
      const cand = own.slice(0, n);
      prefix = cand;
      if (!labels.some((o) => o.value !== wanted && o.text.startsWith(cand))) break;
    }
    // A space would open the dropdown rather than type into it, so labels needing
    // one ("United Kingdom") keep the cycling behaviour below.
    if (prefix && !prefix.includes(" ")) {
      for (const ch of prefix) { await focusSelect(); await press(ch); await sleep(60); }
      await sleep(150);
      if (await read()) return target.text;
    }
    const first = own.slice(0, 1) || "a";
    await sleep(1300); // let any half-typed search string expire before cycling
    for (let i = 0; i < info.options.length + 2; i++) {
      await focusSelect();
      await press(first);
      await sleep(90);
      if (await read()) return target.text;
    }
    // Say WHY it refused: a select that keeps its old value after a real key
    // press is either not focused any more, or has no option whose label starts
    // with the character typed. Both are visible in one line.
    const diag = await evaluate(`const s = ${selectExpr}; if (!s) return { missing: true }; s.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }); const hiddenBy = s.closest("[hidden]"); return { focused: document.activeElement === s, value: s?.value ?? null, disabled: !!s?.disabled, active: document.activeElement ? document.activeElement.tagName + ":" + String(document.activeElement.className).slice(0, 30) : null, hiddenBy: hiddenBy ? hiddenBy.getAttribute("data-assessment-step") || hiddenBy.tagName : null, labels: [...(s?.options ?? [])].map(o => (o.textContent || "").trim()).slice(0, 8) };`);
    throw new Error(`could not choose "${wanted}" in the ${what} select — it stayed on "${info.value}" (focused=${diag.focused}, disabled=${diag.disabled}, active=${diag.active}, hiddenBy=${diag.hiddenBy}, labels: ${diag.labels.join(" | ")})`);
  };

  /**
   * Evaluate an expression that RETURNS A PROMISE and hand back what it resolves
   * to.
   *
   * `evaluate` above stringifies its result inside a synchronous wrapper, so a
   * promise reaching it is stringified AS a promise (`"[object Object]"`) rather
   * than awaited — which reads as "the page returned something odd" instead of
   * "the harness could not carry the answer". A page has async work (an
   * operation, a fetch, a timer), so this exists for it.
   */
  const evaluateAsync = async (expr) => {
    const r = await send("Runtime.evaluate", {
      expression: `(async () => { const v = await (${expr}); return JSON.stringify(v === undefined ? null : v); })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "the expression threw");
    return r.result.value === undefined ? null : JSON.parse(r.result.value);
  };

  const valueOf = (expr) => evaluate(`return ${expr}?.value ?? null;`);
  const text = () => evaluate(`return (document.querySelector("main")?.innerText || "").replace(/\\n+/g, " · ").slice(0, 400);`);
  /** Everything on screen, not the first 400 characters of it — a check that
   *  scans for a raw key or an invented number must not miss it for being far
   *  down the page. */
  const allText = () => evaluate(`return (document.querySelector("main")?.innerText || "").replace(/\\n+/g, " · ");`);

  return { evaluate, evaluateAsync, goto, waitFor, rectOf, clickExpr, press, typeInto, pickOption, valueOf, text, allText };
}

/** FINISH A TEACHER'S SIGN-IN WHEREVER THE PRODUCT PUTS THEM.
 *
 *  A teacher whose profile is complete lands on their own console: the sign-in
 *  decision reads the RECORD (lib/app-state.ts#returningLearnerDestination), and
 *  a completed record does not replay setup. A teacher who has not finished
 *  setup still sees the name step. Walks differ in their fixtures, never in what
 *  the product does — and this landing rule was written correctly in one walk
 *  and left stale in others, where each stale copy failed on the CORRECT
 *  behaviour. One owner, so the next landing change is one edit.
 */
export async function finishTeacherIfShown(p, name = "teacher") {
  await p.waitFor(
    `return location.pathname === "/teacher" || ` +
      `(!document.querySelector("main input[type=email]") && !!document.querySelector("main input[type=text]"));`,
    "the teacher's landing after signing in",
    30000,
  );
  if ((await p.evaluate(`return location.pathname`)) !== "/teacher") {
    if (!(await p.valueOf(`document.querySelector("main input[type=text]")`))) {
      await p.typeInto(`document.querySelector("main input[type=text]")`, name, "the teacher display name");
    }
    await p.clickExpr(
      `[...document.querySelectorAll("main button")].find(b => (b.textContent || "").trim().startsWith("Teacher"))`,
      "the teacher finish button",
    );
  }
  await p.waitFor(`return location.pathname === "/teacher";`, "the teacher console", 30000);
}
