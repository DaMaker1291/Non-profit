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
    title: `${found.title} — ask the tutor`,
    description: `Ask the tutor about ${found.title}, with the lesson and your own evidence as context. Every reply says whether a model or the offline engine wrote it.`,
    path: `/tutor/${found.id}`,
    noIndex: true,
  });
}

export default async function TutorConceptLayout({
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
            { name: subject, path: `/learn/${found.subject}` },
            { name: found.title, path: `/learn/${found.subject}/${found.id}` },
            { name: "Tutor", path: `/tutor/${found.id}` },
          ])}
        />
      )}
    </>
  );
}
