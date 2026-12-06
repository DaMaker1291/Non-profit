import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Subjects — STEM courses and open routes",
  description:
    "Five graded courses in maths, physics, chemistry, biology and computing, plus a wider atlas of open subject routes with video, diagrams and subject maps.",
  path: "/subjects",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Subjects", path: "/subjects" },
]);

export default function SubjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
