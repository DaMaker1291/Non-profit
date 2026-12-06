import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Your curriculum — choose your course",
  description:
    "Choose your country, education system, qualification and tier. OpenMind maps your course to the concepts it teaches — national routes, Cambridge, IB and independent study.",
  path: "/curriculum",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Curriculum", path: "/curriculum" },
]);

export default function CurriculumLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
