import ToolPageLayout from "../components/ToolPageLayout";
import WordCounter from "../components/WordCounter";

export default function WordCounterPage() {
  return (
    <ToolPageLayout
      title="Word Counter"
      note="Counting runs locally in your browser."
    >
      <WordCounter />
    </ToolPageLayout>
  );
}
