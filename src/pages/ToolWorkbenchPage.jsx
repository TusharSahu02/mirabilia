import { Link, useParams } from "react-router-dom";
import { TOOL_MAP, TOOLS } from "../data/toolsCatalog";
import { TOOL_REGISTRY } from "../routes/toolRegistry";
import NotFoundPage from "./NotFoundPage";
import "./ToolWorkbenchPage.css";

const MAX_RELATED = 6;

function RelatedTools({ slug }) {
  const tool = TOOL_MAP[slug];
  if (!tool) return null;

  const related = TOOLS.filter(
    (candidate) =>
      candidate.slug !== slug &&
      candidate.category === tool.category &&
      TOOL_REGISTRY[candidate.slug],
  ).slice(0, MAX_RELATED);

  if (!related.length) return null;

  return (
    <section className="section-block" aria-label="Related tools">
      <div className="section-head-row">
        <h2 className="section-h2">Related tools</h2>
      </div>
      <div className="compact-tools-list">
        {related.map((candidate) => (
          <div key={candidate.slug} className="compact-tool-row">
            <Link
              to={`/tool/${candidate.slug}`}
              className="compact-tool-link"
            >
              <div className="compact-tool-head">
                <span className="compact-tool-name">{candidate.name}</span>
                {candidate.badge && (
                  <span className="compact-tool-tag">{candidate.badge}</span>
                )}
              </div>
              <p className="compact-tool-desc">{candidate.shortDesc}</p>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ToolWorkbenchPage() {
  const { slug } = useParams();
  const Page = TOOL_REGISTRY[slug];

  if (!Page) return <NotFoundPage />;

  return (
    <div className="home-stack">
      <Page slug={slug} />
      <RelatedTools slug={slug} />
    </div>
  );
}
