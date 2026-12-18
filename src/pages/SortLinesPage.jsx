import TextCleaner from "../components/TextCleaner";
import ToolPageLayout from "../components/ToolPageLayout";

export default function SortLinesPage() {
  return (
    <ToolPageLayout
      title="Sort Lines"
      note="Sorting runs locally in your browser."
    >
      <TextCleaner />
    </ToolPageLayout>
  );
}
