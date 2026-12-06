import NumberCheckpoint from "@/components/number-checkpoint";
import { numberCheckpointView } from "@/lib/number-checkpoint";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Number checkpoint 1",
  description: "A composed practice checkpoint across five completed AQA GCSE Mathematics Number objectives.",
  path: "/assessment/number",
  noIndex: true,
});

export default function NumberCheckpointPage() {
  const checkpoint = numberCheckpointView();
  return (
    <main className="container page">
      <NumberCheckpoint checkpoint={checkpoint} />
    </main>
  );
}
