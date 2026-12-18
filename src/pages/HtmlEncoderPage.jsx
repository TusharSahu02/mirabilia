import HtmlEncoderRunner from "../components/HtmlEncoderRunner";
import ToolPageLayout from "../components/ToolPageLayout";

export default function HtmlEncoderPage() {
  return (
    <ToolPageLayout
      title="HTML Encoder & Decoder"
      note="Escaping runs locally in your browser."
    >
      <HtmlEncoderRunner />
    </ToolPageLayout>
  );
}
