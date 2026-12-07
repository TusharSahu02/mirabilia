import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Star, Trash2, LayoutGrid, List } from "lucide-react";
import {
  CATEGORIES,
  TOOLS,
  QUICK_ACTION_TOOLS,
  MOST_USED_TOOLS,
  TOOL_MAP,
  CATEGORY_MAP,
  TOTAL_TOOLS_COUNT,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon, MirabiliaLogo } from "../components/CategoryIcon";
import HeroDropzone from "../components/HeroDropzone";
import CategorySections from "../components/CategorySections";
import "./HomePage.css";

export default function HomePage() {
  const {
    favorites,
    toggleFavorite,
    isFavorite,
    recentTools,
    recordToolOpen,
    clearRecent,
    viewMode,
    setViewMode,
  } = useWorkspace();

  const [inlineQuery, setInlineQuery] = useState("");
  const [selectedChamber, setSelectedChamber] = useState("all");

  const liveMatches = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.tags || []).some((tag) => tag.includes(q))
    );
  }, [inlineQuery]);

  return (
    <div className="home-stack">
      {/* 1. Asymmetric Architectural Hero + Specimen Drop-Tray */}
      <HeroDropzone
        inlineQuery={inlineQuery}
        onInlineQueryChange={setInlineQuery}
      />

      {/* Live Inline Filter Results when user types in Hero */}
      {inlineQuery.trim() && (
        <section className="section-block" aria-live="polite" aria-label="Filtered instruments">
          <div className="section-head-row">
            <h2 className="section-h2">
              Matching instruments (<span className="tabular">{liveMatches.length}</span>)
            </h2>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setInlineQuery("")}
            >
              Clear filter
            </button>
          </div>

          {liveMatches.length === 0 ? (
            <div className="workspace-empty">
              No instruments matched "{inlineQuery}". Try searching by format such
              as PDF, CSV, JSON, SVG, EXIF, OKLCH, or UUID.
            </div>
          ) : (
            <div className="featured-grid featured-grid-three">
              {liveMatches.map((tool) => {
                const cat = CATEGORY_MAP[tool.category];
                const pinned = isFavorite(tool.slug);
                return (
                  <article
                    key={tool.slug}
                    data-cat={tool.category}
                    className="feat-card press"
                  >
                    <div className="feat-card-top">
                      <span className="feat-badge">
                        <span className="feat-badge-dot" aria-hidden="true" />
                        {cat?.name}
                      </span>
                      <button
                        type="button"
                        className="tile-star-btn"
                        aria-pressed={pinned}
                        aria-label={pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
                        onClick={() => toggleFavorite(tool.slug, tool.name)}
                      >
                        <Star
                          size={15}
                          fill={pinned ? "currentColor" : "none"}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <div className="feat-card-body">
                      <h3 className="feat-card-title">
                        <Link
                          to={`/tool/${tool.slug}`}
                          onClick={() => recordToolOpen(tool.slug)}
                        >
                          {tool.name}
                        </Link>
                      </h3>
                      <p className="feat-card-desc">{tool.shortDesc}</p>
                    </div>
                    <div className="feat-card-foot">
                      <Link
                        to={`/tool/${tool.slug}`}
                        className="feat-open-link"
                        onClick={() => recordToolOpen(tool.slug)}
                      >
                        Open instrument
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* 2. Personal Browser Tray (Recent + Pinned) */}
      <section className="workspace-split" aria-label="Personal browser tray">
        <div className="workspace-panel">
          <div className="workspace-panel-head">
            <h2 className="workspace-panel-title">Recent bench activity</h2>
            <div className="workspace-panel-actions">
              {recentTools.length > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={clearRecent}
                >
                  <Trash2 size={13} aria-hidden="true" />
                  Clear
                </button>
              )}
              <Link to="/recent" className="btn btn-secondary btn-sm">
                Log →
              </Link>
            </div>
          </div>

          {recentTools.length === 0 ? (
            <div className="workspace-empty">
              <strong>Bench log is clear.</strong> Instruments and artifacts you
              inspect appear here automatically. Stored strictly in this browser.
            </div>
          ) : (
            <div className="workspace-chip-list">
              {recentTools.slice(0, 6).map((entry) => {
                const tool = TOOL_MAP[entry.slug];
                if (!tool) return null;
                return (
                  <Link
                    key={entry.slug}
                    to={`/tool/${tool.slug}`}
                    data-cat={tool.category}
                    className="workspace-item-chip press"
                    onClick={() => recordToolOpen(tool.slug, entry.fileName)}
                  >
                    <span className="quick-pill-dot" aria-hidden="true" />
                    <span>{tool.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="workspace-panel">
          <div className="workspace-panel-head">
            <h2 className="workspace-panel-title">Pinned instruments</h2>
            <Link to="/favorites" className="btn btn-secondary btn-sm">
              Tray ({favorites.length}) →
            </Link>
          </div>

          {favorites.length === 0 ? (
            <div className="workspace-empty">
              <strong>Build your personal tray.</strong> Star any instrument to
              pin it here for one-tap offline access.
            </div>
          ) : (
            <div className="workspace-chip-list">
              {favorites.slice(0, 6).map((slug) => {
                const tool = TOOL_MAP[slug];
                if (!tool) return null;
                return (
                  <Link
                    key={slug}
                    to={`/tool/${tool.slug}`}
                    data-cat={tool.category}
                    className="workspace-item-chip press"
                    onClick={() => recordToolOpen(tool.slug)}
                  >
                    <span className="quick-pill-dot" aria-hidden="true" />
                    <span>{tool.name}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Essential Instruments Ledger (01 - 16) */}
      <section className="section-block" aria-labelledby="essential-heading">
        <div className="section-head-row">
          <div>
            <span className="label">Index I — XVI</span>
            <h2 id="essential-heading" className="section-h2">
              Essential instruments
            </h2>
          </div>
          <span className="section-sub">
            High-frequency utilities curated for daily browser workflows.
          </span>
        </div>

        <div className="most-used-grid">
          {MOST_USED_TOOLS.map((tool) => {
            const cat = CATEGORY_MAP[tool.category];
            const pinned = isFavorite(tool.slug);
            return (
              <div key={tool.slug} data-cat={tool.category} className="rank-row press">
                <Link
                  to={`/tool/${tool.slug}`}
                  className="rank-row-link"
                  onClick={() => recordToolOpen(tool.slug)}
                >
                  <span className="rank-num tabular">
                    {String(tool.rank).padStart(2, "0")}
                  </span>
                  <span className="rank-copy">
                    <span className="rank-name">{tool.name}</span>
                    <span className="rank-cat">
                      <span
                        className="mobile-cat-swatch"
                        style={{ width: "7px", height: "7px" }}
                        aria-hidden="true"
                      />
                      {cat?.name}
                    </span>
                  </span>
                </Link>
                <button
                  type="button"
                  className="tile-star-btn"
                  aria-pressed={pinned}
                  aria-label={pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
                  onClick={() => toggleFavorite(tool.slug, tool.name)}
                >
                  <Star
                    size={14}
                    fill={pinned ? "currentColor" : "none"}
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Instant Launchers */}
      <section className="section-block" aria-labelledby="quick-launch-heading">
        <div className="section-head-row">
          <h2 id="quick-launch-heading" className="section-h2">
            Direct launchers
          </h2>
          <span className="section-sub">Zero setup · Instant client-side execution</span>
        </div>

        <div className="quick-actions-grid">
          {QUICK_ACTION_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              to={`/tool/${tool.slug}`}
              data-cat={tool.category}
              className="quick-pill-link press"
              onClick={() => recordToolOpen(tool.slug)}
            >
              <span className="quick-pill-dot" aria-hidden="true" />
              <span>{tool.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Interactive Chamber Navigator & View Mode Switcher */}
      <section
        id="browse-categories"
        className="section-block"
        aria-labelledby="chambers-heading"
      >
        <div className="section-head-row">
          <div>
            <span className="label">Cabinet Directory</span>
            <h2 id="chambers-heading" className="section-h2">
              Explore <span className="tabular">{TOTAL_TOOLS_COUNT}</span> instruments
            </h2>
          </div>
          <span className="section-sub">
            Filter by chamber or switch between Showcase and Compact Ledger
          </span>
        </div>

        <div className="chamber-control-bar">
          <div
            className="chamber-pills-scroll"
            role="group"
            aria-label="Filter dashboard by chamber"
          >
            <button
              type="button"
              className="cmd-cat-chip"
              aria-pressed={selectedChamber === "all"}
              onClick={() => setSelectedChamber("all")}
            >
              All 12 Chambers
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-cat={cat.id}
                className="cmd-cat-chip"
                aria-pressed={selectedChamber === cat.id}
                onClick={() =>
                  setSelectedChamber((prev) => (prev === cat.id ? "all" : cat.id))
                }
              >
                <span className="cmd-cat-dot" aria-hidden="true" />
                {cat.name}
              </button>
            ))}
          </div>

          <div className="view-mode-toggle" role="group" aria-label="Layout density">
            <button
              type="button"
              className="view-mode-btn"
              aria-pressed={viewMode === "editorial"}
              onClick={() => setViewMode("editorial")}
            >
              <LayoutGrid size={13} aria-hidden="true" />
              Showcase
            </button>
            <button
              type="button"
              className="view-mode-btn"
              aria-pressed={viewMode === "compact"}
              onClick={() => setViewMode("compact")}
            >
              <List size={13} aria-hidden="true" />
              Ledger
            </button>
          </div>
        </div>

        {selectedChamber === "all" && (
          <div className="cat-matrix-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-cat={cat.id}
                className="cat-matrix-tile press"
                style={{ textAlign: "left" }}
                onClick={() => {
                  const el = document.getElementById(`section-${cat.id}`);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div className="cat-matrix-top">
                  <span className="cat-badge cat-matrix-badge">
                    <CategoryIcon categoryId={cat.id} size={16} />
                  </span>
                  <span className="cat-matrix-count tabular">{cat.totalCount}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span className="cat-matrix-name">{cat.name}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 6. All 12 Alternating Chamber Sections + Live Local Diagnostics */}
      <CategorySections
        selectedChamber={selectedChamber}
        viewMode={viewMode}
      />

      {/* 7. Architectural Footer */}
      <footer className="site-footer">
        <div className="site-footer-top">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <MirabiliaLogo size={26} />
            <strong>Mirabilia.</strong>
            <span style={{ color: "var(--ink-3)", fontSize: "13.5px" }}>
              Cabinet of browser-local instruments. Zero uploads.
            </span>
          </div>
          <span className="local-pill">
            <span className="local-dot" aria-hidden="true" />
            100% Client-Side Execution
          </span>
        </div>

        <nav className="site-footer-links" aria-label="Footer chamber links">
          {CATEGORIES.map((cat) => (
            <Link key={cat.id} to={`/category/${cat.id}`}>
              {cat.name}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}
