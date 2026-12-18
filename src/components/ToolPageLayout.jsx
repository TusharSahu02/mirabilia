import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/**
 * Shared chrome for a tool page: hero header, tool body, footer note.
 */
export default function ToolPageLayout({ title, note, children }) {
  return (
    <div className="home-stack">
      <section className="cat-section-tinted halftone cat-page-hero">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <Link to="/tools" className="btn btn-secondary btn-sm press">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to tools
          </Link>
          <span className="label">Browser-local tool</span>
        </div>
        <div className="cat-page-header-stack">
          <h1 className="cat-page-display-title">{title}</h1>
        </div>
      </section>

      <section className="section-block">
        {children}
        {note && (
          <p className="section-sub" style={{ marginTop: 0 }}>
            {note}
          </p>
        )}
      </section>
    </div>
  );
}
