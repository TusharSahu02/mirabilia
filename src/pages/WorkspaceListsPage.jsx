import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Star, Trash2, Search } from "lucide-react";
import { TOOL_MAP, CATEGORY_MAP } from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "../components/CategoryIcon";

export default function WorkspaceListsPage({ mode = "recent" }) {
  const {
    favorites,
    toggleFavorite,
    isFavorite,
    recentTools,
    clearRecent,
    recordToolOpen,
    setCommandOpen,
  } = useWorkspace();

  const isFavorites = mode === "favorites";
  const items = isFavorites
    ? favorites
        .map((slug) => ({ slug, tool: TOOL_MAP[slug] }))
        .filter((x) => x.tool)
    : recentTools
        .map((entry) => ({ ...entry, tool: TOOL_MAP[entry.slug] }))
        .filter((x) => x.tool);

  return (
    <div className="home-stack">
      <section className="section-block">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <Link to="/" className="btn btn-secondary btn-sm press">
            <ArrowLeft size={14} aria-hidden="true" />
            Back to dashboard
          </Link>

          {!isFavorites && items.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary btn-sm press"
              onClick={clearRecent}
            >
              <Trash2 size={14} aria-hidden="true" />
              Clear history
            </button>
          )}
        </div>

        <div>
          <span className="label">Local Browser Storage</span>
          <h1 className="hero-title" style={{ marginTop: "4px" }}>
            {isFavorites ? "Pinned tools" : "Recent files & tools"}
          </h1>
          <p className="hero-lead" style={{ marginTop: "8px" }}>
            {isFavorites
              ? "Your starred tools stay saved locally in this browser for instant one-tap access."
              : "Tools and files you opened recently. Only names and timestamps are stored on this device."}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="workspace-panel" style={{ maxWidth: "560px" }}>
            <h2 className="workspace-panel-title">
              {isFavorites ? "No pinned tools yet" : "No recent activity yet"}
            </h2>
            <p className="workspace-empty">
              {isFavorites
                ? "Tap the star icon on any tool card or inside Command-K search to keep your most-used utilities pinned here."
                : "Open any utility from the dashboard or drop a file into the Universal Dropzone to build your local history."}
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link to="/" className="btn btn-primary press">
                Explore tools
              </Link>
              <button
                type="button"
                className="btn btn-secondary press"
                onClick={() => setCommandOpen(true)}
              >
                <Search size={15} aria-hidden="true" />
                Search with ⌘K
              </button>
            </div>
          </div>
        ) : (
          <div className="featured-grid featured-grid-three">
            {items.map(({ slug, tool, fileName }) => {
              const cat = CATEGORY_MAP[tool.category];
              const pinned = isFavorite(slug);
              return (
                <article
                  key={slug}
                  data-cat={tool.category}
                  className="feat-card press"
                >
                  <div className="feat-card-top">
                    <span className="comic-stamp">
                      <CategoryIcon categoryId={tool.category} size={12} />
                      {cat?.name}
                    </span>
                    <button
                      type="button"
                      className="tile-star-btn"
                      aria-pressed={pinned}
                      aria-label={
                        pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`
                      }
                      onClick={() => toggleFavorite(slug, tool.name)}
                    >
                      <Star
                        size={15}
                        fill={pinned ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="feat-card-body">
                    <h2 className="feat-card-title">
                      <Link
                        to={`/tool/${slug}`}
                        onClick={() => recordToolOpen(slug, fileName)}
                      >
                        {tool.name}
                      </Link>
                    </h2>
                    <p className="feat-card-desc">{tool.shortDesc}</p>
                    {fileName && (
                      <p
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "11px",
                          color: "var(--ink-3)",
                          marginTop: "4px",
                        }}
                      >
                        Last input: {fileName}
                      </p>
                    )}
                  </div>

                  <div className="feat-card-foot">
                    <Link
                      to={`/tool/${slug}`}
                      className="feat-open-link"
                      onClick={() => recordToolOpen(slug, fileName)}
                    >
                      Open tool
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
