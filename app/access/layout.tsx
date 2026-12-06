import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Access and language settings",
  description:
    "Set your interface and learning languages, teaching style, reading and voice options, connectivity and materials. Nothing leaves your device unless you save it.",
  path: "/access",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Access", path: "/access" },
]);

export default function AccessLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
