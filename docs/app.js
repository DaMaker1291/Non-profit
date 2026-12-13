/* OpenMind — the static build's application.
 *
 * This is the loop the server runs, run in a browser: an answer becomes an
 * evidence event, the event is appended to an append-only ledger, the learner
 * model is REPLAYED from that ledger, and the next action comes from the one
 * decision door. No step is skipped and no shortcut is taken — the difference
 * from the deployment is only WHO holds the ledger:
 *
 *   server build   route handler holds the ledger and the answer key
 *   this build     your browser holds both, because there is no server
 *
 * That difference is stated to the learner (footer, and the access page) rather
 * than hidden. It is the one thing a static host cannot provide: a client that
 * grades itself and keeps its own history is self-reported evidence.
 */
(function () {
  "use strict";

  var E = window.OpenMindEngine;
  var root = document.getElementById("view");

  if (!E) {
    root.innerHTML = "<p>This build could not load its engine. Reload the page; if it persists, the published bundle is incomplete.</p>";
    return;
  }

  var DB_KEY = "openmind.static.v1";

  // ── Storage ───────────────────────────────────────────────────────────────
  // One device, one learner, one blob. The LEDGER is the engine's own
  // in-memory store (lib/ledger.ts), hydrated from that blob and dumped back
  // after every append — so the idempotence rule is the engine's, not a copy of
  // it written in HTML.

  function load() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      if (!raw) return { ledgers: {}, profiles: {}, ui: { lang: "en", learnerId: null } };
      var parsed = JSON.parse(raw);
      return {
        ledgers: parsed.ledgers || {},
        profiles: parsed.profiles || {},
        ui: parsed.ui || { lang: "en", learnerId: null },
      };
    } catch (e) {
      return { ledgers: {}, profiles: {}, ui: { lang: "en", learnerId: null } };
    }
  }

  var db = load();
  var LEDGER = E.ledger.memoryLedger(db.ledgers);

  function save() {
    db.ledgers = LEDGER.dump();
    try {
      localStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (e) {
      /* A full or blocked storage means the next answer is not durable, and the
         answer path says so instead of pretending it was recorded. */
      return false;
    }
    return true;
  }

  // ── Language ──────────────────────────────────────────────────────────────

  function lang() {
    return db.ui.lang || "en";
  }
  function t(key) {
    return E.i18n.translator(lang())(key);
  }
  function fill(s, vars) {
    return E.i18n.fill(String(s == null ? "" : s), vars || {});
  }
  function ctitle(id) {
    return E.contentI18n.ctitle(lang(), id);
  }
  /** A key's text, or "" when NO dictionary defines it. The translator renders a
   *  key nobody defines as its own name, which is a fine development signal and
   *  a bad thing to show a learner — so surfaces ask this first. */
  function maybe(key) {
    var s = t(key);
    return s === key ? "" : s;
  }
  /** A course tier's label, named the way every other surface names it.
   *
   *  `levelLabel` (lib/content-i18n.ts) is the repo's ONE owner of this: it
   *  reads `lvl.<tier>`, appends the qualification's own label ("AS", "Class
   *  10", "Digital SAT"), and falls back to that label when the tier has no
   *  translation. This build hand-rolled the lookup as `t("lvl." + level.id)`
   *  instead, and there is no `lvl.as`, `lvl.a2`, `lvl.class10`, `lvl.sat` or
   *  `lvl.matric` key — 33 of the 39 level ids in lib/specifications.ts — so
   *  Home read "maths · A-Level (lvl.as)": a raw key where a learner's own
   *  course should be named. `maybe()` is not the fix: a key defined in `en`
   *  and missing elsewhere renders in ENGLISH, which is how a translated
   *  interface grows an English label with no raw key to notice. */
  function levelName(lv) {
    if (!lv) return "";
    var label = E.contentI18n.levelLabel(lang(), lv.tier, lv.name);
    return /^lvl\./.test(label) ? lv.name || lv.id || "" : label;
  }

  // ── The learner ───────────────────────────────────────────────────────────

  function me() {
    var id = db.ui.learnerId;
    return id ? db.profiles[id] || null : null;
  }
  function saveProfile(state) {
    db.profiles[state.profile.id] = state;
    save();
  }
  function profileId() {
    return db.ui.learnerId;
  }
  function subjectOf() {
    var st = me();
    var list = (st && st.profile.subjects) || [];
    return list[0] || "maths";
  }
  function activeSpec(subject) {
    var st = me();
    return E.specifications.specForProfile(st.profile, subject || subjectOf());
  }

  /** The learner's ledger, as the decision door wants it. */
  function events() {
    return LEDGER.read(profileId());
  }

  /** THE ONE DOOR. Every "what next?" on this page comes through here.
   *
   *  `tt` is not decoration: the engine composes its reason, its "why now" and
   *  its expected outcome from i18n keys, and without a translator it falls back
   *  to its own English table — which is how a learner reading Arabic gets an
   *  Arabic interface around an English recommendation. The server passes the
   *  learner's language here too; this build passes the interface language it is
   *  actually rendering in. */
  function decide(max) {
    var st = me();
    var ev = events();
    var ctx = E.decision.decisionContext(st, ev);
    return E.decision.decide(ctx, { max: max || 4, title: ctitle, tt: E.i18n.translator(lang()) });
  }

  function projection() {
    return E.evidence.projectLearner(events());
  }

  // ── Course, concepts, served questions ───────────────────────────────────

  function hasQuestions(conceptId) {
    return E.questions.hasGenerator(conceptId);
  }

  function coursesFor(subject) {
    var st = me();
    return E.specifications.specOptionsFor(st.profile.country || "XX", subject);
  }

  function board() {
    var st = me();
    return st.profile.board;
  }

  /** The concept list a learner actually sees, for one subject: the ideas their
   *  course covers, each marked with whether questions exist for it. Nothing is
   *  hidden and nothing is invented — a concept with no bank is shown as having
   *  no questions rather than being quietly dropped or faked. */
  function conceptList(subject) {
    var active = activeSpec(subject);
    var covered = E.specifications.coverageOf(active);
    var inCourse = covered.filter(function (c) { return c.subject === subject; });
    var list = inCourse.length ? inCourse : E.genome.bySubject(subject);
    return list.map(function (c) {
      return { id: c.id, title: ctitle(c.id), blurb: E.contentI18n.cblurb(lang(), c.id), stage: c.stage, ready: hasQuestions(c.id) };
    }).sort(function (a, b) { return a.stage - b.stage || a.title.localeCompare(b.title); });
  }

  function subjectsInGenome() {
    var out = [];
    E.genome.CONCEPTS.forEach(function (c) { if (out.indexOf(c.subject) < 0) out.push(c.subject); });
    return out;
  }

  /** PRACTICE DIFFICULTY IS NOT DECIDED HERE.
   *
   *  The tier is the anchor and the learner's own record moves the rung — but
   *  that decision belongs to `lib/operations.ts#servePractice`, which the
   *  server's serve action calls too. This page used to hold a copy of it (the
   *  band from the concept's own subject, the due check, the nearest-band draw,
   *  the already-served keys), and the copy had ALREADY drifted from the route:
   *  a learner sitting two courses got one depth from the server and another
   *  from this page. One decision, reached through the bundle, for both.
   *
   *  What the page still owns is what it always owned: what to DRAW it with (a
   *  fresh seed), what to keep on screen, and persisting the state the
   *  operation staged into. */
  function serveQuestion(conceptId) {
    var st = me();
    var served = E.operations.servePractice({ state: st, conceptId: conceptId, lang: lang() });
    if (!served.ok) return null;
    // The staging is STATE (which item is out for grading, which item keys this
    // concept has already spent), so it is saved with everything else rather
    // than living in a variable this page keeps for as long as the tab does.
    saveProfile(st);
    return { q: served.served.question, info: served.served.aim };
  }

  /** A question reframed through this learner's curriculum vocabulary. */
  function questionText(q) {
    if (lang() !== "en") return q.prompt;
    return E.specifications.applyTerminology(q.prompt, board());
  }
  function explanationText(s) {
    if (lang() !== "en") return s;
    return E.specifications.applyTerminology(s, board());
  }

  // ── The write path: answer → event → append → replay → adopt ────────────

  /** Record one answer. Returns true when the evidence is DURABLY recorded and
   *  the model has moved with it; false when it is not, in which case the model
   *  has not moved either. That is the whole contract. */
  function recordAnswer(opts) {
    var st = me();
    var q = opts.question;
    var disposition = E.operations.answerDisposition(st, q.conceptId, q.id);
    var source = opts.attribution ? opts.attribution.source : disposition.source;
    var ev = E.evidence.answerEvidence({
      learnerId: profileId(),
      at: Date.now(),
      subject: q.subject || (E.genome.getConcept(q.conceptId) || {}).subject || null,
      conceptId: q.conceptId,
      specificationId: st.profile.spec || null,
      questionId: q.id,
      correct: opts.correct,
      chosen: opts.chosen,
      source: source,
      // The canonical number a TYPED answer was, or null for a picked option —
      // the same field the server records, so a rebuilt model from the offline
      // ledger matches one built online.
      givenValue: opts.givenValue == null ? null : opts.givenValue,
      // ── WHAT THIS ANSWER DEMONSTRATED IS NOT THE CALLER'S TO DECLARE ────
      // `mode`, `hints` and `source` come from what the serve STAGED — the
      // hint ledger, the transfer stage, the retrieval stage — through
      // E.operations.answerDisposition, the same operation the server grades
      // by. This page used to be handed all three by whichever handler called
      // it (`practice.hints > 0 ? "guided" : "independent"`), which is a
      // surface's claim about itself; the consequence is that a page could put
      // "you did this on your own" over work it had just helped with, and the
      // ledger would record it that way for ever.
      //
      // A SITTING WHOSE DOOR OWNS ITS OWN ATTRIBUTION passes `attribution`:
      // the diagnostic is the only one, because app/api/diagnostic records its
      // probes as `source: "diagnostic"` with no help taken, and this page
      // mirrors that door rather than inventing a rule beside it.
      mode: opts.attribution ? opts.attribution.mode : disposition.mode,
      hints: opts.attribution ? opts.attribution.hints : disposition.hints,
      ms: opts.ms == null ? null : opts.ms,
      tags: q.misconceptionTags || [],
      deviceAt: E.evidence.deviceClaimAt(opts.deviceAt, Date.now()),
    });
    E.ledger.commitAndProject(profileId(), st, [ev], LEDGER);
    if (!save()) {
      // The blob could not be written: the ledger in memory has it, the device
      // does not. Say so rather than implying it is safe.
      toast(t("err.unknown"));
    }
    saveProfile(st);
    return true;
  }

  function recordHint(question) {
    var st = me();
    // The hint LEDGER moves before the event does. Independence is deduced from
    // what was actually handed out, so the count is written where the hint is
    // given — and the number the button shows is that count, not a view
    // variable beside it (which is how "Hint (0)" once sat next to "Hint 1").
    var count = E.operations.noteHint(st, question.id);
    var ev = E.evidence.hintEvidence({
      learnerId: profileId(),
      at: Date.now(),
      subject: question.subject || null,
      conceptId: question.conceptId,
      specificationId: st.profile.spec || null,
      questionId: question.id,
      level: 1,
    });
    E.ledger.commitAndProject(profileId(), st, [ev], LEDGER);
    save();
    saveProfile(st);
    return count;
  }

  // ── Small DOM helpers ─────────────────────────────────────────────────────

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /** MATHS, DRAWN — the same spans the React surfaces draw (lib/math-text.ts).
   *  `5/6`, `10^4`, `sqrt(18)` and `x_{n+1}` are what an author can type; this is
   *  what a learner reads. The payloads recurse, because `1/2^3` has a power in
   *  its denominator. */
  function mathSpansHtml(raw) {
    return E.mathText.mathSpans(String(raw == null ? "" : raw)).map(function (span) {
      switch (span.kind) {
        case "text": return esc(span.text);
        case "sup": return "<sup>" + mathSpansHtml(span.text) + "</sup>";
        case "sub": return "<sub>" + mathSpansHtml(span.text) + "</sub>";
        case "times": return "\u00d7";
        case "approx": return "\u2248";
        case "radical":
          return '<span class="mrad"><span class="mrad-sign" aria-hidden="true">\u221a</span>' +
            '<span class="mrad-body">' + mathSpansHtml(span.text) + "</span></span>";
        case "matrix":
          // A grid, the same drawing the React surface makes: a column of rows
          // inside drawn brackets (see the .mmatrix rules in app.css). The
          // accessible name is the authored form, because a row boundary is not
          // something a reader can hear from the cells in order.
          return '<span class="mmatrix" role="img" aria-label="' + esc(span.raw) + '">' +
            '<span class="mmatrix-body">' + span.rows.map(function (row) {
              return '<span class="mmatrix-row">' + row.map(function (cell) {
                return '<span class="mmatrix-cell">' + mathSpansHtml(cell) + "</span>";
              }).join("") + "</span>";
            }).join("") + "</span></span>";
        case "frac":
          return '<span class="mfrac"><span class="mfrac-n">' + mathSpansHtml(span.numerator) +
            '</span><span class="sr-only">/</span><span class="mfrac-d">' + mathSpansHtml(span.denominator) + "</span></span>";
      }
      return "";
    }).join("");
  }

  /** …AND SCOPED UNDER `.math`, WHICH IS WHAT MAKES THE DRAWING APPLY. The rules
   *  that set a fraction stacked, a radical's vinculum or a matrix's brackets are
   *  written under `.math` so they cannot restyle a superscript elsewhere in the
   *  page; the React renderer supplies that wrapper itself
   *  (components/math-text.tsx), and this build did not: on the published twin
   *  every fraction was drawn as `5` `/` `6` on one line while the app stacked
   *  it (measured in a browser: `.mfrac` computed `display: inline`).
   *  One wrapper, at the one place the HTML is produced, is the fix. */
  function mathHtml(raw) {
    return '<span class="math">' + mathSpansHtml(raw) + "</span>";
  }

  /** A prompt drawn as what it is: prose in the question's voice, a code block
   *  in monospace. The split is the same one the React surfaces use
   *  (lib/prompt.ts), so both builds set a code question identically — and the
   *  prose inside it is set as maths by the same formatter. */
  function promptHtml(text) {
    return E.prompt.splitPrompt(String(text == null ? "" : text)).map(function (seg) {
      return seg.kind === "code" ? '<pre class="qcode">' + esc(seg.text) + "</pre>" : mathHtml(seg.text);
    }).join("");
  }
  // ── Figures: the drawing, from the spec both products carry ──────────────
  //
  // A FIGURE IS DATA (a `FigureSpec`), and drawing it is what makes some
  // questions answerable at all. This build had NO renderer, so an offline
  // learner was served items that ask about a scatter graph, a labelled right
  // triangle or a marked sector with no drawing under them — measured at 26 of 40
  // draws on `coordinates` and `pythagoras`, both concepts a learner meets in the
  // pilot. A lesson figure was dropped too, leaving its caption alone.
  //
  // The GEOMETRY is `lib/figures.ts` wherever it exists — the very functions the
  // React renderer calls — so the curve cannot cross anywhere but its own roots
  // and the area model cannot print 34 for 3 × 4. What this file adds is the
  // SVG MARKUP, which is the same split it already uses for prose and maths: the
  // rule in the engine, the drawing in each renderer.
  function scale(v, lo, hi, a, b) {
    if (hi === lo) return (a + b) / 2;
    return a + ((v - lo) / (hi - lo)) * (b - a);
  }

  /** The visible part of a segment inside the frame, or null (Liang–Barsky).
   *  A line running past the frame is clipped by the SVG anyway, but its LABEL is
   *  placed at its end — so the segment is trimmed first, and the label lands on
   *  the end a learner can actually see. */
  function clipSegment(x1, y1, x2, y2, xMin, xMax, yMin, yMax) {
    var t0 = 0, t1 = 1;
    var dx = x2 - x1, dy = y2 - y1;
    var p = [-dx, dx, -dy, dy];
    var q = [x1 - xMin, xMax - x1, y1 - yMin, yMax - y1];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) {
        if (q[i] < 0) return null;
        continue;
      }
      var r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return null;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return null;
        if (r < t1) t1 = r;
      }
    }
    return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
  }

  function svgWrap(w, h, parts, style) {
    return '<svg viewBox="0 0 ' + w + " " + h + '" role="presentation" aria-hidden="true"' +
      (style ? ' style="' + style + '"' : "") + ">" + parts.join("") + "</svg>";
  }

  function pieSvg(spec) {
    // THE GEOMETRY IS THE APP'S, NOT A SECOND COPY OF IT. This function used to
    // compute the arc itself — start at 12 o'clock, sweep clockwise, large-arc
    // flag above 180° — in a second language, against a spec the React renderer
    // read separately. One rounding difference and the offline chart disagrees
    // with the caption printed beside it while both look plausible.
    var L = E.figures.pieLayout(spec);
    var c = L.cx, cy = L.cy, R = L.radius;
    var parts = ['<circle cx="' + c + '" cy="' + cy + '" r="' + R + '" fill="var(--surface-sunken)" stroke="var(--line)" stroke-width="1.5"/>'];
    if (L.full) {
      parts.push('<circle cx="' + c + '" cy="' + cy + '" r="' + R + '" fill="var(--accent)"/>');
    } else if (L.degrees > 0) {
      parts.push('<path d="M ' + c + " " + cy + " L " + L.arcFrom[0].toFixed(2) + " " + L.arcFrom[1].toFixed(2) +
        " A " + R + " " + R + " 0 " + (L.largeArc ? 1 : 0) + " 1 " + L.arcTo[0].toFixed(2) + " " + L.arcTo[1].toFixed(2) +
        ' Z" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>');
    }
    // The equal cuts, when the spec asks for them: the same shading read as
    // "four of six" rather than "a lot". Over the fill, under the caption.
    for (var di = 0; di < L.divisions.length; di++) {
      var a = -Math.PI / 2 + (L.divisions[di] * Math.PI) / 180;
      parts.push('<line x1="' + c + '" y1="' + cy + '" x2="' + (c + R * Math.cos(a)).toFixed(2) +
        '" y2="' + (cy + R * Math.sin(a)).toFixed(2) + '" stroke="var(--line)" stroke-width="1.25"/>');
    }
    // The caption sits UNDER the chart in the page's own ink: drawn on the pie it
    // was painted in the on-fill colour, which is only legible where the fill is —
    // and a 30° wedge does not reach the middle of the circle.
    if (L.labelText) {
      var caption = L.labelText;
      var usable = L.width - 12, fontSize = 15;
      while (fontSize > 10 && caption.length * fontSize * 0.55 > usable) fontSize -= 1;
      parts.push('<text x="' + c + '" y="' + (cy + R + 22) + '" text-anchor="middle" font-size="' + fontSize +
        '" font-weight="700" fill="var(--text)">' + esc(caption) + "</text>");
    }
    return svgWrap(L.width, L.height, parts);
  }

  function rightTriangleSvg(spec) {
    var W = 340, H = 250, PAD = 42;
    var legA = Number(spec.legA) || 0, legB = Number(spec.legB) || 0;
    var unit = spec.unit || "";
    var maxW = W - PAD * 2, maxH = H - PAD * 2;
    var ratio = legA > 0 && legB > 0 ? legB / legA : 0.75;
    var w = maxW, h = w * ratio;
    if (h > maxH) { h = maxH; w = ratio > 0 ? h / ratio : maxW; }
    var ox = PAD, baseY = H - PAD, bx = ox + w, cy = baseY - h;
    var at = function (v) { return v + unit; };
    var parts = [
      '<polygon points="' + ox + "," + baseY + " " + bx + "," + baseY + " " + ox + "," + cy +
        '" fill="var(--surface-sunken)" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>',
      // The right-angle square: the one mark that makes this readable as a right
      // triangle rather than an arbitrary one.
      '<polygon points="' + (ox + 16) + "," + baseY + " " + (ox + 16) + "," + (baseY - 16) + " " + ox + "," + (baseY - 16) +
        '" fill="none" stroke="var(--accent)" stroke-width="2"/>',
      '<text x="' + (ox + w / 2) + '" y="' + (baseY + 26) + '" text-anchor="middle" font-size="15" font-weight="700" fill="var(--text)">' +
        esc(spec.labelA ? at(legA) : "?") + "</text>",
      '<text x="' + (ox - 12) + '" y="' + (cy + h / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="700" fill="var(--text)">' +
        esc(spec.labelB ? at(legB) : "?") + "</text>",
      '<text x="' + (ox + w / 2 + 16) + '" y="' + (cy + h / 2 - 8) + '" font-size="15" font-weight="700" fill="var(--text)">' +
        esc(spec.labelC ? at(Math.round(Math.hypot(legA, legB) * 1000) / 1000) : "?") + "</text>",
    ];
    return svgWrap(W, H, parts);
  }

  function axesSvg(spec) {
    var SIDE = 340, PAD = 30;
    var xMin = spec.xMin, xMax = spec.xMax, yMin = spec.yMin, yMax = spec.yMax;
    var X = function (v) { return scale(v, xMin, xMax, PAD, SIDE - PAD); };
    var Y = function (v) { return SIDE - PAD - scale(v, yMin, yMax, 0, SIDE - PAD * 2); };
    var span = Math.max(xMax - xMin, yMax - yMin);
    var labelEvery = span <= 14 ? 1 : Math.ceil(span / 12);
    var parts = [];
    for (var vx = Math.ceil(xMin); vx <= Math.floor(xMax); vx++) {
      parts.push('<line x1="' + X(vx) + '" y1="' + Y(yMin) + '" x2="' + X(vx) + '" y2="' + Y(yMax) + '" stroke="var(--line-soft)" stroke-width="1"/>');
    }
    for (var vy = Math.ceil(yMin); vy <= Math.floor(yMax); vy++) {
      parts.push('<line x1="' + X(xMin) + '" y1="' + Y(vy) + '" x2="' + X(xMax) + '" y2="' + Y(vy) + '" stroke="var(--line-soft)" stroke-width="1"/>');
    }
    // An axis is drawn only where it belongs: a frame whose range excludes zero
    // has no x-axis in it, and drawing one at the edge would lie.
    if (yMin <= 0 && yMax >= 0) parts.push('<line x1="' + X(xMin) + '" y1="' + Y(0) + '" x2="' + X(xMax) + '" y2="' + Y(0) + '" stroke="var(--line)" stroke-width="1.5"/>');
    if (xMin <= 0 && xMax >= 0) parts.push('<line x1="' + X(0) + '" y1="' + Y(yMin) + '" x2="' + X(0) + '" y2="' + Y(yMax) + '" stroke="var(--line)" stroke-width="1.5"/>');
    for (var lx = Math.ceil(xMin); lx <= Math.floor(xMax); lx++) {
      // Tick labels live OUTSIDE the plot: under the bottom frame for x, left
      // of the left frame for y. Setting them on the axes put them inside the
      // plotting area, through the curve, with the two axes' labels colliding
      // at the origin.
      if (lx === 0 || lx % labelEvery !== 0) continue;
      parts.push('<text x="' + X(lx) + '" y="' + (Y(yMin) + 15) +
        '" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">' + lx + "</text>");
    }
    for (var ly = Math.ceil(yMin); ly <= Math.floor(yMax); ly++) {
      if (ly === 0 || ly % labelEvery !== 0) continue;
      parts.push('<text x="' + (X(xMin) - 7) + '" y="' + (Y(ly) + 4) +
        '" text-anchor="end" font-size="12.5" fill="var(--text-muted)">' + ly + "</text>");
    }
    // The axes name their quantities. The React renderer has always drawn these;
    // the published twin used to leave a learner to infer which axis was time,
    // distance or velocity from the caption.
    if (spec.xLabel) {
      parts.push('<text data-axis-title="true" x="' + ((X(xMin) + X(xMax)) / 2) + '" y="' + (SIDE + 6) +
        '" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">' + esc(spec.xLabel) + "</text>");
    }
    if (spec.yLabel) {
      // Ten units, not six: a rotated label centred at 6 extends about half a
      // line-height past the viewBox's left edge, so the frame clips it.
      parts.push('<text data-axis-title="true" x="10" y="' + (SIDE / 2) + '" transform="rotate(-90 10 ' + (SIDE / 2) +
        ')" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">' + esc(spec.yLabel) + "</text>");
    }
    if (spec.curve) {
      var curve = E.figures.parabolaLayout({ a: spec.curve.a, b: spec.curve.b, c: spec.curve.c, xMin: xMin, xMax: xMax, yMin: yMin, yMax: yMax });
      if (spec.shadeUnderCurve) {
        var areaPts = [].concat.apply([], curve.runs);
        if (areaPts.length > 1) {
          var areaD = 'M ' + X(areaPts[0][0]).toFixed(2) + ' ' + Y(yMin).toFixed(2);
          areaPts.forEach(function (pt) { areaD += ' L ' + X(pt[0]).toFixed(2) + ' ' + Y(pt[1]).toFixed(2); });
          areaD += ' L ' + X(areaPts[areaPts.length - 1][0]).toFixed(2) + ' ' + Y(yMin).toFixed(2) + ' Z';
          parts.push('<path d="' + areaD + '" fill="var(--accent)" fill-opacity="0.14" stroke="none"/>');
        }
      }
      curve.runs.forEach(function (run) {
        var d = run.map(function (pt, j) {
          return (j === 0 ? "M " : "L ") + X(pt[0]).toFixed(2) + " " + Y(pt[1]).toFixed(2);
        }).join(" ");
        parts.push('<path d="' + d + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>');
      });
    }
    (spec.lines || []).forEach(function (l) {
      var c = clipSegment(l.from[0], l.from[1], l.to[0], l.to[1], xMin, xMax, yMin, yMax);
      if (!c) return;
      parts.push('<line x1="' + X(c[0]) + '" y1="' + Y(c[1]) + '" x2="' + X(c[2]) + '" y2="' + Y(c[3]) +
        '" stroke="var(--accent)" stroke-width="2.5"' + (l.dashed ? ' stroke-dasharray="6 5"' : "") + "/>");
      if (l.arrow) {
        var ex = X(c[2]), ey = Y(c[3]), ang = Math.atan2(ey - Y(c[1]), ex - X(c[0])), size = 8;
        var back = ang + Math.PI;
        parts.push('<polygon points="' + ex + ',' + ey + ' ' + (ex + Math.cos(back + 0.4) * size) + ',' + (ey + Math.sin(back + 0.4) * size) + ' ' + (ex + Math.cos(back - 0.4) * size) + ',' + (ey + Math.sin(back - 0.4) * size) + '" fill="var(--accent)"/>');
      }
      if (l.label) {
        var at = l.labelAt || "end";
        var lx = at === "start" ? X(c[0]) : at === "middle" ? (X(c[0]) + X(c[2])) / 2 : X(c[2]);
        var ly = at === "start" ? Y(c[1]) : at === "middle" ? (Y(c[1]) + Y(c[3])) / 2 : Y(c[3]);
        // The same guards as the React renderer: an end label is a box and can
        // leave the frame by half its width, so anchor it inward at 55 units and
        // keep the baseline at 20 so ascenders clear the top edge.
        var anchor = lx < 55 ? "start" : lx > SIDE - 55 ? "end" : "middle";
        parts.push('<text x="' + Math.min(SIDE - 2, Math.max(2, lx)) + '" y="' + Math.max(20, ly - 8) + '" text-anchor="' + anchor + '" font-size="13" font-weight="700" fill="var(--text)">' + esc(l.label) + "</text>");
      }
    });
    if (spec.gradient) {
      var tri = E.figures.gradientLayout(spec.gradient);
      var gx0 = tri.from[0], gy0 = tri.from[1], gx1 = tri.corner[0], gy1 = tri.corner[1], gx2 = tri.to[0], gy2 = tri.to[1];
      parts.push('<path d="M ' + X(gx0) + " " + Y(gy0) + " L " + X(gx1) + " " + Y(gy1) + " L " + X(gx2) + " " + Y(gy2) +
        '" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>');
      var arm = 8, sx = gx1 >= gx0 ? -arm : arm, sy = gy1 >= gy2 ? arm : -arm;
      parts.push('<path d="M ' + (X(gx1) + sx) + " " + Y(gy1) + " L " + (X(gx1) + sx) + " " + (Y(gy1) + sy) + " L " + X(gx1) + " " + (Y(gy1) + sy) +
        '" fill="none" stroke="var(--accent)" stroke-width="1.5"/>');
      // The legs carry their OWN lengths and deliberately not the quotient:
      // rise ÷ run is the calculation the lesson asks for.
      parts.push('<text x="' + ((X(gx0) + X(gx1)) / 2) + '" y="' + (Y(gy1) + (gy1 >= gy0 ? 15 : -7)) +
        '" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">' + esc(tri.runLabel) + "</text>");
      parts.push('<text x="' + (X(gx1) + (gx1 >= gx0 ? 7 : -7)) + '" y="' + ((Y(gy1) + Y(gy2)) / 2 + 4) + '" text-anchor="' +
        (gx1 >= gx0 ? "start" : "end") + '" font-size="11.5" font-weight="700" fill="var(--text)">' + esc(tri.riseLabel) + "</text>");
    }
    (spec.points || []).forEach(function (p) {
      parts.push('<circle cx="' + X(p.at[0]) + '" cy="' + Y(p.at[1]) + '" r="5.5" fill="' +
        (p.open ? "var(--surface)" : "var(--accent)") + '" stroke="var(--accent)" stroke-width="2.5"/>');
      if (p.label) {
        // Haloed, like the React renderer: a label over a grid line (or over the
        // line it names) is otherwise half-illegible.
        parts.push('<text x="' + (X(p.at[0]) + 10) + '" y="' + (Y(p.at[1]) - 9) + '" font-size="12.5" font-weight="700" fill="var(--text)" ' +
          'stroke="var(--surface)" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + esc(p.label) + "</text>");
      }
    });
    return svgWrap(SIDE, spec.xLabel ? SIDE + 14 : SIDE, parts);
  }

  function numberLineSvg(spec) {
    var L = E.figures.numberLineLayout(spec);
    var LIFT = 30, PAD = 28;
    var jy = L.baselineY - LIFT;
    var sign = L.direction === "right" ? 1 : L.direction === "left" ? -1 : 0;
    var head = 8;
    var parts = ['<line x1="' + (PAD - 12) + '" y1="' + L.baselineY + '" x2="' + (L.width - PAD + 12) + '" y2="' + L.baselineY + '" stroke="var(--line)" stroke-width="1.5"/>'];
    L.ticks.forEach(function (tk) {
      parts.push('<line x1="' + tk.x + '" y1="' + (L.baselineY - 5) + '" x2="' + tk.x + '" y2="' + (L.baselineY + 5) + '" stroke="var(--line)" stroke-width="1.5"/>');
      parts.push('<text x="' + tk.x + '" y="' + (L.baselineY + 21) + '" text-anchor="middle" font-size="12" fill="var(--text-muted)">' + tk.value + "</text>");
    });
    if (sign !== 0) {
      parts.push('<line x1="' + L.fromX + '" y1="' + jy + '" x2="' + (L.toX - sign * head * 1.4) + '" y2="' + jy + '" stroke="var(--accent)" stroke-width="2.5"/>');
      parts.push('<polygon points="' + L.toX + "," + jy + " " + (L.toX - sign * head * 1.6) + "," + (jy - head * 0.75) + " " +
        (L.toX - sign * head * 1.6) + "," + (jy + head * 0.75) + '" fill="var(--accent)"/>');
    }
    parts.push('<line x1="' + L.fromX + '" y1="' + (L.baselineY - 6) + '" x2="' + L.fromX + '" y2="' + (jy - 4) + '" stroke="var(--line-soft)" stroke-width="1.5" stroke-dasharray="4 4"/>');
    parts.push('<line x1="' + L.toX + '" y1="' + (L.baselineY - 6) + '" x2="' + L.toX + '" y2="' + (jy - 4) + '" stroke="var(--line-soft)" stroke-width="1.5" stroke-dasharray="4 4"/>');
    parts.push('<text x="' + L.fromX + '" y="' + (jy - 12) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + esc(String(spec.from)) + "</text>");
    parts.push('<text x="' + L.toX + '" y="' + (jy - 12) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + esc(String(spec.to)) + "</text>");
    return svgWrap(L.width, L.height, parts);
  }

  function balanceSvg(spec) {
    var L = E.figures.balanceLayout(spec);
    var parts = [
      '<line x1="' + L.beam.x1 + '" y1="' + L.beam.y + '" x2="' + L.beam.x2 + '" y2="' + L.beam.y + '" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>',
      '<polygon points="' + L.fulcrum.x + "," + L.fulcrum.y + " " + (L.fulcrum.x - 14) + "," + L.fulcrum.baseY + " " +
        (L.fulcrum.x + 14) + "," + L.fulcrum.baseY + '" fill="var(--surface-sunken)" stroke="var(--line)" stroke-width="1.5"/>',
      '<line x1="' + L.fulcrum.x + '" y1="' + L.fulcrum.y + '" x2="' + L.fulcrum.x + '" y2="' + L.fulcrum.baseY + '" stroke="var(--line)" stroke-width="1.5"/>',
    ];
    L.pans.forEach(function (pan) {
      parts.push('<line x1="' + pan.centreX + '" y1="' + L.beam.y + '" x2="' + pan.centreX + '" y2="' + pan.topY + '" stroke="var(--line)" stroke-width="1.5"/>');
      // The vessel's depth is the layout's, not a constant: a fixed 20px pan was
      // drawn around contents that overflowed it (bags above the rim, the fourth
      // row of weights through the floor), which is a picture of a different
      // equation from the one beside it.
      parts.push('<path d="M ' + (pan.centreX - pan.width / 2) + " " + pan.topY + " L " + (pan.centreX + pan.width / 2) + " " + pan.topY +
        " L " + (pan.centreX + pan.width / 2 - 6) + " " + pan.bottomY + " L " + (pan.centreX - pan.width / 2 + 6) + " " + pan.bottomY +
        ' Z" fill="var(--surface-sunken)" stroke="var(--line)" stroke-width="1.5"/>');
      pan.bags.forEach(function (b) {
        parts.push('<rect x="' + b.x + '" y="' + b.y + '" width="18" height="26" rx="4" fill="var(--accent)" opacity="0.85"/>');
      });
      pan.units.forEach(function (u) {
        parts.push('<circle cx="' + u.x + '" cy="' + u.y + '" r="7" fill="var(--accent)" opacity="0.55"/>');
      });
      // WHAT THE PAN HOLDS, written under it: a learner should not have to count
      // twenty weights to see that the right side of 3x + 5 = 20 is 20, and the
      // string comes from the layout, so it cannot say a different equation.
      parts.push('<text x="' + pan.centreX + '" y="' + pan.labelY + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + esc(pan.label) + "</text>");
    });
    return svgWrap(L.width, L.height, parts);
  }

  function rectangleSvg(spec) {
    var L = E.figures.rectangleLayout(spec);
    var parts = [];
    // The sides carry their dimensions in the app; they must do the same here.
    // Without them the twin drew an area model whose 12 could not be checked
    // against the 3 and 4 that produced it.
    spec.widthParts.forEach(function (part, i) {
      var x = (L.colX[i] + L.colX[i + 1]) / 2;
      parts.push('<text x="' + x + '" y="' + (L.height - 4) +
        '" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">' + esc(part.label) + "</text>");
    });
    spec.heightParts.forEach(function (part, i) {
      var y = (L.rowY[i] + L.rowY[i + 1]) / 2;
      var lx = Math.max(9, L.colX[0] - 7);
      parts.push('<text x="' + lx + '" y="' + y + '" text-anchor="middle" font-size="12.5" fill="var(--text-muted)" transform="rotate(-90 ' + lx + ' ' + y + ')">' + esc(part.label) + "</text>");
    });
    L.cells.forEach(function (cell) {
      var w = cell.w - 4, h = cell.h - 4;
      parts.push('<rect x="' + (cell.x + 2) + '" y="' + (cell.y + 2) + '" width="' + Math.max(0, w) + '" height="' + Math.max(0, h) +
        '" fill="' + (cell.emphasis ? "var(--accent)" : "var(--surface-sunken)") + '" fill-opacity="' + (cell.emphasis ? 0.22 : 1) +
        '" stroke="' + (cell.emphasis ? "var(--accent)" : "var(--line)") + '" stroke-width="' + (cell.emphasis ? 2.5 : 1.5) + '" rx="3"/>');
      parts.push('<text x="' + (cell.x + cell.w / 2) + '" y="' + (cell.y + cell.h / 2 + 5) + '" text-anchor="middle" font-size="' +
        Math.max(12.5, Math.min(18, Math.min(cell.w, cell.h) / 2.2)) + '" font-weight="700" fill="var(--text)">' + esc(cell.label) + "</text>");
    });
    return svgWrap(L.width, L.height, parts);
  }

  function surdSquareSvg(spec) {
    var L = E.figures.surdSquareLayout(spec);
    // A spec whose parts cannot tile the square draws NOTHING: a ragged last row
    // would picture a division that does not exist, and an exact tiling is this
    // figure's entire claim.
    if (!L.exact || !L.cells.length) return "";
    var parts = [];
    L.cells.forEach(function (c) {
      parts.push('<rect x="' + c.x + '" y="' + c.y + '" width="' + c.w + '" height="' + c.h + '" fill="var(--surface-sunken)" stroke="var(--line)" stroke-width="1"/>');
    });
    var first = L.cells[0], last = L.cells[L.cells.length - 1];
    parts.push('<rect x="' + first.x + '" y="' + first.y + '" width="' + first.w * L.n + '" height="' + first.h * L.n + '" fill="none" stroke="var(--line)" stroke-width="2.5"/>');
    parts.push('<text x="' + (last.x + last.w / 2) + '" y="' + (last.y + last.h / 2 + 5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">' + esc(L.cellLabel) + "</text>");
    // The EDGE label is the point: five small sides along one edge is 5√2.
    parts.push('<text x="' + first.x + '" y="' + (first.y - 10) + '" text-anchor="start" font-size="13" font-weight="700" fill="var(--text)">' + esc(L.sideLabel) + "</text>");
    return svgWrap(L.width, L.height, parts);
  }

  function particlesSvg(spec) {
    var L = E.figures.particlesLayout(spec);
    var parts = [
      '<line x1="' + L.arrow.x1 + '" y1="' + L.arrow.y + '" x2="' + (L.arrow.x2 - 8) + '" y2="' + L.arrow.y + '" stroke="var(--accent)" stroke-width="2.5"/>',
      '<polygon points="' + L.arrow.x2 + ',' + L.arrow.y + ' ' + (L.arrow.x2 - 11) + ',' + (L.arrow.y - 6) + ' ' + (L.arrow.x2 - 11) + ',' + (L.arrow.y + 6) + '" fill="var(--accent)"/>',
    ];
    [L.left, L.right].forEach(function (molecules, side) {
      molecules.forEach(function (molecule, mi) {
        molecule.bonds.forEach(function (bond) {
          var a = molecule.atoms[bond[0]], b = molecule.atoms[bond[1]];
          if (!a || !b) return;
          parts.push('<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="var(--line)" stroke-width="2"/>');
        });
        molecule.atoms.forEach(function (atom, ai) {
          parts.push('<circle cx="' + atom.x + '" cy="' + atom.y + '" r="8" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.8"/>');
          parts.push('<text x="' + atom.x + '" y="' + (atom.y + 3.5) + '" text-anchor="middle" font-size="9" font-weight="700" fill="var(--text)">' + esc(atom.label) + '</text>');
        });
      });
    });
    return svgWrap(L.width, L.height, parts);
  }

  function circuitSvg(spec) {
    var L = E.figures.circuitLayout(spec);
    var parts = [];
    L.wires.forEach(function (wire) {
      parts.push('<polyline points="' + wire.points.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') +
        '" fill="none" stroke="' + (wire.dashed ? 'var(--text-muted)' : 'var(--line)') + '" stroke-width="' + (wire.dashed ? 1.6 : 2) + '"' +
        (wire.dashed ? ' stroke-dasharray="5 4"' : '') + '/>');
    });
    parts.push('<line x1="' + (L.battery.x - 12) + '" y1="' + (L.battery.y - 8) + '" x2="' + (L.battery.x + 12) + '" y2="' + (L.battery.y - 8) + '" stroke="var(--text)" stroke-width="2.5"/>');
    parts.push('<line x1="' + (L.battery.x - 7) + '" y1="' + (L.battery.y + 8) + '" x2="' + (L.battery.x + 7) + '" y2="' + (L.battery.y + 8) + '" stroke="var(--text)" stroke-width="2.5"/>');
    parts.push('<text x="' + (L.battery.x + 17) + '" y="' + (L.battery.y - 6) + '" font-size="11" font-weight="700" fill="var(--text)">+</text>');
    parts.push('<text x="' + (L.battery.x + 17) + '" y="' + (L.battery.y + 13) + '" font-size="11" font-weight="700" fill="var(--text)">−</text>');
    var zig = 8, step = (L.resistor.x2 - L.resistor.x1) / (zig * 2);
    var d = 'M ' + L.resistor.x1 + ' ' + L.resistor.y;
    for (var i = 0; i < zig * 2; i++) {
      d += ' L ' + (L.resistor.x1 + step * (i + 1)) + ' ' + (L.resistor.y + (i % 2 === 0 ? -8 : 8));
    }
    d += ' L ' + L.resistor.x2 + ' ' + L.resistor.y;
    parts.push('<path d="' + d + '" fill="none" stroke="var(--text)" stroke-width="2.5"/>');
    parts.push('<circle cx="' + L.ammeter.x + '" cy="' + L.ammeter.y + '" r="' + L.ammeter.r + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>');
    parts.push('<text x="' + L.ammeter.x + '" y="' + (L.ammeter.y + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">A</text>');
    if (L.voltmeter) {
      parts.push('<circle cx="' + L.voltmeter.x + '" cy="' + L.voltmeter.y + '" r="' + L.voltmeter.r + '" fill="var(--surface)" stroke="var(--text)" stroke-width="2"/>');
      parts.push('<text x="' + L.voltmeter.x + '" y="' + (L.voltmeter.y + 5) + '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">V</text>');
    }
    return svgWrap(L.width, L.height, parts);
  }

  function cellSvg(spec) {
    var L = E.figures.cellLayout(spec);
    var parts = [];
    L.shapes.forEach(function (s) {
      var fill = s.fill === 'sunken' ? 'var(--surface-sunken)' : s.fill === 'accent' ? 'var(--accent)' : 'none';
      var op = s.fill === 'accent' ? ' fill-opacity="0.18"' : '';
      if (s.kind === 'wall' || s.kind === 'membrane') {
        parts.push('<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '" rx="' + (s.kind === 'wall' ? 36 : 28) + '" ry="' + (s.kind === 'wall' ? 36 : 28) + '" fill="' + fill + '"' + op + ' stroke="' + (s.kind === 'wall' ? 'var(--line)' : 'var(--accent)') + '" stroke-width="' + (s.kind === 'wall' ? 3 : 2) + '"/>');
      } else if (s.kind === 'nucleus' || s.kind === 'nucleolus') {
        parts.push('<circle cx="' + s.x + '" cy="' + s.y + '" r="' + s.rx + '" fill="' + fill + '"' + op + ' stroke="var(--accent)" stroke-width="' + (s.kind === 'nucleus' ? 2 : 1.5) + '"/>');
      } else {
        parts.push('<ellipse cx="' + s.x + '" cy="' + s.y + '" rx="' + s.rx + '" ry="' + s.ry + '"' + (s.rotate ? ' transform="rotate(' + s.rotate + ' ' + s.x + ' ' + s.y + ')"' : '') + ' fill="' + fill + '"' + op + ' stroke="var(--accent)" stroke-width="1.5"/>');
      }
    });
    L.numbers.forEach(function (n) {
      parts.push('<circle cx="' + n.x + '" cy="' + n.y + '" r="8.5" fill="var(--surface)" stroke="var(--accent)" stroke-width="1.5"/>');
      parts.push('<text x="' + n.x + '" y="' + (n.y + 3.2) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent)">' + n.n + '</text>');
    });
    return svgWrap(L.width, L.height, parts);
  }

  function atomSvg(spec) {
    var L = E.figures.atomLayout(spec);
    var parts = [];
    L.shells.forEach(function (shell) {
      parts.push('<circle cx="' + L.cx + '" cy="' + L.cy + '" r="' + shell.radius + '" fill="none" stroke="var(--line)" stroke-width="1.2"/>');
      shell.electrons.forEach(function (electron) {
        parts.push('<circle cx="' + electron.x + '" cy="' + electron.y + '" r="4" fill="var(--accent)"/>');
      });
      parts.push('<text x="' + (L.cx + shell.radius + 8) + '" y="' + (L.cy + 4) + '" font-size="9" fill="var(--text-muted)">' + shell.electrons.length + 'e⁻</text>');
    });
    parts.push('<circle cx="' + L.cx + '" cy="' + L.cy + '" r="' + L.nucleusRadius + '" fill="var(--surface-sunken)" stroke="var(--accent)" stroke-width="2"/>');
    parts.push('<text x="' + L.cx + '" y="' + (L.cy + 4) + '" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text)">' + esc(spec.symbol) + '</text>');
    parts.push('<text x="' + L.cx + '" y="' + (L.cy + L.nucleusRadius + 15) + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">' + esc(spec.protons + 'p · ' + spec.neutrons + 'n') + '</text>');
    return svgWrap(L.width, L.height, parts);
  }

  function energyProfileSvg(spec) {
    var L = E.figures.energyProfileLayout(spec);
    var points = L.points.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
    var parts = [
      '<line x1="' + L.x1 + '" y1="' + L.reactantY + '" x2="' + L.x1 + '" y2="' + L.productY + '" stroke="var(--line)" stroke-width="1.5"/>',
      '<line x1="' + L.x1 + '" y1="' + L.reactantY + '" x2="' + L.x2 + '" y2="' + L.reactantY + '" stroke="var(--line-soft)" stroke-width="1" stroke-dasharray="3 4"/>',
      '<line x1="' + L.x1 + '" y1="' + L.productY + '" x2="' + L.x2 + '" y2="' + L.productY + '" stroke="var(--line-soft)" stroke-width="1" stroke-dasharray="3 4"/>',
      '<polyline points="' + points + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round"/>',
      '<line x1="' + L.peakX + '" y1="' + L.peakY + '" x2="' + L.peakX + '" y2="' + L.reactantY + '" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="4 4"/>',
      '<text x="' + (L.peakX + 6) + '" y="' + (L.peakY + 12) + '" font-size="11" font-weight="700" fill="var(--text)">' + L.activationLabel + '</text>',
      '<text x="' + (L.x1 + 5) + '" y="' + (L.reactantY - 8) + '" font-size="11" font-weight="700" fill="var(--text)">R</text>',
      '<text x="' + (L.x2 - 5) + '" y="' + (L.productY + 15) + '" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">P</text>',
      '<text x="' + L.x2 + '" y="' + (L.productY - 8) + '" text-anchor="end" font-size="10" fill="var(--text-muted)">' + L.deltaLabel + '</text>',
      '<text x="' + ((L.x1 + L.x2) / 2) + '" y="' + (L.height - 10) + '" text-anchor="middle" font-size="10" fill="var(--text-muted)">' + esc(spec.reaction) + '</text>',
    ];
    return svgWrap(L.width, L.height, parts);
  }

  /** A `FigureSpec` as SVG, or `""` for a kind this build cannot draw — and never
   *  a box with nothing in it. */
  function chemSvg(spec) {
    var L = E.figures.chemLayout(spec);
    function paint(p) {
      if (p === "accent") return "var(--accent)";
      if (p === "muted") return "var(--text-muted)";
      if (p === "line") return "var(--line)";
      if (p === "surface") return "var(--surface)";
      if (p === "sunken") return "var(--surface-sunken)";
      if (p === "text") return "var(--text)";
      if (p === "flame-li") return "#d64545";
      if (p === "flame-na") return "#d9a400";
      if (p === "flame-k") return "#8a5bd6";
      if (p === "flame-ca") return "#e2703a";
      if (p === "flame-cu") return "#2f9e8f";
      return "none";
    }
    var parts = L.shapes.map(function (s) {
      if (s.kind === "rect") {
        return '<rect x="' + s.x + '" y="' + s.y + '" width="' + s.w + '" height="' + s.h + '"' +
          (s.rx ? ' rx="' + s.rx + '"' : '') + ' fill="' + paint(s.fill) + '"' +
          (s.fillOpacity !== undefined ? ' fill-opacity="' + s.fillOpacity + '"' : '') +
          (s.stroke ? ' stroke="' + paint(s.stroke) + '" stroke-width="' + (s.strokeWidth || 1) + '"' : '') + '/>';
      }
      if (s.kind === "circle") {
        return '<circle cx="' + s.cx + '" cy="' + s.cy + '" r="' + s.r + '" fill="' + paint(s.fill) + '"' +
          (s.fillOpacity !== undefined ? ' fill-opacity="' + s.fillOpacity + '"' : '') +
          (s.stroke ? ' stroke="' + paint(s.stroke) + '" stroke-width="' + (s.strokeWidth || 1) + '"' : '') + '/>';
      }
      if (s.kind === "line") {
        return '<line x1="' + s.x1 + '" y1="' + s.y1 + '" x2="' + s.x2 + '" y2="' + s.y2 + '" stroke="' + paint(s.stroke) + '" stroke-width="' + (s.strokeWidth || 1) + '"' + (s.dashed ? ' stroke-dasharray="4 4"' : '') + '/>';
      }
      if (s.kind === "path") {
        return '<path d="' + s.d + '" fill="' + paint(s.fill) + '"' +
          (s.fillOpacity !== undefined ? ' fill-opacity="' + s.fillOpacity + '"' : '') +
          (s.stroke ? ' stroke="' + paint(s.stroke) + '" stroke-width="' + (s.strokeWidth || 1) + '"' : '') + '/>';
      }
      if (s.kind === "polyline") {
        return '<polyline points="' + s.points.map(function (p) { return p[0] + "," + p[1]; }).join(" ") + '" fill="none" stroke="' + paint(s.stroke) + '" stroke-width="' + (s.strokeWidth || 1) + '"' + (s.dashed ? ' stroke-dasharray="4 4"' : '') + '/>';
      }
      return '<text x="' + s.x + '" y="' + s.y + '" text-anchor="' + (s.anchor || "start") + '" font-size="' + (s.size || 11) + '"' +
        (s.weight ? ' font-weight="' + s.weight + '"' : '') + ' fill="' + paint(s.fill) + '">' + esc(s.text) + '</text>';
    });
    return svgWrap(L.width, L.height, parts);
  }

  function flowSvg(spec) {
    var L = E.figures.flowLayout(spec);
    var parts = [];
    L.edges.forEach(function (edge) {
      parts.push('<path d="' + edge.path + '" fill="none" stroke="var(--line)" stroke-width="1.8"/>');
      parts.push('<polygon points="' + edge.arrow + '" fill="var(--accent)"/>');
      if (edge.label) {
        parts.push('<text x="' + edge.labelX + '" y="' + edge.labelY + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-muted)">' + esc(edge.label) + '</text>');
      }
    });
    L.nodes.forEach(function (node) {
      if (node.kind === 'decision') {
        parts.push('<polygon points="' + (node.x + node.w / 2) + ',' + node.y + ' ' + (node.x + node.w) + ',' + (node.y + node.h / 2) + ' ' + (node.x + node.w / 2) + ',' + (node.y + node.h) + ' ' + node.x + ',' + (node.y + node.h / 2) + '" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2"/>');
      } else {
        parts.push('<rect x="' + node.x + '" y="' + node.y + '" width="' + node.w + '" height="' + node.h + '" rx="8" fill="' + (node.kind === 'start' || node.kind === 'end' ? 'var(--accent-soft)' : 'var(--surface-sunken)') + '" stroke="' + (node.kind === 'start' || node.kind === 'end' ? 'var(--accent)' : 'var(--line)') + '" stroke-width="1.6"/>');
      }
      node.lines.forEach(function (line, i) {
        parts.push('<text x="' + (node.x + node.w / 2) + '" y="' + (node.y + 17 + i * 17) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text)">' + esc(line) + '</text>');
      });
      (node.detailLines || []).forEach(function (line, i) {
        parts.push('<text x="' + (node.x + node.w / 2) + '" y="' + (node.y + 23 + node.lines.length * 17 + i * 17) + '" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">' + esc(line) + '</text>');
      });
    });
    return svgWrap(L.width, L.height, parts);
  }

  function distributionSvg(spec) {
    var L = E.figures.distributionLayout(spec);
    var parts = [
      '<line x1="' + (L.width - 28) + '" y1="' + L.plotTop + '" x2="' + (L.width - 28) + '" y2="' + L.baselineY + '" stroke="var(--line)" stroke-width="1.4"/>',
      '<line x1="28" y1="' + L.baselineY + '" x2="' + (L.width - 24) + '" y2="' + L.baselineY + '" stroke="var(--line)" stroke-width="1.4"/>',
    ];
    L.bars.forEach(function (bar) {
      parts.push('<rect x="' + bar.x + '" y="' + bar.y + '" width="' + bar.w + '" height="' + Math.max(0, bar.h) + '" rx="3" fill="' + (bar.highlight ? 'var(--accent)' : 'var(--surface-sunken)') + '" stroke="' + (bar.highlight ? 'var(--accent)' : 'var(--line)') + '" stroke-width="1.4"/>');
      parts.push('<text x="' + (bar.x + bar.w / 2) + '" y="' + (bar.h >= 26 ? bar.y + 16 : bar.y - 5) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">' + bar.count + '</text>');
      parts.push('<text x="' + (bar.x + bar.w / 2) + '" y="' + (L.baselineY + 16) + '" text-anchor="middle" font-size="12" fill="var(--text-muted)">' + esc(bar.label) + '</text>');
    });
    L.markers.forEach(function (marker, i) {
      parts.push('<line x1="' + marker.x + '" y1="' + (L.plotTop + 8) + '" x2="' + marker.x + '" y2="' + L.baselineY + '" stroke="' + (marker.tone === 'accent' ? 'var(--accent)' : 'var(--text-muted)') + '" stroke-width="1.6" stroke-dasharray="5 4"/>');
      parts.push('<text x="' + marker.x + '" y="' + (12 + (i % 2) * 16) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + (marker.tone === 'accent' ? 'var(--accent)' : 'var(--text-muted)') + '">' + esc(marker.label) + '</text>');
    });
    if (L.yLabel) parts.push('<text x="10" y="' + (L.plotTop - 8) + '" font-size="12" fill="var(--text-muted)">' + esc(L.yLabel) + '</text>');
    if (L.xLabel) parts.push('<text x="' + (L.width / 2) + '" y="' + (L.height - 4) + '" text-anchor="middle" font-size="12" fill="var(--text-muted)">' + esc(L.xLabel) + '</text>');
    return svgWrap(L.width, L.height, parts);
  }

  function hierarchySvg(spec) {
    var L = E.figures.hierarchyLayout(spec);
    var parts = [];
    L.connectors.forEach(function (line) {
      parts.push('<line x1="' + line.x1 + '" y1="' + line.y1 + '" x2="' + line.x2 + '" y2="' + line.y2 + '" stroke="var(--line)" stroke-width="1.6"/>');
    });
    [L.root].concat(L.branches, [L.outcome]).forEach(function (box, i) {
      var isRoot = i === 0, isOutcome = i === L.branches.length + 1;
      parts.push('<rect x="' + box.x + '" y="' + box.y + '" width="' + box.w + '" height="' + box.h + '" rx="8" fill="' + (isRoot || isOutcome ? 'var(--accent-soft)' : 'var(--surface-sunken)') + '" stroke="' + (isRoot || isOutcome ? 'var(--accent)' : 'var(--line)') + '" stroke-width="1.6"/>');
      box.lines.forEach(function (line, j) {
        parts.push('<text x="' + (box.x + box.w / 2) + '" y="' + (box.y + 21 + j * 17) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">' + esc(line) + '</text>');
      });
      (box.detailLines || []).forEach(function (line, j) {
        parts.push('<text x="' + (box.x + box.w / 2) + '" y="' + (box.y + 26 + box.lines.length * 17 + j * 16) + '" text-anchor="middle" font-size="11" fill="var(--text-muted)">' + esc(line) + '</text>');
      });
    });
    return svgWrap(L.width, L.height, parts);
  }

  function circleSvg(spec) {
    var L = E.figures.circleLayout(spec);
    var parts = ['<circle cx="' + L.cx + '" cy="' + L.cy + '" r="' + L.r + '" fill="none" stroke="var(--line)" stroke-width="2"/>'];
    L.radii.forEach(function (line) {
      parts.push('<line x1="' + line.x1 + '" y1="' + line.y1 + '" x2="' + line.x2 + '" y2="' + line.y2 + '" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="5 4"/>');
    });
    L.chords.forEach(function (line) {
      parts.push('<line x1="' + line.x1 + '" y1="' + line.y1 + '" x2="' + line.x2 + '" y2="' + line.y2 + '" stroke="var(--accent)" stroke-width="2.2"/>');
    });
    (L.angleMarks || []).forEach(function (mark) {
      parts.push('<path d="' + mark.d + '" fill="none" stroke="var(--accent)" stroke-width="2.4"/>');
      if (mark.label) parts.push('<text x="' + mark.labelX + '" y="' + mark.labelY + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--accent)" stroke="var(--surface)" stroke-width="3" paint-order="stroke" stroke-linejoin="round">' + esc(mark.label) + '</text>');
    });
    L.points.forEach(function (point) {
      parts.push('<circle cx="' + point.x + '" cy="' + point.y + '" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.4"/>');
      if (point.label) parts.push('<text x="' + point.labelX + '" y="' + point.labelY + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text)">' + esc(point.label) + '</text>');
    });
    parts.push('<circle cx="' + L.cx + '" cy="' + L.cy + '" r="3.5" fill="var(--text)"/>');
    if (L.centerLabel) parts.push('<text x="' + L.cx + '" y="' + (L.cy + 17) + '" text-anchor="middle" font-size="11" fill="var(--text-muted)">' + esc(L.centerLabel) + '</text>');
    if (L.radiusLabel) parts.push('<text x="' + (L.cx + L.r / 2) + '" y="' + (L.cy - 7) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-muted)">' + esc(L.radiusLabel) + '</text>');
    return svgWrap(L.width, L.height, parts);
  }

  function waveSvg(spec) {
    var L = E.figures.waveLayout(spec);
    var parts = [
      '<line x1="' + (L.left - 8) + '" y1="' + L.mid + '" x2="' + (L.right + 8) + '" y2="' + L.mid + '" stroke="var(--line-soft)" stroke-width="1"/>',
      '<line x1="' + (L.left - 8) + '" y1="' + (L.mid - L.amplitude) + '" x2="' + (L.right + 8) + '" y2="' + (L.mid - L.amplitude) + '" stroke="var(--line-soft)" stroke-width="1" stroke-dasharray="4 5"/>',
      '<line x1="' + (L.left - 8) + '" y1="' + (L.mid + L.amplitude) + '" x2="' + (L.right + 8) + '" y2="' + (L.mid + L.amplitude) + '" stroke="var(--line-soft)" stroke-width="1" stroke-dasharray="4 5"/>',
    ];
    L.paths.forEach(function (path, i) {
      parts.push('<path d="' + path.d + '" fill="none" stroke="' + (i === 0 ? 'var(--accent)' : 'var(--text-muted)') + '" stroke-width="2.4"' + (path.dashed ? ' stroke-dasharray="6 4"' : '') + '/>');
    });
    L.markers.forEach(function (marker) {
      parts.push('<line x1="' + marker.x + '" y1="' + marker.y1 + '" x2="' + marker.x + '" y2="' + marker.y2 + '" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3 4"/>');
      parts.push('<text x="' + marker.x + '" y="' + marker.labelY + '" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">' + esc(marker.label) + '</text>');
    });
    L.spans.forEach(function (span) {
      parts.push('<line x1="' + span.x1 + '" y1="' + span.y + '" x2="' + span.x2 + '" y2="' + span.y + '" stroke="var(--text-muted)" stroke-width="1.4"/>');
      parts.push('<line x1="' + span.x1 + '" y1="' + (span.y - 4) + '" x2="' + span.x1 + '" y2="' + (span.y + 4) + '" stroke="var(--text-muted)" stroke-width="1.4"/>');
      parts.push('<line x1="' + span.x2 + '" y1="' + (span.y - 4) + '" x2="' + span.x2 + '" y2="' + (span.y + 4) + '" stroke="var(--text-muted)" stroke-width="1.4"/>');
      parts.push('<text x="' + ((span.x1 + span.x2) / 2) + '" y="' + (span.y - 6) + '" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">' + esc(span.label) + '</text>');
    });
    if (L.yLabel) parts.push('<text x="4" y="16" font-size="12" fill="var(--text-muted)">' + esc(L.yLabel) + '</text>');
    if (L.xLabel) parts.push('<text x="' + (L.width / 2) + '" y="' + (L.height - 4) + '" text-anchor="middle" font-size="12" fill="var(--text-muted)">' + esc(L.xLabel) + '</text>');
    return svgWrap(L.width, L.height, parts);
  }

  /** A BEARING FROM NORTH. The arc from the north line to the leg is the
   *  direction; the geometry is `lib/lesson-figure.ts#rayLayout`, published in
   *  the bundle so this twin draws the angle the app draws. */
  function raySvg(spec) {
    var L = E.lessonFigure.rayLayout(spec);
    var parts = [];
    parts.push('<line x1="' + L.cx + '" y1="' + L.cy + '" x2="' + L.north[0] + '" y2="' + L.north[1] +
      '" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="4 4"/>');
    parts.push('<text x="' + L.north[0] + '" y="' + (L.north[1] - 6) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">N</text>');
    if (L.back) {
      parts.push('<line x1="' + L.cx + '" y1="' + L.cy + '" x2="' + L.back[0] + '" y2="' + L.back[1] +
        '" stroke="var(--line)" stroke-width="1.5" stroke-dasharray="6 5"/>');
    }
    parts.push('<line x1="' + L.cx + '" y1="' + L.cy + '" x2="' + L.leg[0] + '" y2="' + L.leg[1] +
      '" stroke="var(--accent)" stroke-width="2.5"/>');
    parts.push('<circle cx="' + L.cx + '" cy="' + L.cy + '" r="4" fill="var(--accent)"/>');
    parts.push('<path d="M ' + L.arc.from[0] + " " + L.arc.from[1] + " A " + L.arc.radius + " " + L.arc.radius +
      " 0 " + (L.arc.largeArc ? 1 : 0) + " 1 " + L.arc.to[0] + " " + L.arc.to[1] +
      '" fill="none" stroke="var(--accent)" stroke-width="1.75"/>');
    parts.push('<text x="' + L.bearingLabel[0] + '" y="' + (L.bearingLabel[1] + 4) +
      '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + esc(L.bearingText) + '</text>');
    if (spec.label) {
      parts.push('<text x="' + L.legLabel[0] + '" y="' + (L.legLabel[1] + 4) +
        '" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">' + esc(spec.label) + '</text>');
    }
    return svgWrap(L.width, L.height, parts);
  }

  /** A PLACE-VALUE GRID. The column geometry and the sum come from
   *  `lib/lesson-figure.ts#gridLayout`, so the twin cannot print a total the
   *  app does not print. */
  function gridSvg(spec) {
    var L = E.lessonFigure.gridLayout(spec);
    var parts = [];
    L.columns.forEach(function (c) {
      parts.push('<text x="' + (c.x + c.w / 2) + '" y="20" text-anchor="middle" font-size="12.5" fill="var(--text-muted)">' + c.place + '</text>');
      parts.push('<rect x="' + c.x + '" y="32" width="' + c.w + '" height="44" rx="6" fill="var(--surface-sunken)" stroke="var(--line)" stroke-width="1.25"/>');
      parts.push('<text x="' + (c.x + c.w / 2) + '" y="62" text-anchor="middle" font-size="22" font-weight="700" fill="var(--text)">' + c.digit + '</text>');
    });
    parts.push('<text x="' + (L.width / 2) + '" y="100" text-anchor="middle" font-size="13" fill="var(--text)">' + esc(L.expanded + " = " + L.total) + '</text>');
    parts.push('<text x="' + (L.width / 2) + '" y="114" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">' + esc("base " + L.base) + '</text>');
    return svgWrap(L.width, L.height, parts);
  }

  function figureSvg(spec) {
    if (!spec || !spec.kind) return "";
    if (spec.kind === "axes") return axesSvg(spec);
    if (spec.kind === "pie") return pieSvg(spec);
    if (spec.kind === "ray") return raySvg(spec);
    if (spec.kind === "grid") return gridSvg(spec);
    if (spec.kind === "right-triangle") return rightTriangleSvg(spec);
    if (spec.kind === "number-line") return numberLineSvg(spec);
    if (spec.kind === "balance") return balanceSvg(spec);
    if (spec.kind === "rectangle") return rectangleSvg(spec);
    if (spec.kind === "surd-square") return surdSquareSvg(spec);
    if (spec.kind === "particles") return particlesSvg(spec);
    if (spec.kind === "circuit") return circuitSvg(spec);
    if (spec.kind === "cell") return cellSvg(spec);
    if (spec.kind === "atom") return atomSvg(spec);
    if (spec.kind === "chem") return chemSvg(spec);
    if (spec.kind === "energy-profile") return energyProfileSvg(spec);
    if (spec.kind === "flow") return flowSvg(spec);
    if (spec.kind === "distribution") return distributionSvg(spec);
    if (spec.kind === "hierarchy") return hierarchySvg(spec);
    if (spec.kind === "circle") return circleSvg(spec);
    if (spec.kind === "wave") return waveSvg(spec);
    return "";
  }

  function el(tag, attrs, html) {
    var node = document.createElement(tag);
    for (var k in attrs || {}) node.setAttribute(k, attrs[k]);
    if (html != null) node.innerHTML = html;
    return node;
  }
  function toast(msg) {
    var n = document.getElementById("toast");
    n.textContent = msg;
    n.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { n.hidden = true; }, 6000);
  }

  // ── Theme ────────────────────────────────────────────────────────────────
  // Stored on <html data-theme>; absent means LIGHT, which is the product's own
  // default (the app in app/globals.css ships the same way). Applied before
  // first paint of every view so a dark learner never sees a white flash.
  function applyTheme() {
    var theme = db.ui.theme || "";
    if (theme) document.documentElement.setAttribute("data-theme", theme);
    else document.documentElement.removeAttribute("data-theme");
  }
  function toggleTheme() {
    var current = db.ui.theme || "light";
    db.ui.theme = current === "dark" ? "light" : "dark";
    save();
    applyTheme();
  }

  // ── Routes ────────────────────────────────────────────────────────────────

  // The chrome's five destinations, with the small stroke icons the bottom tab
  // bar draws. The header hides these on a phone and the tab bar shows them;
  // both come from this one list so the two can never disagree.
  var NAV = [
    ["#/home", "nav.home", "M4 11.5 12 4l8 7.5M6.5 10v9h11v-9"],
    ["#/learn", "nav.learn", "M5 5h11l3 3v11H5zM8 12h8M8 15.5h5"],
    ["#/curriculum", "nav.currTitle", "M4 6h16M4 12h16M4 18h10"],
    ["#/evidence", "prog.nav", "M5 19.5V13M12 19.5V5M19 19.5v-4"],
    ["#/access", "nav.accessTitle", "M12 13.5 8.5 20M12 13.5l3.5 6.5M7 6.5a5 5 0 0 1 10 0M5 10h14"],
  ];

  function setNav(route) {
    var nav = document.getElementById("nav");
    var tab = document.getElementById("tabbar");
    // `route` arrives WITHOUT its `#` ("/learn"); the NAV pairs carry theirs
    // ("#/learn"). Compared as stored the two never matched, so `aria-current`
    // — which app.css styles for exactly this purpose — was never emitted and
    // neither the header nav nor the tab bar ever showed the learner where they
    // were. The path is the part that is comparable.
    function here(href) {
      return route.indexOf(href.slice(1)) === 0 ? ' aria-current="page"' : "";
    }
    var html = NAV.map(function (pair) {
      return '<a href="' + pair[0] + '"' + here(pair[0]) + ">" + esc(t(pair[1])) + "</a>";
    }).join("");
    nav.innerHTML = html;
    tab.innerHTML = NAV.map(function (pair) {
      return '<a href="' + pair[0] + '"' + here(pair[0]) + ">" +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + pair[2] + '"/></svg><span>' + esc(t(pair[1])) + "</span></a>";
    }).join("");
    var sel = document.getElementById("lang");
    sel.innerHTML = E.i18n.LANGS.map(function (l) {
      return '<option value="' + l.code + '"' + (l.code === lang() ? " selected" : "") + ">" + esc(l.name) + "</option>";
    }).join("");
  }

  function route() {
    var h = location.hash || "#/";
    return h.slice(1) || "/";
  }

  function go(path) {
    // Navigating to the route you are ALREADY on must still re-render: the
    // browser fires no `hashchange` when the hash is unchanged, so every action
    // whose target is the current route was a silent no-op. "Retake the
    // diagnostic" lives on the report, which IS `#/diag` — the button did
    // nothing at all, and the learner had no way to know it had been pressed.
    if ((location.hash || "#/") === path) return render();
    location.hash = path;
  }

  function render() {
    var path = route();
    var base = path.split("?")[0];
    var hasProfile = !!me();

    if (base === "/" || base === "") return viewLanding();
    if (base === "/setup") return viewSetup();
    // PUBLIC, and before the profile guard: the atlas is not a learner record.
    if (base === "/subjects") return viewAtlas();
    // Every route past this point reads the learner's own record, so with no
    // profile on this device the honest screen is the one that SAYS so.
    if (!hasProfile) return viewNoProfile();

    if (base === "/diag") return viewDiagnostic();
    if (base === "/home") return viewHome();
    if (base === "/learn") return viewLearn(query("concept"), query("stage"));
    if (base === "/curriculum") return viewCurriculum(query("subject"));
    if (base === "/evidence") return viewEvidence(query("concept"));
    if (base === "/access") return viewAccess();
    return viewHome();
  }

  function query(name) {
    var q = route().split("?")[1] || "";
    var parts = q.split("&");
    for (var i = 0; i < parts.length; i++) {
      var kv = parts[i].split("=");
      if (kv[0] === name) return decodeURIComponent(kv[1] || "");
    }
    return "";
  }

  // ── The landing page ──────────────────────────────────────────────────────

  function viewLanding() {
    setNav("/");
    var concepts = E.genome.CONCEPTS.length;
    var ready = E.genome.CONCEPTS.filter(function (c) { return hasQuestions(c.id); }).length;
    root.className = "landing";
    root.innerHTML =
      '<h1 class="hero-title">' + esc(t("home.heroTitle")) + "</h1>" +
      '<p class="hero-sub">' + esc(t("home.heroSub")) + "</p>" +
      '<div class="hero-cta"><a class="btn primary" href="#/setup">' + esc(t("home.cta")) + "</a></div>" +
      '<div class="note">' + esc(t("sb.note")) + "</div>" +
      '<hr class="rule">' +
      '<div class="section"><p class="eyebrow">' + esc(t("home.subjects")) + "</p>" +
      '<ul class="items">' +
      subjectsInGenome().map(function (s) {
        var inSub = E.genome.bySubject(s);
        var readySub = inSub.filter(function (c) { return hasQuestions(c.id); }).length;
        return '<li><span>' + esc(t("common.subject") + ": " + s) + "</span>" +
          '<span class="meta">' + readySub + " / " + inSub.length + " " + esc(t("home.concepts")) + "</span></li>";
      }).join("") +
      "</ul>" +
      '<p class="small muted" style="margin-top:.6rem">' + ready + " / " + concepts + " " + esc(t("home.concepts")) + "</p>" +
      '<p style="margin:12px 0 0"><a class="btn ghost small" href="#/subjects">' + esc(t("atlas.title")) + " →</a></p>" +
      "</div>";
  }

  /** THE UNIVERSAL SUBJECT ATLAS, in the offline twin.
   *
   *  The React page and this page read the SAME subject data and the SAME map
   *  geometry from lib/subject-atlas.ts. Five cards lead into the graded
   *  curriculum; twenty-one are external courses, labelled as such. The route is
   *  public and country-blind on purpose: it is a way into a subject, not a
   *  national syllabus claim. */
  function viewAtlas() {
    setNav("/subjects");
    root.className = "";
    var A = E.subjectAtlas;
    var graded = A.SUBJECT_ATLAS.filter(function (s) { return s.graded; });
    var routes = A.SUBJECT_ATLAS.filter(function (s) { return !s.graded; });
    function label(s) { return t(s.labelKey); }
    function map(s) {
      var M = A.atlasMapLayout(s);
      var parts = [];
      M.edges.forEach(function (edge) {
        parts.push('<line class="atlas-map-edge" x1="' + edge.x1 + '" y1="' + edge.y1 +
          '" x2="' + edge.x2 + '" y2="' + edge.y2 + '"/>');
      });
      parts.push('<rect class="atlas-map-centre" x="' + M.centre.x + '" y="' + M.centre.y +
        '" width="' + M.centre.width + '" height="' + M.centre.height + '" rx="14"/>');
      var centreLines = A.wrapAtlasLabel(label(s), 22).slice(0, 2);
      centreLines.forEach(function (line, i) {
        parts.push('<text class="atlas-map-centre-text" x="' + (M.centre.x + M.centre.width / 2) +
          '" y="' + (M.centre.y + (centreLines.length === 1 ? 41 : 32 + i * 18)) +
          '" text-anchor="middle">' + esc(line) + '</text>');
      });
      M.nodes.forEach(function (node) {
        parts.push('<g><rect class="atlas-map-node" x="' + node.x + '" y="' + node.y +
          '" width="' + node.width + '" height="' + node.height + '" rx="10"/>' +
          node.lines.map(function (line, i) {
            return '<text class="atlas-map-node-text" x="' + (node.x + 14) + '" y="' +
              (node.y + (node.lines.length === 1 ? 29 : 20 + i * 16)) + '">' + esc(line) + '</text>';
          }).join("") + '</g>');
      });
      return '<figure class="atlas-map">' + svgWrap(A.ATLAS_MAP_WIDTH, A.ATLAS_MAP_HEIGHT, parts) +
        '<figcaption class="small muted">' + esc(t("atlas.mapCaption")) + '</figcaption></figure>';
    }
    function card(s) {
      var c = s.course;
      var body = map(s);
      if (s.graded) {
        return '<a class="card atlas-card" href="#/curriculum?subject=' + encodeURIComponent(s.id) + '">' +
          '<div class="atlas-card-head"><h3>' + esc(label(s)) + '</h3><span class="tag good">' +
          esc(t("atlas.graded")) + '</span></div><p>' + esc(s.question) + '</p>' + body + '</a>';
      }
      return '<article class="card atlas-card"><div class="atlas-card-head"><h3>' + esc(label(s)) +
        '</h3><span class="tag">' + esc(t("atlas.notGraded")) + '</span></div><p>' + esc(s.question) + '</p>' +
        body + '<p class="small muted">' + esc(c.summary) + '</p><p class="small muted">' +
        esc(c.source) + " · " + esc(c.language.toUpperCase()) + " · " + esc(t("lesson.videoCaptionsUnknown")) +
        '</p><a class="btn ghost small" href="' + esc(c.url) + '" target="_blank" rel="noreferrer noopener">' +
        esc(t("atlas.open")) + " · " + esc(c.title) + ' ↗</a></article>';
    }
    root.innerHTML = '<div class="section"><h1>' + esc(t("atlas.title")) + '</h1><p class="lead">' +
      esc(t("atlas.lead")) + '</p><p class="small muted">' + A.ATLAS_TOTAL_COUNT + ' · ' +
      A.ATLAS_GRADED_COUNT + ' ' + esc(t("atlas.graded")) + ' · ' + A.ATLAS_EXTERNAL_COUNT + ' ' +
      esc(t("atlas.route")) + '</p><h2>' + esc(t("atlas.graded")) + '</h2><div class="atlas-grid">' +
      graded.map(card).join("") + '</div><h2 style="margin-top:2rem">' + esc(t("atlas.route")) +
      '</h2><p class="small muted">' + esc(t("atlas.englishNote")) + '</p><div class="atlas-grid">' +
      routes.map(card).join("") + '</div></div>';
  }

  /** A deep link with no learner on this device.
   *
   *  Every destination below the landing page reads a profile: the
   *  recommendation, the evidence timeline, the concept list. Without one this
   *  rendered the LANDING PAGE while the URL kept the deep link, so a shared or
   *  bookmarked link showed marketing under an address that promised a page it
   *  never showed, with nothing on screen to explain the difference. Name the
   *  situation instead, and offer the one action that resolves it. */
  function viewNoProfile() {
    setNav("/setup");
    root.className = "";
    root.innerHTML =
      "<h1>" + esc(t("onb.setup")) + "</h1>" +
      '<p class="muted">' + esc(t("curr.noProfile")) + "</p>" +
      '<p><a class="btn primary" href="#/setup">' + esc(t("onb.start")) + "</a></p>";
  }

  // ── Setup ─────────────────────────────────────────────────────────────────

  function viewSetup() {
    setNav("/setup");
    root.className = "";
    var countries = E.i18n.COUNTRIES.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
    root.innerHTML =
      "<h1>" + esc(t("onb.setup")) + "</h1>" +
      '<p class="muted">' + esc(t("onb.lead")) + "</p>" +
      // A FORM, not a div with a button in it. "Start learning" was a submit
      // button with no form to submit, so pressing Enter after typing a name —
      // the first thing anyone does — did nothing at all, silently. The page's
      // one action only worked if you reached for the mouse.
      '<form id="setup-form">' +
      '<div class="field"><label for="f-name">' + esc(t("onb.handle")) + "</label><input id=\"f-name\" maxlength=\"24\" placeholder=\"student\"></div>" +
      '<div class="grid2">' +
      '<div class="field"><label for="f-country">' + esc(t("onb.country")) + "</label><select id=\"f-country\">" +
      '<option value="XX">' + esc(t("curr.unmapped")) + "</option>" +
      countries.map(function (c) { return '<option value="' + esc(c.code) + '">' + esc(c.name) + "</option>"; }).join("") +
      "</select></div>" +
      '<div class="field"><label for="f-grade">' + esc(t("onb.grade")) + "</label><input id=\"f-grade\" maxlength=\"16\" placeholder=\"Year 10\"></div>" +
      "</div>" +
      '<div class="field"><label for="f-subject">' + esc(t("onb.subjects")) + '</label><select id="f-subject" multiple size="5" style="height:auto">' +
      subjectsInGenome().map(function (s) {
        return '<option value="' + esc(s) + '"' + (s === "maths" ? " selected" : "") + ">" + esc(s) + "</option>";
      }).join("") +
      '</select><p class="small muted" id="f-subnote">' + esc(t("onb.subjectsNote")) + "</p></div>" +
      '<div class="field"><label for="f-exam">' + esc(t("onb.examDate")) + "</label><input id=\"f-exam\" type=\"date\"></div>" +
      '<div class="field"><label for="f-time">' + esc(t("onb.timePerDay")) + "</label><input id=\"f-time\" type=\"number\" min=\"5\" max=\"300\" step=\"5\" value=\"30\"></div>" +
      '<p><button class="primary" type="submit">' + esc(t("onb.start")) + "</button></p>" +
      "</form>" +
      '<div id="f-courses"></div>';

    // The course per subject, from the country the learner actually chose: a
    // maths-only paper can never be offered as a Biology course.
    var country = document.getElementById("f-country");
    var subj = document.getElementById("f-subject");
    function drawCourses() {
      var chosen = Array.prototype.slice.call(subj.selectedOptions).map(function (o) { return o.value; });
      var host = document.getElementById("f-courses");
      if (!chosen.length) { host.innerHTML = '<p class="small muted" id="f-subnote">' + esc(t("onb.subjectsNote")) + "</p>"; return; }
      host.innerHTML = chosen.map(function (s) {
        // One option per COURSE AND TIER. The tier is not a detail: it chooses
        // the stage window, the difficulty band and the terminology, so it is
        // the learner's own choice here rather than a default nobody sees.
        var options = [];
        E.specifications.specOptionsFor(country.value, s).forEach(function (spec) {
          var levels = spec.levels && spec.levels.length ? spec.levels : [{ id: "" }];
          levels.forEach(function (lv) {
            options.push({
              value: spec.id + "|" + (lv.id || ""),
              label: (spec.name || spec.id) + (lv.id ? " · " + levelName(lv) : ""),
            });
          });
        });
        return '<div class="field"><label for="c-' + esc(s) + '">' + esc(t("curr.course")) + " · " + esc(s) + "</label>" +
          '<select id="c-' + esc(s) + '" data-subject="' + esc(s) + '">' +
          options.map(function (o) {
            return '<option value="' + esc(o.value) + '">' + esc(o.label) + "</option>";
          }).join("") +
          "</select></div>";
      }).join("");
    }
    country.addEventListener("change", drawCourses);
    subj.addEventListener("change", drawCourses);
    drawCourses();
  }

  function createProfile() {
    var name = (document.getElementById("f-name").value || "").trim() || "student";
    var country = document.getElementById("f-country").value;
    var grade = (document.getElementById("f-grade").value || "").trim();
    var examDate = document.getElementById("f-exam").value || undefined;
    var time = parseInt(document.getElementById("f-time").value, 10) || 30;
    var subjects = Array.prototype.slice.call(document.getElementById("f-subject").selectedOptions).map(function (o) { return o.value; });
    if (!subjects.length) subjects = ["maths"];

    var id = "learner-" + Math.random().toString(36).slice(2, 10);
    var courses = {};
    subjects.forEach(function (s) {
      var sel = document.getElementById("c-" + s);
      if (!sel || !sel.value) return;
      var parts = sel.value.split("|");
      courses[s] = { spec: parts[0] || undefined, specLevel: parts[1] || undefined };
    });
    var first = courses[subjects[0]] || {};

    var state = E.learnerProfile.newProfileState(id, {
      handle: name,
      country: country,
      language: lang(),
      teachingLang: lang(),
      grade: grade,
      subjects: subjects,
      subjectCourses: courses,
      spec: first.spec,
      specLevel: first.specLevel,
      exam: examDate ? "Exam" : undefined,
      examDate: examDate,
      timePerDay: time,
      onboardedAt: Date.now(),
    });
    db.ui.learnerId = id;
    saveProfile(state);
    go("#/diag");
  }

  // ── The diagnostic ────────────────────────────────────────────────────────

  var diag = null; // { session, last: question|null, at: number, asked: number }

  /** The sitting, made DURABLE.
   *
   *  The evidence has always survived a reload; the sitting did not, because it
   *  lived in this variable while the ledger lived in localStorage. The engine
   *  seeds every probe from the session's own `startedAt` (lib/diagnostic.ts),
   *  so the same session always serves the same items — it was BUILT to be
   *  resumed, and a reload that started a fresh sitting instead walked the
   *  counter backwards with nothing on screen to explain why. Saving the sitting
   *  is what lets this build keep the promise the evidence record already makes.
   *
   *  Keyed by LEARNER, so a sitting can never be handed to a different profile —
   *  including a new one created after an erase. */
  function saveSitting() {
    if (!diag) { delete db.ui.diag; save(); return; }
    db.ui.diag = {
      learnerId: profileId(),
      subject: diag.subject,
      asked: diag.asked,
      at: diag.at,
      session: diag.session,
      last: diag.last,
    };
    save();
  }

  function restoreSitting(subject) {
    var saved = db.ui.diag;
    if (saved && saved.session && saved.learnerId === profileId() && saved.subject === subject &&
        !saved.session.finished && Array.isArray(saved.session.concepts) && saved.session.concepts.length) {
      return { session: saved.session, last: saved.last || null, at: saved.at || Date.now(), asked: saved.asked || 0, subject: saved.subject };
    }
    if (saved) delete db.ui.diag;
    return {
      session: E.diagnostic.newDiagnosticSession(subject, "baseline", activeSpec(subject)),
      last: null, at: Date.now(), asked: 0, subject: subject,
    };
  }

  function viewDiagnostic() {
    setNav("/diag");
    root.className = "";
    if (!diag) diag = restoreSitting(subjectOf());
    if (!diag.last) {
      var q = E.diagnostic.nextQuestion(diag.session);
      if (!q) return finishDiagnostic();
      diag.last = q;
      saveSitting();
    }
    drawQuestion();
  }

  function drawQuestion() {
    var q = diag.last;
    var total = diag.session.concepts.length;
    var done = diag.session.concepts.filter(function (c) { return c.done; }).length;
    var cur = E.diagnostic.currentConcept(diag.session);
    var view = E.questions.serveView(q, lang(), board());
    var prompt = lang() !== "en" ? view.prompt : questionText(q);
    // The count is IDEAS finished, not answers given: "8 / 4 questions" is what
    // a question counter over a concept list reads like, and it is nonsense.
    root.innerHTML =
      '<p class="eyebrow">' + esc(t("diag.title")) + "</p>" +
      '<div class="spread"><h2>' + esc(cur ? ctitle(cur.conceptId) : "") + "</h2>" +
      '<span class="progress-line">' + done + " / " + total + " " + esc(t("home.concepts")) + "</span></div>" +
      '<div class="dots">' +
      diag.session.concepts.map(function (c) {
        return "<i" + (c.done ? ' class="done"' : c === cur ? ' class="now"' : "") + "></i>";
      }).join("") +
      "</div>" +
      '<div class="q">' + promptHtml(prompt) + "</div>" +
      '<div class="choices" id="choices">' +
      view.choices.map(function (c, i) {
        return '<button class="choice" data-act="diag-answer" data-i="' + i + '"><span class="k">' + "ABCD".charAt(i) + "</span><span>" + mathHtml(c) + "</span></button>";
      }).join("") +
      "</div>" +
      '<p><button class="quiet" data-act="diag-skip">' + esc(t("diag.skip")) + "</button> " +
      '<button class="quiet" data-act="diag-finish">' + esc(t("diag.done")) + "</button></p>";
  }

  function answerDiagnostic(choice) {
    var q = diag.last;
    var graded = E.diagnostic.gradeAnswer(diag.session, q.conceptId, q, choice);
    // Measurement: this probe was hint-free, which is why it records both that
    // it is diagnostic evidence and that it is independent evidence.
    // A DIAGNOSTIC PROBE IS ITS OWN DOOR'S ANSWER TO ATTRIBUTE: app/api/diagnostic
    // records `source: "diagnostic"`, no help taken, and this page mirrors that
    // door exactly rather than deriving a rule of its own beside it.
    recordAnswer({ question: q, chosen: choice, correct: graded.correct, attribution: { mode: "independent", hints: 0, source: "diagnostic" } });
    diag.asked++;
    var nxt = E.diagnostic.nextQuestion(diag.session);
    diag.last = nxt;
    saveSitting();
    // The diagnostic's own advance: `diag.last` already holds the next probe,
    // or null when the sitting is over. The verdict box names the action, so the
    // one click handler can serve both surfaces without guessing which is open.
    showVerdict(graded.correct, explanationText(graded.explanation), q, choice, "diag-next", null, 0);
  }

  function finishDiagnostic() {
    var st = me();
    var session = diag.session;
    var at = Date.now();
    var sitting = {
      type: "diagnostic_completed",
      id: E.evidence.newEvidenceId(),
      schemaVersion: E.evidence.EVIDENCE_SCHEMA_VERSION,
      learnerId: profileId(),
      provenance: "server",
      at: at,
      source: "diagnostic",
      subject: diag.subject,
      conceptId: null,
      specificationId: st.profile.spec || null,
      concepts: session.concepts.filter(function (c) { return c.done; }).length,
      seeds: session.concepts.filter(function (c) { return c.asked > 0; }).map(function (c) {
        return {
          conceptId: c.conceptId, asked: c.asked, correct: c.correct, done: c.done,
          stage: c.stage, askedThisStage: c.askedThisStage, correctThisStage: c.correctThisStage,
          servedDifficulty: c.servedDifficulty.slice(),
        };
      }),
    };
    E.ledger.commitAndProject(profileId(), st, [sitting], LEDGER);
    E.diagnostic.markObservedConcepts(st, session, at);
    saveProfile(st);
    var result = E.diagnostic.buildResult(session);
    diag = null;
    saveSitting();
    drawDiagnosticResult(result);
  }

  function drawDiagnosticResult(result) {
    // One row per demand level, and a level the sitting did NOT measure says so
    // — never 0%. `measured` is the flag the report itself sets; a level whose
    // confidence is merely low was still measured, and is reported as such.
    var rows = (result.skills || []).map(function (s) {
      var est = s.estimate || {};
      if (!est.measured) {
        return '<tr class="unmeasured"><td>' + esc(t("skill." + s.skill)) + '</td><td class="num">' +
          esc(t("diag.notMeasured")) + '</td><td class="num">' + esc(s.inBank ? "" : "—") + "</td></tr>";
      }
      return "<tr><td>" + esc(t("skill." + s.skill)) + '</td><td class="num">' +
        Math.round((est.value || 0) * 100) + "%</td><td class=\"num\">" +
        esc(t("conf." + est.confidence)) + " · " + esc(est.correct + "/" + est.attempts) + "</td></tr>";
    }).join("");
    root.innerHTML =
      '<p class="eyebrow">' + esc(t("diag.title")) + "</p>" +
      "<h1>" + esc(t("diag.foundTitle")) + "</h1>" +
      '<table><thead><tr><th>' + esc(t("diag.skillsTitle")) + "</th><th class=\"num\">" + esc(t("prog.mastery")) + "</th><th class=\"num\">" + esc(t("prog.confidence")) + "</th></tr></thead><tbody>" + rows + "</tbody></table>" +
      '<p class="small muted" style="margin-top:.6rem">' + esc(t("diag.estNote")) + "</p>" +
      ((result.skills || []).some(function (s) { return !s.inBank; })
        ? '<p class="small muted">' + esc(t("diag.unreachableNote")) + "</p>"
        : "") +
      '<p class="small muted">' + esc(t("diag.bankNote")) + "</p>" +
      '<p style="margin-top:1.25rem"><a class="btn primary" href="#/home">' + esc(t("curr.start")) + "</a> " +
      '<button class="quiet" data-act="retake">' + esc(t("sb.retakeDiag")) + "</button></p>";
  }

  // ── Home ──────────────────────────────────────────────────────────────────

  function viewHome() {
    setNav("/home");
    root.className = "";
    var st = me();
    var actions = decide(4);
    var head = actions[0];
    var rest = actions.slice(1);

    var plan = head && head.plan && head.plan.length
      ? '<ul class="plan">' + head.plan.map(function (p) {
        return "<li><span>" + esc(t("plan." + p.kind)) + "</span><b>×" + p.count + "</b></li>";
      }).join("") + "</ul>"
      : "";

    var cites = head ? E.evidenceView.citationsFor(head.evidenceIds, events(), { titleFor: ctitle, t: t, locale: lang() }) : [];
    var basis = head ? basisLine(head.basis) : "";

    var days = E.deadline.daysUntil(st.profile.examDate);
    var band = E.deadline.deadlineBand(st.profile.examDate);
    var exam =
      days == null
        ? '<p class="small muted">' + esc(t("next.why.noExam")) + "</p>"
        : '<div class="section"><p class="eyebrow">' + esc(t("onb.examDate")) + "</p><p>" +
          esc(band === "past" ? t("home.examPast") : band === "today" ? t("home.examNear") : fill(t("home.examCountdown"), { days: days })) +
          "</p></div>";

    var recent = E.evidenceView.recentAnswers(events(), 5);
    var recentHtml = recent.length
      ? '<ul class="items">' + recent.map(function (a) {
        return '<li><span>' + esc(ctitle(a.conceptId)) + "</span>" +
          '<span class="meta">' + esc(t("evv.source." + a.source)) + " · " + (a.correct ? "✓" : "✗") + "</span></li>";
      }).join("") + "</ul>"
      : '<p class="muted">' + esc(t("ev.none")) + "</p>";

    // "Welcome back" to someone who has never been here is the first thing this
    // screen says, and it is not true: a learner who has just finished setup has
    // nothing to come back TO. The rule is NOT decided here. This surface and
    // the React Home each answered it with a different fact — this one with
    // recentAnswers().length, that one with Object.keys(progress).length — and
    // the two can disagree. lib/evidence-view#hasRecordedWork owns it now, so
    // there is one fact to be right or wrong about.
    var greeting = E.evidenceView.hasRecordedWork(st) ? t("dash.hi") : t("dash.hello");
    root.innerHTML =
      '<p class="eyebrow">' + esc(greeting) + (st.profile.handle ? ", " + esc(st.profile.handle) : "") + "</p>" +
      courseLine() +
      (head
        ? '<div class="next">' +
          '<p class="eyebrow">' + esc(t("next.eyebrow")) + "</p>" +
          splitBlock(head.conceptId) +
          "<h2>" + esc(head.title) + "</h2>" +
          '<p class="why">' + esc(head.reason) + "</p>" +
          '<p class="why"><b>' + esc(t("next.whyNow")) + "</b> " + esc(head.why) + "</p>" +
          '<div class="meta"><span class="minutes">' + head.minutes + " " + esc(t("next.ev.min")) + "</span>" +
          (head.urgency !== "none" ? '<span class="tag due">' + esc(head.urgency) + "</span>" : "") +
          (head.expectedOutcome ? "<span>" + esc(head.expectedOutcome) + "</span>" : "") +
          "</div>" +
          '<p><a class="btn primary" href="' + esc(routeFor(head)) + '">' + esc(t("next.start")) + "</a></p>" +
          plan +
          '<details class="evidence"><summary>' + esc(t("evv.basedOn")) + "</summary>" +
          (cites.length
            ? '<ul>' + cites.map(citationLine).join("") + "</ul>"
            : '<p class="small muted">' + esc(basis) + "</p>") +
          "</details>" +
          "</div>"
        : '<div class="note">' + esc(t("ev.none")) + "</div>") +
      (rest.length
        ? '<div class="section"><p class="eyebrow">' + esc(t("next.alsoReady")) + '</p><ul class="items">' +
          rest.map(function (a) {
            return '<li><a href="' + esc(routeFor(a)) + '">' +
              "<span>" + esc(a.title) + "</span><span class=\"meta\">" + a.minutes + " " + esc(t("next.ev.min")) + "</span></a></li>";
          }).join("") + "</ul></div>"
        : "") +
      exam +
      '<div class="section"><p class="eyebrow">' + esc(t("prog.recent")) + "</p>" + recentHtml + "</div>" +
      '<div class="section"><p class="eyebrow">' + esc(t("sb.dims")) + '</p><p><a href="#/evidence">' + esc(t("evv.timeline")) + "</a></p></div>";
  }

  /** One cited answer, rendered from the citation record itself: what kind of
   *  work it was, which concept, when, and whether it was right. */
  function citationLine(c) {
    return "<li>" + esc((c.kind || t("learn.practice")) + " · " + ctitle(c.concept) + " · " + c.when) +
      " " + (c.correct ? "✓" : "✗") + (c.offline ? ' <span class="tag">' + esc(t("evv.offline")) + "</span>" : "") + "</li>";
  }

  /** Where a decision sends the learner IN THIS BUILD.
   *
   *  The engine's actions carry the SERVER's routes (`/learn/maths/standard-form`),
   *  which do not exist here — a static host has no such page, and following one
   *  lands the learner on a 404 in the middle of their own study session. So the
   *  action's own concept is routed to the screen that can actually serve it. */
  /** WHAT THE RECORD HAS SHOWN about a concept, and what it has not.
   *
   *  The rule is not written here. lib/learner-model#demonstrationSplit is the
   *  one owner — this page and the React Home ask the same function, over the
   *  same ledger, so the two products cannot describe one record two ways
   *  (which is how the two-products split grew in the first place).
   *
   *  Rendered only once something HAS been demonstrated: four "not yet" rows on
   *  a beginner's first screen is a page of deficits, and the decision for a
   *  learner nobody has measured is already "find your starting point".
   */
  function splitBlock(conceptId) {
    var s = E.learnerModel.demonstrationSplit(me(), conceptId);
    if (!s.demonstrated.length) return "";
    function chip(d, cls) {
      return '<span class="chip ' + cls + '">' + (cls === "good" ? "✓ " : "△ ") +
        esc(t(E.learnerModel.demonstratedLabelKey(d))) + "</span>";
    }
    return '<p class="small"><span class="muted">' + esc(t("next.haveDemonstrated")) + "</span> " +
      s.demonstrated.map(function (d) { return chip(d, "good"); }).join(" ") + "</p>" +
      (s.pending.length
        ? '<p class="small"><span class="muted">' + esc(t("next.notYetDemonstrated")) + "</span> " +
          // The first pending rung is the one this card's own action is FOR, so
          // it carries the current marker (`.on`) rather than a second sentence
          // saying which missing dimension today is aimed at.
          s.pending.map(function (d, i) { return chip(d, i === 0 ? "on" : ""); }).join(" ") + "</p>"
        : "");
  }

  function routeFor(action) {
    // The engine NAMES its destination in `href`, and the start-point action
    // names `/diagnostic/maths` — this build's diagnostic is `#/diag`. Reading
    // only `conceptId` dropped that action on the floor: it carries no concept,
    // so "Find your starting point" sent a brand-new learner to the concept
    // picker instead of the three-minute diagnostic it had just promised.
    var href = action && action.href ? String(action.href) : "";
    if (href.indexOf("/diagnostic") === 0) return "#/diag";
    if (action && action.conceptId) return "#/learn?concept=" + encodeURIComponent(action.conceptId);
    return "#/learn";
  }

  function basisLine(basis) {
    if (basis === "cited") return t("evv.because");
    if (basis === "unattributed") return t("evv.noCitations");
    return t("ev.none");
  }

  function courseLine() {
    var st = me();
    var specs = (st.profile.subjects || []).map(function (s) {
      var active = E.specifications.specForProfile(st.profile, s);
      return s + " · " + (active.spec ? active.spec.name || active.spec.id : "?") + (active.level ? " (" + levelName(active.level) + ")" : "");
    });
    return '<p class="small muted">' + esc(specs.join("  ·  ")) + "</p>";
  }

  // ── Learn (practice) ──────────────────────────────────────────────────────

  var practice = null; // { conceptId, q, info, hints, startedAt, done:false }
  // The per-concept served-item keys used to live here as a variable, "the
  // offline twin of the server's session.servedPractice". It is not a twin any
  // more: the operation writes them into the learner's own state, which is what
  // survives a reload — so a sitting rotates through the generator's catalogue
  // instead of repeating the one question it happened to hand out before the
  // tab was closed.

  function viewLearn(conceptId, stage) {
    setNav("/learn");
    root.className = "";
    if (!conceptId) {
      var top = decide(1)[0];
      conceptId = (top && top.conceptId) || null;
    }
    if (!conceptId) {
      root.innerHTML = '<h1>' + esc(t("sb.pickIdea")) + '</h1><p class="muted"><a href="#/curriculum">' + esc(t("nav.currTitle")) + "</a></p>";
      return;
    }
    var concept = E.genome.getConcept(conceptId);
    if (!concept) {
      root.innerHTML = "<h1>" + esc(t("learn.notFound")) + "</h1>";
      return;
    }
    if (!hasQuestions(conceptId)) {
      root.innerHTML = '<p class="eyebrow">' + esc(ctitle(conceptId)) + "</p><h1>" + esc(t("sb.noContent")) + "</h1>" +
        '<p><a class="btn" href="#/curriculum">' + esc(t("nav.currTitle")) + "</a></p>";
      return;
    }
    // ── THE TEACHING COMES FIRST, IN THE OFFLINE BUILD TOO ────────────────
    // An authored plan (lib/lesson-plans.ts) used to reach only the React page,
    // so this product — the one a low-connectivity learner actually uses — went
    // from a concept straight to a question. That is the defect the plan format
    // exists to fix, still present in the artefact built for the hardest
    // learners. `stage=practice` is the door out of the lesson; arriving with no
    // stage means arriving to be taught.
    // IN THE READER'S LANGUAGE, WHEN THE LESSON HAS BEEN TRANSLATED INTO IT.
    // `planFor` answers the authored English unless a COMPLETE translation
    // exists (lib/lesson-plans-intl.ts), so this cannot produce a half-French
    // lesson; the note inside `drawLesson` reports which of the states the
    // learner is in.
    var plan = E.lessonPlans.planFor(conceptId, lang());
    if (plan && stage !== "practice") return drawLesson(conceptId, plan);
    if (!practice || practice.conceptId !== conceptId || practice.done) startPractice(conceptId);
    drawPractice();
  }

  // ── The lesson, as a sequence rather than a paragraph ────────────────────

  /** THE ITEMS THIS LESSON NARRATES, keyed by the seed that made them.
   *
   *  Held rather than regenerated: a reveal must draw the SAME question the
   *  learner was reading, and a second draw would be a different item. Each seed
   *  is fixed and is not the one the practice serve uses, so a worked example
   *  cannot be reverse-engineered into the answer to the question on screen —
   *  the same rule app/api/worked-example obeys by taking no seed at all.
   *  Nothing here is recorded or graded: it is a demonstration, so it can never
   *  become evidence. */
  var lessonItems = {};
  /** How far each of those has been revealed, for the faded one only. */
  var lessonStep = {};

  /** One authored part of the lesson: a labelled block, in the order a learner
   *  needs them. The labels are the plan's own words (`plan.can` = what you will
   *  be able to do, `plan.start` = start here), translated in all fifteen
   *  dictionaries, so the twin and the app name the same section identically. */
  function lessonPart(label, body, soft) {
    return '<section class="card' + (soft ? " soft" : "") + '" style="margin-bottom:18px" aria-label="' + esc(label) + '">' +
      '<p class="eyebrow" style="margin:0">' + (soft ? '<span class="no">!</span> ' : "") + esc(label) + "</p>" +
      body + "</section>";
  }

  function drawLesson(conceptId, plan) {
    setNav("/learn");
    root.className = "";
    lessonItems = {};
    lessonStep = {};
    // THE HONEST LANGUAGE NOTE, on the page and not only in a picker. The
    // teaching paragraphs are English-authored; a learner reading Urdu is told
    // so in Urdu, above the English, instead of meeting an unexplained switch.
    // THREE STATES, EACH A FACT: this concept's lesson is in the reader's
    // language (and the practice is not), the vocabulary is theirs but the
    // teaching is not, or nothing but the interface is. The twin and the app
    // read the same three keys, so the two products cannot tell one learner two
    // different things about the same lesson.
    var note = lang() === "en" ? "" :
      '<p class="small muted" role="note" style="margin:0 0 16px">' +
      esc(t(E.lessonPlans.teachingLanguages(conceptId).indexOf(lang()) >= 0
        ? "lq.teachNoteLesson"
        : E.contentI18n.namesNatively(lang()) ? "lq.teachNote" : "lq.teachNoteAll")) + "</p>";
    // Authored sections win; plans written before the field existed are grouped
    // into the same readable sequence by the shared helper in lesson-plans.
    var lessonSections = plan.sections || E.lessonPlans.sectionsFor(plan);
    var idea = lessonSections ? lessonSections.map(function (section, i) {
      var body = section.body.map(function (para) {
        return '<p class="reading lesson-text">' + esc(para) + "</p>";
      }).join("");
      var formula = section.formula ? '<div class="lesson-formula"><code>' + esc(section.formula) + "</code></div>" : "";
      var table = section.table ? '<div class="lesson-table-wrap"><table class="lesson-table"><thead><tr>' +
        section.table.columns.map(function (column) { return '<th>' + esc(column) + "</th>"; }).join("") +
        "</tr></thead><tbody>" + section.table.rows.map(function (row) {
          return "<tr>" + row.map(function (cell) { return '<td>' + esc(cell) + "</td>"; }).join("") + "</tr>";
        }).join("") + "</tbody></table>" +
        (section.table.caption ? '<p class="small muted">' + esc(section.table.caption) + "</p>" : "") + "</div>" : "";
      var steps = section.steps ? '<ol class="lesson-steps">' + section.steps.map(function (step) {
        return "<li>" + esc(step) + "</li>";
      }).join("") + "</ol>" : "";
      return '<section class="lesson-section"><div class="lesson-section-head"><span class="lesson-section-number">' +
        String(i + 1).padStart(2, "0") + '</span><h3 class="lesson-section-title">' + esc(section.headingKey ? t(section.headingKey) : section.heading) + "</h3></div>" +
        body + formula + table + steps + "</section>";
    }).join("") : plan.idea.map(function (para) {
      return '<p style="margin:10px 0 0">' + esc(para) + "</p>";
    }).join("");
    var traps = plan.traps.map(function (trap) {
      return '<p style="margin:10px 0 0"><strong>' + esc(trap.move) + "</strong> " +
        '<span class="small muted">' + esc(trap.why) + "</span></p>";
    }).join("");

    root.innerHTML =
      '<div class="spread"><p class="eyebrow">' + esc(t("learn.lesson")) + " · " + esc(ctitle(conceptId)) + "</p>" +
      '<a class="progress-line" href="#/curriculum">' + esc(t("nav.currTitle")) + "</a></div>" +
      "<h1>" + esc(ctitle(conceptId)) + "</h1>" +
      '<p class="muted">' + esc(E.contentI18n.cblurb(lang(), conceptId)) + "</p>" + note +
      lessonPart(t("plan.can"), '<p style="margin:10px 0 0">' + esc(plan.objective) + "</p>") +
      lessonPart(t("plan.start"), '<p style="margin:10px 0 0">' + esc(plan.intuition) + "</p>") +
      lessonFigureHtml(plan) +
      lessonMapHtml(conceptId) +
      lessonPart(t("learn.idea"), lessonSections ? '<div class="lesson-sections">' + idea + "</div>" : idea) +
      workedBlock(conceptId, "worked", "worked.eyebrow", "worked.lead", "worked.show") +
      workedBlock(conceptId, "guided", "plan.together", "plan.guidedLead", "plan.firstStep") +
      (traps ? lessonPart(t("plan.traps"), traps, true) : "") +
      misconceptionsHtml(conceptId) +
      '<p style="margin:0 0 8px"><a class="btn primary" href="#/learn?concept=' +
      encodeURIComponent(conceptId) + '&stage=practice">' + esc(t("worked.next")) + " →</a></p>" +
      '<p class="small muted" style="margin:0 0 20px">' + esc(plan.usedFor) + " " +
      '<span class="tag">' + esc(t(plan.review === "subject-reviewed" ? "plan.reviewed" : "plan.unreviewed")) + "</span></p>";
  }

  /** THE NAMED BELIEFS this concept is known to trip over.
   *
   *  The name is what the evidence panel, the repair card and a teacher's view
   *  all refer to, and it is translated in all fifteen dictionaries. The
   *  coaching paragraph is translated in four of them, and where it is not, the
   *  NAME is shown and nothing under it — never an English paragraph beneath a
   *  translated heading, which is the rule lib/content-i18n#mcCoaching enforces
   *  and the reason this calls it rather than reading `coaching` directly. */
  function misconceptionsHtml(conceptId) {
    var c = E.genome.getConcept(conceptId);
    var ids = (c && c.misconceptions) || [];
    if (!ids.length) return "";
    var body = ids.map(function (id) {
      var m = E.misconceptions.MISCONCEPTIONS_BY_ID[id];
      if (!m) return "";
      var coach = E.contentI18n.mcCoaching(lang(), id, m.coaching || "");
      return '<p class="belief" data-belief="' + esc(id) + '" style="margin:10px 0 0"><strong>' +
        esc(E.contentI18n.mcName(lang(), id, m.name)) + "</strong>" +
        (coach ? ' <span class="small muted">' + esc(coach) + "</span>" : "") + "</p>";
    }).join("");
    return body ? lessonPart(t("res.misconceptions"), body, true) : "";
  }

  /** THE PICTURE, WHERE THE PLAN CARRIES ONE.
   *
   *  A real `<figure>` with the drawing and its authored caption — the caption is
   *  not decorative: the SVG is `aria-hidden` (it repeats what the lesson says,
   *  in shapes), so the sentence under it is where the point is stated for a
   *  screen-reader user, a greyscale print, and the learner who looks at the
   *  picture and does not know what to notice. A kind this build cannot draw
   *  falls back to the caption alone rather than to an empty frame. */
  /** A QUESTION'S DIAGRAM, WITH WHAT IT SHOWS WRITTEN UNDER IT.
   *
   *  The SVG is `aria-hidden`, and the sentence is why that is honest: its
   *  numbers are composed from the spec (`figureCaptionText`), so a learner using
   *  a screen reader is told what a sighted one sees. When the caption is empty
   *  the figure still draws — an unlabelled picture beats no picture — but the
   *  suite fails, because the kinds a question can carry all have words. */
  function questionFigureHtml(spec) {
    if (!spec) return "";
    var svg = figureSvg(spec);
    if (!svg) return "";
    var cap = E.contentI18n.figureCaptionText(lang(), spec);
    return '<figure class="qfigure" data-figure="' + esc(spec.kind) + '">' + svg +
      (cap ? '<figcaption class="qfigure-cap">' + esc(cap) + "</figcaption>" : "") + "</figure>";
  }

  function lessonFigureHtml(plan) {
    if (!plan || !plan.figure) return "";
    var svg = figureSvg(plan.figure.spec);
    if (!svg) return '<p class="small muted" style="margin:0 0 18px">' + esc(plan.figure.caption) + "</p>";
    return '<figure class="lesson-figure" data-figure="' + esc(plan.figure.spec.kind) + '">' + svg +
      '<figcaption class="small muted">' + esc(plan.figure.caption) + "</figcaption></figure>";
  }

  /** A LEARNING MAP FOR EVERY LESSON, drawn from the genome. The map makes a
   *  different claim from a subject diagram: it shows prerequisites, this
   *  concept and what comes next. The SVG is aria-hidden; the caption names the
   *  concepts in the reader's language and says this is the learning path, not
   *  a picture of the science. */
  function lessonMapHtml(conceptId) {
    if (!E.lessonMap) return "";
    var M = E.lessonMap.lessonMapFor(conceptId);
    if (!M) return "";
    var parts = [];
    M.edges.forEach(function (edge) {
      var angle = Math.atan2(edge.y2 - edge.y1, edge.x2 - edge.x1);
      var head = 11, a = 0.42;
      parts.push('<g class="lesson-map-edge"><line x1="' + edge.x1 + '" y1="' + edge.y1 +
        '" x2="' + edge.x2 + '" y2="' + edge.y2 + '"/><polygon points="' +
        edge.x2 + "," + edge.y2 + " " +
        (edge.x2 - head * Math.cos(angle - a)) + "," + (edge.y2 - head * Math.sin(angle - a)) + " " +
        (edge.x2 - head * Math.cos(angle + a)) + "," + (edge.y2 - head * Math.sin(angle + a)) +
        '"/></g>');
    });
    M.nodes.forEach(function (node) {
      var lines = E.lessonMap.wrapLessonMapLabel(ctitle(node.id));
      var lineHeight = 15;
      var startY = node.y + node.height / 2 - ((lines.length - 1) * lineHeight) / 2 + 4;
      var text = lines.map(function (line, i) {
        return '<text x="' + (node.x + node.width / 2) + '" y="' + (startY + i * lineHeight) + '" text-anchor="middle">' + esc(line) + "</text>";
      }).join("");
      parts.push('<g class="lesson-map-node ' + node.role + '" data-node="' + esc(node.id) + '">' +
        '<rect x="' + node.x + '" y="' + node.y + '" width="' + node.width + '" height="' + node.height + '" rx="10"/>' + text + "</g>");
    });
    var before = M.nodes.filter(function (n) { return n.role === "before"; }).map(function (n) { return ctitle(n.id); });
    var after = M.nodes.filter(function (n) { return n.role === "after"; }).map(function (n) { return ctitle(n.id); });
    var nearby = M.nodes.filter(function (n) { return n.role === "nearby"; }).map(function (n) { return ctitle(n.id); });
    var names = function (list) { return E.i18nLessons.listNames(lang(), list); };
    var concept = ctitle(conceptId);
    var caption = (before.length
      ? fill(t("lesson.mapAfter"), { concept: concept, names: names(before) })
      : fill(t("lesson.mapStart"), { concept: concept })) +
      " " + (after.length
        ? fill(t("lesson.mapNext"), { names: names(after) })
        : nearby.length
          ? fill(t("lesson.mapNearby"), { names: names(nearby) })
          : t("lesson.mapEnd")) +
      " " + t("lesson.mapNote");
    return '<figure class="lesson-map" data-map="learning-path" data-concept="' + esc(conceptId) + '">' +
      '<div class="lesson-map-scroll">' + svgWrap(M.width, M.height, parts, "max-width:" + M.width + "px;") + "</div>" +
      '<figcaption class="small muted reading">' + esc(caption) + "</figcaption></figure>";
  }

  /** EVERY CONCEPT IN ONE SUBJECT MAP, generated from the genome's prerequisites.
   *  The same layout module the React page uses, so the two builds cannot draw
   *  different theory networks from the same graph. No edge is invented: a line
   *  exists only where `prereqs` names a concept in this subject. */
  function theoryMapHtml(subject) {
    if (!E.theoryMap) return "";
    var M = E.theoryMap.theoryMapFor(subject);
    if (!M) return "";
    var parts = [];
    M.edges.forEach(function (edge) {
      parts.push('<line class="theory-map-edge" x1="' + edge.x1 + '" y1="' + edge.y1 +
        '" x2="' + edge.x2 + '" y2="' + edge.y2 + '"/>');
    });
    M.nodes.forEach(function (node) {
      var lines = E.lessonMap.wrapLessonMapLabel(ctitle(node.id));
      var lineHeight = 13;
      var startY = node.y + node.height / 2 - ((lines.length - 1) * lineHeight) / 2 + 4;
      parts.push('<g class="theory-map-node" data-node="' + esc(node.id) + '">' +
        '<rect x="' + node.x + '" y="' + node.y + '" width="' + node.width + '" height="' + node.height + '" rx="8"/>' +
        lines.map(function (line, i) {
          return '<text x="' + (node.x + node.width / 2) + '" y="' + (startY + i * lineHeight) + '" text-anchor="middle">' + esc(line) + "</text>";
        }).join("") + "</g>");
    });
    var caption = fill(t("theory.caption"), { n: M.nodes.length, subject: t("subj." + subject) });
    return '<figure class="theory-map" data-map="subject-theory" data-subject="' + esc(subject) + '">' +
      '<div class="theory-map-scroll" dir="ltr">' + svgWrap(M.width, M.height, parts, "width:" + M.width + "px;max-width:none") + '</div>' +
      '<figcaption class="theory-map-caption small muted">' + esc(caption) + '</figcaption></figure>';
  }

  /** THE LINK-ONLY VIDEO CARD, in the offline twin too. `videoFor` answers an
   *  authored concept video only when one teaches this exact idea; there is no
   *  subject-overview fallback
   *  explicitly marked as such. The card never embeds a player: the source's
   *  page opens in a new tab, and the summary teaches even when it cannot. */

  /** A REAL ITEM FROM THE CONCEPT'S OWN GENERATOR, unrevealed.
   *
   *  `worked` shows one whole ("I do"); `guided` shows only its first move and
   *  asks the learner for the rest ("we do") — the fade, and the split is
   *  lib/lesson-plans#firstMoveOf, the same one the React lesson fades with, so
   *  the offline build cannot cut a working example in a different place. Each
   *  is drawn with a fixed seed and a press, never on load: a solved item that is
   *  simply on screen is read in two seconds, and the press is the only thing
   *  that makes a worked example work. */
  function workedBlock(conceptId, key, eyebrowKey, leadKey, actKey) {
    var q = E.questions.generateQuestion(conceptId, "lesson-" + key);
    if (!q) return "";
    lessonItems[key] = q;
    lessonStep[key] = 0;
    return lessonPart(t(eyebrowKey),
      '<p class="small muted" style="margin:10px 0 0">' + esc(t(leadKey)) + "</p>" +
      '<div class="q" style="margin-top:10px">' + promptHtml(questionText(q)) + "</div>" +
      questionFigureHtml(q.figure) +
      '<div id="worked-slot-' + key + '"><p style="margin:0"><button class="btn small" data-act="worked" data-s="' + key + '">' +
      esc(t(actKey)) + " →</button></p></div>");
  }

  /** The options as a LIST, never buttons: nothing here can be pressed to
   *  answer, because this is the item being narrated. A control that looks like
   *  practice but records nothing is how a learner learns to distrust the real
   *  one. */
  function workedOptionsHtml(q, answerShown) {
    return '<ol class="choices" style="list-style:none;padding:0;margin:.6rem 0 1rem">' +
      q.choices.map(function (c, i) {
        var right = i === q.answer && answerShown;
        return '<li class="choice"' + (right ? ' data-state="right"' : "") + '><span class="k">' +
          "ABCD".charAt(i) + "</span><span>" + mathHtml(c) +
          (right ? " — " + esc(t("worked.answer")) : "") + "</span></li>";
      }).join("") + "</ol>";
  }

  /** The worked item's own misconception, named in the reader's language with
   *  the coaching paragraph only where that language has one — never an English
   *  paragraph under a translated label (lib/content-i18n#mcCoaching). */
  function workedBeliefHtml(q) {
    var mcId = (q.misconceptionTags || [])[0] || "";
    var entry = mcId ? E.misconceptions.MISCONCEPTIONS_BY_ID[mcId] : null;
    if (!mcId || !entry) return "";
    var coaching = E.contentI18n.mcCoaching(lang(), mcId, entry.coaching || "");
    return '<p class="small muted" style="margin:10px 0 0"><span class="tag">' +
      esc(E.contentI18n.mcName(lang(), mcId, entry.name)) + "</span>" +
      (coaching ? " " + esc(coaching) : "") + "</p>";
  }

  /** Advance one worked example: whole, or first move then the rest. */
  function advanceWorked(key) {
    var q = lessonItems[key];
    var slot = document.getElementById("worked-slot-" + key);
    if (!q || !slot) return;
    var explanation = explanationText(q.explanation);
    if (key !== "guided") {
      slot.innerHTML = workedOptionsHtml(q, true) +
        '<div class="verdict"><p class="expl" style="margin:0">' + mathHtml(explanation) + "</p></div>" +
        workedBeliefHtml(q);
      return;
    }
    var split = E.lessonPlans.firstMoveOf(explanation);
    if (lessonStep[key] === 0) {
      lessonStep[key] = 1;
      slot.innerHTML = workedOptionsHtml(q, false) +
        '<p style="margin:0 0 6px"><strong>' + esc(t("plan.firstStep")) + "</strong> " + mathHtml(split.first) + "</p>" +
        (split.rest
          ? '<p class="small muted" style="margin:10px 0 0">' + esc(t("plan.finishIt")) + "</p>" +
            '<p style="margin:10px 0 0"><button class="btn small" data-act="worked" data-s="guided">' +
            esc(t("plan.rest")) + " →</button></p>"
          : "");
      return;
    }
    lessonStep[key] = 2;
    slot.innerHTML = workedOptionsHtml(q, true) +
      '<div class="verdict"><p class="expl" style="margin:0">' + mathHtml(explanation) + "</p></div>" +
      workedBeliefHtml(q);
  }

  function startPractice(conceptId) {
    var served = serveQuestion(conceptId);
    if (!served) {
      practice = { conceptId: conceptId, q: null, info: null, hints: 0, startedAt: Date.now(), done: true, missing: true };
      return;
    }
    practice = { conceptId: conceptId, q: served.q, info: served.info, hints: 0, startedAt: Date.now(), done: false };
  }

  /** WHY this question is on screen — one function, one source of truth.
   *
   *  The practice strip and the tutor's grounding both render the same reason
   *  from the same practice target, so a repair strip can never sit above a
   *  tutor that calls the question a stretch. `serveReasonOf` computes the raw
   *  reason (from the same `practiceTarget` the engine's difficulty ladder
   *  uses); this maps it through the dictionary. */
  function practiceWhy() {
    if (practice.info.due) return t("retention.review");
    var r = serveReasonOf();
    return t(r === "stretch" ? "next.title.stretch" : r === "repair" ? "next.title.fix" : "next.title.practise");
  }
  /** The practice engine's own reason for this serve — the same word the server
   *  computes from the same model, so the fallback tutor speaks of the serve
   *  from the facts, not from a paraphrase. */
  function serveReasonOf() {
    return practice.info.target.reason || "steady";
  }

  function drawPractice() {
    var q = practice.q;
    if (!q) {
      root.innerHTML = '<p class="eyebrow">' + esc(ctitle(practice.conceptId)) + "</p><h1>" + esc(t("sb.noContent")) + "</h1>";
      return;
    }
    var view = E.questions.serveView(q, lang(), board());
    var prompt = lang() !== "en" ? view.prompt : questionText(q);
    var why = practiceWhy();

    root.innerHTML =
      '<div class="spread"><p class="eyebrow">' + esc(t("learn.practice")) + " · " + esc(ctitle(practice.conceptId)) + "</p>" +
      (E.lessonPlans.planFor(practice.conceptId)
        ? '<a class="progress-line" href="#/learn?concept=' + encodeURIComponent(practice.conceptId) + '">← ' + esc(t("learn.lesson")) + "</a>"
        : '<a class="progress-line" href="#/curriculum">' + esc(t("nav.currTitle")) + "</a>") + "</div>" +
      '<div class="q">' + promptHtml(prompt) + "</div>" +
      // THE DRAWING THE QUESTION NEEDS, if it carries one. Without this the item
      // asked about a scatter graph that was not on the page (`coordinates`,
      // `pythagoras` and two data concepts draw one on 4–26 of every 40 draws),
      // which is not a hard question — it is an unanswerable one.
      questionFigureHtml(q.figure) +
      // WHAT THIS QUESTION IS TESTING, before it is answered. Every field here
      // existed already and reached the learner only LATER — the demand level in
      // the diagnostic report, the marks nowhere at all. ONE rule composes them
      // (lib/question-bank#declareQuestion), and the React question screen draws
      // the same line from the same function, so one item cannot read two ways.
      // The beliefs the item discriminates are NOT named here: before the answer
      // that is a hint, and they arrive with the verdict as the diagnosis.
      declarationHtml(q) +
      (q.responseKind === "numeric" ? numericAnswerHtml(q) :
        '<div class="choices" id="choices">' +
        view.choices.map(function (c, i) {
          return '<button class="choice" data-act="answer" data-i="' + i + '"><span class="k">' + "ABCD".charAt(i) + "</span><span>" + mathHtml(c) + "</span></button>";
        }).join("") +
        "</div>") +
      '<div id="hint-slot"></div>' +
      '<div id="verdict-slot"></div>' +
      '<div class="row"><button class="quiet" data-act="hint">' + esc(t("learn.hint")) + " (" + practice.hints + ")</button>" +
      '<button class="quiet" data-act="tutor-open">' + esc(t("learn.ask")) + "</button>" +
      '<span class="progress-line" style="margin-inline-start:auto">' + esc(t("sb.whyThis")) + ": " + esc(why) + "</span></div>" +
      '<div id="tutor-slot"></div>';
  }

  /** What a question is for, said before it is answered.
   *
   *  The record is lib/question-bank#declareQuestion's; this only words it. Both
   *  products declare one item the same way, and neither can disagree with the
   *  report that will later judge the same answer. The line names the OBJECTIVE
   *  (the concept), exactly as the React screen does: a practice item is one
   *  answer and one mark, so a mark-scheme label here is machinery the learner
   *  cannot use. The demand and marks stay as metadata on the element. */
  function declarationHtml(q) {
    var d = E.questionBank.declareQuestion(q);
    return '<p class="small muted" data-declaration="1" style="margin:.35rem 0 0" title="' +
      esc(t("skill." + d.skill) + " · " + t("own.marks") + ": " + d.marks) + '">' +
      '<span class="why-label">' + esc(t("ask.whatTesting")) + "</span> " +
      esc(ctitle(q.conceptId)) + "</p>";
  }

  /** The answer box, for a question that is NOT multiple choice (§6). The
   *  parsing and grading are the SHARED rule (lib/answer.ts), compiled into the
   *  bundle, so the offline build cannot disagree with the server about whether
   *  0.75 is right. */
  function numericAnswerHtml(q) {
    var unit = q.tolerance && q.tolerance.unit ? q.tolerance.unit : "";
    return '<form class="numeric-answer" id="numeric-form" data-act="numeric-submit">' +
      '<label class="numeric-field"><span class="numeric-label">' + esc(t("answer.label")) + "</span>" +
      '<span class="numeric-row"><input class="numeric-input" id="numeric-input" inputmode="decimal" autocomplete="off" aria-label="' + esc(t("answer.label")) + '">' +
      (unit ? '<span class="numeric-unit">' + esc(unit) + "</span>" : "") +
      "</span></label>" +
      '<button class="primary" type="submit">' + esc(t("learn.check")) + "</button></form>";
  }

  /** Grade a TYPED answer through the shared rule. Returns true when the entry
   *  was a number at all; an unparseable entry is refused, never marked wrong. */
  function answerPracticeNumeric(raw) {
    // One answer per question. The CHOICE path cannot record twice because
    // `showVerdict` disables the buttons it was clicked through, but the typed
    // answer is submitted by its form, and that form stays on screen with the
    // answer still in it — so a second Enter (or Enter then Check) recorded the
    // SAME answer again as a second evidence event, and the learner's own
    // record said "2 attempts" for one attempt. `requestHint` already refuses a
    // question that is over; this is the same rule on the write path.
    if (!practice || practice.done) return;
    var q = practice.q;
    var parsed = E.answer.parseNumericInput(String(raw), q.tolerance && q.tolerance.unit);
    if (parsed === null) {
      var slot = document.getElementById("verdict-slot");
      if (slot) slot.innerHTML = '<p class="small">' + esc(t("answer.needNumber")) + "</p>";
      return;
    }
    var correct = E.answer.gradeNumeric(parsed, q.answerValue, q.tolerance);
    var ms = Date.now() - practice.startedAt;
    recordAnswer({
      question: q,
      chosen: -1,
      givenValue: parsed,
      correct: correct,
      ms: ms,
    });
    practice.done = true;
    var st = me();
    var rec = st.progress[q.conceptId] || {};
    showVerdict(correct, explanationText(q.explanation), q, -1, "next-q", rec);
  }

  function answerPractice(choice) {
    var q = practice.q;
    var correct = choice === q.answer;
    var ms = Date.now() - practice.startedAt;
    recordAnswer({
      question: q,
      chosen: choice,
      correct: correct,
      ms: ms,
    });
    practice.done = true;
    var st = me();
    var rec = st.progress[q.conceptId] || {};
    showVerdict(correct, explanationText(q.explanation), q, choice, "next-q", rec);
  }

  function showVerdict(correct, explanation, q, choice, nextAct, rec, hints) {
    var usedHints = hints == null ? (practice && practice.hints) || 0 : hints;
    var slot = document.getElementById("verdict-slot") || root;
    var buttons = document.querySelectorAll("#choices .choice");
    Array.prototype.forEach.call(buttons, function (b) {
      var i = parseInt(b.getAttribute("data-i"), 10);
      b.setAttribute("disabled", "disabled");
      if (i === q.answer) b.setAttribute("data-state", "right");
      else if (i === choice) b.setAttribute("data-state", "wrong");
    });
    // The name and the coaching line come from the catalogue when the
    // dictionary has no translation for the belief: `mcName` falls back to the
    // ARGUMENT it is given, so an empty one renders nothing at all — which is
    // how a detected misconception disappears from the screen that detected it.
    var mcId = (q.misconceptionTags || [])[0] || "";
    var mcEntry = mcId ? E.misconceptions.MISCONCEPTIONS_BY_ID[mcId] : null;
    var second = mcId ? E.contentI18n.mcName(lang(), mcId, mcEntry ? mcEntry.name : mcId) : "";
    var coaching = mcId ? E.contentI18n.mcCoaching(lang(), mcId, mcEntry ? mcEntry.coaching || "" : "") : "";
    // The item's trap and the learner's OWN misconception are two different
    // claims, and one line was making both. `q.misconceptionTags` belongs to the
    // QUESTION — a diagnostic item carries the belief it can test — so on a
    // CORRECT answer the same sentence read "Common issue: <belief>" over a
    // learner who had just shown they did not have it. The wrong-answer case
    // keeps the catalogue label; the right-answer case names the trap as a trap,
    // with the label the paper-analysis screen already uses for that claim.
    var secondLabel = correct ? "pp.checkIdea" : "ev.issue";
    var change = rec
      ? '<p class="small mono">' + esc(t("learn.attempts")) + ": " + (rec.attempts || 0) + " · " + esc(t("prog.accuracy")) + ": " +
        Math.round(((rec.accuracy || 0) * 100)) + "% · " + esc(t("prog.mastery")) + ": " + Math.round((rec.mastery || 0) * 100) + "%</p>"
      : "";
    var box = '<div class="verdict ' + (correct ? "good" : "bad") + '">' +
      '<p class="head">' + esc(correct ? t("learn.correct") : t("learn.wrong")) + "</p>" +
      (!correct ? '<p class="small">' + esc(t("sb.correctWas")) + ": <b class=\"mono\">" + esc(q.choices[q.answer]) + "</b></p>" : "") +
      '<p class="expl">' + mathHtml(explanation) + "</p>" +
      (second ? '<p class="small muted"><b>' + esc(t(secondLabel)) + ":</b> " + esc(second) +
        (coaching ? " — " + esc(coaching) : "") + "</p>" : "") +
      (usedHints > 0 ? '<p class="small muted">' + esc(t("sb.hintGuided")) + "</p>" : "") +
      change +
      "</div>" +
      '<p><button class="primary" data-act="' + esc(nextAct) + '">' + esc(t("learn.nextQ")) + "</button> " +
      '<a class="btn" href="#/evidence">' + esc(t("prog.nav")) + "</a></p>";
    if (slot === root) {
      // The diagnostic draws its verdict into the page body; 
      var host = document.getElementById("verdict-host");
      if (!host) {
        host = el("div", { id: "verdict-host" });
        root.appendChild(host);
      }
      host.innerHTML = box;
    } else {
      slot.innerHTML = box;
    }
  }

  function requestHint() {
    if (!practice || practice.done) return;
    // The count comes back FROM the ledger the grader will read, so the button,
    // the box and the evidence cannot disagree about how much help was taken.
    practice.hints = recordHint(practice.q);
    var level = Math.min(practice.hints, E.hints.HINT_LEVELS.length);
    var hint = E.hints.buildHint({ prompt: practice.q.prompt, explanation: practice.q.explanation }, level);
    // A Hint is an i18n KEY for the generic rungs of the ladder (level 1–2), or
    // the question's own curriculum text at the top of it (level 3–4). Both can
    // be present; rendering only one of them is how "Hint 1 —" with nothing
    // after it happens.
    var body = [hint.key ? t(hint.key) : "", hint.text || ""].filter(Boolean).join(" ");
    var slot = document.getElementById("hint-slot");
    slot.innerHTML = '<div class="hintbox"><b>' + esc(t("learn.hint")) + " " + level + " · " +
      esc(maybe(E.hints.HINT_LEVELS[level - 1].labelKey) || E.hints.HINT_LEVELS[level - 1].labelKey) + "</b> — " + esc(body) + "</div>" +
      (level < E.hints.HINT_LEVELS.length ? '<p class="small muted">' + esc(t("hint.howMuch")) + "</p>" : "");
    // The button's own count is drawn once, by `drawPractice`, so it never
    // moved: it read "Hint (0)" while the box beside it said "Hint 1", then
    // "Hint 2". The learner's tally of how much help they had taken is the one
    // number this screen exists to be honest about.
    var btn = document.querySelector('[data-act="hint"]');
    if (btn) btn.textContent = t("learn.hint") + " (" + practice.hints + ")";
  }

  // ── Curriculum ────────────────────────────────────────────────────────────

  /** The four facts a syllabus row owes once the learner is ON it.
   *
   *  The RULE is lib/learner-model#conceptStanding's; this only words it. What
   *  you know → what is uncertain → prerequisite — and the next action is the
   *  first rung not yet earned, which carries the current marker rather than a
   *  fourth sentence repeating the third. */
  function standingBlock(s) {
    function chip(d, cls) {
      return '<span class="chip ' + cls + '">' + (cls === "good" ? "✓ " : "△ ") +
        esc(t(E.learnerModel.demonstratedLabelKey(d))) + "</span>";
    }
    var out = "";
    if (s.demonstrated.length) {
      out += '<p class="small" style="margin:.25rem 0 0"><span class="muted">' + esc(t("next.haveDemonstrated")) +
        "</span> " + s.demonstrated.map(function (d) { return chip(d, "good"); }).join(" ") + "</p>";
    }
    if (s.pending.length) {
      out += '<p class="small" style="margin:.25rem 0 0"><span class="muted">' + esc(t("next.notYetDemonstrated")) +
        "</span> " + s.pending.map(function (d, i) { return chip(d, i === 0 ? "on" : ""); }).join(" ") + "</p>";
    }
    if (s.blockedBy.length) {
      out += '<p class="small muted" style="margin:.25rem 0 0">' + esc(t("common.prereqs")) + " " +
        esc(s.blockedBy.map(function (id) { return ctitle(id); }).join(" · ")) + " — " + esc(t("path.prerequisite")) + "</p>";
    }
    return out;
  }

  function viewCurriculum(subject) {
    setNav("/curriculum");
    root.className = "";
    var st = me();
    var subjects = st.profile.subjects || ["maths"];
    subject = subject && subjects.indexOf(subject) >= 0 ? subject : subjects[0];
    var list = conceptList(subject);
    // WHICH IDEA THIS LIST CALLS "HERE". Not the first row and not a guess: it
    // is the concept the ONE decision door points at, so the marker here and the
    // card on Home can only ever name one next action.
    var head = decide(1)[0];

    root.innerHTML =
      "<h1>" + esc(t("curr.title")) + "</h1>" +
      '<p class="muted">' + esc(t("curr.sub")) + "</p>" +
      '<p class="lang-list">' + subjects.map(function (s) {
        return '<button class="chip" data-act="subject" data-s="' + esc(s) + '"' + (s === subject ? ' aria-current="true"' : "") + ">" + esc(s) + "</button>";
      }).join("") + "</p>" +
      '<p class="small muted">' + esc(fill(t("curr.specsNote"), { n: E.specifications.NATIONAL_ROUTE_COUNT })) + "</p>" +
      '<details class="theory-map-panel"><summary><span>' + esc(t("theory.title")) + '</span> <span class="mono">' +
      E.genome.bySubject(subject).length + '</span></summary>' + theoryMapHtml(subject) + '</details>' +
      '<hr class="rule">' +
      '<ul class="items">' + list.map(function (c) {
        // EVERY FACT ABOUT A ROW COMES FROM ONE FUNCTION. This list used to
        // band a concept with an accuracy ratio of its own (>= .8 "good", < .5
        // "weak") while the React page used the shared proof vocabulary — one
        // learner's record, two different words for one idea, depending on
        // which product they opened. lib/learner-model#conceptStanding is the
        // one answer, and it is the function the React list asks too.
        var s = E.learnerModel.conceptStanding(st, c.id);
        var glyph = s.mark === "done" ? "✓" : s.mark === "underway" ? "◐" : "○";
        var mark = '<span style="font-family:var(--mono);color:var(--ink-2);margin-right:.3rem" aria-hidden="true">' + glyph + "</span>";
        // The word is the strongest thing the record PROVED, in the product's
        // own four words; an unmeasured concept says so rather than showing a
        // rate nobody earned. The count stays beside it, because it is a fact
        // and a verdict is not.
        var pr = st.progress[c.id];
        var count = pr && pr.attempts ? '<span class="mono"> ' + pr.correct + "/" + pr.attempts + "</span>" : "";
        var word = s.proved
          ? '<span class="tag good">' + esc(t("prf." + s.proved)) + "</span>"
          : '<span class="muted">' + esc(t("evv.unmeasured")) + "</span>";
        // The concept's own four facts are drawn for the ONE row the learner is
        // on. A syllabus of 63 rows cannot carry four facts each — and the
        // concept's own page does, at the same place, from the same rule.
        var here = !!head && head.conceptId === c.id;
        var hereTag = here ? ' <span class="chip on">' + esc(t("curr.youAreHere")) + "</span>" : "";
        return "<li>" + (c.ready
          ? '<a href="#/learn?concept=' + encodeURIComponent(c.id) + '"><span>' + mark + esc(c.title) + hereTag + "</span>" +
            '<span class="meta">' + word + count + "</span></a>"
          : '<div style="display:flex;justify-content:space-between;gap:1rem"><span>' + mark + esc(c.title) +
            '</span><span class="meta">' + esc(t("sb.noContent")) + "</span></div>") +
          (here ? standingBlock(s) : "") +
          '<p class="small muted" style="margin:.15rem 0 0">' + esc(c.blurb) + "</p></li>";
      }).join("") + "</ul>";
  }

  // ── Evidence ──────────────────────────────────────────────────────────────

  function viewEvidence(conceptId) {
    setNav("/evidence");
    root.className = "";
    var ev = events();
    var proj = E.evidence.projectLearner(ev);
    var ideas = Object.keys(proj.byConcept).filter(function (id) { return (proj.byConcept[id].attempts || 0) > 0; });
    conceptId = conceptId || ideas[0] || null;

    var detail = "";
    if (conceptId) {
      var k = E.evidenceView.conceptKnowledge(proj, conceptId, t);
      detail =
        "<h2>" + esc(ctitle(conceptId)) + "</h2>" +
        '<table><thead><tr><th>' + esc(t("sb.dims")) + '</th><th class="num">' + esc(t("prog.attempts")) + '</th><th class="num">' + esc(t("prog.accuracy")) + "</th></tr></thead><tbody>" +
        k.rows.map(function (r) {
          var n = (r.rate && r.rate.asked) || 0;
          var good = r.rate && r.rate.correct ? r.rate.correct : 0;
          return "<tr" + (r.unmeasured ? ' class="unmeasured"' : "") + "><td>" + esc(r.label) + "</td>" +
            '<td class="num">' + (r.unmeasured ? "—" : n) + '</td><td class="num">' +
            (r.unmeasured ? esc(t("evv.unmeasured")) : Math.round((good / n) * 100) + "%") + "</td></tr>";
        }).join("") + "</tbody></table>" +
        (k.unmeasuredLabels.length ? '<p class="small muted">' + esc(t("evv.notYet")) + " " + esc(k.unmeasuredLabels.join(", ")) + "</p>" : "");
    }

    var answers = E.evidenceView.recentAnswers(ev, 20);
    var action = decide(1)[0];
    var cites = action ? E.evidenceView.citationsFor(action.evidenceIds, ev, { titleFor: ctitle, t: t, locale: lang() }) : [];

    root.innerHTML =
      "<h1>" + esc(t("prog.title")) + "</h1>" +
      '<p class="muted">' + esc(t("prog.sub")) + "</p>" +
      (ideas.length
        ? '<p class="lang-list">' + ideas.map(function (id) {
          return '<button class="chip" data-act="pick-concept" data-c="' + esc(id) + '"' + (id === conceptId ? ' aria-current="true"' : "") + ">" + esc(ctitle(id)) + "</button>";
        }).join("") + "</p>"
        : '<div class="note">' + esc(t("prog.empty")) + "</div>") +
      detail +
      '<hr class="rule">' +
      '<div class="section"><p class="eyebrow">' + esc(t("evv.theEvidence")) + '</p>' +
      (answers.length
        ? '<ul class="items">' + answers.map(function (a) {
          return '<li><span>' + esc(ctitle(a.conceptId)) + " " + (a.correct ? "✓" : "✗") + "</span>" +
            '<span class="meta">' + esc(t("evv.source." + a.source)) + " · " + new Date(a.at).toLocaleDateString() +
            (a.mode !== "independent" ? " · " + esc(a.mode) : "") + "</span></li>";
        }).join("") + "</ul>"
        : '<p class="muted">' + esc(t("ev.none")) + "</p>") +
      "</div>" +
      (action
        ? '<div class="section"><p class="eyebrow">' + esc(t("evv.because")) + '</p><p>' + esc(action.reason) + "</p>" +
          (cites.length ? '<ul class="small">' + cites.map(citationLine).join("") + "</ul>" : '<p class="small muted">' + esc(basisLine(action.basis)) + "</p>") +
          "</div>"
        : "");
  }

  // ── Access: language, deadlines, data ────────────────────────────────────

  function viewAccess() {
    setNav("/access");
    root.className = "";
    var st = me();
    root.innerHTML =
      "<h1>" + esc(t("nav.accessTitle")) + "</h1>" +
      '<div class="field"><label for="a-lang">' + esc(t("common.language")) + "</label><select id=\"a-lang\">" +
      E.i18n.LANGS.map(function (l) { return '<option value="' + l.code + '"' + (l.code === lang() ? " selected" : "") + ">" + esc(l.name) + "</option>"; }).join("") +
      "</select></div>" +
      '<div class="field"><label for="a-exam">' + esc(t("onb.examDate")) + '</label><input id="a-exam" type="date" value="' + esc(st.profile.examDate || "") + '"></div>' +
      '<div class="field"><label for="a-time">' + esc(t("onb.timePerDay")) + '</label><input id="a-time" type="number" min="5" max="300" step="5" value="' + (st.profile.timePerDay || 30) + '"></div>' +
      '<p><button class="primary" data-act="save-settings">' + esc(t("common.save")) + "</button></p>" +
      '<hr class="rule">' +
      '<div class="section"><p class="eyebrow">' + esc(t("plan.export")) + '</p>' +
      '<p><button data-act="export">' + esc(t("sb.export")) + '</button> <button class="danger" data-act="reset">' + esc(t("sb.reset")) + "</button></p>" +
      '<p class="small muted">' + esc(t("sb.note")) + "</p></div>" +
      '<div class="section"><p class="eyebrow">' + esc(t("ai.on")) + "</p>" +
      '<p class="small muted">' + esc(t("sb.tutorKeyNote")) + "</p>" +
      '<div class="field"><label for="a-key">' + esc(t("sb.tutorKey")) + '</label><input id="a-key" type="password" autocomplete="off" value="' + esc(db.ui.apiKey || "") + '"></div>' +
      '<div class="field"><label for="a-endpoint">Endpoint</label><input id="a-endpoint" value="' + esc(db.ui.endpoint || "https://api.openai.com/v1/chat/completions") + '"></div>' +
      '<div class="field"><label for="a-model">Model</label><input id="a-model" value="' + esc(db.ui.model || "gpt-4o-mini") + '"></div>' +
      '<p><button data-act="save-tutor">' + esc(t("common.save")) + "</button></p></div>";
    // The language select on THIS page is the one a learner reaches when they
    // come looking for it — the header select is in a corner of the chrome — and
    // it had no listener at all. Choosing a language here and pressing Save
    // changed nothing: `ui.lang` stayed as it was, the interface stayed in the
    // old language, the select kept showing the new one, and the toast said
    // "Saved". One control, one handler.
    document.getElementById("a-lang").addEventListener("change", function (e) { setLanguage(e.target.value); });
  }

  /** Change the interface language — the one path, for every control that offers
   *  it (the header's select and the Access page's). */
  function setLanguage(code) {
    if (!code || code === lang()) return;
    db.ui.lang = code;
    save();
    var st = me();
    if (st) {
      st.profile.language = db.ui.lang;
      saveProfile(st);
    }
    applyDirection();
    paint();
  }

  function saveSettings() {
    var st = me();
    st.profile.examDate = document.getElementById("a-exam").value || undefined;
    st.profile.timePerDay = parseInt(document.getElementById("a-time").value, 10) || 30;
    saveProfile(st);
    toast(t("curr.saved"));
  }

  function exportData() {
    var blob = new Blob([JSON.stringify({ profile: me().profile, events: events() }, null, 2)], { type: "application/json" });
    var a = el("a", { href: URL.createObjectURL(blob), download: "openmind-evidence.json" });
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function resetAll() {
    if (!confirm(t("sb.resetAsk"))) return;
    db = { ledgers: {}, profiles: {}, ui: { lang: lang(), learnerId: null } };
    LEDGER = E.ledger.memoryLedger({});
    // The sitting goes with the learner it belonged to: a session still in
    // memory would be written straight back into the fresh store by the next
    // #/diag render, handing a new learner someone else's test.
    diag = null;
    practice = null;
    save();
    go("#/");
  }

  // ── Tutor ─────────────────────────────────────────────────────────────────
  // Grounded in the SAME decision the page shows — the concept, the reason, the
  // citations — and never able to write: it returns text, nothing else. With a
  // key it calls the model from this browser; without one it answers from
  // OpenMind's own offline engine and SAYS so.

  var chat = [];

  /** The misconception patterns THIS learner's own recorded answers on this
   *  concept have triggered — the same per-concept hits the server's grounding
   *  reads, not the concept's whole catalogue. Most-hit first, as there. */
  function ownHits(conceptId) {
    var st = me();
    var rec = st && st.progress[conceptId];
    var hits = (rec && rec.misconceptions) || {};
    return Object.keys(hits)
      .filter(function (id) { return hits[id] > 0 && E.misconceptions.MISCONCEPTIONS_BY_ID[id]; })
      .sort(function (a, b) { return hits[b] - hits[a]; })
      .slice(0, 2);
  }

  /** The practice question the learner is looking at — display-only context
   *  for the tutor's grounding, exactly as drawn on screen (curriculum
   *  vocabulary applied). Not a fact about the serve; the serve reason comes
   *  from the practice target itself. */
  function onScreenQuestion() {
    if (!practice || !practice.q) return null;
    var view = E.questions.serveView(practice.q, lang(), board());
    return lang() !== "en" ? view.prompt : questionText(practice.q);
  }

  function openTutor() {
    var slot = document.getElementById("tutor-slot");
    slot.innerHTML =
      '<div class="note"><p class="small">' + esc(fill(t("tutor.whyThis"), { concept: ctitle(practice.conceptId), reason: practiceWhy() })) + "</p>" +
      '<p class="small muted">' + esc(db.ui.apiKey ? t("sb.tutorKey") : t("sb.tutorLocal")) + "</p></div>" +
      '<div id="chat"></div>' +
      '<div class="row"><input id="ask" placeholder="' + esc(t("tutor.ph")) + '"><button data-act="ask">' + esc(t("learn.ask")) + "</button></div>" +
      '<p class="small muted">' + esc(t("sb.tutorKeyNote")) + "</p>";
    drawChat();
  }

  function drawChat() {
    var host = document.getElementById("chat");
    if (!host) return;
    host.innerHTML = chat.map(function (m) {
      return '<p><b>' + esc(m.who === "you" ? t("tutor.you") : t("tutor.title")) + ":</b> " + esc(m.text) +
        (m.label ? ' <span class="tag">' + esc(m.label) + "</span>" : "") + "</p>";
    }).join("");
  }

  /** One offline reply, grounded exactly like the AI turn it stands in for:
   *  the question on screen, why the engine served it, the patterns this
   *  learner's own answers triggered. `label` is the disclosure the UI renders
   *  — offline mode names its engine, a failed model names the fallback — and
   *  the two are never the same string, so a learner can always tell who
   *  answered. */
  function offlineReply(text, label) {
    return {
      who: "tutor",
      text: E.socratic.socraticReply(practice.conceptId, text, lang(), {
        question: onScreenQuestion(),
        serveReason: serveReasonOf(),
        hitIds: ownHits(practice.conceptId),
      }),
      label: label,
    };
  }

  function askTutor(text) {
    if (!text) return;
    chat.push({ who: "you", text: text });
    drawChat();
    // The grounded packet: the same four facts the server reads for the AI
    // path, read here from the same places the screen reads them — the served
    // question as drawn, the practice target's own reason, this learner's own
    // misconception hits, and the ONE door's decision reason.
    var decision = decide(1)[0];
    var grounding = {
      concept: ctitle(practice.conceptId),
      question: onScreenQuestion(),
      reason: practiceWhy(),
      nextReason: decision && decision.reason ? decision.reason : null,
      misconceptions: ownHits(practice.conceptId).map(function (id) {
        var def = E.misconceptions.MISCONCEPTIONS_BY_ID[id];
        return E.contentI18n.mcName(lang(), id, def ? def.name : id);
      }),
    };
    if (!db.ui.apiKey) {
      chat.push(offlineReply(text, t("sb.tutorLocal")));
      drawChat();
      return;
    }
    chat.push({ who: "tutor", text: t("common.loading") });
    drawChat();
    var system = "You are OpenMind's tutor. The learner is working on: " + grounding.concept +
      ". The question on their screen is: " + (grounding.question || "(not shown)") +
      ". This practice question was served because: " + grounding.reason +
      ". OpenMind's current next step for them is: " + (grounding.nextReason || "(none yet)") +
      ". Their recorded answers here triggered these misconception patterns: " + (grounding.misconceptions.join(", ") || "none recorded") +
      ". Never state a grade, a mastery number or an answer to the current question outright: guide, explain and question.";
    var messages = [{ role: "system", content: system }];
    chat.slice(0, -1).forEach(function (m) { messages.push({ role: m.who === "you" ? "user" : "assistant", content: m.text }); });
    fetch(db.ui.endpoint || "https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + db.ui.apiKey },
      body: JSON.stringify({ model: db.ui.model || "gpt-4o-mini", messages: messages, max_tokens: 400 }),
    })
      .then(function (r) { if (!r.ok) throw new Error("status " + r.status); return r.json(); })
      .then(function (j) {
        var text = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
        if (!text) throw new Error("malformed");
        // A model answered — the reply says so. This is the only place the AI
        // label is ever attached, and it is attached only to a model's words.
        chat[chat.length - 1] = { who: "tutor", text: text, label: t("tutor.aiNote") };
        drawChat();
      })
      .catch(function () {
        // A genuine outcome, not an error page: the offline engine answers and
        // says which engine answered.
        chat[chat.length - 1] = offlineReply(text, t("tutor.fallbackNote"));
        drawChat();
      });
  }

  // ── Events ────────────────────────────────────────────────────────────────

  // A typed answer is submitted by the FORM, not by a click: Enter and the
  // Check button must both work, and a click handler alone would miss Enter.
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form) return;
    if (form.id === "setup-form") {
      e.preventDefault();
      // One form, one learner. Two submits (held Enter, or two in the same
      // tick before the hash change re-renders) each minted a profile, leaving
      // an orphan in the store and a learner id pointing at the second.
      if (form.dataset.submitted) return;
      form.dataset.submitted = "1";
      createProfile();
      return;
    }
    if (form.id !== "numeric-form") return;
    e.preventDefault();
    var input = document.getElementById("numeric-input");
    if (input) answerPracticeNumeric(input.value);
  });

  document.addEventListener("click", function (e) {
    var node = e.target.closest("[data-act]");
    if (!node) return;
    var act = node.getAttribute("data-act");
    if (act === "theme") return toggleTheme();
    if (act === "diag-answer") return answerDiagnostic(parseInt(node.getAttribute("data-i"), 10));
    if (act === "diag-skip") {
      var cur = E.diagnostic.currentConcept(diag.session);
      if (cur) cur.done = true;
      diag.last = E.diagnostic.nextQuestion(diag.session);
      if (!diag.last) return finishDiagnostic();
      saveSitting();
      return drawQuestion();
    }
    if (act === "diag-finish") return finishDiagnostic();
    if (act === "retake") { diag = null; saveSitting(); return go("#/diag"); }
    if (act === "answer") return answerPractice(parseInt(node.getAttribute("data-i"), 10));
    if (act === "numeric-submit") {
      // The form's own submit event does the grading (below); this only stops a
      // click on the Check button from also being read as a page action.
      return;
    }
    if (act === "worked") return advanceWorked(node.getAttribute("data-s"));
    if (act === "hint") return requestHint();
    if (act === "next-q") { startPractice(practice.conceptId); return drawPractice(); }
    if (act === "diag-next") {
      if (diag && diag.last) return drawQuestion();
      return finishDiagnostic();
    }
    if (act === "tutor-open") return openTutor();
    if (act === "ask") {
      var input = document.getElementById("ask");
      var value = input.value.trim();
      input.value = "";
      return askTutor(value);
    }
    if (act === "subject") return go("#/curriculum?subject=" + encodeURIComponent(node.getAttribute("data-s")));
    if (act === "pick-concept") return go("#/evidence?concept=" + encodeURIComponent(node.getAttribute("data-c")));
    if (act === "save-settings") return saveSettings();
    if (act === "export") return exportData();
    if (act === "reset") return resetAll();
    if (act === "save-tutor") {
      db.ui.apiKey = document.getElementById("a-key").value.trim();
      db.ui.endpoint = document.getElementById("a-endpoint").value.trim();
      db.ui.model = document.getElementById("a-model").value.trim();
      save();
      return toast(t("curr.saved"));
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target && e.target.id === "ask") {
      e.preventDefault();
      var value = e.target.value.trim();
      e.target.value = "";
      askTutor(value);
    }
  });

  document.getElementById("lang").addEventListener("change", function (e) { setLanguage(e.target.value); });

  function applyDirection() {
    var rtl = E.i18n.isRtl(lang());
    document.documentElement.lang = lang();
    document.body.setAttribute("dir", rtl ? "rtl" : "ltr");
  }

  function paint() {
    document.getElementById("foot-lang").textContent = E.i18n.LANGS.filter(function (l) { return l.code === lang(); })[0].name;
    document.getElementById("foot-note").textContent = t("sb.note");
    document.getElementById("brand-note").textContent = t("brand.tagline");
    render();
  }

  window.addEventListener("hashchange", function () {
    diag = null;
    practice = null;
    render();
  });

  // ── Boot ──────────────────────────────────────────────────────────────────

  applyTheme();
  applyDirection();
  paint();

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () { /* offline caching is a bonus, not a requirement */ });
  }
})();
