import TextCleaner from "../components/TextCleaner";
import ToolPageLayout from "../components/ToolPageLayout";

export default function TextCleanerPage() {
  return (
    <ToolPageLayout
      title="Text Cleaner"
      note="Whitespace and line cleanup runs locally in your browser."
    >
      <TextCleaner />
    </ToolPageLayout>
  );
}
