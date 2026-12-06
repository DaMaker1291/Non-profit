# OpenMind — Content Coverage Report

**GENERATED — do not edit by hand.** Every figure below is measured by
`scripts/content-audit.mjs` from the compiled engines and the production serve path
(`lib/operations.ts#servePractice`, the function `app/api/progress/route.ts` and the
published page both call — not `generateQuestionNear` directly, because the aim is the
decision). Regenerate with:

```
npm run verify          # compiles the .verify mirror this reads
npm run content-audit -- --json --report
```

**At:** 2026-12-04T22:40:05.372Z
**Search budget:** 40 draws per serve (production is `PRACTICE_DRAW_ATTEMPTS`)
**Serves per concept:** 5

Difficulty here is the item's own declared difficulty (0–1), never a label. `target` is what
the ladder will ask of a learner who has demonstrated mastery in that course; `ceiling` is the
hardest item the concept's generator can produce at any seed; `served` is what came back.

## The five links in the chain

A course can fall short at any of five places, and they need different fixes:

| Link | What it is | Where it is set |
|---|---|---|
| declared | the qualification's own demand | `lib/specifications.ts` |
| ladder tier | the most practice will ever aim at | `practiceTarget` — clamps `tier` at 0.7 |
| target | what a mastered learner in this course is asked for | `practiceTarget`, stretch rung |
| ceiling | the hardest item the concept's generator makes | `conceptDepth` (`lib/questions.ts`) |
| served | the difficulty actually returned | `servePractice` + `generateQuestionNear` |

## The three causes of a shortfall

| Cause | Test | Fix |
|---|---|---|
| **A** search | items in the target's band EXIST, and the production serve did not return one | a bigger search budget |
| **B** generator | the generator produces NOTHING in the target's band, at any seed | a deeper generator |
| **C** missing | no generator, or a CONSTANT one (a single item) | real content for the concept |

The test is the serve's OWN test — `difficultyBandFor`, which is what `generateQuestionNear`
prefers — so "can this concept express this rung?" is a question about bands, not about a
distance. A concept can have a high `conceptDepth` (one deep family) and still be a **B** for a
middle rung: measured, `scatter-correlation` produces 0.4 and then nothing until 0.78, so band 3
(0.50–0.61) is unreachable for it while its ceiling is 0.938.

More draws can only ever fix an A, and the audit measures that directly: the same run at
`--attempts=400` reports the A count for a 10× budget. If A does not fall, the shortfall was
never a search problem, and raising the budget would have been a change that fixed nothing.

## 1. Every course × subject (767 rows)

`decl` declared · `tier` the ladder's own tier after its clamp · `ladder` target (stretch rung) ·
`ceiling` mean concept ceiling · `served` mean served difficulty · `at tgt` concepts whose serve
reaches the target · `A/B/C` shortfall causes · `recall` share of served items in the recall band.

| course | level | subject | decl | tier | ladder | ceiling | served | at tgt | A/B/C | recall |
|---|---|---|---|---|---|---|---|---|---|---|
| uk-alevel | A2 | maths | 0.9 | 0.7 | 0.9 | 0.921 | 0.9 | 43/43 | 0/0/0 | 0% |
| uk-alevel | A2 | physics | 0.9 | 0.7 | 0.9 | 0.944 | 0.894 | 14/14 | 0/0/0 | 0% |
| uk-alevel | A2 | chemistry | 0.9 | 0.7 | 0.9 | 0.949 | 0.902 | 12/12 | 0/0/0 | 0% |
| uk-alevel | A2 | biology | 0.9 | 0.7 | 0.9 | 0.956 | 0.905 | 8/8 | 0/0/0 | 0% |
| uk-alevel | A2 | computing | 0.9 | 0.7 | 0.9 | 0.951 | 0.901 | 10/10 | 0/0/0 | 0% |
| int-ib | Diploma HL | maths | 0.9 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| int-ib | Diploma HL | physics | 0.9 | 0.7 | 0.9 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| int-ib | Diploma HL | chemistry | 0.9 | 0.7 | 0.9 | 0.926 | 0.889 | 16/16 | 0/0/0 | 0% |
| int-ib | Diploma HL | biology | 0.9 | 0.7 | 0.9 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| int-ib | Diploma HL | computing | 0.9 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| cm-gce-a | Upper Sixth · GCE A Level | maths | 0.9 | 0.7 | 0.9 | 0.921 | 0.9 | 43/43 | 0/0/0 | 0% |
| cm-gce-a | Upper Sixth · GCE A Level | physics | 0.9 | 0.7 | 0.9 | 0.944 | 0.894 | 14/14 | 0/0/0 | 0% |
| cm-gce-a | Upper Sixth · GCE A Level | chemistry | 0.9 | 0.7 | 0.9 | 0.949 | 0.9 | 12/12 | 0/0/0 | 0% |
| cm-gce-a | Upper Sixth · GCE A Level | biology | 0.9 | 0.7 | 0.9 | 0.956 | 0.907 | 8/8 | 0/0/0 | 0% |
| cm-gce-a | Upper Sixth · GCE A Level | computing | 0.9 | 0.7 | 0.9 | 0.951 | 0.901 | 10/10 | 0/0/0 | 0% |
| cn-gaokao | Grade 12 (Gaokao) | maths | 0.86 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| cn-gaokao | Grade 12 (Gaokao) | physics | 0.86 | 0.7 | 0.9 | 0.922 | 0.881 | 18/18 | 0/0/0 | 0% |
| cn-gaokao | Grade 12 (Gaokao) | chemistry | 0.86 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| cn-gaokao | Grade 12 (Gaokao) | biology | 0.86 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| cn-gaokao | Grade 12 (Gaokao) | computing | 0.86 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| kr-csat | High 3 | maths | 0.86 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| kr-csat | High 3 | physics | 0.86 | 0.7 | 0.9 | 0.922 | 0.875 | 18/18 | 0/0/0 | 0% |
| kr-csat | High 3 | chemistry | 0.86 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| kr-csat | High 3 | biology | 0.86 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| kr-csat | High 3 | computing | 0.86 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| de-abi | Klasse 12 | maths | 0.86 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| de-abi | Klasse 12 | physics | 0.86 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| de-abi | Klasse 12 | chemistry | 0.86 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| de-abi | Klasse 12 | biology | 0.86 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| de-abi | Klasse 12 | computing | 0.86 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| us-ap | AP | maths | 0.85 | 0.7 | 0.9 | 0.921 | 0.899 | 43/43 | 0/0/0 | 0% |
| us-ap | AP | physics | 0.85 | 0.7 | 0.9 | 0.944 | 0.897 | 14/14 | 0/0/0 | 0% |
| us-ap | AP | chemistry | 0.85 | 0.7 | 0.9 | 0.949 | 0.901 | 12/12 | 0/0/0 | 0% |
| us-ap | AP | biology | 0.85 | 0.7 | 0.9 | 0.956 | 0.905 | 8/8 | 0/0/0 | 0% |
| us-ap | AP | computing | 0.85 | 0.7 | 0.9 | 0.951 | 0.9 | 10/10 | 0/0/0 | 0% |
| in-cbse | Class 11–12 | maths | 0.85 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| in-cbse | Class 11–12 | physics | 0.85 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| in-cbse | Class 11–12 | chemistry | 0.85 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| in-cbse | Class 11–12 | biology | 0.85 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| in-cbse | Class 11–12 | computing | 0.85 | 0.7 | 0.9 | 0.951 | 0.899 | 18/18 | 0/0/0 | 0% |
| in-icse | ISC 11–12 | maths | 0.85 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| in-icse | ISC 11–12 | physics | 0.85 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| in-icse | ISC 11–12 | chemistry | 0.85 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| in-icse | ISC 11–12 | biology | 0.85 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| in-icse | ISC 11–12 | computing | 0.85 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| rw-a-level | S6 | maths | 0.84 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| rw-a-level | S6 | physics | 0.84 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| rw-a-level | S6 | chemistry | 0.84 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| rw-a-level | S6 | biology | 0.84 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| rw-a-level | S6 | computing | 0.84 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| fr-bac | Terminale | maths | 0.84 | 0.7 | 0.9 | 0.888 | 0.871 | 55/56 | 0/1/0 | 0% |
| fr-bac | Terminale | physics | 0.84 | 0.7 | 0.9 | 0.922 | 0.884 | 18/18 | 0/0/0 | 0% |
| fr-bac | Terminale | chemistry | 0.84 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| fr-bac | Terminale | biology | 0.84 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| fr-bac | Terminale | computing | 0.84 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| zw-a-level | Upper Sixth | maths | 0.82 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| zw-a-level | Upper Sixth | physics | 0.82 | 0.7 | 0.9 | 0.922 | 0.884 | 18/18 | 0/0/0 | 0% |
| zw-a-level | Upper Sixth | chemistry | 0.82 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| zw-a-level | Upper Sixth | biology | 0.82 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| zw-a-level | Upper Sixth | computing | 0.82 | 0.7 | 0.9 | 0.951 | 0.899 | 18/18 | 0/0/0 | 0% |
| pl-matura | Liceum 4 | maths | 0.82 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| pl-matura | Liceum 4 | physics | 0.82 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| pl-matura | Liceum 4 | chemistry | 0.82 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| pl-matura | Liceum 4 | biology | 0.82 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| pl-matura | Liceum 4 | computing | 0.82 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · Advanced | maths | 0.8 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| ae-moe | Cycle 3 · Advanced | physics | 0.8 | 0.7 | 0.9 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · Advanced | chemistry | 0.8 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · Advanced | biology | 0.8 | 0.7 | 0.9 | 0.931 | 0.89 | 16/16 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · Advanced | computing | 0.8 | 0.7 | 0.9 | 0.951 | 0.899 | 18/18 | 0/0/0 | 0% |
| any-independent | Advanced | maths | 0.8 | 0.7 | 0.9 | 0.891 | 0.875 | 59/60 | 0/1/0 | 0% |
| any-independent | Advanced | physics | 0.8 | 0.7 | 0.9 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| any-independent | Advanced | chemistry | 0.8 | 0.7 | 0.9 | 0.926 | 0.889 | 16/16 | 0/0/0 | 0% |
| any-independent | Advanced | biology | 0.8 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| any-independent | Advanced | computing | 0.8 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| ma-bac | 2e année Bac | maths | 0.8 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| ma-bac | 2e année Bac | physics | 0.8 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| ma-bac | 2e année Bac | chemistry | 0.8 | 0.7 | 0.9 | 0.926 | 0.888 | 16/16 | 0/0/0 | 0% |
| ma-bac | 2e année Bac | biology | 0.8 | 0.7 | 0.9 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| ma-bac | 2e année Bac | computing | 0.8 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| jp-nyushi | High School 3 | maths | 0.8 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| jp-nyushi | High School 3 | physics | 0.8 | 0.7 | 0.9 | 0.922 | 0.881 | 17/18 | 1/0/0 | 0% |
| jp-nyushi | High School 3 | chemistry | 0.8 | 0.7 | 0.9 | 0.926 | 0.891 | 16/16 | 0/0/0 | 0% |
| jp-nyushi | High School 3 | biology | 0.8 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| jp-nyushi | High School 3 | computing | 0.8 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| es-bachillerato | 2º Bachillerato | maths | 0.8 | 0.7 | 0.9 | 0.888 | 0.872 | 55/56 | 0/1/0 | 0% |
| es-bachillerato | 2º Bachillerato | physics | 0.8 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| es-bachillerato | 2º Bachillerato | chemistry | 0.8 | 0.7 | 0.9 | 0.926 | 0.888 | 16/16 | 0/0/0 | 0% |
| es-bachillerato | 2º Bachillerato | biology | 0.8 | 0.7 | 0.9 | 0.931 | 0.894 | 16/16 | 0/0/0 | 0% |
| es-bachillerato | 2º Bachillerato | computing | 0.8 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| it-maturita | 5ª superiore | maths | 0.8 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| it-maturita | 5ª superiore | physics | 0.8 | 0.7 | 0.9 | 0.922 | 0.884 | 18/18 | 0/0/0 | 0% |
| it-maturita | 5ª superiore | chemistry | 0.8 | 0.7 | 0.9 | 0.926 | 0.889 | 16/16 | 0/0/0 | 0% |
| it-maturita | 5ª superiore | biology | 0.8 | 0.7 | 0.9 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| it-maturita | 5ª superiore | computing | 0.8 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| bd-ssc | Class 11–12 (HSC) | maths | 0.78 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| bd-ssc | Class 11–12 (HSC) | physics | 0.78 | 0.7 | 0.9 | 0.922 | 0.876 | 18/18 | 0/0/0 | 0% |
| bd-ssc | Class 11–12 (HSC) | chemistry | 0.78 | 0.7 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| bd-ssc | Class 11–12 (HSC) | biology | 0.78 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| bd-ssc | Class 11–12 (HSC) | computing | 0.78 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| cm-gce-a | Lower Sixth | maths | 0.78 | 0.7 | 0.9 | 0.919 | 0.898 | 39/39 | 0/0/0 | 0% |
| cm-gce-a | Lower Sixth | physics | 0.78 | 0.7 | 0.9 | 0.944 | 0.897 | 14/14 | 0/0/0 | 0% |
| cm-gce-a | Lower Sixth | chemistry | 0.78 | 0.7 | 0.9 | 0.949 | 0.902 | 12/12 | 0/0/0 | 0% |
| cm-gce-a | Lower Sixth | biology | 0.78 | 0.7 | 0.9 | 0.956 | 0.905 | 8/8 | 0/0/0 | 0% |
| cm-gce-a | Lower Sixth | computing | 0.78 | 0.7 | 0.9 | 0.951 | 0.901 | 10/10 | 0/0/0 | 0% |
| lk-a-level | Grade 13 | maths | 0.78 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| lk-a-level | Grade 13 | physics | 0.78 | 0.7 | 0.9 | 0.922 | 0.887 | 18/18 | 0/0/0 | 0% |
| lk-a-level | Grade 13 | chemistry | 0.78 | 0.7 | 0.9 | 0.923 | 0.89 | 15/15 | 0/0/0 | 0% |
| lk-a-level | Grade 13 | biology | 0.78 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| lk-a-level | Grade 13 | computing | 0.78 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| vn-thpt | Grade 12 | maths | 0.76 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| vn-thpt | Grade 12 | physics | 0.76 | 0.7 | 0.9 | 0.922 | 0.884 | 18/18 | 0/0/0 | 0% |
| vn-thpt | Grade 12 | chemistry | 0.76 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| vn-thpt | Grade 12 | biology | 0.76 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| vn-thpt | Grade 12 | computing | 0.76 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| uk-alevel | AS | maths | 0.75 | 0.7 | 0.9 | 0.919 | 0.899 | 39/39 | 0/0/0 | 0% |
| uk-alevel | AS | physics | 0.75 | 0.7 | 0.9 | 0.944 | 0.894 | 14/14 | 0/0/0 | 0% |
| uk-alevel | AS | chemistry | 0.75 | 0.7 | 0.9 | 0.949 | 0.902 | 12/12 | 0/0/0 | 0% |
| uk-alevel | AS | biology | 0.75 | 0.7 | 0.9 | 0.956 | 0.906 | 8/8 | 0/0/0 | 0% |
| uk-alevel | AS | computing | 0.75 | 0.7 | 0.9 | 0.951 | 0.9 | 10/10 | 0/0/0 | 0% |
| pk-matric | Class 11–12 (Inter) | maths | 0.75 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| pk-matric | Class 11–12 (Inter) | physics | 0.75 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| pk-matric | Class 11–12 (Inter) | chemistry | 0.75 | 0.7 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| pk-matric | Class 11–12 (Inter) | biology | 0.75 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| pk-matric | Class 11–12 (Inter) | computing | 0.75 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| cm-bac | Terminale · Baccalauréat | maths | 0.75 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| cm-bac | Terminale · Baccalauréat | physics | 0.75 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| cm-bac | Terminale · Baccalauréat | chemistry | 0.75 | 0.7 | 0.9 | 0.926 | 0.889 | 16/16 | 0/0/0 | 0% |
| cm-bac | Terminale · Baccalauréat | biology | 0.75 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| cm-bac | Terminale · Baccalauréat | computing | 0.75 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| ua-nmt | Grade 12 | maths | 0.75 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| ua-nmt | Grade 12 | physics | 0.75 | 0.7 | 0.9 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| ua-nmt | Grade 12 | chemistry | 0.75 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ua-nmt | Grade 12 | biology | 0.75 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ua-nmt | Grade 12 | computing | 0.75 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| rw-a-level | S5 | maths | 0.74 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| rw-a-level | S5 | physics | 0.74 | 0.7 | 0.9 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| rw-a-level | S5 | chemistry | 0.74 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| rw-a-level | S5 | biology | 0.74 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| rw-a-level | S5 | computing | 0.74 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| ir-konkur | Grade 12 | maths | 0.74 | 0.7 | 0.9 | 0.888 | 0.872 | 55/56 | 0/1/0 | 0% |
| ir-konkur | Grade 12 | physics | 0.74 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| ir-konkur | Grade 12 | chemistry | 0.74 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ir-konkur | Grade 12 | biology | 0.74 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| ir-konkur | Grade 12 | computing | 0.74 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| fr-bac | 1re | maths | 0.74 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| fr-bac | 1re | physics | 0.74 | 0.7 | 0.9 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| fr-bac | 1re | chemistry | 0.74 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| fr-bac | 1re | biology | 0.74 | 0.7 | 0.9 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| fr-bac | 1re | computing | 0.74 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| tr-yks | Grade 12 | maths | 0.72 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| tr-yks | Grade 12 | physics | 0.72 | 0.7 | 0.9 | 0.922 | 0.881 | 17/18 | 1/0/0 | 0% |
| tr-yks | Grade 12 | chemistry | 0.72 | 0.7 | 0.9 | 0.923 | 0.89 | 15/15 | 0/0/0 | 0% |
| tr-yks | Grade 12 | biology | 0.72 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| tr-yks | Grade 12 | computing | 0.72 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| kz-unt | Grade 11 | maths | 0.72 | 0.7 | 0.9 | 0.888 | 0.872 | 55/56 | 0/1/0 | 0% |
| kz-unt | Grade 11 | physics | 0.72 | 0.7 | 0.9 | 0.922 | 0.887 | 18/18 | 0/0/0 | 0% |
| kz-unt | Grade 11 | chemistry | 0.72 | 0.7 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| kz-unt | Grade 11 | biology | 0.72 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| kz-unt | Grade 11 | computing | 0.72 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| de-abi | Klasse 11 | maths | 0.72 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| de-abi | Klasse 11 | physics | 0.72 | 0.7 | 0.9 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| de-abi | Klasse 11 | chemistry | 0.72 | 0.7 | 0.9 | 0.926 | 0.889 | 16/16 | 0/0/0 | 0% |
| de-abi | Klasse 11 | biology | 0.72 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| de-abi | Klasse 11 | computing | 0.72 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| int-ib | Diploma SL | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| int-ib | Diploma SL | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| int-ib | Diploma SL | chemistry | 0.7 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| int-ib | Diploma SL | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| int-ib | Diploma SL | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| au-acara | Senior secondary | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| au-acara | Senior secondary | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| au-acara | Senior secondary | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| au-acara | Senior secondary | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| au-acara | Senior secondary | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| ie-junior | Senior Cycle | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.872 | 55/56 | 0/1/0 | 0% |
| ie-junior | Senior Cycle | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| ie-junior | Senior Cycle | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| ie-junior | Senior Cycle | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ie-junior | Senior Cycle | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| ke-kcse | Form 4 (KCSE) | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| ke-kcse | Form 4 (KCSE) | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.88 | 18/18 | 0/0/0 | 0% |
| ke-kcse | Form 4 (KCSE) | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| ke-kcse | Form 4 (KCSE) | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.894 | 16/16 | 0/0/0 | 0% |
| ke-kcse | Form 4 (KCSE) | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| ng-waec | SSS 1–3 (WAEC) | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| ng-waec | SSS 1–3 (WAEC) | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| ng-waec | SSS 1–3 (WAEC) | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ng-waec | SSS 1–3 (WAEC) | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| ng-waec | SSS 1–3 (WAEC) | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| br-enem | Médio (ENEM) | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| br-enem | Médio (ENEM) | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.879 | 18/18 | 0/0/0 | 0% |
| br-enem | Médio (ENEM) | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| br-enem | Médio (ENEM) | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| br-enem | Médio (ENEM) | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| mx-sep | Preparatoria | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| mx-sep | Preparatoria | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| mx-sep | Preparatoria | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| mx-sep | Preparatoria | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| mx-sep | Preparatoria | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| et-esslce | Grade 12 | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| et-esslce | Grade 12 | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| et-esslce | Grade 12 | chemistry | 0.7 | 0.7 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| et-esslce | Grade 12 | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| et-esslce | Grade 12 | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.899 | 18/18 | 0/0/0 | 0% |
| es-bachillerato | 1º Bachillerato | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| es-bachillerato | 1º Bachillerato | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| es-bachillerato | 1º Bachillerato | chemistry | 0.7 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| es-bachillerato | 1º Bachillerato | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| es-bachillerato | 1º Bachillerato | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| it-maturita | 4ª superiore | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| it-maturita | 4ª superiore | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| it-maturita | 4ª superiore | chemistry | 0.7 | 0.7 | 0.9 | 0.926 | 0.889 | 16/16 | 0/0/0 | 0% |
| it-maturita | 4ª superiore | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| it-maturita | 4ª superiore | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| pl-matura | Liceum 3 | maths | 0.7 | 0.7 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| pl-matura | Liceum 3 | physics | 0.7 | 0.7 | 0.9 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| pl-matura | Liceum 3 | chemistry | 0.7 | 0.7 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| pl-matura | Liceum 3 | biology | 0.7 | 0.7 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| pl-matura | Liceum 3 | computing | 0.7 | 0.7 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| gh-wassce | SHS 1–3 (WASSCE) | maths | 0.68 | 0.68 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| gh-wassce | SHS 1–3 (WASSCE) | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.88 | 18/18 | 0/0/0 | 0% |
| gh-wassce | SHS 1–3 (WASSCE) | chemistry | 0.68 | 0.68 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| gh-wassce | SHS 1–3 (WASSCE) | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| gh-wassce | SHS 1–3 (WASSCE) | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| ph-deped | Senior High | maths | 0.68 | 0.68 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| ph-deped | Senior High | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.879 | 18/18 | 0/0/0 | 0% |
| ph-deped | Senior High | chemistry | 0.68 | 0.68 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ph-deped | Senior High | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ph-deped | Senior High | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.901 | 18/18 | 0/0/0 | 0% |
| id-merdeka | SMA 10–12 | maths | 0.68 | 0.68 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| id-merdeka | SMA 10–12 | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| id-merdeka | SMA 10–12 | chemistry | 0.68 | 0.68 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| id-merdeka | SMA 10–12 | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| id-merdeka | SMA 10–12 | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| cm-probatoire | 1re · Probatoire | maths | 0.68 | 0.68 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| cm-probatoire | 1re · Probatoire | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.887 | 18/18 | 0/0/0 | 0% |
| cm-probatoire | 1re · Probatoire | chemistry | 0.68 | 0.68 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| cm-probatoire | 1re · Probatoire | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| cm-probatoire | 1re · Probatoire | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| eg-thanaweya | Grade 12 | maths | 0.68 | 0.68 | 0.9 | 0.883 | 0.869 | 48/49 | 0/1/0 | 0% |
| eg-thanaweya | Grade 12 | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| eg-thanaweya | Grade 12 | chemistry | 0.68 | 0.68 | 0.9 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| eg-thanaweya | Grade 12 | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| eg-thanaweya | Grade 12 | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.899 | 18/18 | 0/0/0 | 0% |
| ma-bac | 1re année Bac | maths | 0.68 | 0.68 | 0.9 | 0.888 | 0.874 | 55/56 | 0/1/0 | 0% |
| ma-bac | 1re année Bac | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| ma-bac | 1re année Bac | chemistry | 0.68 | 0.68 | 0.9 | 0.926 | 0.89 | 16/16 | 0/0/0 | 0% |
| ma-bac | 1re année Bac | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ma-bac | 1re année Bac | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| lb-baccalaureate | Grade 12 | maths | 0.68 | 0.68 | 0.9 | 0.888 | 0.873 | 55/56 | 0/1/0 | 0% |
| lb-baccalaureate | Grade 12 | physics | 0.68 | 0.68 | 0.9 | 0.922 | 0.879 | 18/18 | 0/0/0 | 0% |
| lb-baccalaureate | Grade 12 | chemistry | 0.68 | 0.68 | 0.9 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| lb-baccalaureate | Grade 12 | biology | 0.68 | 0.68 | 0.9 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| lb-baccalaureate | Grade 12 | computing | 0.68 | 0.68 | 0.9 | 0.951 | 0.9 | 18/18 | 0/0/0 | 0% |
| uk-gcse | Higher tier | maths | 0.65 | 0.65 | 0.87 | 0.824 | 0.797 | 55/64 | 0/9/0 | 3% |
| uk-gcse | Higher tier | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| uk-gcse | Higher tier | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| uk-gcse | Higher tier | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| uk-gcse | Higher tier | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.676 | 0/18 | 18/0/0 | 0% |
| int-igcse | Extended | maths | 0.65 | 0.65 | 0.87 | 0.888 | 0.856 | 55/56 | 0/1/0 | 0% |
| int-igcse | Extended | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| int-igcse | Extended | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| int-igcse | Extended | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| int-igcse | Extended | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| us-core | Grades 9–12 | maths | 0.65 | 0.65 | 0.87 | 0.888 | 0.857 | 55/56 | 0/1/0 | 0% |
| us-core | Grades 9–12 | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| us-core | Grades 9–12 | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| us-core | Grades 9–12 | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| us-core | Grades 9–12 | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| ca-provincial | Grades 9–12 | maths | 0.65 | 0.65 | 0.87 | 0.888 | 0.858 | 55/56 | 0/1/0 | 0% |
| ca-provincial | Grades 9–12 | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.886 | 18/18 | 0/0/0 | 0% |
| ca-provincial | Grades 9–12 | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ca-provincial | Grades 9–12 | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| ca-provincial | Grades 9–12 | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| za-nsc | Grades 10–12 | maths | 0.65 | 0.65 | 0.87 | 0.888 | 0.857 | 55/56 | 0/1/0 | 0% |
| za-nsc | Grades 10–12 | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| za-nsc | Grades 10–12 | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.889 | 15/15 | 0/0/0 | 0% |
| za-nsc | Grades 10–12 | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| za-nsc | Grades 10–12 | computing | 0.65 | 0.65 | 0.87 | 0.954 | 0.887 | 14/14 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · General | maths | 0.65 | 0.65 | 0.87 | 0.883 | 0.854 | 48/49 | 0/1/0 | 0% |
| ae-moe | Cycle 3 · General | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.88 | 18/18 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · General | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · General | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.891 | 16/16 | 0/0/0 | 0% |
| ae-moe | Cycle 3 · General | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| tz-csee | Form 4 (CSEE) | maths | 0.65 | 0.65 | 0.87 | 0.888 | 0.857 | 55/56 | 0/1/0 | 0% |
| tz-csee | Form 4 (CSEE) | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| tz-csee | Form 4 (CSEE) | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| tz-csee | Form 4 (CSEE) | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| tz-csee | Form 4 (CSEE) | computing | 0.65 | 0.65 | 0.87 | 0.954 | 0.888 | 14/14 | 0/0/0 | 0% |
| ug-uce | S4 (UCE) | maths | 0.65 | 0.65 | 0.87 | 0.888 | 0.857 | 55/56 | 0/1/0 | 0% |
| ug-uce | S4 (UCE) | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.883 | 18/18 | 0/0/0 | 0% |
| ug-uce | S4 (UCE) | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ug-uce | S4 (UCE) | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ug-uce | S4 (UCE) | computing | 0.65 | 0.65 | 0.87 | 0.954 | 0.886 | 14/14 | 0/0/0 | 0% |
| co-saber-11 | Grade 11 | maths | 0.65 | 0.65 | 0.87 | 0.883 | 0.855 | 48/49 | 0/1/0 | 0% |
| co-saber-11 | Grade 11 | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.885 | 18/18 | 0/0/0 | 0% |
| co-saber-11 | Grade 11 | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.887 | 15/15 | 0/0/0 | 0% |
| co-saber-11 | Grade 11 | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.893 | 16/16 | 0/0/0 | 0% |
| co-saber-11 | Grade 11 | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| ec-bachillerato | 3º bachillerato | maths | 0.65 | 0.65 | 0.87 | 0.883 | 0.854 | 48/49 | 0/1/0 | 0% |
| ec-bachillerato | 3º bachillerato | physics | 0.65 | 0.65 | 0.87 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| ec-bachillerato | 3º bachillerato | chemistry | 0.65 | 0.65 | 0.87 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ec-bachillerato | 3º bachillerato | biology | 0.65 | 0.65 | 0.87 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ec-bachillerato | 3º bachillerato | computing | 0.65 | 0.65 | 0.87 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| ml-bac | Terminale | maths | 0.64 | 0.64 | 0.86 | 0.883 | 0.849 | 48/49 | 0/1/0 | 0% |
| ml-bac | Terminale | physics | 0.64 | 0.64 | 0.86 | 0.922 | 0.882 | 18/18 | 0/0/0 | 0% |
| ml-bac | Terminale | chemistry | 0.64 | 0.64 | 0.86 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| ml-bac | Terminale | biology | 0.64 | 0.64 | 0.86 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ml-bac | Terminale | computing | 0.64 | 0.64 | 0.86 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| sn-bac | Terminale | maths | 0.64 | 0.64 | 0.86 | 0.883 | 0.85 | 48/49 | 0/1/0 | 0% |
| sn-bac | Terminale | physics | 0.64 | 0.64 | 0.86 | 0.922 | 0.878 | 18/18 | 0/0/0 | 0% |
| sn-bac | Terminale | chemistry | 0.64 | 0.64 | 0.86 | 0.923 | 0.888 | 15/15 | 0/0/0 | 0% |
| sn-bac | Terminale | biology | 0.64 | 0.64 | 0.86 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| sn-bac | Terminale | computing | 0.64 | 0.64 | 0.86 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| ci-bac | Terminale | maths | 0.64 | 0.64 | 0.86 | 0.883 | 0.85 | 48/49 | 0/1/0 | 0% |
| ci-bac | Terminale | physics | 0.64 | 0.64 | 0.86 | 0.922 | 0.881 | 18/18 | 0/0/0 | 0% |
| ci-bac | Terminale | chemistry | 0.64 | 0.64 | 0.86 | 0.923 | 0.89 | 15/15 | 0/0/0 | 0% |
| ci-bac | Terminale | biology | 0.64 | 0.64 | 0.86 | 0.931 | 0.892 | 16/16 | 0/0/0 | 0% |
| ci-bac | Terminale | computing | 0.64 | 0.64 | 0.86 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| zm-school-certificate | Grade 12 | maths | 0.62 | 0.62 | 0.84 | 0.883 | 0.845 | 48/49 | 0/1/0 | 0% |
| zm-school-certificate | Grade 12 | physics | 0.62 | 0.62 | 0.84 | 0.922 | 0.872 | 18/18 | 0/0/0 | 0% |
| zm-school-certificate | Grade 12 | chemistry | 0.62 | 0.62 | 0.84 | 0.923 | 0.884 | 15/15 | 0/0/0 | 0% |
| zm-school-certificate | Grade 12 | biology | 0.62 | 0.62 | 0.84 | 0.931 | 0.889 | 16/16 | 0/0/0 | 0% |
| zm-school-certificate | Grade 12 | computing | 0.62 | 0.62 | 0.84 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| ne-bac | Terminale | maths | 0.62 | 0.62 | 0.84 | 0.883 | 0.846 | 48/49 | 0/1/0 | 0% |
| ne-bac | Terminale | physics | 0.62 | 0.62 | 0.84 | 0.922 | 0.873 | 18/18 | 0/0/0 | 0% |
| ne-bac | Terminale | chemistry | 0.62 | 0.62 | 0.84 | 0.923 | 0.883 | 15/15 | 0/0/0 | 0% |
| ne-bac | Terminale | biology | 0.62 | 0.62 | 0.84 | 0.931 | 0.89 | 16/16 | 0/0/0 | 0% |
| ne-bac | Terminale | computing | 0.62 | 0.62 | 0.84 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| bf-bac | Terminale | maths | 0.62 | 0.62 | 0.84 | 0.883 | 0.845 | 48/49 | 0/1/0 | 0% |
| bf-bac | Terminale | physics | 0.62 | 0.62 | 0.84 | 0.922 | 0.868 | 18/18 | 0/0/0 | 0% |
| bf-bac | Terminale | chemistry | 0.62 | 0.62 | 0.84 | 0.923 | 0.883 | 15/15 | 0/0/0 | 0% |
| bf-bac | Terminale | biology | 0.62 | 0.62 | 0.84 | 0.931 | 0.889 | 16/16 | 0/0/0 | 0% |
| bf-bac | Terminale | computing | 0.62 | 0.62 | 0.84 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| kr-csat | Middle 3 | maths | 0.62 | 0.62 | 0.84 | 0.812 | 0.779 | 48/57 | 0/9/0 | 4% |
| kr-csat | Middle 3 | physics | 0.62 | 0.62 | 0.84 | 0.922 | 0.877 | 18/18 | 0/0/0 | 0% |
| kr-csat | Middle 3 | chemistry | 0.62 | 0.62 | 0.84 | 0.923 | 0.884 | 15/15 | 0/0/0 | 0% |
| kr-csat | Middle 3 | biology | 0.62 | 0.62 | 0.84 | 0.931 | 0.89 | 16/16 | 0/0/0 | 0% |
| kr-csat | Middle 3 | computing | 0.62 | 0.62 | 0.84 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| jo-tawjihi | Grade 12 | maths | 0.62 | 0.62 | 0.84 | 0.883 | 0.844 | 48/49 | 0/1/0 | 0% |
| jo-tawjihi | Grade 12 | physics | 0.62 | 0.62 | 0.84 | 0.922 | 0.877 | 18/18 | 0/0/0 | 0% |
| jo-tawjihi | Grade 12 | chemistry | 0.62 | 0.62 | 0.84 | 0.923 | 0.883 | 15/15 | 0/0/0 | 0% |
| jo-tawjihi | Grade 12 | biology | 0.62 | 0.62 | 0.84 | 0.931 | 0.889 | 16/16 | 0/0/0 | 0% |
| jo-tawjihi | Grade 12 | computing | 0.62 | 0.62 | 0.84 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| np-neb | Grade 12 | maths | 0.62 | 0.62 | 0.84 | 0.883 | 0.845 | 48/49 | 0/1/0 | 0% |
| np-neb | Grade 12 | physics | 0.62 | 0.62 | 0.84 | 0.922 | 0.869 | 18/18 | 0/0/0 | 0% |
| np-neb | Grade 12 | chemistry | 0.62 | 0.62 | 0.84 | 0.923 | 0.883 | 15/15 | 0/0/0 | 0% |
| np-neb | Grade 12 | biology | 0.62 | 0.62 | 0.84 | 0.931 | 0.89 | 16/16 | 0/0/0 | 0% |
| np-neb | Grade 12 | computing | 0.62 | 0.62 | 0.84 | 0.951 | 0.886 | 18/18 | 0/0/0 | 0% |
| us-sat | Digital SAT | maths | 0.6 | 0.6 | 0.82 | 0.881 | 0.839 | 45/46 | 0/1/0 | 0% |
| in-icse | Class 10 | maths | 0.6 | 0.6 | 0.82 | 0.824 | 0.787 | 55/64 | 0/9/0 | 3% |
| in-icse | Class 10 | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.865 | 18/18 | 0/0/0 | 0% |
| in-icse | Class 10 | chemistry | 0.6 | 0.6 | 0.82 | 0.926 | 0.878 | 16/16 | 0/0/0 | 0% |
| in-icse | Class 10 | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.885 | 16/16 | 0/0/0 | 0% |
| in-icse | Class 10 | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| cm-gce-o | Form 5 · GCE O Level | maths | 0.6 | 0.6 | 0.82 | 0.812 | 0.778 | 48/57 | 0/9/0 | 4% |
| cm-gce-o | Form 5 · GCE O Level | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.868 | 18/18 | 0/0/0 | 0% |
| cm-gce-o | Form 5 · GCE O Level | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| cm-gce-o | Form 5 · GCE O Level | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| cm-gce-o | Form 5 · GCE O Level | computing | 0.6 | 0.6 | 0.82 | 0.954 | 0.888 | 14/14 | 0/0/0 | 0% |
| sd-school-certificate | Secondary 3 | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.845 | 48/49 | 0/1/0 | 0% |
| sd-school-certificate | Secondary 3 | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.87 | 18/18 | 0/0/0 | 0% |
| sd-school-certificate | Secondary 3 | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.878 | 15/15 | 0/0/0 | 0% |
| sd-school-certificate | Secondary 3 | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.885 | 16/16 | 0/0/0 | 0% |
| sd-school-certificate | Secondary 3 | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| cn-gaokao | Grade 9 (Zhongkao) | maths | 0.6 | 0.6 | 0.82 | 0.812 | 0.778 | 48/57 | 0/9/0 | 4% |
| cn-gaokao | Grade 9 (Zhongkao) | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.868 | 18/18 | 0/0/0 | 0% |
| cn-gaokao | Grade 9 (Zhongkao) | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| cn-gaokao | Grade 9 (Zhongkao) | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| cn-gaokao | Grade 9 (Zhongkao) | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.886 | 18/18 | 0/0/0 | 0% |
| jp-nyushi | Junior High 3 | maths | 0.6 | 0.6 | 0.82 | 0.812 | 0.777 | 48/57 | 0/9/0 | 4% |
| jp-nyushi | Junior High 3 | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.867 | 18/18 | 0/0/0 | 0% |
| jp-nyushi | Junior High 3 | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| jp-nyushi | Junior High 3 | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.885 | 16/16 | 0/0/0 | 0% |
| jp-nyushi | Junior High 3 | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| mn-eesh | Grade 12 | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.844 | 48/49 | 0/1/0 | 0% |
| mn-eesh | Grade 12 | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.866 | 17/18 | 1/0/0 | 0% |
| mn-eesh | Grade 12 | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| mn-eesh | Grade 12 | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| mn-eesh | Grade 12 | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| uz-entrance | Grade 11 | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.843 | 48/49 | 0/1/0 | 0% |
| uz-entrance | Grade 11 | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.87 | 18/18 | 0/0/0 | 0% |
| uz-entrance | Grade 11 | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| uz-entrance | Grade 11 | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.885 | 16/16 | 0/0/0 | 0% |
| uz-entrance | Grade 11 | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| ar-secundaria | 6º año | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.844 | 48/49 | 0/1/0 | 0% |
| ar-secundaria | 6º año | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.865 | 18/18 | 0/0/0 | 0% |
| ar-secundaria | 6º año | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.878 | 15/15 | 0/0/0 | 0% |
| ar-secundaria | 6º año | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| ar-secundaria | 6º año | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| pe-secundaria | 5º secundaria | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.844 | 48/49 | 0/1/0 | 0% |
| pe-secundaria | 5º secundaria | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.868 | 18/18 | 0/0/0 | 0% |
| pe-secundaria | 5º secundaria | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| pe-secundaria | 5º secundaria | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| pe-secundaria | 5º secundaria | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| ht-bac | Philo (Terminale) | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.843 | 47/49 | 1/1/0 | 0% |
| ht-bac | Philo (Terminale) | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.871 | 18/18 | 0/0/0 | 0% |
| ht-bac | Philo (Terminale) | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| ht-bac | Philo (Terminale) | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| ht-bac | Philo (Terminale) | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.887 | 18/18 | 0/0/0 | 0% |
| do-bachillerato | 6º de secundaria | maths | 0.6 | 0.6 | 0.82 | 0.883 | 0.843 | 48/49 | 0/1/0 | 0% |
| do-bachillerato | 6º de secundaria | physics | 0.6 | 0.6 | 0.82 | 0.922 | 0.872 | 18/18 | 0/0/0 | 0% |
| do-bachillerato | 6º de secundaria | chemistry | 0.6 | 0.6 | 0.82 | 0.923 | 0.877 | 15/15 | 0/0/0 | 0% |
| do-bachillerato | 6º de secundaria | biology | 0.6 | 0.6 | 0.82 | 0.931 | 0.884 | 16/16 | 0/0/0 | 0% |
| do-bachillerato | 6º de secundaria | computing | 0.6 | 0.6 | 0.82 | 0.951 | 0.888 | 18/18 | 0/0/0 | 0% |
| zw-o-level | Form 4 | maths | 0.58 | 0.58 | 0.8 | 0.883 | 0.752 | 49/49 | 0/0/0 | 0% |
| zw-o-level | Form 4 | physics | 0.58 | 0.58 | 0.8 | 0.922 | 0.734 | 18/18 | 0/0/0 | 0% |
| zw-o-level | Form 4 | chemistry | 0.58 | 0.58 | 0.8 | 0.923 | 0.759 | 14/15 | 1/0/0 | 0% |
| zw-o-level | Form 4 | biology | 0.58 | 0.58 | 0.8 | 0.931 | 0.736 | 16/16 | 0/0/0 | 0% |
| zw-o-level | Form 4 | computing | 0.58 | 0.58 | 0.8 | 0.951 | 0.731 | 18/18 | 0/0/0 | 0% |
| mw-msce | Form 4 | maths | 0.58 | 0.58 | 0.8 | 0.883 | 0.751 | 49/49 | 0/0/0 | 0% |
| mw-msce | Form 4 | physics | 0.58 | 0.58 | 0.8 | 0.922 | 0.734 | 18/18 | 0/0/0 | 0% |
| mw-msce | Form 4 | chemistry | 0.58 | 0.58 | 0.8 | 0.923 | 0.747 | 15/15 | 0/0/0 | 0% |
| mw-msce | Form 4 | biology | 0.58 | 0.58 | 0.8 | 0.931 | 0.741 | 16/16 | 0/0/0 | 0% |
| mw-msce | Form 4 | computing | 0.58 | 0.58 | 0.8 | 0.951 | 0.734 | 18/18 | 0/0/0 | 0% |
| iq-preparatory | Grade 12 | maths | 0.58 | 0.58 | 0.8 | 0.883 | 0.751 | 49/49 | 0/0/0 | 0% |
| iq-preparatory | Grade 12 | physics | 0.58 | 0.58 | 0.8 | 0.924 | 0.734 | 14/14 | 0/0/0 | 0% |
| iq-preparatory | Grade 12 | chemistry | 0.58 | 0.58 | 0.8 | 0.911 | 0.738 | 11/11 | 0/0/0 | 0% |
| iq-preparatory | Grade 12 | biology | 0.58 | 0.58 | 0.8 | 0.924 | 0.731 | 13/13 | 0/0/0 | 0% |
| iq-preparatory | Grade 12 | computing | 0.58 | 0.58 | 0.8 | 0.954 | 0.744 | 14/14 | 0/0/0 | 0% |
| sy-baccalaureate | Grade 12 | maths | 0.58 | 0.58 | 0.8 | 0.883 | 0.75 | 49/49 | 0/0/0 | 0% |
| sy-baccalaureate | Grade 12 | physics | 0.58 | 0.58 | 0.8 | 0.924 | 0.73 | 14/14 | 0/0/0 | 0% |
| sy-baccalaureate | Grade 12 | chemistry | 0.58 | 0.58 | 0.8 | 0.911 | 0.737 | 11/11 | 0/0/0 | 0% |
| sy-baccalaureate | Grade 12 | biology | 0.58 | 0.58 | 0.8 | 0.924 | 0.734 | 13/13 | 0/0/0 | 0% |
| sy-baccalaureate | Grade 12 | computing | 0.58 | 0.58 | 0.8 | 0.954 | 0.736 | 14/14 | 0/0/0 | 0% |
| bo-bachillerato | 6º de secundaria | maths | 0.58 | 0.58 | 0.8 | 0.883 | 0.749 | 49/49 | 0/0/0 | 0% |
| bo-bachillerato | 6º de secundaria | physics | 0.58 | 0.58 | 0.8 | 0.922 | 0.733 | 18/18 | 0/0/0 | 0% |
| bo-bachillerato | 6º de secundaria | chemistry | 0.58 | 0.58 | 0.8 | 0.923 | 0.734 | 15/15 | 0/0/0 | 0% |
| bo-bachillerato | 6º de secundaria | biology | 0.58 | 0.58 | 0.8 | 0.931 | 0.736 | 16/16 | 0/0/0 | 0% |
| bo-bachillerato | 6º de secundaria | computing | 0.58 | 0.58 | 0.8 | 0.951 | 0.733 | 18/18 | 0/0/0 | 0% |
| mm-matriculation | Grade 12 | maths | 0.56 | 0.56 | 0.78 | 0.883 | 0.748 | 49/49 | 0/0/0 | 0% |
| mm-matriculation | Grade 12 | physics | 0.56 | 0.56 | 0.78 | 0.924 | 0.726 | 14/14 | 0/0/0 | 0% |
| mm-matriculation | Grade 12 | chemistry | 0.56 | 0.56 | 0.78 | 0.911 | 0.726 | 11/11 | 0/0/0 | 0% |
| mm-matriculation | Grade 12 | biology | 0.56 | 0.56 | 0.78 | 0.924 | 0.732 | 13/13 | 0/0/0 | 0% |
| mm-matriculation | Grade 12 | computing | 0.56 | 0.56 | 0.78 | 0.954 | 0.735 | 14/14 | 0/0/0 | 0% |
| kh-baccalaureate | Grade 12 | maths | 0.56 | 0.56 | 0.78 | 0.883 | 0.746 | 49/49 | 0/0/0 | 0% |
| kh-baccalaureate | Grade 12 | physics | 0.56 | 0.56 | 0.78 | 0.924 | 0.733 | 14/14 | 0/0/0 | 0% |
| kh-baccalaureate | Grade 12 | chemistry | 0.56 | 0.56 | 0.78 | 0.911 | 0.746 | 11/11 | 0/0/0 | 0% |
| kh-baccalaureate | Grade 12 | biology | 0.56 | 0.56 | 0.78 | 0.924 | 0.739 | 13/13 | 0/0/0 | 0% |
| kh-baccalaureate | Grade 12 | computing | 0.56 | 0.56 | 0.78 | 0.954 | 0.74 | 14/14 | 0/0/0 | 0% |
| gt-diversificado | 5º diversificado | maths | 0.56 | 0.56 | 0.78 | 0.883 | 0.747 | 49/49 | 0/0/0 | 0% |
| hn-bachillerato | 11º grado | maths | 0.56 | 0.56 | 0.78 | 0.883 | 0.749 | 49/49 | 0/0/0 | 0% |
| hn-bachillerato | 11º grado | physics | 0.56 | 0.56 | 0.78 | 0.922 | 0.744 | 18/18 | 0/0/0 | 0% |
| hn-bachillerato | 11º grado | chemistry | 0.56 | 0.56 | 0.78 | 0.923 | 0.738 | 15/15 | 0/0/0 | 0% |
| hn-bachillerato | 11º grado | biology | 0.56 | 0.56 | 0.78 | 0.931 | 0.74 | 16/16 | 0/0/0 | 0% |
| hn-bachillerato | 11º grado | computing | 0.56 | 0.56 | 0.78 | 0.951 | 0.736 | 18/18 | 0/0/0 | 0% |
| ni-bachillerato | 11º grado | maths | 0.56 | 0.56 | 0.78 | 0.883 | 0.745 | 49/49 | 0/0/0 | 0% |
| ni-bachillerato | 11º grado | physics | 0.56 | 0.56 | 0.78 | 0.922 | 0.737 | 18/18 | 0/0/0 | 0% |
| ni-bachillerato | 11º grado | chemistry | 0.56 | 0.56 | 0.78 | 0.923 | 0.733 | 15/15 | 0/0/0 | 0% |
| ni-bachillerato | 11º grado | biology | 0.56 | 0.56 | 0.78 | 0.931 | 0.74 | 16/16 | 0/0/0 | 0% |
| ni-bachillerato | 11º grado | computing | 0.56 | 0.56 | 0.78 | 0.951 | 0.726 | 18/18 | 0/0/0 | 0% |
| sv-bachillerato | 11º grado | maths | 0.56 | 0.56 | 0.78 | 0.883 | 0.746 | 49/49 | 0/0/0 | 0% |
| sv-bachillerato | 11º grado | physics | 0.56 | 0.56 | 0.78 | 0.922 | 0.734 | 18/18 | 0/0/0 | 0% |
| sv-bachillerato | 11º grado | chemistry | 0.56 | 0.56 | 0.78 | 0.923 | 0.746 | 15/15 | 0/0/0 | 0% |
| sv-bachillerato | 11º grado | biology | 0.56 | 0.56 | 0.78 | 0.931 | 0.74 | 16/16 | 0/0/0 | 0% |
| sv-bachillerato | 11º grado | computing | 0.56 | 0.56 | 0.78 | 0.951 | 0.731 | 18/18 | 0/0/0 | 0% |
| in-cbse | Class 10 | maths | 0.55 | 0.55 | 0.77 | 0.81 | 0.694 | 48/56 | 0/8/0 | 4% |
| in-cbse | Class 10 | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.741 | 18/18 | 0/0/0 | 0% |
| in-cbse | Class 10 | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.742 | 15/15 | 0/0/0 | 0% |
| in-cbse | Class 10 | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.74 | 16/16 | 0/0/0 | 0% |
| in-cbse | Class 10 | computing | 0.55 | 0.55 | 0.77 | 0.951 | 0.73 | 18/18 | 0/0/0 | 0% |
| ae-moe | Cycle 2 · Grades 5–8 | maths | 0.55 | 0.55 | 0.77 | 0.776 | 0.68 | 35/43 | 0/8/0 | 5% |
| ae-moe | Cycle 2 · Grades 5–8 | physics | 0.55 | 0.55 | 0.77 | 0.924 | 0.736 | 14/14 | 0/0/0 | 0% |
| ae-moe | Cycle 2 · Grades 5–8 | chemistry | 0.55 | 0.55 | 0.77 | 0.911 | 0.74 | 11/11 | 0/0/0 | 0% |
| ae-moe | Cycle 2 · Grades 5–8 | biology | 0.55 | 0.55 | 0.77 | 0.924 | 0.728 | 13/13 | 0/0/0 | 0% |
| ae-moe | Cycle 2 · Grades 5–8 | computing | 0.55 | 0.55 | 0.77 | 0.954 | 0.73 | 14/14 | 0/0/0 | 0% |
| pk-matric | Class 9–10 (Matric) | maths | 0.55 | 0.55 | 0.77 | 0.812 | 0.693 | 49/57 | 0/8/0 | 4% |
| pk-matric | Class 9–10 (Matric) | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.741 | 18/18 | 0/0/0 | 0% |
| pk-matric | Class 9–10 (Matric) | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.732 | 15/15 | 0/0/0 | 0% |
| pk-matric | Class 9–10 (Matric) | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.728 | 16/16 | 0/0/0 | 0% |
| pk-matric | Class 9–10 (Matric) | computing | 0.55 | 0.55 | 0.77 | 0.951 | 0.736 | 18/18 | 0/0/0 | 0% |
| bd-ssc | Class 9–10 (SSC) | maths | 0.55 | 0.55 | 0.77 | 0.812 | 0.693 | 49/57 | 0/8/0 | 4% |
| bd-ssc | Class 9–10 (SSC) | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.742 | 18/18 | 0/0/0 | 0% |
| bd-ssc | Class 9–10 (SSC) | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.734 | 15/15 | 0/0/0 | 0% |
| bd-ssc | Class 9–10 (SSC) | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.74 | 16/16 | 0/0/0 | 0% |
| bd-ssc | Class 9–10 (SSC) | computing | 0.55 | 0.55 | 0.77 | 0.951 | 0.735 | 18/18 | 0/0/0 | 0% |
| ke-kcse | Form 3 | maths | 0.55 | 0.55 | 0.77 | 0.812 | 0.692 | 49/57 | 0/8/0 | 4% |
| ke-kcse | Form 3 | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.736 | 18/18 | 0/0/0 | 0% |
| ke-kcse | Form 3 | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.749 | 15/15 | 0/0/0 | 0% |
| ke-kcse | Form 3 | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.736 | 16/16 | 0/0/0 | 0% |
| ke-kcse | Form 3 | computing | 0.55 | 0.55 | 0.77 | 0.951 | 0.729 | 18/18 | 0/0/0 | 0% |
| any-independent | Core | maths | 0.55 | 0.55 | 0.77 | 0.812 | 0.693 | 49/57 | 0/8/0 | 4% |
| any-independent | Core | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.734 | 18/18 | 0/0/0 | 0% |
| any-independent | Core | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.753 | 15/15 | 0/0/0 | 0% |
| any-independent | Core | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.731 | 16/16 | 0/0/0 | 0% |
| any-independent | Core | computing | 0.55 | 0.55 | 0.77 | 0.951 | 0.731 | 18/18 | 0/0/0 | 0% |
| cm-bepc | 3e · BEPC | maths | 0.55 | 0.55 | 0.77 | 0.812 | 0.692 | 49/57 | 0/8/0 | 4% |
| cm-bepc | 3e · BEPC | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.739 | 18/18 | 0/0/0 | 0% |
| cm-bepc | 3e · BEPC | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.745 | 15/15 | 0/0/0 | 0% |
| cm-bepc | 3e · BEPC | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.734 | 16/16 | 0/0/0 | 0% |
| cm-bepc | 3e · BEPC | computing | 0.55 | 0.55 | 0.77 | 0.954 | 0.741 | 14/14 | 0/0/0 | 0% |
| so-form-4 | Form 4 | maths | 0.55 | 0.55 | 0.77 | 0.883 | 0.746 | 49/49 | 0/0/0 | 0% |
| so-form-4 | Form 4 | physics | 0.55 | 0.55 | 0.77 | 0.922 | 0.751 | 18/18 | 0/0/0 | 0% |
| so-form-4 | Form 4 | chemistry | 0.55 | 0.55 | 0.77 | 0.923 | 0.751 | 15/15 | 0/0/0 | 0% |
| so-form-4 | Form 4 | biology | 0.55 | 0.55 | 0.77 | 0.931 | 0.734 | 16/16 | 0/0/0 | 0% |
| so-form-4 | Form 4 | computing | 0.55 | 0.55 | 0.77 | 0.951 | 0.732 | 18/18 | 0/0/0 | 0% |
| af-baccalaureate | Grade 12 | maths | 0.55 | 0.55 | 0.77 | 0.883 | 0.742 | 49/49 | 0/0/0 | 0% |
| af-baccalaureate | Grade 12 | physics | 0.55 | 0.55 | 0.77 | 0.924 | 0.737 | 14/14 | 0/0/0 | 0% |
| af-baccalaureate | Grade 12 | chemistry | 0.55 | 0.55 | 0.77 | 0.911 | 0.739 | 11/11 | 0/0/0 | 0% |
| af-baccalaureate | Grade 12 | biology | 0.55 | 0.55 | 0.77 | 0.924 | 0.731 | 13/13 | 0/0/0 | 0% |
| af-baccalaureate | Grade 12 | computing | 0.55 | 0.55 | 0.77 | 0.954 | 0.743 | 14/14 | 0/0/0 | 0% |
| ye-general-secondary | Grade 12 | maths | 0.55 | 0.55 | 0.77 | 0.883 | 0.745 | 49/49 | 0/0/0 | 0% |
| ye-general-secondary | Grade 12 | physics | 0.55 | 0.55 | 0.77 | 0.924 | 0.736 | 14/14 | 0/0/0 | 0% |
| ye-general-secondary | Grade 12 | chemistry | 0.55 | 0.55 | 0.77 | 0.911 | 0.728 | 11/11 | 0/0/0 | 0% |
| ye-general-secondary | Grade 12 | biology | 0.55 | 0.55 | 0.77 | 0.924 | 0.735 | 13/13 | 0/0/0 | 0% |
| ye-general-secondary | Grade 12 | computing | 0.55 | 0.55 | 0.77 | 0.954 | 0.733 | 14/14 | 0/0/0 | 0% |
| la-upper-secondary | Grade 12 | maths | 0.55 | 0.55 | 0.77 | 0.883 | 0.744 | 49/49 | 0/0/0 | 0% |
| la-upper-secondary | Grade 12 | physics | 0.55 | 0.55 | 0.77 | 0.924 | 0.74 | 14/14 | 0/0/0 | 0% |
| la-upper-secondary | Grade 12 | chemistry | 0.55 | 0.55 | 0.77 | 0.911 | 0.723 | 11/11 | 0/0/0 | 0% |
| la-upper-secondary | Grade 12 | biology | 0.55 | 0.55 | 0.77 | 0.924 | 0.735 | 13/13 | 0/0/0 | 0% |
| la-upper-secondary | Grade 12 | computing | 0.55 | 0.55 | 0.77 | 0.954 | 0.731 | 14/14 | 0/0/0 | 0% |
| au-acara | Years 7–10 | maths | 0.5 | 0.5 | 0.72 | 0.812 | 0.677 | 49/57 | 0/8/0 | 4% |
| au-acara | Years 7–10 | physics | 0.5 | 0.5 | 0.72 | 0.922 | 0.73 | 18/18 | 0/0/0 | 0% |
| au-acara | Years 7–10 | chemistry | 0.5 | 0.5 | 0.72 | 0.923 | 0.719 | 15/15 | 0/0/0 | 0% |
| au-acara | Years 7–10 | biology | 0.5 | 0.5 | 0.72 | 0.931 | 0.732 | 16/16 | 0/0/0 | 0% |
| au-acara | Years 7–10 | computing | 0.5 | 0.5 | 0.72 | 0.951 | 0.716 | 18/18 | 0/0/0 | 0% |
| eg-thanaweya | Grade 11 | maths | 0.5 | 0.5 | 0.72 | 0.812 | 0.677 | 49/57 | 0/8/0 | 4% |
| eg-thanaweya | Grade 11 | physics | 0.5 | 0.5 | 0.72 | 0.922 | 0.73 | 18/18 | 0/0/0 | 0% |
| eg-thanaweya | Grade 11 | chemistry | 0.5 | 0.5 | 0.72 | 0.923 | 0.729 | 15/15 | 0/0/0 | 0% |
| eg-thanaweya | Grade 11 | biology | 0.5 | 0.5 | 0.72 | 0.931 | 0.724 | 16/16 | 0/0/0 | 0% |
| eg-thanaweya | Grade 11 | computing | 0.5 | 0.5 | 0.72 | 0.951 | 0.717 | 18/18 | 0/0/0 | 0% |
| vn-thpt | Grade 9 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.665 | 35/43 | 0/8/0 | 5% |
| vn-thpt | Grade 9 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.727 | 14/14 | 0/0/0 | 0% |
| vn-thpt | Grade 9 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.732 | 11/11 | 0/0/0 | 0% |
| vn-thpt | Grade 9 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.736 | 13/13 | 0/0/0 | 0% |
| vn-thpt | Grade 9 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.706 | 14/14 | 0/0/0 | 0% |
| ir-konkur | Grade 9 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.666 | 35/43 | 0/8/0 | 5% |
| ir-konkur | Grade 9 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.718 | 14/14 | 0/0/0 | 0% |
| ir-konkur | Grade 9 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.729 | 11/11 | 0/0/0 | 0% |
| ir-konkur | Grade 9 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.729 | 13/13 | 0/0/0 | 0% |
| ir-konkur | Grade 9 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.706 | 14/14 | 0/0/0 | 0% |
| np-see | Grade 10 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.667 | 35/43 | 0/8/0 | 5% |
| np-see | Grade 10 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.708 | 14/14 | 0/0/0 | 0% |
| np-see | Grade 10 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.723 | 11/11 | 0/0/0 | 0% |
| np-see | Grade 10 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.726 | 13/13 | 0/0/0 | 0% |
| np-see | Grade 10 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.714 | 14/14 | 0/0/0 | 0% |
| lk-o-level | Grade 11 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.665 | 35/43 | 0/8/0 | 5% |
| lk-o-level | Grade 11 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.723 | 14/14 | 0/0/0 | 0% |
| lk-o-level | Grade 11 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.729 | 11/11 | 0/0/0 | 0% |
| lk-o-level | Grade 11 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.726 | 13/13 | 0/0/0 | 0% |
| lk-o-level | Grade 11 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.713 | 14/14 | 0/0/0 | 0% |
| kz-unt | Grade 9 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.668 | 35/43 | 0/8/0 | 5% |
| kz-unt | Grade 9 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.709 | 14/14 | 0/0/0 | 0% |
| kz-unt | Grade 9 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.732 | 11/11 | 0/0/0 | 0% |
| kz-unt | Grade 9 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.719 | 13/13 | 0/0/0 | 0% |
| kz-unt | Grade 9 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.715 | 14/14 | 0/0/0 | 0% |
| es-eso | 4º ESO | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.664 | 35/43 | 0/8/0 | 5% |
| es-eso | 4º ESO | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.722 | 14/14 | 0/0/0 | 0% |
| es-eso | 4º ESO | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.726 | 11/11 | 0/0/0 | 0% |
| es-eso | 4º ESO | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.726 | 13/13 | 0/0/0 | 0% |
| es-eso | 4º ESO | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.715 | 14/14 | 0/0/0 | 0% |
| fr-college | 3e | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.665 | 35/43 | 0/8/0 | 5% |
| fr-college | 3e | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.709 | 14/14 | 0/0/0 | 0% |
| fr-college | 3e | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.733 | 11/11 | 0/0/0 | 0% |
| fr-college | 3e | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.715 | 13/13 | 0/0/0 | 0% |
| fr-college | 3e | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.709 | 14/14 | 0/0/0 | 0% |
| de-msa | Klasse 10 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.665 | 35/43 | 0/8/0 | 5% |
| de-msa | Klasse 10 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.711 | 14/14 | 0/0/0 | 0% |
| de-msa | Klasse 10 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.718 | 11/11 | 0/0/0 | 0% |
| de-msa | Klasse 10 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.731 | 13/13 | 0/0/0 | 0% |
| de-msa | Klasse 10 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.711 | 14/14 | 0/0/0 | 0% |
| pl-osmoklasisty | Klasa 8 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.666 | 35/43 | 0/8/0 | 5% |
| pl-osmoklasisty | Klasa 8 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.709 | 14/14 | 0/0/0 | 0% |
| pl-osmoklasisty | Klasa 8 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.723 | 11/11 | 0/0/0 | 0% |
| pl-osmoklasisty | Klasa 8 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.736 | 13/13 | 0/0/0 | 0% |
| pl-osmoklasisty | Klasa 8 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.716 | 14/14 | 0/0/0 | 0% |
| ua-nmt | Grade 9 | maths | 0.5 | 0.5 | 0.72 | 0.776 | 0.665 | 35/43 | 0/8/0 | 5% |
| ua-nmt | Grade 9 | physics | 0.5 | 0.5 | 0.72 | 0.924 | 0.711 | 14/14 | 0/0/0 | 0% |
| ua-nmt | Grade 9 | chemistry | 0.5 | 0.5 | 0.72 | 0.911 | 0.738 | 11/11 | 0/0/0 | 0% |
| ua-nmt | Grade 9 | biology | 0.5 | 0.5 | 0.72 | 0.924 | 0.732 | 13/13 | 0/0/0 | 0% |
| ua-nmt | Grade 9 | computing | 0.5 | 0.5 | 0.72 | 0.954 | 0.704 | 14/14 | 0/0/0 | 0% |
| et-esslce | Grade 10 | maths | 0.48 | 0.48 | 0.7 | 0.812 | 0.66 | 49/57 | 0/8/0 | 4% |
| et-esslce | Grade 10 | physics | 0.48 | 0.48 | 0.7 | 0.922 | 0.695 | 18/18 | 0/0/0 | 0% |
| et-esslce | Grade 10 | chemistry | 0.48 | 0.48 | 0.7 | 0.923 | 0.716 | 15/15 | 0/0/0 | 0% |
| et-esslce | Grade 10 | biology | 0.48 | 0.48 | 0.7 | 0.931 | 0.709 | 16/16 | 0/0/0 | 0% |
| et-esslce | Grade 10 | computing | 0.48 | 0.48 | 0.7 | 0.951 | 0.693 | 18/18 | 0/0/0 | 0% |
| rw-o-level | S3 | maths | 0.48 | 0.48 | 0.7 | 0.812 | 0.66 | 49/57 | 0/8/0 | 4% |
| rw-o-level | S3 | physics | 0.48 | 0.48 | 0.7 | 0.922 | 0.705 | 18/18 | 0/0/0 | 0% |
| rw-o-level | S3 | chemistry | 0.48 | 0.48 | 0.7 | 0.923 | 0.711 | 15/15 | 0/0/0 | 0% |
| rw-o-level | S3 | biology | 0.48 | 0.48 | 0.7 | 0.931 | 0.698 | 16/16 | 0/0/0 | 0% |
| rw-o-level | S3 | computing | 0.48 | 0.48 | 0.7 | 0.951 | 0.696 | 18/18 | 0/0/0 | 0% |
| uk-gcse | Foundation tier | maths | 0.45 | 0.45 | 0.67 | 0.794 | 0.636 | 41/49 | 0/8/0 | 4% |
| uk-gcse | Foundation tier | physics | 0.45 | 0.45 | 0.67 | 0.922 | 0.663 | 18/18 | 0/0/0 | 0% |
| uk-gcse | Foundation tier | chemistry | 0.45 | 0.45 | 0.67 | 0.923 | 0.669 | 15/15 | 0/0/0 | 0% |
| uk-gcse | Foundation tier | biology | 0.45 | 0.45 | 0.67 | 0.931 | 0.667 | 16/16 | 0/0/0 | 0% |
| uk-gcse | Foundation tier | computing | 0.45 | 0.45 | 0.67 | 0.951 | 0.673 | 18/18 | 0/0/0 | 0% |
| int-ib | MYP | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.63 | 35/43 | 0/8/0 | 5% |
| int-ib | MYP | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.661 | 14/14 | 0/0/0 | 0% |
| int-ib | MYP | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.665 | 11/11 | 0/0/0 | 0% |
| int-ib | MYP | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.656 | 13/13 | 0/0/0 | 0% |
| int-ib | MYP | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.681 | 14/14 | 0/0/0 | 0% |
| ie-junior | Junior Cycle | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.631 | 35/43 | 0/8/0 | 5% |
| ie-junior | Junior Cycle | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.667 | 14/14 | 0/0/0 | 0% |
| ie-junior | Junior Cycle | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.672 | 11/11 | 0/0/0 | 0% |
| ie-junior | Junior Cycle | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.664 | 13/13 | 0/0/0 | 0% |
| ie-junior | Junior Cycle | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.674 | 14/14 | 0/0/0 | 0% |
| cm-gce-o | Form 4 | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.629 | 35/43 | 0/8/0 | 5% |
| cm-gce-o | Form 4 | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.648 | 14/14 | 0/0/0 | 0% |
| cm-gce-o | Form 4 | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.666 | 11/11 | 0/0/0 | 0% |
| cm-gce-o | Form 4 | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.654 | 13/13 | 0/0/0 | 0% |
| cm-gce-o | Form 4 | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.673 | 14/14 | 0/0/0 | 0% |
| ma-college | 3AC | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.629 | 35/43 | 0/8/0 | 5% |
| ma-college | 3AC | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.655 | 14/14 | 0/0/0 | 0% |
| ma-college | 3AC | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.673 | 11/11 | 0/0/0 | 0% |
| ma-college | 3AC | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.676 | 13/13 | 0/0/0 | 0% |
| ma-college | 3AC | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.667 | 14/14 | 0/0/0 | 0% |
| zm-school-certificate | Grade 9 (Junior Secondary) | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.632 | 35/43 | 0/8/0 | 5% |
| zm-school-certificate | Grade 9 (Junior Secondary) | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.658 | 14/14 | 0/0/0 | 0% |
| zm-school-certificate | Grade 9 (Junior Secondary) | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.676 | 11/11 | 0/0/0 | 0% |
| zm-school-certificate | Grade 9 (Junior Secondary) | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.661 | 13/13 | 0/0/0 | 0% |
| zm-school-certificate | Grade 9 (Junior Secondary) | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.673 | 14/14 | 0/0/0 | 0% |
| tr-yks | Grade 8 (LGS) | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.626 | 35/43 | 0/8/0 | 5% |
| tr-yks | Grade 8 (LGS) | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.655 | 14/14 | 0/0/0 | 0% |
| tr-yks | Grade 8 (LGS) | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.671 | 11/11 | 0/0/0 | 0% |
| tr-yks | Grade 8 (LGS) | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.663 | 13/13 | 0/0/0 | 0% |
| tr-yks | Grade 8 (LGS) | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.67 | 14/14 | 0/0/0 | 0% |
| it-media | 3ª media | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.629 | 35/43 | 0/8/0 | 5% |
| it-media | 3ª media | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.652 | 14/14 | 0/0/0 | 0% |
| it-media | 3ª media | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.668 | 11/11 | 0/0/0 | 0% |
| it-media | 3ª media | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.668 | 13/13 | 0/0/0 | 0% |
| it-media | 3ª media | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.676 | 14/14 | 0/0/0 | 0% |
| co-saber-11 | Grade 9 | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.631 | 35/43 | 0/8/0 | 5% |
| co-saber-11 | Grade 9 | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.666 | 14/14 | 0/0/0 | 0% |
| co-saber-11 | Grade 9 | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.68 | 11/11 | 0/0/0 | 0% |
| co-saber-11 | Grade 9 | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.662 | 13/13 | 0/0/0 | 0% |
| co-saber-11 | Grade 9 | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.668 | 14/14 | 0/0/0 | 0% |
| ec-bachillerato | 10º EGB | maths | 0.45 | 0.45 | 0.67 | 0.776 | 0.627 | 35/43 | 0/8/0 | 5% |
| ec-bachillerato | 10º EGB | physics | 0.45 | 0.45 | 0.67 | 0.924 | 0.653 | 14/14 | 0/0/0 | 0% |
| ec-bachillerato | 10º EGB | chemistry | 0.45 | 0.45 | 0.67 | 0.911 | 0.671 | 11/11 | 0/0/0 | 0% |
| ec-bachillerato | 10º EGB | biology | 0.45 | 0.45 | 0.67 | 0.924 | 0.67 | 13/13 | 0/0/0 | 0% |
| ec-bachillerato | 10º EGB | computing | 0.45 | 0.45 | 0.67 | 0.954 | 0.669 | 14/14 | 0/0/0 | 0% |
| ml-bac | 3e (DEF) | maths | 0.44 | 0.44 | 0.66 | 0.776 | 0.625 | 35/43 | 0/8/0 | 5% |
| ml-bac | 3e (DEF) | physics | 0.44 | 0.44 | 0.66 | 0.924 | 0.638 | 14/14 | 0/0/0 | 0% |
| ml-bac | 3e (DEF) | chemistry | 0.44 | 0.44 | 0.66 | 0.911 | 0.663 | 11/11 | 0/0/0 | 0% |
| ml-bac | 3e (DEF) | biology | 0.44 | 0.44 | 0.66 | 0.924 | 0.649 | 13/13 | 0/0/0 | 0% |
| ml-bac | 3e (DEF) | computing | 0.44 | 0.44 | 0.66 | 0.954 | 0.661 | 14/14 | 0/0/0 | 0% |
| sn-bac | 3e (BFEM) | maths | 0.44 | 0.44 | 0.66 | 0.776 | 0.624 | 35/43 | 0/8/0 | 5% |
| sn-bac | 3e (BFEM) | physics | 0.44 | 0.44 | 0.66 | 0.924 | 0.653 | 14/14 | 0/0/0 | 0% |
| sn-bac | 3e (BFEM) | chemistry | 0.44 | 0.44 | 0.66 | 0.911 | 0.666 | 11/11 | 0/0/0 | 0% |
| sn-bac | 3e (BFEM) | biology | 0.44 | 0.44 | 0.66 | 0.924 | 0.649 | 13/13 | 0/0/0 | 0% |
| sn-bac | 3e (BFEM) | computing | 0.44 | 0.44 | 0.66 | 0.954 | 0.664 | 14/14 | 0/0/0 | 0% |
| ci-bac | 3e (BEPC) | maths | 0.44 | 0.44 | 0.66 | 0.776 | 0.624 | 35/43 | 0/8/0 | 5% |
| ci-bac | 3e (BEPC) | physics | 0.44 | 0.44 | 0.66 | 0.924 | 0.651 | 14/14 | 0/0/0 | 0% |
| ci-bac | 3e (BEPC) | chemistry | 0.44 | 0.44 | 0.66 | 0.911 | 0.661 | 11/11 | 0/0/0 | 0% |
| ci-bac | 3e (BEPC) | biology | 0.44 | 0.44 | 0.66 | 0.924 | 0.651 | 13/13 | 0/0/0 | 0% |
| ci-bac | 3e (BEPC) | computing | 0.44 | 0.44 | 0.66 | 0.954 | 0.667 | 14/14 | 0/0/0 | 0% |
| ne-bac | 3e (BEPC) | maths | 0.44 | 0.44 | 0.66 | 0.776 | 0.625 | 35/43 | 0/8/0 | 5% |
| ne-bac | 3e (BEPC) | physics | 0.44 | 0.44 | 0.66 | 0.924 | 0.656 | 14/14 | 0/0/0 | 0% |
| ne-bac | 3e (BEPC) | chemistry | 0.44 | 0.44 | 0.66 | 0.911 | 0.657 | 11/11 | 0/0/0 | 0% |
| ne-bac | 3e (BEPC) | biology | 0.44 | 0.44 | 0.66 | 0.924 | 0.648 | 13/13 | 0/0/0 | 0% |
| ne-bac | 3e (BEPC) | computing | 0.44 | 0.44 | 0.66 | 0.954 | 0.667 | 14/14 | 0/0/0 | 0% |
| bf-bac | 3e (BEPC) | maths | 0.44 | 0.44 | 0.66 | 0.776 | 0.621 | 35/43 | 0/8/0 | 5% |
| bf-bac | 3e (BEPC) | physics | 0.44 | 0.44 | 0.66 | 0.924 | 0.65 | 14/14 | 0/0/0 | 0% |
| bf-bac | 3e (BEPC) | chemistry | 0.44 | 0.44 | 0.66 | 0.911 | 0.658 | 11/11 | 0/0/0 | 0% |
| bf-bac | 3e (BEPC) | biology | 0.44 | 0.44 | 0.66 | 0.924 | 0.64 | 13/13 | 0/0/0 | 0% |
| bf-bac | 3e (BEPC) | computing | 0.44 | 0.44 | 0.66 | 0.954 | 0.661 | 14/14 | 0/0/0 | 0% |
| ht-bac | 3e AF | maths | 0.44 | 0.44 | 0.66 | 0.776 | 0.625 | 35/43 | 0/8/0 | 5% |
| ht-bac | 3e AF | physics | 0.44 | 0.44 | 0.66 | 0.924 | 0.641 | 14/14 | 0/0/0 | 0% |
| ht-bac | 3e AF | chemistry | 0.44 | 0.44 | 0.66 | 0.911 | 0.665 | 11/11 | 0/0/0 | 0% |
| ht-bac | 3e AF | biology | 0.44 | 0.44 | 0.66 | 0.924 | 0.652 | 13/13 | 0/0/0 | 0% |
| ht-bac | 3e AF | computing | 0.44 | 0.44 | 0.66 | 0.954 | 0.66 | 14/14 | 0/0/0 | 0% |
| in-icse | Class 8–9 | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.615 | 35/43 | 0/8/0 | 5% |
| in-icse | Class 8–9 | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.645 | 14/14 | 0/0/0 | 0% |
| in-icse | Class 8–9 | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.638 | 11/11 | 0/0/0 | 0% |
| in-icse | Class 8–9 | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.65 | 13/13 | 0/0/0 | 0% |
| in-icse | Class 8–9 | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.645 | 14/14 | 0/0/0 | 0% |
| ng-waec | JSS 1–3 (BECE) | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.613 | 35/43 | 0/8/0 | 5% |
| ng-waec | JSS 1–3 (BECE) | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.632 | 14/14 | 0/0/0 | 0% |
| ng-waec | JSS 1–3 (BECE) | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.641 | 11/11 | 0/0/0 | 0% |
| ng-waec | JSS 1–3 (BECE) | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.644 | 13/13 | 0/0/0 | 0% |
| ng-waec | JSS 1–3 (BECE) | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.65 | 14/14 | 0/0/0 | 0% |
| gh-wassce | JHS 1–3 (BECE) | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.616 | 35/43 | 0/8/0 | 5% |
| gh-wassce | JHS 1–3 (BECE) | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.632 | 14/14 | 0/0/0 | 0% |
| gh-wassce | JHS 1–3 (BECE) | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.646 | 11/11 | 0/0/0 | 0% |
| gh-wassce | JHS 1–3 (BECE) | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.653 | 13/13 | 0/0/0 | 0% |
| gh-wassce | JHS 1–3 (BECE) | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.642 | 14/14 | 0/0/0 | 0% |
| ph-deped | Junior High | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.614 | 35/43 | 0/8/0 | 5% |
| ph-deped | Junior High | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.623 | 14/14 | 0/0/0 | 0% |
| ph-deped | Junior High | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.657 | 11/11 | 0/0/0 | 0% |
| ph-deped | Junior High | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.652 | 13/13 | 0/0/0 | 0% |
| ph-deped | Junior High | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.649 | 14/14 | 0/0/0 | 0% |
| id-merdeka | SMP 7–9 | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.613 | 35/43 | 0/8/0 | 5% |
| id-merdeka | SMP 7–9 | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.643 | 14/14 | 0/0/0 | 0% |
| id-merdeka | SMP 7–9 | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.632 | 11/11 | 0/0/0 | 0% |
| id-merdeka | SMP 7–9 | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.655 | 13/13 | 0/0/0 | 0% |
| id-merdeka | SMP 7–9 | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.647 | 14/14 | 0/0/0 | 0% |
| br-enem | Fundamental II | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.616 | 35/43 | 0/8/0 | 5% |
| br-enem | Fundamental II | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.64 | 14/14 | 0/0/0 | 0% |
| br-enem | Fundamental II | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.645 | 11/11 | 0/0/0 | 0% |
| br-enem | Fundamental II | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.636 | 13/13 | 0/0/0 | 0% |
| br-enem | Fundamental II | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.654 | 14/14 | 0/0/0 | 0% |
| mx-sep | Secundaria | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.616 | 35/43 | 0/8/0 | 5% |
| mx-sep | Secundaria | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.642 | 14/14 | 0/0/0 | 0% |
| mx-sep | Secundaria | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.654 | 11/11 | 0/0/0 | 0% |
| mx-sep | Secundaria | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.649 | 13/13 | 0/0/0 | 0% |
| mx-sep | Secundaria | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.654 | 14/14 | 0/0/0 | 0% |
| cm-bepc | Cycle 1 · 6e–5e | maths | 0.42 | 0.42 | 0.64 | 0.776 | 0.613 | 35/43 | 0/8/0 | 5% |
| cm-bepc | Cycle 1 · 6e–5e | physics | 0.42 | 0.42 | 0.64 | 0.924 | 0.634 | 14/14 | 0/0/0 | 0% |
| cm-bepc | Cycle 1 · 6e–5e | chemistry | 0.42 | 0.42 | 0.64 | 0.911 | 0.651 | 11/11 | 0/0/0 | 0% |
| cm-bepc | Cycle 1 · 6e–5e | biology | 0.42 | 0.42 | 0.64 | 0.924 | 0.652 | 13/13 | 0/0/0 | 0% |
| cm-bepc | Cycle 1 · 6e–5e | computing | 0.42 | 0.42 | 0.64 | 0.954 | 0.649 | 14/14 | 0/0/0 | 0% |
| int-igcse | Core | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.607 | 35/43 | 0/8/0 | 5% |
| int-igcse | Core | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.637 | 14/14 | 0/0/0 | 0% |
| int-igcse | Core | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.638 | 11/11 | 0/0/0 | 0% |
| int-igcse | Core | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.639 | 13/13 | 0/0/0 | 0% |
| int-igcse | Core | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.642 | 14/14 | 0/0/0 | 0% |
| us-core | Grades 6–8 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.606 | 35/43 | 0/8/0 | 5% |
| us-core | Grades 6–8 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.625 | 14/14 | 0/0/0 | 0% |
| us-core | Grades 6–8 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.65 | 11/11 | 0/0/0 | 0% |
| us-core | Grades 6–8 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.656 | 13/13 | 0/0/0 | 0% |
| us-core | Grades 6–8 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.648 | 14/14 | 0/0/0 | 0% |
| ca-provincial | Grades 7–8 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.611 | 35/43 | 0/8/0 | 5% |
| ca-provincial | Grades 7–8 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.64 | 14/14 | 0/0/0 | 0% |
| ca-provincial | Grades 7–8 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.65 | 11/11 | 0/0/0 | 0% |
| ca-provincial | Grades 7–8 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.642 | 13/13 | 0/0/0 | 0% |
| ca-provincial | Grades 7–8 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.651 | 14/14 | 0/0/0 | 0% |
| za-nsc | Grades 8–9 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.603 | 35/43 | 0/8/0 | 5% |
| za-nsc | Grades 8–9 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.638 | 14/14 | 0/0/0 | 0% |
| za-nsc | Grades 8–9 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.642 | 11/11 | 0/0/0 | 0% |
| za-nsc | Grades 8–9 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.645 | 13/13 | 0/0/0 | 0% |
| za-nsc | Grades 8–9 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.644 | 14/14 | 0/0/0 | 0% |
| in-cbse | Class 8–9 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.607 | 35/43 | 0/8/0 | 5% |
| in-cbse | Class 8–9 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.626 | 14/14 | 0/0/0 | 0% |
| in-cbse | Class 8–9 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.644 | 11/11 | 0/0/0 | 0% |
| in-cbse | Class 8–9 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.645 | 13/13 | 0/0/0 | 0% |
| in-cbse | Class 8–9 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.64 | 14/14 | 0/0/0 | 0% |
| ae-moe | Cycle 1 · Grades 1–4 | maths | 0.4 | 0.4 | 0.62 | 0.675 | 0.578 | 17/25 | 0/8/0 | 8% |
| ae-moe | Cycle 1 · Grades 1–4 | physics | 0.4 | 0.4 | 0.62 | 0.846 | 0.638 | 4/4 | 0/0/0 | 0% |
| ae-moe | Cycle 1 · Grades 1–4 | chemistry | 0.4 | 0.4 | 0.62 | 0.855 | 0.679 | 4/4 | 0/0/0 | 0% |
| ae-moe | Cycle 1 · Grades 1–4 | biology | 0.4 | 0.4 | 0.62 | 0.906 | 0.655 | 8/8 | 0/0/0 | 0% |
| ae-moe | Cycle 1 · Grades 1–4 | computing | 0.4 | 0.4 | 0.62 | 0.952 | 0.657 | 8/8 | 0/0/0 | 0% |
| bd-ssc | Class 6–8 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.606 | 35/43 | 0/8/0 | 5% |
| bd-ssc | Class 6–8 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.634 | 14/14 | 0/0/0 | 0% |
| bd-ssc | Class 6–8 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.648 | 11/11 | 0/0/0 | 0% |
| bd-ssc | Class 6–8 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.646 | 13/13 | 0/0/0 | 0% |
| bd-ssc | Class 6–8 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.645 | 14/14 | 0/0/0 | 0% |
| ke-kcse | Form 1–2 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.612 | 35/43 | 0/8/0 | 5% |
| ke-kcse | Form 1–2 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.643 | 14/14 | 0/0/0 | 0% |
| ke-kcse | Form 1–2 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.645 | 11/11 | 0/0/0 | 0% |
| ke-kcse | Form 1–2 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.648 | 13/13 | 0/0/0 | 0% |
| ke-kcse | Form 1–2 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.639 | 14/14 | 0/0/0 | 0% |
| tz-csee | Form 1–2 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.61 | 35/43 | 0/8/0 | 5% |
| tz-csee | Form 1–2 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.636 | 14/14 | 0/0/0 | 0% |
| tz-csee | Form 1–2 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.649 | 11/11 | 0/0/0 | 0% |
| tz-csee | Form 1–2 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.646 | 13/13 | 0/0/0 | 0% |
| tz-csee | Form 1–2 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.64 | 14/14 | 0/0/0 | 0% |
| ug-uce | S1–S2 | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.605 | 35/43 | 0/8/0 | 5% |
| ug-uce | S1–S2 | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.639 | 14/14 | 0/0/0 | 0% |
| ug-uce | S1–S2 | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.647 | 11/11 | 0/0/0 | 0% |
| ug-uce | S1–S2 | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.642 | 13/13 | 0/0/0 | 0% |
| ug-uce | S1–S2 | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.643 | 14/14 | 0/0/0 | 0% |
| es-eso | 1º ESO | maths | 0.4 | 0.4 | 0.62 | 0.776 | 0.608 | 35/43 | 0/8/0 | 5% |
| es-eso | 1º ESO | physics | 0.4 | 0.4 | 0.62 | 0.924 | 0.64 | 14/14 | 0/0/0 | 0% |
| es-eso | 1º ESO | chemistry | 0.4 | 0.4 | 0.62 | 0.911 | 0.644 | 11/11 | 0/0/0 | 0% |
| es-eso | 1º ESO | biology | 0.4 | 0.4 | 0.62 | 0.924 | 0.644 | 13/13 | 0/0/0 | 0% |
| es-eso | 1º ESO | computing | 0.4 | 0.4 | 0.62 | 0.954 | 0.65 | 14/14 | 0/0/0 | 0% |
| any-independent | Foundations | maths | 0.35 | 0.35 | 0.57 | 0.675 | 0.499 | 18/25 | 0/7/0 | 8% |
| any-independent | Foundations | physics | 0.35 | 0.35 | 0.57 | 0.846 | 0.477 | 4/4 | 0/0/0 | 0% |
| any-independent | Foundations | chemistry | 0.35 | 0.35 | 0.57 | 0.855 | 0.545 | 4/4 | 0/0/0 | 0% |
| any-independent | Foundations | biology | 0.35 | 0.35 | 0.57 | 0.906 | 0.527 | 8/8 | 0/0/0 | 0% |
| any-independent | Foundations | computing | 0.35 | 0.35 | 0.57 | 0.952 | 0.508 | 8/8 | 0/0/0 | 0% |
| ae-moe | KG 1–KG 2 | maths | 0.3 | 0.3 | 0.52 | 0.675 | 0.465 | 18/25 | 0/7/0 | 8% |
| ae-moe | KG 1–KG 2 | physics | 0.3 | 0.3 | 0.52 | 0.846 | 0.495 | 4/4 | 0/0/0 | 0% |
| ae-moe | KG 1–KG 2 | chemistry | 0.3 | 0.3 | 0.52 | 0.855 | 0.5 | 4/4 | 0/0/0 | 0% |
| ae-moe | KG 1–KG 2 | biology | 0.3 | 0.3 | 0.52 | 0.906 | 0.516 | 8/8 | 0/0/0 | 0% |
| ae-moe | KG 1–KG 2 | computing | 0.3 | 0.3 | 0.52 | 0.952 | 0.486 | 8/8 | 0/0/0 | 0% |

**23** shortfalls are search, **587** are generator ceilings, **0** are
missing content.

## 2. The ladder's own tier cap

`practiceTarget` clamps `tier` to **0.7** before the stretch uplift, so no course can aim above
0.9 through practice however demanding its qualification is. **165** course×subject
rows declare more than the ladder will ask for:

| course | declared | ladder tier | shortfall by construction |
|---|---|---|---|
| uk-alevel · A2 (maths) | 0.9 | 0.7 | -0.2 |
| uk-alevel · A2 (physics) | 0.9 | 0.7 | -0.2 |
| uk-alevel · A2 (chemistry) | 0.9 | 0.7 | -0.2 |
| uk-alevel · A2 (biology) | 0.9 | 0.7 | -0.2 |
| uk-alevel · A2 (computing) | 0.9 | 0.7 | -0.2 |
| int-ib · Diploma HL (maths) | 0.9 | 0.7 | -0.2 |
| int-ib · Diploma HL (physics) | 0.9 | 0.7 | -0.2 |
| int-ib · Diploma HL (chemistry) | 0.9 | 0.7 | -0.2 |
| int-ib · Diploma HL (biology) | 0.9 | 0.7 | -0.2 |
| int-ib · Diploma HL (computing) | 0.9 | 0.7 | -0.2 |
| cm-gce-a · Upper Sixth · GCE A Level (maths) | 0.9 | 0.7 | -0.2 |
| cm-gce-a · Upper Sixth · GCE A Level (physics) | 0.9 | 0.7 | -0.2 |
| cm-gce-a · Upper Sixth · GCE A Level (chemistry) | 0.9 | 0.7 | -0.2 |
| cm-gce-a · Upper Sixth · GCE A Level (biology) | 0.9 | 0.7 | -0.2 |
| cm-gce-a · Upper Sixth · GCE A Level (computing) | 0.9 | 0.7 | -0.2 |
| cn-gaokao · Grade 12 (Gaokao) (maths) | 0.86 | 0.7 | -0.16 |
| cn-gaokao · Grade 12 (Gaokao) (physics) | 0.86 | 0.7 | -0.16 |
| cn-gaokao · Grade 12 (Gaokao) (chemistry) | 0.86 | 0.7 | -0.16 |
| cn-gaokao · Grade 12 (Gaokao) (biology) | 0.86 | 0.7 | -0.16 |
| cn-gaokao · Grade 12 (Gaokao) (computing) | 0.86 | 0.7 | -0.16 |
| kr-csat · High 3 (maths) | 0.86 | 0.7 | -0.16 |
| kr-csat · High 3 (physics) | 0.86 | 0.7 | -0.16 |
| kr-csat · High 3 (chemistry) | 0.86 | 0.7 | -0.16 |
| kr-csat · High 3 (biology) | 0.86 | 0.7 | -0.16 |
| kr-csat · High 3 (computing) | 0.86 | 0.7 | -0.16 |
| de-abi · Klasse 12 (maths) | 0.86 | 0.7 | -0.16 |
| de-abi · Klasse 12 (physics) | 0.86 | 0.7 | -0.16 |
| de-abi · Klasse 12 (chemistry) | 0.86 | 0.7 | -0.16 |
| de-abi · Klasse 12 (biology) | 0.86 | 0.7 | -0.16 |
| de-abi · Klasse 12 (computing) | 0.86 | 0.7 | -0.16 |
| us-ap · AP (maths) | 0.85 | 0.7 | -0.15 |
| us-ap · AP (physics) | 0.85 | 0.7 | -0.15 |
| us-ap · AP (chemistry) | 0.85 | 0.7 | -0.15 |
| us-ap · AP (biology) | 0.85 | 0.7 | -0.15 |
| us-ap · AP (computing) | 0.85 | 0.7 | -0.15 |
| in-cbse · Class 11–12 (maths) | 0.85 | 0.7 | -0.15 |
| in-cbse · Class 11–12 (physics) | 0.85 | 0.7 | -0.15 |
| in-cbse · Class 11–12 (chemistry) | 0.85 | 0.7 | -0.15 |
| in-cbse · Class 11–12 (biology) | 0.85 | 0.7 | -0.15 |
| in-cbse · Class 11–12 (computing) | 0.85 | 0.7 | -0.15 |
| in-icse · ISC 11–12 (maths) | 0.85 | 0.7 | -0.15 |
| in-icse · ISC 11–12 (physics) | 0.85 | 0.7 | -0.15 |
| in-icse · ISC 11–12 (chemistry) | 0.85 | 0.7 | -0.15 |
| in-icse · ISC 11–12 (biology) | 0.85 | 0.7 | -0.15 |
| in-icse · ISC 11–12 (computing) | 0.85 | 0.7 | -0.15 |
| rw-a-level · S6 (maths) | 0.84 | 0.7 | -0.14 |
| rw-a-level · S6 (physics) | 0.84 | 0.7 | -0.14 |
| rw-a-level · S6 (chemistry) | 0.84 | 0.7 | -0.14 |
| rw-a-level · S6 (biology) | 0.84 | 0.7 | -0.14 |
| rw-a-level · S6 (computing) | 0.84 | 0.7 | -0.14 |
| fr-bac · Terminale (maths) | 0.84 | 0.7 | -0.14 |
| fr-bac · Terminale (physics) | 0.84 | 0.7 | -0.14 |
| fr-bac · Terminale (chemistry) | 0.84 | 0.7 | -0.14 |
| fr-bac · Terminale (biology) | 0.84 | 0.7 | -0.14 |
| fr-bac · Terminale (computing) | 0.84 | 0.7 | -0.14 |
| zw-a-level · Upper Sixth (maths) | 0.82 | 0.7 | -0.12 |
| zw-a-level · Upper Sixth (physics) | 0.82 | 0.7 | -0.12 |
| zw-a-level · Upper Sixth (chemistry) | 0.82 | 0.7 | -0.12 |
| zw-a-level · Upper Sixth (biology) | 0.82 | 0.7 | -0.12 |
| zw-a-level · Upper Sixth (computing) | 0.82 | 0.7 | -0.12 |
| pl-matura · Liceum 4 (maths) | 0.82 | 0.7 | -0.12 |
| pl-matura · Liceum 4 (physics) | 0.82 | 0.7 | -0.12 |
| pl-matura · Liceum 4 (chemistry) | 0.82 | 0.7 | -0.12 |
| pl-matura · Liceum 4 (biology) | 0.82 | 0.7 | -0.12 |
| pl-matura · Liceum 4 (computing) | 0.82 | 0.7 | -0.12 |
| ae-moe · Cycle 3 · Advanced (maths) | 0.8 | 0.7 | -0.1 |
| ae-moe · Cycle 3 · Advanced (physics) | 0.8 | 0.7 | -0.1 |
| ae-moe · Cycle 3 · Advanced (chemistry) | 0.8 | 0.7 | -0.1 |
| ae-moe · Cycle 3 · Advanced (biology) | 0.8 | 0.7 | -0.1 |
| ae-moe · Cycle 3 · Advanced (computing) | 0.8 | 0.7 | -0.1 |
| any-independent · Advanced (maths) | 0.8 | 0.7 | -0.1 |
| any-independent · Advanced (physics) | 0.8 | 0.7 | -0.1 |
| any-independent · Advanced (chemistry) | 0.8 | 0.7 | -0.1 |
| any-independent · Advanced (biology) | 0.8 | 0.7 | -0.1 |
| any-independent · Advanced (computing) | 0.8 | 0.7 | -0.1 |
| ma-bac · 2e année Bac (maths) | 0.8 | 0.7 | -0.1 |
| ma-bac · 2e année Bac (physics) | 0.8 | 0.7 | -0.1 |
| ma-bac · 2e année Bac (chemistry) | 0.8 | 0.7 | -0.1 |
| ma-bac · 2e année Bac (biology) | 0.8 | 0.7 | -0.1 |
| ma-bac · 2e année Bac (computing) | 0.8 | 0.7 | -0.1 |
| jp-nyushi · High School 3 (maths) | 0.8 | 0.7 | -0.1 |
| jp-nyushi · High School 3 (physics) | 0.8 | 0.7 | -0.1 |
| jp-nyushi · High School 3 (chemistry) | 0.8 | 0.7 | -0.1 |
| jp-nyushi · High School 3 (biology) | 0.8 | 0.7 | -0.1 |
| jp-nyushi · High School 3 (computing) | 0.8 | 0.7 | -0.1 |
| es-bachillerato · 2º Bachillerato (maths) | 0.8 | 0.7 | -0.1 |
| es-bachillerato · 2º Bachillerato (physics) | 0.8 | 0.7 | -0.1 |
| es-bachillerato · 2º Bachillerato (chemistry) | 0.8 | 0.7 | -0.1 |
| es-bachillerato · 2º Bachillerato (biology) | 0.8 | 0.7 | -0.1 |
| es-bachillerato · 2º Bachillerato (computing) | 0.8 | 0.7 | -0.1 |
| it-maturita · 5ª superiore (maths) | 0.8 | 0.7 | -0.1 |
| it-maturita · 5ª superiore (physics) | 0.8 | 0.7 | -0.1 |
| it-maturita · 5ª superiore (chemistry) | 0.8 | 0.7 | -0.1 |
| it-maturita · 5ª superiore (biology) | 0.8 | 0.7 | -0.1 |
| it-maturita · 5ª superiore (computing) | 0.8 | 0.7 | -0.1 |
| bd-ssc · Class 11–12 (HSC) (maths) | 0.78 | 0.7 | -0.08 |
| bd-ssc · Class 11–12 (HSC) (physics) | 0.78 | 0.7 | -0.08 |
| bd-ssc · Class 11–12 (HSC) (chemistry) | 0.78 | 0.7 | -0.08 |
| bd-ssc · Class 11–12 (HSC) (biology) | 0.78 | 0.7 | -0.08 |
| bd-ssc · Class 11–12 (HSC) (computing) | 0.78 | 0.7 | -0.08 |
| cm-gce-a · Lower Sixth (maths) | 0.78 | 0.7 | -0.08 |
| cm-gce-a · Lower Sixth (physics) | 0.78 | 0.7 | -0.08 |
| cm-gce-a · Lower Sixth (chemistry) | 0.78 | 0.7 | -0.08 |
| cm-gce-a · Lower Sixth (biology) | 0.78 | 0.7 | -0.08 |
| cm-gce-a · Lower Sixth (computing) | 0.78 | 0.7 | -0.08 |
| lk-a-level · Grade 13 (maths) | 0.78 | 0.7 | -0.08 |
| lk-a-level · Grade 13 (physics) | 0.78 | 0.7 | -0.08 |
| lk-a-level · Grade 13 (chemistry) | 0.78 | 0.7 | -0.08 |
| lk-a-level · Grade 13 (biology) | 0.78 | 0.7 | -0.08 |
| lk-a-level · Grade 13 (computing) | 0.78 | 0.7 | -0.08 |
| vn-thpt · Grade 12 (maths) | 0.76 | 0.7 | -0.06 |
| vn-thpt · Grade 12 (physics) | 0.76 | 0.7 | -0.06 |
| vn-thpt · Grade 12 (chemistry) | 0.76 | 0.7 | -0.06 |
| vn-thpt · Grade 12 (biology) | 0.76 | 0.7 | -0.06 |
| vn-thpt · Grade 12 (computing) | 0.76 | 0.7 | -0.06 |
| uk-alevel · AS (maths) | 0.75 | 0.7 | -0.05 |
| uk-alevel · AS (physics) | 0.75 | 0.7 | -0.05 |
| uk-alevel · AS (chemistry) | 0.75 | 0.7 | -0.05 |
| uk-alevel · AS (biology) | 0.75 | 0.7 | -0.05 |
| uk-alevel · AS (computing) | 0.75 | 0.7 | -0.05 |
| pk-matric · Class 11–12 (Inter) (maths) | 0.75 | 0.7 | -0.05 |
| pk-matric · Class 11–12 (Inter) (physics) | 0.75 | 0.7 | -0.05 |
| pk-matric · Class 11–12 (Inter) (chemistry) | 0.75 | 0.7 | -0.05 |
| pk-matric · Class 11–12 (Inter) (biology) | 0.75 | 0.7 | -0.05 |
| pk-matric · Class 11–12 (Inter) (computing) | 0.75 | 0.7 | -0.05 |
| cm-bac · Terminale · Baccalauréat (maths) | 0.75 | 0.7 | -0.05 |
| cm-bac · Terminale · Baccalauréat (physics) | 0.75 | 0.7 | -0.05 |
| cm-bac · Terminale · Baccalauréat (chemistry) | 0.75 | 0.7 | -0.05 |
| cm-bac · Terminale · Baccalauréat (biology) | 0.75 | 0.7 | -0.05 |
| cm-bac · Terminale · Baccalauréat (computing) | 0.75 | 0.7 | -0.05 |
| ua-nmt · Grade 12 (maths) | 0.75 | 0.7 | -0.05 |
| ua-nmt · Grade 12 (physics) | 0.75 | 0.7 | -0.05 |
| ua-nmt · Grade 12 (chemistry) | 0.75 | 0.7 | -0.05 |
| ua-nmt · Grade 12 (biology) | 0.75 | 0.7 | -0.05 |
| ua-nmt · Grade 12 (computing) | 0.75 | 0.7 | -0.05 |
| rw-a-level · S5 (maths) | 0.74 | 0.7 | -0.04 |
| rw-a-level · S5 (physics) | 0.74 | 0.7 | -0.04 |
| rw-a-level · S5 (chemistry) | 0.74 | 0.7 | -0.04 |
| rw-a-level · S5 (biology) | 0.74 | 0.7 | -0.04 |
| rw-a-level · S5 (computing) | 0.74 | 0.7 | -0.04 |
| ir-konkur · Grade 12 (maths) | 0.74 | 0.7 | -0.04 |
| ir-konkur · Grade 12 (physics) | 0.74 | 0.7 | -0.04 |
| ir-konkur · Grade 12 (chemistry) | 0.74 | 0.7 | -0.04 |
| ir-konkur · Grade 12 (biology) | 0.74 | 0.7 | -0.04 |
| ir-konkur · Grade 12 (computing) | 0.74 | 0.7 | -0.04 |
| fr-bac · 1re (maths) | 0.74 | 0.7 | -0.04 |
| fr-bac · 1re (physics) | 0.74 | 0.7 | -0.04 |
| fr-bac · 1re (chemistry) | 0.74 | 0.7 | -0.04 |
| fr-bac · 1re (biology) | 0.74 | 0.7 | -0.04 |
| fr-bac · 1re (computing) | 0.74 | 0.7 | -0.04 |
| tr-yks · Grade 12 (maths) | 0.72 | 0.7 | -0.02 |
| tr-yks · Grade 12 (physics) | 0.72 | 0.7 | -0.02 |
| tr-yks · Grade 12 (chemistry) | 0.72 | 0.7 | -0.02 |
| tr-yks · Grade 12 (biology) | 0.72 | 0.7 | -0.02 |
| tr-yks · Grade 12 (computing) | 0.72 | 0.7 | -0.02 |
| kz-unt · Grade 11 (maths) | 0.72 | 0.7 | -0.02 |
| kz-unt · Grade 11 (physics) | 0.72 | 0.7 | -0.02 |
| kz-unt · Grade 11 (chemistry) | 0.72 | 0.7 | -0.02 |
| kz-unt · Grade 11 (biology) | 0.72 | 0.7 | -0.02 |
| kz-unt · Grade 11 (computing) | 0.72 | 0.7 | -0.02 |
| de-abi · Klasse 11 (maths) | 0.72 | 0.7 | -0.02 |
| de-abi · Klasse 11 (physics) | 0.72 | 0.7 | -0.02 |
| de-abi · Klasse 11 (chemistry) | 0.72 | 0.7 | -0.02 |
| de-abi · Klasse 11 (biology) | 0.72 | 0.7 | -0.02 |
| de-abi · Klasse 11 (computing) | 0.72 | 0.7 | -0.02 |

This is neither A nor B nor C: it is the serving policy, and raising the cap changes nothing
until the content behind it exists, because the serve already falls back to the nearest
available draw.

## 3. Coverage by course

Per course: what a learner can be asked, which demand rungs are reachable, and what is missing.

| course · subject | concepts | servable | demand reached | response types | missing content |
|---|---|---|---|---|---|
| uk-gcse · Foundation tier · maths | 49 | 49 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| uk-gcse · Foundation tier · physics | 18 | 18 | application, multi_step, data_interpretation | choice, numeric | none |
| uk-gcse · Foundation tier · chemistry | 15 | 15 | application, multi_step, data_interpretation | choice, numeric | none |
| uk-gcse · Foundation tier · biology | 16 | 16 | application, multi_step, data_interpretation | choice, numeric | none |
| uk-gcse · Foundation tier · computing | 18 | 18 | multi_step | choice, numeric | none |
| uk-gcse · Higher tier · maths | 64 | 64 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| uk-gcse · Higher tier · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| uk-gcse · Higher tier · chemistry | 15 | 15 | data_interpretation | choice | none |
| uk-gcse · Higher tier · biology | 16 | 16 | data_interpretation | choice | none |
| uk-gcse · Higher tier · computing | 18 | 18 | multi_step | choice, numeric | none |
| uk-alevel · AS · maths | 39 | 39 | data_interpretation | choice | none |
| uk-alevel · AS · physics | 14 | 14 | multi_step, data_interpretation | choice | none |
| uk-alevel · AS · chemistry | 12 | 12 | data_interpretation | choice | none |
| uk-alevel · AS · biology | 8 | 8 | data_interpretation | choice | none |
| uk-alevel · AS · computing | 10 | 10 | data_interpretation | choice | none |
| uk-alevel · A2 · maths | 43 | 43 | data_interpretation | choice | none |
| uk-alevel · A2 · physics | 14 | 14 | multi_step, data_interpretation | choice | none |
| uk-alevel · A2 · chemistry | 12 | 12 | data_interpretation | choice | none |
| uk-alevel · A2 · biology | 8 | 8 | data_interpretation | choice | none |
| uk-alevel · A2 · computing | 10 | 10 | data_interpretation | choice | none |
| int-igcse · Core · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| int-igcse · Core · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| int-igcse · Core · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| int-igcse · Core · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| int-igcse · Core · computing | 14 | 14 | multi_step | choice, numeric | none |
| int-igcse · Extended · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| int-igcse · Extended · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| int-igcse · Extended · chemistry | 15 | 15 | data_interpretation | choice | none |
| int-igcse · Extended · biology | 16 | 16 | data_interpretation | choice | none |
| int-igcse · Extended · computing | 18 | 18 | data_interpretation | choice | none |
| int-ib · MYP · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| int-ib · MYP · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| int-ib · MYP · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| int-ib · MYP · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| int-ib · MYP · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| int-ib · Diploma SL · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| int-ib · Diploma SL · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| int-ib · Diploma SL · chemistry | 16 | 16 | data_interpretation | choice | none |
| int-ib · Diploma SL · biology | 16 | 16 | data_interpretation | choice | none |
| int-ib · Diploma SL · computing | 18 | 18 | data_interpretation | choice | none |
| int-ib · Diploma HL · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| int-ib · Diploma HL · physics | 18 | 18 | data_interpretation | choice | none |
| int-ib · Diploma HL · chemistry | 16 | 16 | data_interpretation | choice | none |
| int-ib · Diploma HL · biology | 16 | 16 | data_interpretation | choice | none |
| int-ib · Diploma HL · computing | 18 | 18 | data_interpretation | choice | none |
| us-core · Grades 6–8 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| us-core · Grades 6–8 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| us-core · Grades 6–8 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| us-core · Grades 6–8 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| us-core · Grades 6–8 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| us-core · Grades 9–12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| us-core · Grades 9–12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| us-core · Grades 9–12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| us-core · Grades 9–12 · biology | 16 | 16 | data_interpretation | choice | none |
| us-core · Grades 9–12 · computing | 18 | 18 | data_interpretation | choice | none |
| us-sat · Digital SAT · maths | 46 | 46 | multi_step, data_interpretation | choice | none |
| us-ap · AP · maths | 43 | 43 | data_interpretation | choice | none |
| us-ap · AP · physics | 14 | 14 | multi_step, data_interpretation | choice | none |
| us-ap · AP · chemistry | 12 | 12 | data_interpretation | choice | none |
| us-ap · AP · biology | 8 | 8 | data_interpretation | choice | none |
| us-ap · AP · computing | 10 | 10 | data_interpretation | choice | none |
| ca-provincial · Grades 7–8 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ca-provincial · Grades 7–8 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ca-provincial · Grades 7–8 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ca-provincial · Grades 7–8 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ca-provincial · Grades 7–8 · computing | 14 | 14 | multi_step | choice, numeric | none |
| ca-provincial · Grades 9–12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ca-provincial · Grades 9–12 · physics | 18 | 18 | data_interpretation | choice | none |
| ca-provincial · Grades 9–12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| ca-provincial · Grades 9–12 · biology | 16 | 16 | data_interpretation | choice | none |
| ca-provincial · Grades 9–12 · computing | 18 | 18 | data_interpretation | choice | none |
| za-nsc · Grades 8–9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| za-nsc · Grades 8–9 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| za-nsc · Grades 8–9 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| za-nsc · Grades 8–9 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| za-nsc · Grades 8–9 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| za-nsc · Grades 10–12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| za-nsc · Grades 10–12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| za-nsc · Grades 10–12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| za-nsc · Grades 10–12 · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| za-nsc · Grades 10–12 · computing | 14 | 14 | data_interpretation | choice | none |
| au-acara · Years 7–10 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| au-acara · Years 7–10 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| au-acara · Years 7–10 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| au-acara · Years 7–10 · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| au-acara · Years 7–10 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| au-acara · Senior secondary · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| au-acara · Senior secondary · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| au-acara · Senior secondary · chemistry | 15 | 15 | data_interpretation | choice | none |
| au-acara · Senior secondary · biology | 16 | 16 | data_interpretation | choice | none |
| au-acara · Senior secondary · computing | 18 | 18 | data_interpretation | choice | none |
| ie-junior · Junior Cycle · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ie-junior · Junior Cycle · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ie-junior · Junior Cycle · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ie-junior · Junior Cycle · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ie-junior · Junior Cycle · computing | 14 | 14 | multi_step | choice, numeric | none |
| ie-junior · Senior Cycle · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ie-junior · Senior Cycle · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ie-junior · Senior Cycle · chemistry | 15 | 15 | data_interpretation | choice | none |
| ie-junior · Senior Cycle · biology | 16 | 16 | data_interpretation | choice | none |
| ie-junior · Senior Cycle · computing | 18 | 18 | data_interpretation | choice | none |
| in-cbse · Class 8–9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| in-cbse · Class 8–9 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| in-cbse · Class 8–9 · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| in-cbse · Class 8–9 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| in-cbse · Class 8–9 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| in-cbse · Class 10 · maths | 56 | 56 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| in-cbse · Class 10 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| in-cbse · Class 10 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| in-cbse · Class 10 · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| in-cbse · Class 10 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| in-cbse · Class 11–12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| in-cbse · Class 11–12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| in-cbse · Class 11–12 · chemistry | 16 | 16 | data_interpretation | choice | none |
| in-cbse · Class 11–12 · biology | 16 | 16 | data_interpretation | choice | none |
| in-cbse · Class 11–12 · computing | 18 | 18 | data_interpretation | choice | none |
| in-icse · Class 8–9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| in-icse · Class 8–9 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| in-icse · Class 8–9 · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| in-icse · Class 8–9 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| in-icse · Class 8–9 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| in-icse · Class 10 · maths | 64 | 64 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| in-icse · Class 10 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| in-icse · Class 10 · chemistry | 16 | 16 | data_interpretation | choice | none |
| in-icse · Class 10 · biology | 16 | 16 | data_interpretation | choice | none |
| in-icse · Class 10 · computing | 18 | 18 | data_interpretation | choice | none |
| in-icse · ISC 11–12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| in-icse · ISC 11–12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| in-icse · ISC 11–12 · chemistry | 16 | 16 | data_interpretation | choice | none |
| in-icse · ISC 11–12 · biology | 16 | 16 | data_interpretation | choice | none |
| in-icse · ISC 11–12 · computing | 18 | 18 | data_interpretation | choice | none |
| ae-moe · KG 1–KG 2 · maths | 25 | 25 | recall, application, multi_step | numeric, choice | none |
| ae-moe · KG 1–KG 2 · physics | 4 | 4 | application, multi_step | numeric, choice | none |
| ae-moe · KG 1–KG 2 · chemistry | 4 | 4 | application, multi_step | choice, numeric | none |
| ae-moe · KG 1–KG 2 · biology | 8 | 8 | application, multi_step | choice, numeric | none |
| ae-moe · KG 1–KG 2 · computing | 8 | 8 | application, multi_step | choice, numeric | none |
| ae-moe · Cycle 1 · Grades 1–4 · maths | 25 | 25 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ae-moe · Cycle 1 · Grades 1–4 · physics | 4 | 4 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 1 · Grades 1–4 · chemistry | 4 | 4 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 1 · Grades 1–4 · biology | 8 | 8 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 1 · Grades 1–4 · computing | 8 | 8 | application, multi_step | choice, numeric | none |
| ae-moe · Cycle 2 · Grades 5–8 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ae-moe · Cycle 2 · Grades 5–8 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 2 · Grades 5–8 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 2 · Grades 5–8 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 2 · Grades 5–8 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ae-moe · Cycle 3 · General · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ae-moe · Cycle 3 · General · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ae-moe · Cycle 3 · General · chemistry | 15 | 15 | data_interpretation | choice | none |
| ae-moe · Cycle 3 · General · biology | 16 | 16 | data_interpretation | choice | none |
| ae-moe · Cycle 3 · General · computing | 18 | 18 | data_interpretation | choice | none |
| ae-moe · Cycle 3 · Advanced · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ae-moe · Cycle 3 · Advanced · physics | 18 | 18 | data_interpretation | choice | none |
| ae-moe · Cycle 3 · Advanced · chemistry | 15 | 15 | data_interpretation | choice | none |
| ae-moe · Cycle 3 · Advanced · biology | 16 | 16 | data_interpretation | choice | none |
| ae-moe · Cycle 3 · Advanced · computing | 18 | 18 | data_interpretation | choice | none |
| pk-matric · Class 9–10 (Matric) · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| pk-matric · Class 9–10 (Matric) · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| pk-matric · Class 9–10 (Matric) · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| pk-matric · Class 9–10 (Matric) · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| pk-matric · Class 9–10 (Matric) · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| pk-matric · Class 11–12 (Inter) · maths | 56 | 56 | data_interpretation | choice | none |
| pk-matric · Class 11–12 (Inter) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| pk-matric · Class 11–12 (Inter) · chemistry | 15 | 15 | data_interpretation | choice | none |
| pk-matric · Class 11–12 (Inter) · biology | 16 | 16 | data_interpretation | choice | none |
| pk-matric · Class 11–12 (Inter) · computing | 18 | 18 | data_interpretation | choice | none |
| bd-ssc · Class 6–8 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| bd-ssc · Class 6–8 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 6–8 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 6–8 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 6–8 · computing | 14 | 14 | multi_step | choice, numeric | none |
| bd-ssc · Class 9–10 (SSC) · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| bd-ssc · Class 9–10 (SSC) · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 9–10 (SSC) · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 9–10 (SSC) · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 9–10 (SSC) · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| bd-ssc · Class 11–12 (HSC) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| bd-ssc · Class 11–12 (HSC) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| bd-ssc · Class 11–12 (HSC) · chemistry | 15 | 15 | data_interpretation | choice | none |
| bd-ssc · Class 11–12 (HSC) · biology | 16 | 16 | data_interpretation | choice | none |
| bd-ssc · Class 11–12 (HSC) · computing | 18 | 18 | data_interpretation | choice | none |
| ke-kcse · Form 1–2 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ke-kcse · Form 1–2 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 1–2 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 1–2 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 1–2 · computing | 14 | 14 | multi_step | choice, numeric | none |
| ke-kcse · Form 3 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ke-kcse · Form 3 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 3 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 3 · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 3 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| ke-kcse · Form 4 (KCSE) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ke-kcse · Form 4 (KCSE) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ke-kcse · Form 4 (KCSE) · chemistry | 15 | 15 | data_interpretation | choice | none |
| ke-kcse · Form 4 (KCSE) · biology | 16 | 16 | data_interpretation | choice | none |
| ke-kcse · Form 4 (KCSE) · computing | 18 | 18 | data_interpretation | choice | none |
| tz-csee · Form 1–2 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| tz-csee · Form 1–2 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| tz-csee · Form 1–2 · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| tz-csee · Form 1–2 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| tz-csee · Form 1–2 · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| tz-csee · Form 4 (CSEE) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| tz-csee · Form 4 (CSEE) · physics | 18 | 18 | data_interpretation | choice | none |
| tz-csee · Form 4 (CSEE) · chemistry | 15 | 15 | data_interpretation | choice | none |
| tz-csee · Form 4 (CSEE) · biology | 16 | 16 | data_interpretation | choice | none |
| tz-csee · Form 4 (CSEE) · computing | 14 | 14 | data_interpretation | choice | none |
| ug-uce · S1–S2 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ug-uce · S1–S2 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ug-uce · S1–S2 · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| ug-uce · S1–S2 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ug-uce · S1–S2 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| ug-uce · S4 (UCE) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ug-uce · S4 (UCE) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ug-uce · S4 (UCE) · chemistry | 15 | 15 | data_interpretation | choice | none |
| ug-uce · S4 (UCE) · biology | 16 | 16 | data_interpretation | choice | none |
| ug-uce · S4 (UCE) · computing | 14 | 14 | data_interpretation | choice | none |
| ng-waec · JSS 1–3 (BECE) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ng-waec · JSS 1–3 (BECE) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ng-waec · JSS 1–3 (BECE) · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| ng-waec · JSS 1–3 (BECE) · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ng-waec · JSS 1–3 (BECE) · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| ng-waec · SSS 1–3 (WAEC) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ng-waec · SSS 1–3 (WAEC) · physics | 18 | 18 | data_interpretation | choice | none |
| ng-waec · SSS 1–3 (WAEC) · chemistry | 15 | 15 | data_interpretation | choice | none |
| ng-waec · SSS 1–3 (WAEC) · biology | 16 | 16 | data_interpretation | choice | none |
| ng-waec · SSS 1–3 (WAEC) · computing | 18 | 18 | data_interpretation | choice | none |
| gh-wassce · JHS 1–3 (BECE) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| gh-wassce · JHS 1–3 (BECE) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| gh-wassce · JHS 1–3 (BECE) · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| gh-wassce · JHS 1–3 (BECE) · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| gh-wassce · JHS 1–3 (BECE) · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| gh-wassce · SHS 1–3 (WASSCE) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| gh-wassce · SHS 1–3 (WASSCE) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| gh-wassce · SHS 1–3 (WASSCE) · chemistry | 15 | 15 | data_interpretation | choice | none |
| gh-wassce · SHS 1–3 (WASSCE) · biology | 16 | 16 | data_interpretation | choice | none |
| gh-wassce · SHS 1–3 (WASSCE) · computing | 18 | 18 | data_interpretation | choice | none |
| ph-deped · Junior High · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ph-deped · Junior High · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ph-deped · Junior High · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ph-deped · Junior High · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| ph-deped · Junior High · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ph-deped · Senior High · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ph-deped · Senior High · physics | 18 | 18 | application, multi_step, data_interpretation | choice, numeric | none |
| ph-deped · Senior High · chemistry | 15 | 15 | data_interpretation | choice | none |
| ph-deped · Senior High · biology | 16 | 16 | data_interpretation | choice | none |
| ph-deped · Senior High · computing | 18 | 18 | data_interpretation | choice | none |
| id-merdeka · SMP 7–9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| id-merdeka · SMP 7–9 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| id-merdeka · SMP 7–9 · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| id-merdeka · SMP 7–9 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| id-merdeka · SMP 7–9 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| id-merdeka · SMA 10–12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| id-merdeka · SMA 10–12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| id-merdeka · SMA 10–12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| id-merdeka · SMA 10–12 · biology | 16 | 16 | data_interpretation | choice | none |
| id-merdeka · SMA 10–12 · computing | 18 | 18 | data_interpretation | choice | none |
| br-enem · Fundamental II · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| br-enem · Fundamental II · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| br-enem · Fundamental II · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| br-enem · Fundamental II · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| br-enem · Fundamental II · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| br-enem · Médio (ENEM) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| br-enem · Médio (ENEM) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| br-enem · Médio (ENEM) · chemistry | 15 | 15 | data_interpretation | choice | none |
| br-enem · Médio (ENEM) · biology | 16 | 16 | data_interpretation | choice | none |
| br-enem · Médio (ENEM) · computing | 18 | 18 | data_interpretation | choice | none |
| mx-sep · Secundaria · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| mx-sep · Secundaria · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| mx-sep · Secundaria · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| mx-sep · Secundaria · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| mx-sep · Secundaria · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| mx-sep · Preparatoria · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| mx-sep · Preparatoria · physics | 18 | 18 | data_interpretation | choice | none |
| mx-sep · Preparatoria · chemistry | 15 | 15 | data_interpretation | choice | none |
| mx-sep · Preparatoria · biology | 16 | 16 | data_interpretation | choice | none |
| mx-sep · Preparatoria · computing | 18 | 18 | data_interpretation | choice | none |
| any-independent · Foundations · maths | 25 | 25 | recall, application, multi_step | numeric, choice | none |
| any-independent · Foundations · physics | 4 | 4 | application | choice, numeric | none |
| any-independent · Foundations · chemistry | 4 | 4 | application, multi_step | choice, numeric | none |
| any-independent · Foundations · biology | 8 | 8 | application, multi_step | choice, numeric | none |
| any-independent · Foundations · computing | 8 | 8 | application, multi_step | choice, numeric | none |
| any-independent · Core · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| any-independent · Core · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| any-independent · Core · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| any-independent · Core · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| any-independent · Core · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| any-independent · Advanced · maths | 60 | 60 | multi_step, data_interpretation | choice | none |
| any-independent · Advanced · physics | 18 | 18 | data_interpretation | choice | none |
| any-independent · Advanced · chemistry | 16 | 16 | data_interpretation | choice | none |
| any-independent · Advanced · biology | 16 | 16 | data_interpretation | choice | none |
| any-independent · Advanced · computing | 18 | 18 | data_interpretation | choice | none |
| cm-gce-o · Form 4 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| cm-gce-o · Form 4 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| cm-gce-o · Form 4 · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| cm-gce-o · Form 4 · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| cm-gce-o · Form 4 · computing | 14 | 14 | multi_step | choice, numeric | none |
| cm-gce-o · Form 5 · GCE O Level · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| cm-gce-o · Form 5 · GCE O Level · physics | 18 | 18 | data_interpretation | choice | none |
| cm-gce-o · Form 5 · GCE O Level · chemistry | 15 | 15 | data_interpretation | choice | none |
| cm-gce-o · Form 5 · GCE O Level · biology | 16 | 16 | data_interpretation | choice | none |
| cm-gce-o · Form 5 · GCE O Level · computing | 14 | 14 | data_interpretation | choice | none |
| cm-gce-a · Lower Sixth · maths | 39 | 39 | data_interpretation | choice | none |
| cm-gce-a · Lower Sixth · physics | 14 | 14 | multi_step, data_interpretation | choice | none |
| cm-gce-a · Lower Sixth · chemistry | 12 | 12 | data_interpretation | choice | none |
| cm-gce-a · Lower Sixth · biology | 8 | 8 | data_interpretation | choice | none |
| cm-gce-a · Lower Sixth · computing | 10 | 10 | data_interpretation | choice | none |
| cm-gce-a · Upper Sixth · GCE A Level · maths | 43 | 43 | data_interpretation | choice | none |
| cm-gce-a · Upper Sixth · GCE A Level · physics | 14 | 14 | multi_step, data_interpretation | choice | none |
| cm-gce-a · Upper Sixth · GCE A Level · chemistry | 12 | 12 | data_interpretation | choice | none |
| cm-gce-a · Upper Sixth · GCE A Level · biology | 8 | 8 | data_interpretation | choice | none |
| cm-gce-a · Upper Sixth · GCE A Level · computing | 10 | 10 | data_interpretation | choice | none |
| cm-bepc · Cycle 1 · 6e–5e · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| cm-bepc · Cycle 1 · 6e–5e · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| cm-bepc · Cycle 1 · 6e–5e · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| cm-bepc · Cycle 1 · 6e–5e · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| cm-bepc · Cycle 1 · 6e–5e · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| cm-bepc · 3e · BEPC · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| cm-bepc · 3e · BEPC · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| cm-bepc · 3e · BEPC · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| cm-bepc · 3e · BEPC · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| cm-bepc · 3e · BEPC · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| cm-probatoire · 1re · Probatoire · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| cm-probatoire · 1re · Probatoire · physics | 18 | 18 | data_interpretation | choice | none |
| cm-probatoire · 1re · Probatoire · chemistry | 16 | 16 | data_interpretation | choice | none |
| cm-probatoire · 1re · Probatoire · biology | 16 | 16 | data_interpretation | choice | none |
| cm-probatoire · 1re · Probatoire · computing | 18 | 18 | data_interpretation | choice | none |
| cm-bac · Terminale · Baccalauréat · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| cm-bac · Terminale · Baccalauréat · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| cm-bac · Terminale · Baccalauréat · chemistry | 16 | 16 | data_interpretation | choice | none |
| cm-bac · Terminale · Baccalauréat · biology | 16 | 16 | data_interpretation | choice | none |
| cm-bac · Terminale · Baccalauréat · computing | 18 | 18 | data_interpretation | choice | none |
| et-esslce · Grade 10 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| et-esslce · Grade 10 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| et-esslce · Grade 10 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| et-esslce · Grade 10 · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| et-esslce · Grade 10 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| et-esslce · Grade 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| et-esslce · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| et-esslce · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| et-esslce · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| et-esslce · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| eg-thanaweya · Grade 11 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| eg-thanaweya · Grade 11 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| eg-thanaweya · Grade 11 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| eg-thanaweya · Grade 11 · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| eg-thanaweya · Grade 11 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| eg-thanaweya · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| eg-thanaweya · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| eg-thanaweya · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| eg-thanaweya · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| eg-thanaweya · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| ma-college · 3AC · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ma-college · 3AC · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ma-college · 3AC · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ma-college · 3AC · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ma-college · 3AC · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ma-bac · 1re année Bac · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ma-bac · 1re année Bac · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ma-bac · 1re année Bac · chemistry | 16 | 16 | data_interpretation | choice | none |
| ma-bac · 1re année Bac · biology | 16 | 16 | data_interpretation | choice | none |
| ma-bac · 1re année Bac · computing | 18 | 18 | data_interpretation | choice | none |
| ma-bac · 2e année Bac · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ma-bac · 2e année Bac · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ma-bac · 2e année Bac · chemistry | 16 | 16 | data_interpretation | choice | none |
| ma-bac · 2e année Bac · biology | 16 | 16 | data_interpretation | choice | none |
| ma-bac · 2e année Bac · computing | 18 | 18 | data_interpretation | choice | none |
| rw-o-level · S3 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| rw-o-level · S3 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| rw-o-level · S3 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| rw-o-level · S3 · biology | 16 | 16 | application, multi_step, data_interpretation | choice, numeric | none |
| rw-o-level · S3 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| rw-a-level · S5 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| rw-a-level · S5 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| rw-a-level · S5 · chemistry | 16 | 16 | data_interpretation | choice | none |
| rw-a-level · S5 · biology | 16 | 16 | data_interpretation | choice | none |
| rw-a-level · S5 · computing | 18 | 18 | data_interpretation | choice | none |
| rw-a-level · S6 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| rw-a-level · S6 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| rw-a-level · S6 · chemistry | 16 | 16 | data_interpretation | choice | none |
| rw-a-level · S6 · biology | 16 | 16 | data_interpretation | choice | none |
| rw-a-level · S6 · computing | 18 | 18 | data_interpretation | choice | none |
| zm-school-certificate · Grade 9 (Junior Secondary) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| zm-school-certificate · Grade 9 (Junior Secondary) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| zm-school-certificate · Grade 9 (Junior Secondary) · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| zm-school-certificate · Grade 9 (Junior Secondary) · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| zm-school-certificate · Grade 9 (Junior Secondary) · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| zm-school-certificate · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| zm-school-certificate · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| zm-school-certificate · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| zm-school-certificate · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| zm-school-certificate · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| zw-o-level · Form 4 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| zw-o-level · Form 4 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| zw-o-level · Form 4 · chemistry | 15 | 15 | multi_step, data_interpretation | choice | none |
| zw-o-level · Form 4 · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| zw-o-level · Form 4 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| zw-a-level · Upper Sixth · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| zw-a-level · Upper Sixth · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| zw-a-level · Upper Sixth · chemistry | 16 | 16 | data_interpretation | choice | none |
| zw-a-level · Upper Sixth · biology | 16 | 16 | data_interpretation | choice | none |
| zw-a-level · Upper Sixth · computing | 18 | 18 | data_interpretation | choice | none |
| mw-msce · Form 4 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| mw-msce · Form 4 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| mw-msce · Form 4 · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| mw-msce · Form 4 · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| mw-msce · Form 4 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| ml-bac · 3e (DEF) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ml-bac · 3e (DEF) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ml-bac · 3e (DEF) · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ml-bac · 3e (DEF) · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ml-bac · 3e (DEF) · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ml-bac · Terminale · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ml-bac · Terminale · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ml-bac · Terminale · chemistry | 15 | 15 | data_interpretation | choice | none |
| ml-bac · Terminale · biology | 16 | 16 | data_interpretation | choice | none |
| ml-bac · Terminale · computing | 18 | 18 | data_interpretation | choice | none |
| sn-bac · 3e (BFEM) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| sn-bac · 3e (BFEM) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| sn-bac · 3e (BFEM) · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| sn-bac · 3e (BFEM) · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| sn-bac · 3e (BFEM) · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| sn-bac · Terminale · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| sn-bac · Terminale · physics | 18 | 18 | application, multi_step, data_interpretation | choice | none |
| sn-bac · Terminale · chemistry | 15 | 15 | data_interpretation | choice | none |
| sn-bac · Terminale · biology | 16 | 16 | data_interpretation | choice | none |
| sn-bac · Terminale · computing | 18 | 18 | data_interpretation | choice | none |
| ci-bac · 3e (BEPC) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ci-bac · 3e (BEPC) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ci-bac · 3e (BEPC) · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ci-bac · 3e (BEPC) · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ci-bac · 3e (BEPC) · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ci-bac · Terminale · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ci-bac · Terminale · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ci-bac · Terminale · chemistry | 15 | 15 | data_interpretation | choice | none |
| ci-bac · Terminale · biology | 16 | 16 | data_interpretation | choice | none |
| ci-bac · Terminale · computing | 18 | 18 | data_interpretation | choice | none |
| ne-bac · 3e (BEPC) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ne-bac · 3e (BEPC) · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ne-bac · 3e (BEPC) · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ne-bac · 3e (BEPC) · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ne-bac · 3e (BEPC) · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ne-bac · Terminale · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ne-bac · Terminale · physics | 18 | 18 | data_interpretation | choice | none |
| ne-bac · Terminale · chemistry | 15 | 15 | data_interpretation | choice | none |
| ne-bac · Terminale · biology | 16 | 16 | data_interpretation | choice | none |
| ne-bac · Terminale · computing | 18 | 18 | data_interpretation | choice | none |
| bf-bac · 3e (BEPC) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| bf-bac · 3e (BEPC) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| bf-bac · 3e (BEPC) · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| bf-bac · 3e (BEPC) · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| bf-bac · 3e (BEPC) · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| bf-bac · Terminale · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| bf-bac · Terminale · physics | 18 | 18 | application, multi_step, data_interpretation | choice, numeric | none |
| bf-bac · Terminale · chemistry | 15 | 15 | data_interpretation | choice | none |
| bf-bac · Terminale · biology | 16 | 16 | data_interpretation | choice | none |
| bf-bac · Terminale · computing | 18 | 18 | data_interpretation | choice | none |
| so-form-4 · Form 4 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| so-form-4 · Form 4 · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| so-form-4 · Form 4 · chemistry | 15 | 15 | multi_step, data_interpretation | choice | none |
| so-form-4 · Form 4 · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| so-form-4 · Form 4 · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| sd-school-certificate · Secondary 3 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| sd-school-certificate · Secondary 3 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| sd-school-certificate · Secondary 3 · chemistry | 15 | 15 | data_interpretation | choice | none |
| sd-school-certificate · Secondary 3 · biology | 16 | 16 | data_interpretation | choice | none |
| sd-school-certificate · Secondary 3 · computing | 18 | 18 | data_interpretation | choice | none |
| vn-thpt · Grade 9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| vn-thpt · Grade 9 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| vn-thpt · Grade 9 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| vn-thpt · Grade 9 · biology | 13 | 13 | multi_step, data_interpretation | choice | none |
| vn-thpt · Grade 9 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| vn-thpt · Grade 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| vn-thpt · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| vn-thpt · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| vn-thpt · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| vn-thpt · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| tr-yks · Grade 8 (LGS) · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| tr-yks · Grade 8 (LGS) · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| tr-yks · Grade 8 (LGS) · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| tr-yks · Grade 8 (LGS) · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| tr-yks · Grade 8 (LGS) · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| tr-yks · Grade 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| tr-yks · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| tr-yks · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| tr-yks · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| tr-yks · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| ir-konkur · Grade 9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ir-konkur · Grade 9 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ir-konkur · Grade 9 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ir-konkur · Grade 9 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| ir-konkur · Grade 9 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ir-konkur · Grade 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ir-konkur · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ir-konkur · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| ir-konkur · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| ir-konkur · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| af-baccalaureate · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| af-baccalaureate · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| af-baccalaureate · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice | none |
| af-baccalaureate · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice | none |
| af-baccalaureate · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| cn-gaokao · Grade 9 (Zhongkao) · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| cn-gaokao · Grade 9 (Zhongkao) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| cn-gaokao · Grade 9 (Zhongkao) · chemistry | 15 | 15 | data_interpretation | choice | none |
| cn-gaokao · Grade 9 (Zhongkao) · biology | 16 | 16 | data_interpretation | choice | none |
| cn-gaokao · Grade 9 (Zhongkao) · computing | 18 | 18 | data_interpretation | choice | none |
| cn-gaokao · Grade 12 (Gaokao) · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| cn-gaokao · Grade 12 (Gaokao) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| cn-gaokao · Grade 12 (Gaokao) · chemistry | 16 | 16 | data_interpretation | choice | none |
| cn-gaokao · Grade 12 (Gaokao) · biology | 16 | 16 | data_interpretation | choice | none |
| cn-gaokao · Grade 12 (Gaokao) · computing | 18 | 18 | data_interpretation | choice | none |
| jp-nyushi · Junior High 3 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| jp-nyushi · Junior High 3 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| jp-nyushi · Junior High 3 · chemistry | 15 | 15 | data_interpretation | choice | none |
| jp-nyushi · Junior High 3 · biology | 16 | 16 | data_interpretation | choice | none |
| jp-nyushi · Junior High 3 · computing | 18 | 18 | data_interpretation | choice | none |
| jp-nyushi · High School 3 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| jp-nyushi · High School 3 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| jp-nyushi · High School 3 · chemistry | 16 | 16 | data_interpretation | choice | none |
| jp-nyushi · High School 3 · biology | 16 | 16 | data_interpretation | choice | none |
| jp-nyushi · High School 3 · computing | 18 | 18 | data_interpretation | choice | none |
| kr-csat · Middle 3 · maths | 57 | 57 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| kr-csat · Middle 3 · physics | 18 | 18 | data_interpretation | choice | none |
| kr-csat · Middle 3 · chemistry | 15 | 15 | data_interpretation | choice | none |
| kr-csat · Middle 3 · biology | 16 | 16 | data_interpretation | choice | none |
| kr-csat · Middle 3 · computing | 18 | 18 | data_interpretation | choice | none |
| kr-csat · High 3 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| kr-csat · High 3 · physics | 18 | 18 | application, multi_step, data_interpretation | choice, numeric | none |
| kr-csat · High 3 · chemistry | 16 | 16 | data_interpretation | choice | none |
| kr-csat · High 3 · biology | 16 | 16 | data_interpretation | choice | none |
| kr-csat · High 3 · computing | 18 | 18 | data_interpretation | choice | none |
| ye-general-secondary · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| ye-general-secondary · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ye-general-secondary · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ye-general-secondary · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| ye-general-secondary · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| iq-preparatory · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| iq-preparatory · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| iq-preparatory · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| iq-preparatory · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| iq-preparatory · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| sy-baccalaureate · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| sy-baccalaureate · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| sy-baccalaureate · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| sy-baccalaureate · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| sy-baccalaureate · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| jo-tawjihi · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| jo-tawjihi · Grade 12 · physics | 18 | 18 | data_interpretation | choice | none |
| jo-tawjihi · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| jo-tawjihi · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| jo-tawjihi · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| lb-baccalaureate · Grade 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| lb-baccalaureate · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| lb-baccalaureate · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| lb-baccalaureate · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| lb-baccalaureate · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| np-see · Grade 10 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| np-see · Grade 10 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| np-see · Grade 10 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| np-see · Grade 10 · biology | 13 | 13 | multi_step, data_interpretation | choice | none |
| np-see · Grade 10 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| np-neb · Grade 12 · maths | 49 | 49 | application, multi_step, data_interpretation | choice | none |
| np-neb · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| np-neb · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| np-neb · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| np-neb · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| lk-o-level · Grade 11 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| lk-o-level · Grade 11 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| lk-o-level · Grade 11 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| lk-o-level · Grade 11 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| lk-o-level · Grade 11 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| lk-a-level · Grade 13 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| lk-a-level · Grade 13 · physics | 18 | 18 | data_interpretation | choice | none |
| lk-a-level · Grade 13 · chemistry | 15 | 15 | data_interpretation | choice | none |
| lk-a-level · Grade 13 · biology | 16 | 16 | data_interpretation | choice | none |
| lk-a-level · Grade 13 · computing | 18 | 18 | data_interpretation | choice | none |
| mm-matriculation · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| mm-matriculation · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| mm-matriculation · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| mm-matriculation · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| mm-matriculation · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| kh-baccalaureate · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| kh-baccalaureate · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| kh-baccalaureate · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| kh-baccalaureate · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice | none |
| kh-baccalaureate · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| la-upper-secondary · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| la-upper-secondary · Grade 12 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| la-upper-secondary · Grade 12 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| la-upper-secondary · Grade 12 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| la-upper-secondary · Grade 12 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| mn-eesh · Grade 12 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| mn-eesh · Grade 12 · physics | 18 | 18 | application, data_interpretation | choice, numeric | none |
| mn-eesh · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| mn-eesh · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| mn-eesh · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| kz-unt · Grade 9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| kz-unt · Grade 9 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| kz-unt · Grade 9 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| kz-unt · Grade 9 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| kz-unt · Grade 9 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| kz-unt · Grade 11 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| kz-unt · Grade 11 · physics | 18 | 18 | data_interpretation | choice | none |
| kz-unt · Grade 11 · chemistry | 15 | 15 | data_interpretation | choice | none |
| kz-unt · Grade 11 · biology | 16 | 16 | data_interpretation | choice | none |
| kz-unt · Grade 11 · computing | 18 | 18 | data_interpretation | choice | none |
| uz-entrance · Grade 11 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| uz-entrance · Grade 11 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| uz-entrance · Grade 11 · chemistry | 15 | 15 | data_interpretation | choice | none |
| uz-entrance · Grade 11 · biology | 16 | 16 | data_interpretation | choice | none |
| uz-entrance · Grade 11 · computing | 18 | 18 | data_interpretation | choice | none |
| es-eso · 1º ESO · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| es-eso · 1º ESO · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| es-eso · 1º ESO · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| es-eso · 1º ESO · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| es-eso · 1º ESO · computing | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| es-eso · 4º ESO · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| es-eso · 4º ESO · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| es-eso · 4º ESO · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| es-eso · 4º ESO · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| es-eso · 4º ESO · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| es-bachillerato · 1º Bachillerato · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| es-bachillerato · 1º Bachillerato · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| es-bachillerato · 1º Bachillerato · chemistry | 16 | 16 | data_interpretation | choice | none |
| es-bachillerato · 1º Bachillerato · biology | 16 | 16 | data_interpretation | choice | none |
| es-bachillerato · 1º Bachillerato · computing | 18 | 18 | data_interpretation | choice | none |
| es-bachillerato · 2º Bachillerato · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| es-bachillerato · 2º Bachillerato · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| es-bachillerato · 2º Bachillerato · chemistry | 16 | 16 | data_interpretation | choice | none |
| es-bachillerato · 2º Bachillerato · biology | 16 | 16 | data_interpretation | choice | none |
| es-bachillerato · 2º Bachillerato · computing | 18 | 18 | data_interpretation | choice | none |
| fr-college · 3e · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| fr-college · 3e · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| fr-college · 3e · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| fr-college · 3e · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| fr-college · 3e · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| fr-bac · 1re · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| fr-bac · 1re · physics | 18 | 18 | data_interpretation | choice | none |
| fr-bac · 1re · chemistry | 16 | 16 | data_interpretation | choice | none |
| fr-bac · 1re · biology | 16 | 16 | data_interpretation | choice | none |
| fr-bac · 1re · computing | 18 | 18 | data_interpretation | choice | none |
| fr-bac · Terminale · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| fr-bac · Terminale · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| fr-bac · Terminale · chemistry | 16 | 16 | data_interpretation | choice | none |
| fr-bac · Terminale · biology | 16 | 16 | data_interpretation | choice | none |
| fr-bac · Terminale · computing | 18 | 18 | data_interpretation | choice | none |
| de-msa · Klasse 10 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| de-msa · Klasse 10 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| de-msa · Klasse 10 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| de-msa · Klasse 10 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| de-msa · Klasse 10 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| de-abi · Klasse 11 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| de-abi · Klasse 11 · physics | 18 | 18 | data_interpretation | choice | none |
| de-abi · Klasse 11 · chemistry | 16 | 16 | data_interpretation | choice | none |
| de-abi · Klasse 11 · biology | 16 | 16 | data_interpretation | choice | none |
| de-abi · Klasse 11 · computing | 18 | 18 | data_interpretation | choice | none |
| de-abi · Klasse 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| de-abi · Klasse 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| de-abi · Klasse 12 · chemistry | 16 | 16 | data_interpretation | choice | none |
| de-abi · Klasse 12 · biology | 16 | 16 | data_interpretation | choice | none |
| de-abi · Klasse 12 · computing | 18 | 18 | data_interpretation | choice | none |
| it-media · 3ª media · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| it-media · 3ª media · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| it-media · 3ª media · chemistry | 11 | 11 | application, multi_step, data_interpretation | choice, numeric | none |
| it-media · 3ª media · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| it-media · 3ª media · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| it-maturita · 4ª superiore · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| it-maturita · 4ª superiore · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| it-maturita · 4ª superiore · chemistry | 16 | 16 | data_interpretation | choice | none |
| it-maturita · 4ª superiore · biology | 16 | 16 | data_interpretation | choice | none |
| it-maturita · 4ª superiore · computing | 18 | 18 | data_interpretation | choice | none |
| it-maturita · 5ª superiore · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| it-maturita · 5ª superiore · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| it-maturita · 5ª superiore · chemistry | 16 | 16 | data_interpretation | choice | none |
| it-maturita · 5ª superiore · biology | 16 | 16 | data_interpretation | choice | none |
| it-maturita · 5ª superiore · computing | 18 | 18 | data_interpretation | choice | none |
| pl-osmoklasisty · Klasa 8 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| pl-osmoklasisty · Klasa 8 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| pl-osmoklasisty · Klasa 8 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| pl-osmoklasisty · Klasa 8 · biology | 13 | 13 | multi_step, data_interpretation | choice | none |
| pl-osmoklasisty · Klasa 8 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| pl-matura · Liceum 3 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| pl-matura · Liceum 3 · physics | 18 | 18 | data_interpretation | choice | none |
| pl-matura · Liceum 3 · chemistry | 16 | 16 | data_interpretation | choice | none |
| pl-matura · Liceum 3 · biology | 16 | 16 | data_interpretation | choice | none |
| pl-matura · Liceum 3 · computing | 18 | 18 | data_interpretation | choice | none |
| pl-matura · Liceum 4 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| pl-matura · Liceum 4 · physics | 18 | 18 | application, data_interpretation | choice, numeric | none |
| pl-matura · Liceum 4 · chemistry | 16 | 16 | data_interpretation | choice | none |
| pl-matura · Liceum 4 · biology | 16 | 16 | data_interpretation | choice | none |
| pl-matura · Liceum 4 · computing | 18 | 18 | data_interpretation | choice | none |
| ua-nmt · Grade 9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ua-nmt · Grade 9 · physics | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ua-nmt · Grade 9 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ua-nmt · Grade 9 · biology | 13 | 13 | multi_step, data_interpretation | choice | none |
| ua-nmt · Grade 9 · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ua-nmt · Grade 12 · maths | 56 | 56 | multi_step, data_interpretation | choice | none |
| ua-nmt · Grade 12 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ua-nmt · Grade 12 · chemistry | 15 | 15 | data_interpretation | choice | none |
| ua-nmt · Grade 12 · biology | 16 | 16 | data_interpretation | choice | none |
| ua-nmt · Grade 12 · computing | 18 | 18 | data_interpretation | choice | none |
| co-saber-11 · Grade 9 · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| co-saber-11 · Grade 9 · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| co-saber-11 · Grade 9 · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| co-saber-11 · Grade 9 · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| co-saber-11 · Grade 9 · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| co-saber-11 · Grade 11 · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| co-saber-11 · Grade 11 · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| co-saber-11 · Grade 11 · chemistry | 15 | 15 | data_interpretation | choice | none |
| co-saber-11 · Grade 11 · biology | 16 | 16 | data_interpretation | choice | none |
| co-saber-11 · Grade 11 · computing | 18 | 18 | data_interpretation | choice | none |
| ar-secundaria · 6º año · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ar-secundaria · 6º año · physics | 18 | 18 | application, multi_step, data_interpretation | choice | none |
| ar-secundaria · 6º año · chemistry | 15 | 15 | data_interpretation | choice | none |
| ar-secundaria · 6º año · biology | 16 | 16 | data_interpretation | choice | none |
| ar-secundaria · 6º año · computing | 18 | 18 | data_interpretation | choice | none |
| pe-secundaria · 5º secundaria · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| pe-secundaria · 5º secundaria · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| pe-secundaria · 5º secundaria · chemistry | 15 | 15 | data_interpretation | choice | none |
| pe-secundaria · 5º secundaria · biology | 16 | 16 | data_interpretation | choice | none |
| pe-secundaria · 5º secundaria · computing | 18 | 18 | data_interpretation | choice | none |
| ht-bac · 3e AF · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ht-bac · 3e AF · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ht-bac · 3e AF · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ht-bac · 3e AF · biology | 13 | 13 | application, multi_step, data_interpretation | choice, numeric | none |
| ht-bac · 3e AF · computing | 14 | 14 | multi_step, data_interpretation | choice, numeric | none |
| ht-bac · Philo (Terminale) · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ht-bac · Philo (Terminale) · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ht-bac · Philo (Terminale) · chemistry | 15 | 15 | data_interpretation | choice | none |
| ht-bac · Philo (Terminale) · biology | 16 | 16 | data_interpretation | choice | none |
| ht-bac · Philo (Terminale) · computing | 18 | 18 | data_interpretation | choice | none |
| bo-bachillerato · 6º de secundaria · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| bo-bachillerato · 6º de secundaria · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| bo-bachillerato · 6º de secundaria · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| bo-bachillerato · 6º de secundaria · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| bo-bachillerato · 6º de secundaria · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| ec-bachillerato · 10º EGB · maths | 43 | 43 | recall, application, multi_step, data_interpretation | numeric, choice | none |
| ec-bachillerato · 10º EGB · physics | 14 | 14 | application, multi_step, data_interpretation | choice, numeric | none |
| ec-bachillerato · 10º EGB · chemistry | 11 | 11 | multi_step, data_interpretation | choice, numeric | none |
| ec-bachillerato · 10º EGB · biology | 13 | 13 | multi_step, data_interpretation | choice, numeric | none |
| ec-bachillerato · 10º EGB · computing | 14 | 14 | application, multi_step | choice, numeric | none |
| ec-bachillerato · 3º bachillerato · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| ec-bachillerato · 3º bachillerato · physics | 18 | 18 | multi_step, data_interpretation | choice | none |
| ec-bachillerato · 3º bachillerato · chemistry | 15 | 15 | data_interpretation | choice | none |
| ec-bachillerato · 3º bachillerato · biology | 16 | 16 | data_interpretation | choice | none |
| ec-bachillerato · 3º bachillerato · computing | 18 | 18 | data_interpretation | choice | none |
| gt-diversificado · 5º diversificado · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| hn-bachillerato · 11º grado · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| hn-bachillerato · 11º grado · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| hn-bachillerato · 11º grado · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| hn-bachillerato · 11º grado · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| hn-bachillerato · 11º grado · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| ni-bachillerato · 11º grado · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| ni-bachillerato · 11º grado · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| ni-bachillerato · 11º grado · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| ni-bachillerato · 11º grado · biology | 16 | 16 | multi_step, data_interpretation | choice, numeric | none |
| ni-bachillerato · 11º grado · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| sv-bachillerato · 11º grado · maths | 49 | 49 | multi_step, data_interpretation | choice, numeric | none |
| sv-bachillerato · 11º grado · physics | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| sv-bachillerato · 11º grado · chemistry | 15 | 15 | multi_step, data_interpretation | choice, numeric | none |
| sv-bachillerato · 11º grado · biology | 16 | 16 | multi_step, data_interpretation | choice | none |
| sv-bachillerato · 11º grado · computing | 18 | 18 | multi_step, data_interpretation | choice, numeric | none |
| do-bachillerato · 6º de secundaria · maths | 49 | 49 | multi_step, data_interpretation | choice | none |
| do-bachillerato · 6º de secundaria · physics | 18 | 18 | data_interpretation | choice | none |
| do-bachillerato · 6º de secundaria · chemistry | 15 | 15 | data_interpretation | choice | none |
| do-bachillerato · 6º de secundaria · biology | 16 | 16 | data_interpretation | choice | none |
| do-bachillerato · 6º de secundaria · computing | 18 | 18 | data_interpretation | choice | none |

**`extended_response` is 0 everywhere and that is deliberate** (`lib/skills.ts#SKILLS_IN_BANK`):
no item in the bank declares a difficulty at its floor, so no course advertises it. The demand
mix a sitting declares is redistributed across the rungs that exist rather than saved for
a rung the instrument cannot produce — see `skillQuotaFor`.

## 4. The widest shortfalls, with their cause

| course | concept | target (band) | ceiling | best in band | served | cause |
|---|---|---|---|---|---|---|
| uk-gcse · higher · maths | addition | 0.87 (b5) | 0.3 | none | 0.3 | B generator |
| uk-gcse · higher · maths | subtraction | 0.87 (b5) | 0.3 | none | 0.3 | B generator |
| kr-csat · middle-3 · maths | addition | 0.84 (b5) | 0.3 | none | 0.3 | B generator |
| kr-csat · middle-3 · maths | subtraction | 0.84 (b5) | 0.3 | none | 0.3 | B generator |
| uk-gcse · higher · maths | place-value | 0.87 (b5) | 0.35 | none | 0.35 | B generator |
| uk-gcse · higher · maths | multiplication | 0.87 (b5) | 0.35 | none | 0.35 | B generator |
| uk-gcse · higher · maths | division | 0.87 (b5) | 0.35 | none | 0.35 | B generator |
| in-icse · class10 · maths | addition | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| in-icse · class10 · maths | subtraction | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| cm-gce-o · form5 · maths | addition | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| cm-gce-o · form5 · maths | subtraction | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| cn-gaokao · grade-9 · maths | addition | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| cn-gaokao · grade-9 · maths | subtraction | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| jp-nyushi · junior-high-3 · maths | addition | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| jp-nyushi · junior-high-3 · maths | subtraction | 0.82 (b5) | 0.3 | none | 0.3 | B generator |
| kr-csat · middle-3 · maths | place-value | 0.84 (b5) | 0.35 | none | 0.35 | B generator |
| kr-csat · middle-3 · maths | multiplication | 0.84 (b5) | 0.35 | none | 0.35 | B generator |
| kr-csat · middle-3 · maths | division | 0.84 (b5) | 0.35 | none | 0.35 | B generator |
| uk-gcse · higher · maths | order-ops | 0.87 (b5) | 0.4 | none | 0.4 | B generator |
| in-cbse · class10 · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| in-cbse · class10 · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| in-icse · class10 · maths | place-value | 0.82 (b5) | 0.35 | none | 0.35 | B generator |
| in-icse · class10 · maths | multiplication | 0.82 (b5) | 0.35 | none | 0.35 | B generator |
| in-icse · class10 · maths | division | 0.82 (b5) | 0.35 | none | 0.35 | B generator |
| ae-moe · cycle2 · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| ae-moe · cycle2 · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| pk-matric · matric · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| pk-matric · matric · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| bd-ssc · ssc · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| bd-ssc · ssc · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| ke-kcse · form3 · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| ke-kcse · form3 · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| any-independent · core · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| any-independent · core · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| cm-gce-o · form5 · maths | place-value | 0.82 (b5) | 0.35 | none | 0.35 | B generator |
| cm-gce-o · form5 · maths | multiplication | 0.82 (b5) | 0.35 | none | 0.35 | B generator |
| cm-gce-o · form5 · maths | division | 0.82 (b5) | 0.35 | none | 0.35 | B generator |
| cm-bepc · bepc · maths | addition | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| cm-bepc · bepc · maths | subtraction | 0.77 (b4) | 0.3 | none | 0.3 | B generator |
| cn-gaokao · grade-9 · maths | place-value | 0.82 (b5) | 0.35 | none | 0.35 | B generator |

## 5. Reproducing this

```
npm run content-audit              # the table
npm run content-audit -- --json    # + audit/content-coverage.json
npm run content-audit -- --report  # + this file
npm run content-gate               # the release gate over the same data
```

