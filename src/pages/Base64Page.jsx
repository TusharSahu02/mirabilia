import Base64ToolRunner from "../components/Base64ToolRunner";
import ToolPageLayout from "../components/ToolPageLayout";

export default function Base64Page() {
  return (
    <ToolPageLayout
      title="Base64 Encoder & Decoder"
      note="Encoding and decoding happen entirely in your browser."
    >
      <Base64ToolRunner />
    </ToolPageLayout>
  );
}
