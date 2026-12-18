import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Search, Star } from "lucide-react";
import {
  CATEGORY_MAP,
  getToolsByCategory,
  CATEGORIES,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "../components/CategoryIcon";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const category = CATEGORY_MAP[categoryId];
  const [filter, setFilter] = useState("");
  const { isFavorite, toggleFavorite, recordToolOpen } = useWorkspace();

  const tools = useMemo(() => {
    if (!category) return [];
    const list = getToolsByCategory(category.id);
    const q = filter.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        (t.tags || []).some((tag) => tag.includes(q)),
    );
  }, [category, filter]);

  if (!category) {
    return (
      <div className="section-block">
        <h1 className="section-h2">Chamber not found</h1>
        <Link
          to="/"
          className="btn btn-primary"
          style={{ width: "fit-content" }}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="home-stack" data-cat={category.id}>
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
            All chambers
          </Link>
          <span className="local-pill">
            <span className="local-dot" aria-hidden="true" />
            <span className="tabular">{category.totalCount}</span> browser-local
            tools
          </span>
        </div>

        <div className="cat-page-header-stack">
          <div className="cat-page-eyebrow-row">
            <span className="cat-badge cat-header-badge">
              <CategoryIcon categoryId={category.id} size={18} />
            </span>
            <span className="label tabular">
              Chamber {category.index} · {category.accentName}
            </span>
          </div>
          <h1 className="cat-page-display-title">{category.title}</h1>
          <p className="hero-lead cat-page-subtitle">{category.tagline}</p>
        </div>

        <div style={{ marginTop: "18px", maxWidth: "460px" }}>
          <label htmlFor="cat-filter-input" className="sr-only">
            Filter {category.name} tools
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
              id="cat-filter-input"
              type="text"
              className="cmd-input"
              style={{ fontSize: "14px" }}
              placeholder={`Filter ${category.name} utilities...`}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section
        className="section-block"
        aria-label={`${category.name} tools list`}
      >
        <div className="section-head-row">
          <h2 className="section-h2">
            Showing <span className="tabular">{tools.length}</span> core
            utilities
          </h2>
          <span className="section-sub">
            Zero uploads · Instant local launch
          </span>
        </div>

        {tools.length === 0 ? (
          <div className="workspace-empty">
            No {category.name} tools matched "{filter}". Clear the filter to
            view all utilities.
          </div>
        ) : (
          <div className="featured-grid featured-grid-three">
            {tools.map((tool) => {
              const pinned = isFavorite(tool.slug);
              return (
                <article
                  key={tool.slug}
                  data-cat={tool.category}
                  className="feat-card cat-tool-card press"
                >
                  <div className="feat-card-top">
                    <h3 className="feat-card-title">
                      <Link
                        to={`/tool/${tool.slug}`}
                        onClick={() => recordToolOpen(tool.slug)}
                      >
                        {tool.name}
                      </Link>
                    </h3>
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

                  <div className="feat-card-body">
                    <p className="feat-card-desc">{tool.shortDesc}</p>
                  </div>

                  <div className="feat-card-foot">
                    <Link
                      to={`/tool/${tool.slug}`}
                      className="btn btn-outline btn-sm cat-tool-open"
                      onClick={() => recordToolOpen(tool.slug)}
                    >
                      <span>Open tool</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="section-block" aria-label="Switch category">
        <h2 className="section-h2">Explore other chambers</h2>
        <div className="quick-actions-grid">
          {CATEGORIES.filter((c) => c.id !== category.id).map((c) => (
            <Link
              key={c.id}
              to={`/category/${c.id}`}
              data-cat={c.id}
              className="quick-pill-link press"
            >
              <span className="quick-pill-dot" aria-hidden="true" />
              <span>{c.name}</span>
              <span className="mobile-cat-count tabular">{c.totalCount}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
