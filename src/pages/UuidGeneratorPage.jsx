import ToolPageLayout from "../components/ToolPageLayout";
import UuidGenerator from "../components/UuidGenerator";

export default function UuidGeneratorPage() {
  return (
    <ToolPageLayout
      title="UUID Generator"
      note="UUIDs are generated locally. Nothing is sent to any server."
    >
      <UuidGenerator />
    </ToolPageLayout>
  );
}
