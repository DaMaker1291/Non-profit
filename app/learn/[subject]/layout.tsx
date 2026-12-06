import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

/**
 * THE SUBJECT LANDING PAGES (`/learn/maths`, `/learn/biology`, …).
 *
 * Same reason as the concept layout beside it: the page is a client component,
 * so without this file every subject inherits the site title. The route is
 * `onboarded` in the access contract, so an anonymous crawler is redirected to
 * /curriculum; it is kept out of the index rather than advertised as a page a
 * visitor can open. The public `/try/<concept>` pages carry that search intent.
 *
 * The label is a plain map rather than `t("subj.maths")`: metadata is rendered
 * outside the request's language context, and a title that silently fell back to
 * a raw key would be worse than an English one.
 */
const SUBJECTS: Record<string, { name: string; blurb: string }> = {
  maths: {
    name: "Maths",
    blurb: "Number, algebra, geometry, ratio, proportion and statistics — from first principles to exam-style problems.",
  },
  physics: {
    name: "Physics",
    blurb: "Forces, energy, waves, electricity and the particle model, with the arithmetic shown step by step.",
  },
  chemistry: {
    name: "Chemistry",
    blurb: "Atoms, bonding, moles, reactions and rates, taught with the calculations worked out in full.",
  },
  biology: {
    name: "Biology",
    blurb: "Cells, digestion, genetics, ecosystems and homeostasis, with the misconceptions that cost marks.",
  },
  computing: {
    name: "Computing",
    blurb: "Algorithms, data structures, networks, binary and programming ideas, explained from the machine up.",
  },
};

export async function generateMetadata(
  { params }: { params: Promise<{ subject: string }> },
): Promise<Metadata> {
  const { subject } = await params;
  const found = SUBJECTS[subject];

  if (!found) {
    return { title: "Subject not found", robots: { index: false, follow: false } };
  }

  return pageMetadata({
    title: `${found.name} — free lessons and adaptive practice`,
    description: `${found.blurb} Free, server-marked practice with a diagnostic that finds the gap rather than the score.`,
    path: `/learn/${subject}`,
    noIndex: true,
  });
}

export default function SubjectLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
