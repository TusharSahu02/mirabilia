import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, Star } from "lucide-react";
import {
  CATEGORIES,
  TOTAL_TOOLS_COUNT,
  getToolsByCategory,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "../components/CategoryIcon";

export default function AllToolsPage() {
  const [filter, setFilter] = useState("");
  const { isFavorite, toggleFavorite, recordToolOpen } = useWorkspace();

  const grouped = useMemo(() => {
    const q = filter.trim().toLowerCase();
    return CATEGORIES.map((cat) => {
      const tools = getToolsByCategory(cat.id).filter((tool) => {
        if (!q) return true;
        return (
          tool.name.toLowerCase().includes(q) ||
          tool.shortDesc.toLowerCase().includes(q) ||
          (tool.tags || []).some((tag) => tag.toLowerCase().includes(q))
        );
      });
      return { cat, tools };
    }).filter((group) => group.tools.length > 0);
  }, [filter]);

  const matchCount = grouped.reduce(
    (sum, group) => sum + group.tools.length,
    0,
  );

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
          <Link to="/" className="btn btn-secondary btn-sm press">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to home
          </Link>
          <span className="local-pill">
            <span className="local-dot" aria-hidden="true" />
            <span className="tabular">{TOTAL_TOOLS_COUNT}</span> browser-local
            tools
          </span>
        </div>

        <div className="cat-page-header-stack">
          <span className="label">Complete index</span>
          <h1 className="cat-page-display-title">All tools</h1>
          <p className="hero-lead cat-page-subtitle">
            Browse all <span className="tabular">{TOTAL_TOOLS_COUNT}</span>{" "}
            browser-local utilities across{" "}
            <span className="tabular">{CATEGORIES.length}</span> categories.
          </p>
        </div>

        <div style={{ marginTop: "18px", maxWidth: "460px" }}>
          <label htmlFor="all-tools-filter-input" className="sr-only">
            Filter all tools
          </label>
          <div
            className="cmd-input-row"
            style={{
              border: "1.5px solid var(--terracotta-600)",
              borderRadius: "var(--r-sm)",
              background: "var(--surface)",
              boxShadow: "3px 3px 0 var(--saffron-400)",
            }}
          >
            <Search size={16} className="cmd-input-icon" aria-hidden="true" />
            <input
              id="all-tools-filter-input"
              type="text"
              className="cmd-input"
              style={{ fontSize: "14px" }}
              placeholder="Filter all utilities..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section-block" aria-label="All tools list">
        <div className="section-head-row">
          <h2 className="section-h2">
            Showing <span className="tabular">{matchCount}</span> tools
          </h2>
          <span className="section-sub">Zero uploads · Local launch</span>
        </div>

        {grouped.length === 0 ? (
          <div className="workspace-empty">
            No tools matched "{filter}". Clear the filter to view all utilities.
          </div>
        ) : (
          grouped.map(({ cat, tools }) => (
            <section
              key={cat.id}
              data-cat={cat.id}
              className="cat-section cat-section-ledger"
              aria-labelledby={`heading-${cat.id}`}
            >
              <header className="cat-section-header">
                <div className="cat-header-left">
                  <span className="arch-icon-frame">
                    <CategoryIcon
                      categoryId={cat.id}
                      size={22}
                      strokeWidth={1.75}
                    />
                  </span>
                  <div>
                    <h2 id={`heading-${cat.id}`} className="cat-section-title">
                      {cat.title}
                    </h2>
                    <p className="cat-section-sub">
                      {cat.tagline} (
                      <span className="tabular">{cat.totalCount}</span> tools)
                    </p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="btn btn-outline btn-sm"
                >
                  Open {cat.name}
                </Link>
              </header>
              <div className="compact-tools-list">
                {tools.map((tool) => {
                  const pinned = isFavorite(tool.slug);
                  return (
                    <div key={tool.slug} className="compact-tool-row">
                      <Link
                        to={`/tool/${tool.slug}`}
                        className="compact-tool-link"
                        onClick={() => recordToolOpen(tool.slug)}
                      >
                        <div className="compact-tool-head">
                          <span className="compact-tool-name">{tool.name}</span>
                          {tool.badge && (
                            <span className="compact-tool-tag">
                              {tool.badge}
                            </span>
                          )}
                        </div>
                        <p className="compact-tool-desc">{tool.shortDesc}</p>
                      </Link>
                      <button
                        type="button"
                        className="tile-star-btn"
                        aria-pressed={pinned}
                        aria-label={
                          pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`
                        }
                        onClick={() => toggleFavorite(tool.slug, tool.name)}
                      >
                        <Star
                          size={16}
                          strokeWidth={1.75}
                          fill={pinned ? "currentColor" : "none"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </section>
    </div>
  );
}
