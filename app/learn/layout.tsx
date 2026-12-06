import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Your learning — subjects and progress",
  description:
    "See the subjects you study, the course each one is taught as, and how much of it you have actually touched. Nothing is inferred from a subject you did not choose.",
  path: "/learn",
  noIndex: true,
});

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
