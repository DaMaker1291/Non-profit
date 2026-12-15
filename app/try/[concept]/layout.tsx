import "@/lib/i18n"; // server: register every language dictionary
import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { CONCEPTS } from "@/lib/genome";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { subjectLabel } from "@/lib/subjects";



export async function generateMetadata(
  { params }: { params: Promise<{ concept: string }> },
): Promise<Metadata> {
  const { concept } = await params;
  const found = CONCEPTS.find((c) => c.id === concept);

  if (!found) {
    return { title: "Concept not found", robots: { index: false, follow: false } };
  }

  return pageMetadata({
    title: `${found.title} — try a free question`,
    description: `Try a ${found.title} question without an account. Get instant marking, a worked explanation and the misconception behind a wrong answer.`,
    path: `/try/${found.id}`,
  });
}

export default async function TryConceptLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ concept: string }>;
}) {
  const { concept } = await params;
  const found = CONCEPTS.find((c) => c.id === concept);
  const subject = found ? subjectLabel(found.subject) : "";

  return (
    <>
      {children}
      {found && (
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free lessons", path: "/concepts" },
            { name: subject, path: `/concepts#${found.subject}` },
            { name: found.title, path: `/concepts/${found.id}` },
            { name: "Try a question", path: `/try/${found.id}` },
          ])}
        />
      )}
    </>
  );
}
