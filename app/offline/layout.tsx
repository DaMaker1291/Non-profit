import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Offline learning — lessons without a signal",
  description:
    "Download a plan before you lose signal, then read lessons, practise and keep your progress on the device until a connection returns.",
  path: "/offline",
});

const BREADCRUMB = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Offline", path: "/offline" },
]);

export default function OfflineLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <JsonLd data={BREADCRUMB} />
    </>
  );
}
