import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "The knowledge map — every concept",
  description:
    "Explore the concepts OpenMind teaches across maths, physics, chemistry, biology and computing, and the prerequisites that connect them.",
  path: "/genome",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Knowledge map", path: "/genome" },
]);

export default function GenomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
