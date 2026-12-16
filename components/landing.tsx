"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE FRONT PAGE'S RENDERER — the half that has to run in the browser.
//
// It was all one file, and that file imported the question bank to measure its
// own figures. The measurement is right (a number on a marketing page that cannot
// be checked is decoration) but it does not have to happen in the visitor's
// browser: importing the bank put ~553 KiB compressed of question templates into
// the FIRST DOWNLOAD of the landing page, and — because the page's modules were
// hoisted into the shared chunk — into every other route as well, including
// sign-up. A first-time visitor was downloading the practice bank before deciding
// whether to start practising.
//
// So the numbers are measured where they cost a visitor nothing: `app/page.tsx`
// is a server component now, it counts from the genome, the bank and the
// specification list, and it passes the counts down as plain props. This half
// owns what actually needs a browser — the copy, the links, the redirect for a
// learner who is already placed — and holds no curriculum data at all.
// ─────────────────────────────────────────────────────────────────────────────
import Link from "next/link";
import MyLessons from "@/components/my-lessons";
import { useRouter } from "next/navigation";
import { useEffect, useMemo } from "react";
import { LanguagePicker, useAppState, useI18n, useProfile } from "@/lib/client";
import DeviceResumeLink from "@/components/device-resume-link";
import { SUBJECT_LABELS } from "@/lib/subjects";
import { fill } from "@/lib/i18n-core";
import type { SubjectId } from "@/lib/types";

/** How deep the practice goes, per subject, as measured by the server. */
export interface SubjectLevel {
  concepts: number;
  band: number;
}

export interface LandingProof {
  concepts: number;
  courses: number;
  /** Publicly readable authored lessons, the number /concepts actually lists. */
  publicLessons: number;
  /** Plans a reviewer could be shown, not every plan key: the registry also
   *  carries generated supplemental coverage. */
  authoredLessons: number;
  /** Every plan object, so the page can name the difference rather than hide it. */
  planKeys: number;
  stageVariants: number;
  educatorReviewed: number;
  learnerTested: number;
}

const SUBJECTS: { href: string; label: string; id: SubjectId }[] = [
  { href: "/learn/maths", label: "subj.maths", id: "maths" },
  { href: "/learn/physics", label: "subj.physics", id: "physics" },
  { href: "/learn/chemistry", label: "subj.chemistry", id: "chemistry" },
  { href: "/learn/biology", label: "subj.biology", id: "biology" },
  { href: "/learn/computing", label: "subj.computing", id: "computing" },
];

export function Landing({
  subjectLevel,
  bandMax,
  qualifications,
  proof: measured,
  resumeSteps,
}: {
  subjectLevel: Record<string, SubjectLevel>;
  bandMax: number;
  qualifications: { id: string; name: string }[];
  proof: LandingProof;
  resumeSteps: { conceptId: string; title: string; assessmentItems: { id: string; marks: number }[] }[];
}) {
  const { t } = useI18n();
  const router = useRouter();
  const { appState, ready, lifecycle } = useAppState();
  // WHOSE PAGE THIS IS. A visitor has no record, so there is nothing to resume
  // and no course to name. `appState.stage !== "welcome"` alone was not enough:
  // a first-time visitor's stage is "onboarding" (the product knows what the
  // NEXT step is), so the page greeted them with "Continue where you left off"
  // over a setup they had not started.
  const { state } = useProfile();
  // ONLY A PLACED LEARNER RESUMES. A lazy guest profile, or an account that has
  // not finished setup, is not a course: sending that visitor to onboarding from
  // the primary button re-creates the barrier the public route exists to remove.
  // They still get the setup link beside the free-lesson link below.
  const resuming = ready && appState?.stage === "home" && Boolean(state?.profile);
  // A visitor can have a real record and still be on this page: a guest who has
  // answered questions but has not finished choosing a course is enrolled, not
  // placed, so the state machine leaves them here. The panel at the foot used to
  // tell every visitor "you have not answered anything here" — false for that
  // learner, and exactly the kind of claim this product must not make about a
  // record it can read. Counted from the profile in hand, never assumed.
  const recorded = state
    ? Object.values(state.progress ?? {}).reduce((n, p) => n + (p.attempts ?? 0), 0)
    : 0;

  // Somebody the system has already placed belongs on their own home, not on the
  // marketing page. `appState.route`, NOT a hardcoded "/dashboard": a teacher's
  // home is their class list (lib/app-state.ts#homeRouteFor).
  useEffect(() => {
    if (ready && appState?.stage === "home") router.replace(appState.route);
  }, [ready, appState, router]);

  // The loop the product implements, named with the product's own surface names,
  // so what a visitor reads here is what they find in the navigation.
  const loop = ["nav.learn", "learn.practice", "evv.theEvidence", "next.eyebrow"];

  /** The five things the product does, each one a link to the surface that does
   *  it — so the page is a map rather than a brochure. Values are i18n KEYS. */
  const contents: { href: string; title: string; body: string; go: string }[] = [
    // The student card opens the ROUTE, not enrolment. It used to send a
    // visitor who had just chosen "Students" straight back to the sign-up form;
    // the free lesson library is the hero's quieter second door.
    { href: "/start", title: "home.secStudents", body: "home.feat.nextDesc", go: "home.start" },
    { href: "/teacher", title: "nav.teach", body: "teach.sub", go: "teach.title" },
    { href: "/curriculum", title: "nav.currTitle", body: "curr.sub", go: "nav.subjects" },
    { href: "/offline", title: "nav.offlineTitle", body: "home.feat.offlineDesc", go: "nav.offlineTitle" },
    { href: "/access", title: "nav.accessTitle", body: "acc.lead", go: "acc.title" },
  ];

  /** THE PROOF STRIP. Three facts, each counted by the server rather than
   *  asserted here — the labels are the only part this half owns. */
  const proof = useMemo(
    () => [
      { n: String(measured.concepts), label: t("home.concepts") },
      { n: String(SUBJECTS.length), label: t("nav.subjects") },
      { n: String(measured.courses), label: t("curr.course") },
    ],
    [t, measured.concepts, measured.courses],
  );

  return (
    <main className="container page">
      <div className="hero">
        <div className="hero-copy">
        <p className="eyebrow"><span className="no">◉</span> OpenMind</p>
        <h1>{t("home.tagline")}</h1>
        <p className="lead">{t("home.sub")}</p>
        {/* The first decision a learner in a second language makes is which
            language they can read. It was a small control in the corner; here
            it is beside the promise, with the full language names. */}
        <label className="small muted hero-lang" style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "0 0 12px" }}>
          <span>{t("common.language")}</span>
          <LanguagePicker />
        </label>

        {/* One primary action: the route starts (or resumes). The quieter second
            door opens the whole lesson library, because a learner may want a
            topic rather than an ordered course. */}
        {resuming && appState ? (
          <div className="actions hero-actions">
            <Link href={appState.route} className="btn">
              {appState.stage === "home" ? (lifecycle.isTeacher ? t("teach.title") : t("nav.home")) : t("common.next")} →
            </Link>
          </div>
        ) : (
          <div className="actions hero-actions">
            <Link href="/start" className="btn">
              {t("home.start")} →
            </Link>
            <Link href="/concepts" className="btn ghost">
              {t("home.freeLessons")} →
            </Link>
          </div>
        )}
        {/* The teacher door and the setup prompt stay quiet text links: they
            belong to different visitors and must not compete with the two
            learner actions above. */}
        <p className="small" style={{ margin: "10px 0 0" }}>
          <Link href="/teacher" style={{ fontWeight: 650 }}>
            {t("home.teacherCta")} →
          </Link>
          {" · "}
          <Link href="/onboarding" style={{ fontWeight: 650 }}>
            {t("onb.title")} →
          </Link>
        </p>
        <p className="small" style={{ margin: "6px 0 0" }}>
          <Link href="/for-teachers" style={{ fontWeight: 650 }}>
            {t("home.classTrial")} →
          </Link>
        </p>
        <DeviceResumeLink steps={resumeSteps} />
        <p className="small muted">
          {t("home.haveProfile")} <Link href="/dashboard">{t("home.goDash")} →</Link>
          {" · "}<Link href="/onboarding?mode=signin">{t("onb.signIn")}</Link>
        </p>
        </div>

        {/* THE METHOD, BESIDE THE PROMISE rather than three screens below it.
            A visitor's first question is "what actually happens if I start?",
            and the four steps are the honest answer: read, practise, collect
            evidence, get the next step. It used to be a band under the proof
            strip, where it was read after the pricing-shaped numbers and before
            a wall of cards. Same keys, same order — only the position changed. */}
        <aside className="hero-panel" aria-label={t("nav.how")}>
          <p className="eyebrow flush">{t("nav.how")}</p>
          <ol className="loopband">
            {loop.map((key, i) => (
              <li key={key} className="loop-step">
                <span className="loop-n" aria-hidden="true">{i + 1}</span>
                {t(key)}
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <MyLessons />

      {/* THE PROOF STRIP. A visitor's first question is "is this real?", and the
          answer is numbers nobody typed in: the ideas in the map, the subjects
          they are taught as, and the qualifications mapped against them. */}
      <dl className="proof-strip">
        {proof.map((f) => (
          <div key={f.label}>
            <dt>{f.n}</dt>
            <dd>{f.label}</dd>
          </div>
        ))}
      </dl>

      {/* WHAT IS VALIDATED, BESIDE WHAT EXISTS. The proof strip above counts
          entries in the knowledge map, the subject list and the specification
          registry; none of those is a reviewed lesson. A visitor is entitled to
          the difference before they trust a number, so the four counts that
          decide what a teacher may rely on are printed here from the same
          registry the lesson page and the curriculum gate read. */}
      <section className="section-block" aria-labelledby="home-validation">
        <h2 className="eyebrow" id="home-validation">{t("home.validation")}</h2>
        <dl className="proof-strip">
          <div><dt>{measured.publicLessons}</dt><dd>{t("home.freeLessons")}</dd></div>
          <div><dt>{measured.authoredLessons}</dt><dd>{t("home.authoredLessons")}</dd></div>
          <div><dt>{measured.stageVariants}</dt><dd>{t("home.stageVariants")}</dd></div>
          <div><dt>{measured.educatorReviewed}</dt><dd>{t("home.educatorReviewed")}</dd></div>
          <div><dt>{measured.learnerTested}</dt><dd>{t("home.learnerTested")}</dd></div>
        </dl>
        <p className="small muted" style={{ marginTop: 10 }}>
          {fill(t("home.validationNote"), { plans: measured.planKeys })}
        </p>
        <p className="small" style={{ marginTop: 6 }}>
          <Link href="/catalogue" style={{ fontWeight: 650 }}>
            Honest catalogue: every lesson, exam source and language draft →
          </Link>
        </p>
      </section>

      {/* WHAT YOU GET, as five cards rather than five rows: a visitor should be
          able to find their own reason to be here at a glance. */}
      <section className="section-block">
        <h2 className="eyebrow">{t("home.whatDoes")}</h2>
        <div className="grid front-grid">
          {contents.map((d) => (
            <Link key={d.href} href={d.href} className="card feature-card">
              <b>{t(d.title)}</b>
              <span className="blurb">{t(d.body)}</span>
              <span className="go">{t(d.go)} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* WHAT IS TAUGHT, and how far the practice goes, in a table — the form a
          school reads numbers in. Both columns are measured from the genome and
          the bank, so neither can go stale. */}
      <section className="section-block">
        <h2 className="eyebrow">{t("home.subjects")}</h2>
        <table className="coverage">
          <thead>
            <tr>
              <th scope="col"><span className="visually-hidden">{t("nav.subjects")}</span></th>
              <th scope="col">{t("home.concepts")}</th>
              <th scope="col">{t("curr.depth")}</th>
            </tr>
          </thead>
          <tbody>
            {SUBJECTS.map((s) => {
              const level = subjectLevel[s.id] ?? { concepts: 0, band: 0 };
              return (
                <tr key={s.id}>
                  <th scope="row"><Link href={s.href}>{t(SUBJECT_LABELS[s.id] ?? s.label)}</Link></th>
                  <td className="num">{level.concepts}</td>
                  {/* "3 / 5", not "Practice available to level 3 of 5" five
                      times: the sentence form put the same clause on every
                      line and read as a disclaimer rather than a fact. */}
                  <td className="num">{level.band} / {bandMax}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {/* THE TOTALS ARE NOT LIKE-FOR-LIKE. Maths carries primary, GCSE and
            A-level concepts; chemistry carries the GCSE core. A raw 68 beside a
            raw 16 reads as neglect unless the page says which range each one
            covers. The sentence is translated, because it changes what the
            table means. */}
        <p className="small muted" style={{ marginTop: 8 }}>
          {t("home.subjectRange")}
        </p>
        {/* THE SCALE, IN THE READER'S LANGUAGE. This sentence was English on a
            page whose every other word was translated, and it was the only
            thing telling a reader what the numbers mean. */}
        <p className="small muted" style={{ marginTop: 8 }}>
          {fill(t("home.practice"), { n: bandMax })}
        </p>
        {/* THE COURSES THE PRODUCT ACTUALLY HAS, NAMED. The SEO copy used to
            point only at GCSE and A-level, which made a student in Lagos,
            Nairobi or Delhi read the page and conclude it was not for them.
            These names come from the specification registry, so the page
            cannot name a qualification the curriculum gate does not serve. */}
        <p className="small" style={{ marginTop: 14 }}>
          <b>{t("curr.course")}:</b>{" "}
          {qualifications.map((q, i) => (
            <span key={q.id}>
              {i > 0 && <span className="muted" aria-hidden="true"> · </span>}
              <Link href="/curriculum">{q.name}</Link>
            </span>
          ))}
        </p>
      </section>

      {/* UNKNOWN IS NOT ZERO, ON THE FRONT PAGE. The last thing a visitor reads
          before the small print is the rule the whole engine is built on, drawn
          as an empty ruled square rather than a figure — so "we have not
          measured this" can never be read as a zero. It is the one square on the
          page with no number in it, deliberately: a visitor has answered
          nothing, and this page must not imply otherwise. */}
      {recorded > 0 ? (
        <section className="section-block">
          <p className="ledger-h">
            <span className="unmeasured" aria-hidden="true" />
            {t("prog.title")}
          </p>
          <p className="ledger-note">
            <strong className="mono">{recorded}</strong> {t("prog.attempts")}{" · "}
            <Link href={appState?.stage === "home" ? "/progress" : (appState?.route || "/onboarding")}>
              {t("common.next")} →
            </Link>
          </p>
        </section>
      ) : (
        <section className="section-block">
          <p className="ledger-h">
            <span className="unmeasured" aria-hidden="true" />
            {t("home.notMeasured")}
          </p>
          <p className="ledger-note">{t("home.notMeasuredNote")}</p>
        </section>
      )}

      <p className="small muted">
        <Link href="/help">{t("nav.help")} →</Link>
        {" · "}<Link href="/print">{t("res.worksheets")} →</Link>
        {" · "}<Link href="/about">{t("about.title")} →</Link>
      </p>
    </main>
  );
}
