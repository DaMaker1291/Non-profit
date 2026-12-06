import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Help — how the app works",
  description:
    "The learn, practise and prove loop, what the diagnostic asks, what OpenMind knows about you, and how to make the app fit your device and language.",
  path: "/help",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Help", path: "/help" },
]);

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
