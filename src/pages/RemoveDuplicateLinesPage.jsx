import TextCleaner from "../components/TextCleaner";
import ToolPageLayout from "../components/ToolPageLayout";

export default function RemoveDuplicateLinesPage() {
  return (
    <ToolPageLayout
      title="Remove Duplicate Lines"
      note="Deduplication runs locally in your browser."
    >
      <TextCleaner />
    </ToolPageLayout>
  );
}
