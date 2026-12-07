# OpenMind — Continuous Design Improvement Mandate

**This is a permanent engineering requirement, not a one-time redesign brief.**
It applies to every existing page, every existing component, every new feature
and every future code change.

The machine-readable half of this mandate is `audit/design-inventory.json`,
checked by `npm run verify:design` (which is part of `npm run verify`). The
non-negotiable summary for an agent is in `AGENTS.md` under
**PERMANENT MANDATE: design quality and UX**. This page is the full standard.

---

## 0. The rule

- **Whenever you encounter poor design, fix it.** Do not merely record it in an
  audit, a backlog or a report and move on.
- **Whenever you modify a screen, review the entire screen** for design problems
  before considering the task complete — not only the lines you touched.
- **Whenever you create a component, make it follow the application's design
  system.** Inspect existing components before creating a replacement.
- **Whenever you find inconsistent styling, duplicated UI patterns, poor
  spacing, confusing navigation or an awkward interaction, improve it** rather
  than leaving it for a future task.
- You have authority to make substantial design improvements without asking for
  approval of every colour, spacing adjustment, heading change or component
  improvement. Use professional product-design judgement.

Preserve existing functionality and educational content. Do not delete useful
content simply to make a page look cleaner. Do not redesign a screen merely for
novelty. Do not add decorative animation, gradients or card stacks that reduce
usability. Prioritise clarity, consistency, accessibility and quality.

---

## 1. Maintain one professional design system

OpenMind must feel like one coherent, professionally designed educational
product, not a collection of pages built at different times.

Maintain consistent:

- typography, colour, spacing and layout;
- the grid and reading widths;
- border radii, shadows and elevation;
- buttons, forms, cards and chips;
- navigation, page titles and breadcrumbs;
- icons, dialogues and drawers;
- progress indicators;
- feedback, loading, error, empty, focus and disabled states.

**The system lives in `app/globals.css` and is three rungs deep:
primitive → semantic → component.** Component rules read purpose tokens
(`--text`, `--text-soft`, `--text-muted`, `--surface`, `--line`,
`--mark-wrong`, `--mark-correct`, `--mark-caution`, …), never the private
appearance primitives. Read the `:root` block before using a token; the palette
has changed more than once and a value quoted in a document can be stale.

Rules:

- **Inspect before creating.** Search `components/` and `app/globals.css` for an
  existing pattern before writing a new one. `components/states.tsx`,
  `components/nav.tsx`, `components/dims.tsx`, `components/marked-panel.tsx`,
  `components/math-text.tsx` and the shared lesson components are the canonical
  starting points where they apply.
- **No arbitrary CSS values when a token or shared component exists.** Use the
  8px spacing scale (`--s1`…`--s6`), the role-based radii
  (`--radius-card`, `--radius-btn`, `--radius-input`), the type steps and the
  semantic colour tokens.
- **Fix the shared component when the defect repeats.** A one-off override on
  page five is how five subtly different buttons happen. Fix the component and
  let every page improve.
- **No new colour for a new feature.** Status colour must carry meaning, never
  decoration; the accent marks the primary action, the current item and focus.
- **One primary action per screen.** Secondary actions are quieter, not a second
  primary button.

Type voices, deliberately different: `--font-read` is the editorial voice
(titles, reading prose), `--font` the interface voice (controls, chrome), `--mono`
the data voice (numbers, tables, markers). They are system stacks on purpose:
the cheap-phone/offline constraint means the voice must cost no download.

---

## 2. Inventory every screen and keep the gate honest

`audit/design-inventory.json` is the inventory of every route rendered by
`app/**/page.tsx`. It exists because a route that nobody lists is a route that
nobody reviews.

- **Every route must be listed exactly once**, with its file, a human screen
  name, its surface and its review status.
- **A new route is not complete until it is in the inventory and reviewed.**
  `npm run verify:design` fails when a page exists that the inventory does not
  name, when an entry names a file that no longer exists, when a duplicate
  route is listed, or when a new route is left unreviewed.
- **A claimed review must be backed by evidence.** `status: "reviewed"` requires
  `reviewedAt`, `reviewedBy`, `method: "browser"`, all six viewports, the
  interaction states that were exercised (including `focus` and at least one
  state beyond the initial one), the accessibility checks (`keyboard`,
  `focus-visible` and `contrast` at minimum), and one existing screenshot per
  viewport under `screenshots/design/`. A claim without evidence fails the gate.
- **The backlog is grandfathered; a new route is not.** The screens that
  existed when this mandate landed are `grandfathered: true` and are the honest
  backlog. The committed `legacyRoutes` snapshot is the *only* set allowed to
  carry that flag, so a new page cannot mark itself legacy; adding to the
  snapshot is a visible, deliberate diff. A route with `grandfathered: false`
  must be `reviewed` before it ships; no ceiling is high enough to let an
  unreviewed new screen through.
- **One screenshot per viewport.** A claimed review names all six widths and
  points to six existing images under `screenshots/design/`, named
  `<route-slug>-<width>.png` (`.jpg` and `.webp` are accepted). The slug is the
  route without its leading slash or brackets: `/dashboard` → `dashboard-320.png`,
  `/learn/[subject]` → `learn-subject-320.png`, `/` → `home-320.png`. A single
  desktop screenshot does not evidence a phone layout, and evidence named for
  another screen cannot certify this one.
- **The unreviewed ceiling is a ratchet.** `npm run verify:design -- --tighten`
  lowers `unreviewedCeiling` to the current count. Raising it is a deliberate
  edit whose diff is the review. A ceiling above the true count fails, so the
  ratchet cannot be left loose.
- **The whole-application audit has state.** `lastFullAudit` records the last
  complete pass (or `null` before the first); `auditCadenceDays` is the maximum
  age; `firstAuditDueBy` is the deadline for the first pass and cannot be
  extended silently. A non-null `lastFullAudit` is refused while any route is
  unreviewed, because a complete pass means the whole inventory was walked. The
  gate fails when either deadline is missed.

A reviewed entry looks like this:

```json
{
  "route": "/dashboard",
  "file": "app/dashboard/page.tsx",
  "screen": "Learner home",
  "surface": "learner",
  "grandfathered": false,
  "status": "reviewed",
  "reviewedAt": "2026-12-07",
  "reviewedBy": "agent",
  "method": "browser",
  "viewports": [320, 375, 430, 768, 1024, 1440],
  "states": ["default", "loading", "empty", "error", "focus"],
  "accessibility": ["keyboard", "focus-visible", "contrast"],
  "evidence": [
    "screenshots/design/dashboard-320.png",
    "screenshots/design/dashboard-375.png",
    "screenshots/design/dashboard-430.png",
    "screenshots/design/dashboard-768.png",
    "screenshots/design/dashboard-1024.png",
    "screenshots/design/dashboard-1440.png"
  ]
}
```
- **The gate does not pretend to judge beauty.** It enforces coverage, evidence
  and the ratchet. The visual judgement is the browser review described below.

Commands:

```bash
npm run verify:design          # check inventory, evidence, tokens and ratchet
npm run verify:design -- --list        # list every screen with no review
npm run verify:design -- --self-test   # prove the gate catches planted defects
npm run verify:design -- --tighten     # lower the ratchet after reviews land
```

The browser walks remain the visual half of the gate: `npm run verify:a11y`,
`npm run verify:ui`, `npm run verify:lesson`, `npm run verify:print`,
`npm run verify:live-browser` and the route-specific walks. They drive real
Chrome over CDP, so they can prove layout and interaction; they are not
screenshot diffs.

---

## 3. Review every screen in a real browser

Inspect every screen visually in an actual browser. Source-code inspection is a
supplement, never the review. For every screen evaluate:

### A. Visual hierarchy

Is the most important information immediately visible? Can a learner identify
the primary action in a few seconds? Is there one obvious next step?

### B. Spacing

Is spacing consistent with the 8px scale? Are elements overcrowded? Is there
unnecessary empty space that makes the page feel unfinished?

### C. Typography

Are headings, body text and labels readable? Is the hierarchy clear, or are
there repeated headings and competing sizes? Are paragraphs unnecessarily long?
Is the small end of the scale at least 12px?

### D. Layout

Are elements aligned? Are cards and content areas appropriately sized? Does the
page feel balanced? Is the reading width appropriate (≈700–800px for learning,
≈1100–1200px for dashboards)?

### E. Colour

Are colours consistent with the semantic tokens? Is contrast sufficient? Are
status colours used meaningfully and never as the only signal?

### F. Navigation

Can learners understand where they are? Can they find the next action? Are there
dead ends? Is the current destination marked in the primary navigation?

### G. Interaction

Do buttons look interactive? Are disabled states obvious? Does every action
provide feedback? Is there any control that appears functional but does nothing?

### H. Content presentation

Is information structured clearly? Are there repeated headings? Is there
excessive text? Are important explanations buried? Does a lesson read as a
designed lesson rather than an unformatted document?

### I. Accessibility

Can the page be used with a keyboard? Is focus visible? Are controls labelled?
Can text be enlarged? Are diagrams accessible? Is maths rendered as maths rather
than keyboard notation?

### J. Responsiveness

Does the page work on phone, tablet and desktop? Is mobile an intentional layout
rather than a shrunken desktop one?

**When a defect is discovered, fix it.**

---

## 4. Test the screen sizes that matter

Every major page must be inspected at:

| Width | Represents |
|---|---|
| **320px** | the cheapest phone; the width at which sideways scroll appears |
| **375px** | a common small phone |
| **430px** | a large phone |
| **768px** | tablet portrait |
| **1024px** | small laptop / tablet landscape |
| **1440px** | desktop |

Check for horizontal overflow, clipped text, broken layouts, overlapping
elements, unusable buttons, text below the readable floor, awkward navigation,
unbalanced whitespace, incorrect mathematical notation and badly sized
diagrams.

`npm run verify:a11y` already asserts no sideways scroll at 320px on its public
routes and measures 200% reflow; the lesson walk measures figured lessons at
320px. Those are the automated backstop, not the whole review — a page can pass
both and still be badly composed.

Do not design only for desktop and then shrink everything for mobile. Mobile and
desktop must both feel intentional.

---

## 5. Redesign bad screens, not just their CSS

When a screen is poorly designed, consider the entire experience rather than
changing colours or margins. You may improve information architecture, component
hierarchy, page structure, navigation, interaction patterns, content grouping,
labels, buttons, layout and responsive behaviour.

Do not preserve a poor layout merely because it already exists. However:

- preserve existing functionality and educational content;
- do not delete useful content to make a page look cleaner;
- do not change the underlying learning model to make a screen simpler;
- do not remove a working action without providing the same capability
  elsewhere.

---

## 6. Make the learning experience visually excellent

Lessons must not look like unformatted documents. The authored lesson format
(`lib/lesson-plans.ts`, rendered by `components/authored-lesson.tsx`) is the
presentation contract: objective → intuition → idea → figure → worked example →
faded “let's do one together” → traps → practice door.

Use suitable presentation patterns for:

- definitions and objectives;
- worked examples and mathematical derivations;
- diagrams, graphs and tables;
- experiments and interactive models;
- questions, hints and feedback;
- misconceptions and repairs;
- revision and retrieval;
- learning objectives and “what this builds on”.

Separate important steps visually. Make worked examples easy to follow. Make the
learner's current position clear. Present feedback so the next action is
obvious. Avoid walls of text and excessively long pages. Do not add decorative
elements that distract from learning: a visual representation must help
communicate a particular idea.

A lesson's diagram is part of the teaching, not decoration. It must render at
320px without clipping, carry its caption before the question, and have an
accessible alternative where the meaning is visual.

---

## 7. Make the application feel connected

A learner must not feel that each navigation opens a different application. Use
consistent:

- headers, navigation and breadcrumbs where useful;
- page titles and action buttons;
- progress displays and lesson navigation;
- feedback patterns and account controls.

Home, Learn, Dashboard, Evidence and lessons must feel like parts of the same
system. The same action must not be presented differently on different pages
without a genuine reason. Use the canonical next-action system
(`components/next-step.tsx`, `lib/next-engine.ts`): one recommendation, not
competing calls to action.

Every page must answer: where am I, what am I doing, why, and what do I do next.

---

## 8. Interaction states are part of the design

Do not inspect only the initial appearance of a page. Test and improve:

`hover` · `focus` · `active` · `disabled` · `loading` · `success` · `error` ·
`empty` · `validation` · `confirmation` · `expanded` · `collapsed` · `offline` ·
`syncing`

Every interaction must make clear what happened:

- saving produces understandable confirmation;
- submitting an answer produces meaningful feedback;
- an error tells the user what to do next, not only that something failed;
- a disabled control says why it is disabled where the reason is not obvious;
- a button that looks functional must do something;
- focus is visible, keyboard order follows the document, and focus is not lost
  after an action re-renders the page.

The offline/sync states are first-class: a held answer, a sync in progress and a
failed drain must be distinguishable, and a signed-out visitor must never see
another learner's queue.

---

## 9. Accessibility is part of design

Target **WCAG 2.2 AA** where applicable. Check:

- text contrast (including muted text and status colours);
- keyboard navigation and a visible focus indicator;
- semantic structure (landmarks, one `h1`, labelled controls);
- screen-reader names for icon-only controls and diagrams;
- form errors announced and associated with their field;
- text scaling and 200% reflow;
- `prefers-reduced-motion`;
- touch targets (at least 24×24 CSS px; 44×44 where practical);
- diagram alternatives and mathematical notation;
- no meaning carried by colour alone.

Do not claim full accessibility compliance based only on automated tests. A
green `verify:a11y` means the mechanical exclusions it can see are absent; it is
not a screen-reader session and not a conformance claim.

---

## 10. Every new feature must pass design review

This is a permanent development rule. Whenever you implement or modify a
feature:

1. Implement its functionality.
2. Integrate it into the design system.
3. Add its route to `audit/design-inventory.json` if it adds one.
4. Inspect it in a real browser.
5. Test its interaction states.
6. Test mobile, tablet and desktop layouts.
7. Look for visual inconsistencies with neighbouring screens.
8. Fix every issue discovered.
9. Check that existing pages have not regressed.
10. Record the review with evidence and lower the unreviewed ceiling.
11. Add appropriate regression coverage.

Do not mark a feature complete after typechecking alone. Do not leave obvious
design defects for a later sprint. Do not introduce one-off CSS fixes when a
reusable solution is appropriate.

---

## 11. Use the continuous improvement loop

For every development task:

```
INSPECT
  identify the affected screens and the shared components they use
    ↓
IMPLEMENT
  complete the actual feature and its design
    ↓
VISUALLY REVIEW
  inspect real browser screenshots and interactions
    ↓
IDENTIFY DEFECTS
  record the concrete problems found
    ↓
FIX
  improve the implementation, preferably in the shared component
    ↓
RETEST
  check functionality, accessibility and responsiveness
    ↓
REGRESSION CHECK
  ensure previously working screens remain correct
    ↓
COMPLETE
```

Repeat until no known high-priority design or usability defect remains in the
affected experience.

---

## 12. Prioritise design defects

**P0 — fix before anything else**

- broken interactions;
- unusable layouts;
- inaccessible essential controls;
- misleading feedback;
- data or progress display errors;
- broken mobile navigation.

**P1 — fix in the same piece of work**

- confusing page hierarchy;
- inconsistent navigation;
- poor lesson presentation;
- conflicting actions;
- major responsive defects;
- repeated or excessively dense content.

**P2 — fix when the affected screen is next touched**

- inconsistent spacing;
- poor typography;
- minor alignment issues;
- redundant visual elements;
- small interaction improvements.

Fix P0 and P1 defects before spending time on minor decoration.

---

## 13. Audit the whole application periodically

Do not audit only the files most recently modified. At minimum:

- **before any release that changes shared chrome** (navigation, layout, design
  tokens, `components/nav.tsx`, `components/states.tsx`, `app/globals.css`);
- **once per month of active development**;
- **whenever a new route group or user role is added.**

Use `npm run verify:design -- --list` to choose the next batch. Work through the
inventory by surface (`public`, `learner`, `teacher`, `classroom`, `print`,
`internal`), starting with the surfaces a learner meets first. Record each
completed review in the inventory with its evidence, and update `lastFullAudit`
when a complete pass over the inventory has been walked. Fix P0/P1 defects as
they are found; do not accumulate a document of known-bad screens.

The full walk is bounded: inspect the representative route for each screen
family (one lesson, one practice item, one dashboard, one print sheet, …), not
all 135 concepts. If a shared component changes, the whole family must be
rechecked.

---

## 14. The permanent visual quality gate

There are two layers, and neither replaces the other:

1. **Deterministic inventory gate — `npm run verify:design`.** Runs in
   `npm run verify`. It proves every page is inventoried, every claimed review
   has evidence, the token floor still exists and the unreviewed ratchet has not
   been loosened. It is fast, offline and cannot flake.
2. **Real-browser walks.** `verify:a11y`, `verify:ui`, `verify:lesson`,
   `verify:print`, `verify:live-browser` and the route walks. They prove layout,
   keyboard operation, contrast and interaction on the running app.

**Do not add pixel-diff screenshot tests.** They flake on font rendering, device
scale and dynamic content, and a noisy gate gets disabled. Screenshots are
review evidence, stored under `screenshots/design/` and named
`<route-slug>-<width>.png`; the gate checks that the file exists, not that it
matches a golden image.

Ensure future changes do not silently reintroduce:

- horizontal overflow;
- missing navigation;
- broken or dead buttons;
- inconsistent shared components;
- poor mobile layouts;
- incorrect interaction states;
- missing or unreadable focus states.

---

## 15. Completion standard

A screen is complete only when:

- its functionality works;
- its layout is intentional;
- its design is consistent with the system;
- its text is readable;
- its interactions are clear;
- its mobile experience works;
- its keyboard experience works;
- its errors and empty states are understandable;
- it fits into the wider application.

A feature is not complete merely because the code compiles.
A page is not complete merely because it returns HTTP 200.
A design audit is not complete merely because screenshots have been generated.
The actual defects must be fixed.

**Final instruction:** treat design quality as a permanent engineering
requirement. Whenever you work on OpenMind, inspect the affected experience and
fix any poor design you encounter. Do not allow the application to accumulate
visual inconsistency or interaction debt. The objective is a consistently
polished, intuitive, professional educational product across the entire
application.

---

## Appendix A — surfaces and route families

The inventory is authoritative; this table is orientation.

| Surface | Route families |
|---|---|
| `public` | `/`, `/about`, `/access`, `/help`, `/start`, `/subjects`, `/concepts`, `/curriculum`, `/onboarding`, `/offline`, `/try/[concept]` |
| `learner` | `/dashboard`, `/learn/**`, `/papers`, `/progress`, `/mistakes`, `/mind/**`, `/projects`, `/account`, `/diagnostic/[subject]`, `/assessment/**`, `/solve`, `/tutor/[concept]`, `/offline/study`, `/join` |
| `teacher` | `/teacher/**`, `/teach/[subject]/[concept]` |
| `classroom` | `/classroom`, `/rooms`, `/hub`, `/kiosk` |
| `print` | `/print/**` |
| `internal` | `/pilot/**`, `/genome`, `/lesson-review/**`, `/content/**`, `/verify` |

## Appendix B — required tokens

`npm run verify:design` requires the first `:root` block in `app/globals.css` to
declare at least:

`--paper`, `--paper-deep`, `--surface`, `--grid`, `--accent`, `--ink`,
`--ink-soft`, `--pencil`, `--line`, `--s1`…`--s6`, `--radius-card`,
`--radius-btn`, `--radius-input`, `--font`, `--font-read`, `--mono`, `--text`,
`--text-soft`, `--text-muted`, `--mark-wrong`, `--mark-correct`,
`--mark-caution`, `--shell-max`, `--prose-max`.

Removing or renaming one of these is a design-system change: update the
inventory gate and every consumer deliberately, do not let a token disappear.

## Appendix C — what this mandate does not claim

This document does not claim that OpenMind is fully accessible, educator-approved
or learner-tested. It claims that design review is continuous, that defects found
in a touched screen are fixed, and that new screens cannot ship without an
inventory entry and an evidenced review. The honest counts are printed by
`npm run verify:design`.
