import { useParams } from "react-router-dom";
import { TOOL_REGISTRY } from "../routes/toolRegistry";
import "./ToolWorkbenchPage.css"; // keep existing layout styles if any

export default function ToolWorkbenchPage() {
  const { slug } = useParams(); // e.g. "uuid-generator"

  // Look up the page component from the registry; fall back to a simple not‑found view
  const Page = TOOL_REGISTRY[slug] || (() => <div>Tool not found</div>);

  // Render the page, passing the slug so it can read its own params if needed
  return <Page slug={slug} />;
}
