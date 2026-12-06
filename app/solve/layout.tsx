import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Solve a question — free step-by-step help",
  description:
    "Paste a question you cannot solve and get the idea behind it, a worked explanation and a chance to prove you understand it. No account needed.",
  path: "/solve",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Solve a question", path: "/solve" },
]);

export default function SolveLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
