import NanoIdGenerator from "../components/NanoIdGenerator";
import ToolPageLayout from "../components/ToolPageLayout";

export default function NanoIdPage() {
  return (
    <ToolPageLayout
      title="Nano ID Generator"
      note="IDs are generated locally with the Web Crypto API."
    >
      <NanoIdGenerator />
    </ToolPageLayout>
  );
}
