import CharacterCounter from "../components/CharacterCounter";
import ToolPageLayout from "../components/ToolPageLayout";

export default function CharacterCounterPage() {
  return (
    <ToolPageLayout
      title="Character Counter"
      note="Counting runs locally in your browser."
    >
      <CharacterCounter />
    </ToolPageLayout>
  );
}
