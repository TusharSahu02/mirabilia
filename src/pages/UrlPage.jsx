import UrlToolRunner from "../components/UrlToolRunner";
import ToolPageLayout from "../components/ToolPageLayout";

export default function UrlPage() {
  return (
    <ToolPageLayout
      title="URL Encoder & Decoder"
      note="Percent-encoding is processed locally. Nothing is sent to a server."
    >
      <UrlToolRunner />
    </ToolPageLayout>
  );
}
