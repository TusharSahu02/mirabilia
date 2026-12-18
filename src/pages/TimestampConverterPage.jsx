import TimestampConverter from "../components/TimestampConverter";
import ToolPageLayout from "../components/ToolPageLayout";

export default function TimestampConverterPage() {
  return (
    <ToolPageLayout
      title="Timestamp Converter"
      note="Epoch and date conversion runs locally in your browser."
    >
      <TimestampConverter />
    </ToolPageLayout>
  );
}
