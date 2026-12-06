import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Teacher tools — classes, evidence and print",
  description:
    "Build a class, set work, read evidence and print pupil worksheets with separate teacher keys — while pupils need no accounts of their own.",
  path: "/teacher",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Teachers", path: "/teacher" },
]);

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
