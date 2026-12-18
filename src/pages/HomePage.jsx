import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Star, Trash2 } from "lucide-react";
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
import {
  CategoryIcon,
  ChhatriEmptyIcon,
  DiyaIcon,
  MirabiliaLogo,
} from "../components/CategoryIcon";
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
        (t.tags || []).some((tag) => tag.includes(q)),
    );
  }, [inlineQuery]);

  const isLedgerView = viewMode === "compact";

  return (
    <div className="home-stack">
      {/* 1. Weighted asymmetric hero (calm sky left, pointed-arch dusk scene right) */}
      <HeroDropzone
        inlineQuery={inlineQuery}
        onInlineQueryChange={setInlineQuery}
      />

      {/* Live inline search results */}
      {inlineQuery.trim() && (
        <section
          className="section-block"
          aria-live="polite"
          aria-label="Filtered tools"
        >
          <div className="section-head-row">
            <h2 className="section-h2">
              Matching tools (
              <span className="tabular">{liveMatches.length}</span>)
            </h2>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setInlineQuery("")}
            >
              Clear filter
            </button>
          </div>

          {liveMatches.length === 0 ? (
            <div className="workspace-empty-card">
              <ChhatriEmptyIcon size={44} />
              <p>
                No tools matched &ldquo;{inlineQuery}&rdquo;. Try searching by
                format such as PDF, CSV, JSON, SVG, EXIF, OKLCH, or UUID.
              </p>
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
                    className="feat-card"
                  >
                    <div className="feat-card-top">
                      <span className="sandhya-badge">{cat?.name}</span>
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
                        className="btn btn-outline btn-sm"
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
      )}

      {/* 2. Personal workspace split (Recent & Pinned) */}
      <section className="workspace-split" aria-label="Personal workspace">
        <div className="workspace-panel">
          <div className="workspace-panel-head">
            <h2 className="workspace-panel-title">Recent activity</h2>
            <div className="workspace-panel-actions">
              {recentTools.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={clearRecent}
                >
                  <Trash2 size={15} strokeWidth={1.75} aria-hidden="true" />
                  Clear
                </button>
              )}
              <Link to="/recent" className="btn btn-ghost btn-sm">
                View log
              </Link>
            </div>
          </div>

          {recentTools.length === 0 ? (
            <div className="workspace-empty">
              <ChhatriEmptyIcon size={40} />
              <p>
                Tools and files you open appear here automatically. Everything
                stays inside this browser.
              </p>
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
                    className="workspace-item-chip"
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
            <h2 className="workspace-panel-title">Pinned tools</h2>
            <Link to="/favorites" className="btn btn-ghost btn-sm">
              View pinned (<span className="tabular">{favorites.length}</span>)
            </Link>
          </div>

          {favorites.length === 0 ? (
            <div className="workspace-empty">
              <ChhatriEmptyIcon size={40} />
              <p>
                No pinned tools yet. Select the star icon on any tool to keep it
                ready for quick browser access.
              </p>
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
                    className="workspace-item-chip"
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

      {/* 3. Most reached-for tools — Sandhya Ledger Table (Section 9.6) */}
      <section className="section-block" aria-labelledby="essential-heading">
        <div className="section-head-row">
          <div>
            <h2 id="essential-heading" className="section-h2">
              Most reached-for tools
            </h2>
            <p className="section-sub">
              Sixteen high-frequency utilities curated for daily browser work.
            </p>
          </div>
        </div>

        <div className="ledger-table-wrap">
          <table className="sandhya-table">
            <thead>
              <tr>
                <th className="col-rank">No.</th>
                <th>Tool</th>
                <th className="col-cat">Category</th>
                <th className="col-pin">Pin</th>
              </tr>
            </thead>
            <tbody>
              {MOST_USED_TOOLS.map((tool) => {
                const cat = CATEGORY_MAP[tool.category];
                const pinned = isFavorite(tool.slug);
                return (
                  <tr key={tool.slug} data-cat={tool.category}>
                    <td className="col-rank tabular">
                      {String(tool.rank).padStart(2, "0")}
                    </td>
                    <td>
                      <Link
                        to={`/tool/${tool.slug}`}
                        className="ledger-tool-link"
                        onClick={() => recordToolOpen(tool.slug)}
                      >
                        {tool.name}
                      </Link>
                    </td>
                    <td className="col-cat">
                      <span className="ledger-cat-cell">
                        <span className="quick-pill-dot" aria-hidden="true" />
                        {cat?.name}
                      </span>
                    </td>
                    <td className="col-pin">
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
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Direct launchers */}
      <section className="section-block" aria-labelledby="quick-launch-heading">
        <div className="section-head-row">
          <div>
            <h2 id="quick-launch-heading" className="section-h2">
              Direct launchers
            </h2>
            <p className="section-sub">
              Open a utility straight in this tab without setup.
            </p>
          </div>
        </div>

        <div className="quick-actions-grid">
          {QUICK_ACTION_TOOLS.map((tool) => (
            <Link
              key={tool.slug}
              to={`/tool/${tool.slug}`}
              data-cat={tool.category}
              className="quick-pill-link"
              onClick={() => recordToolOpen(tool.slug)}
            >
              <span className="quick-pill-dot" aria-hidden="true" />
              <span>{tool.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Jali lattice section divider */}
      <div className="jali-strip" aria-hidden="true" />

      {/* 5. Category navigator (underline tabs + sun-disc switch) */}
      <section
        id="browse-categories"
        className="section-block"
        aria-labelledby="chambers-heading"
      >
        <div className="section-head-row">
          <div>
            <h2 id="chambers-heading" className="section-h2">
              Explore <span className="tabular">{TOTAL_TOOLS_COUNT}</span> tools
            </h2>
            <p className="section-sub">
              Filter by category or switch between featured panels and the
              compact ledger.
            </p>
          </div>

          {/* Sandhya switch with saffron sun-disc thumb (Section 9.2) */}
          <button
            type="button"
            role="switch"
            aria-checked={isLedgerView}
            className="sandhya-switch"
            onClick={() => setViewMode(isLedgerView ? "editorial" : "compact")}
          >
            <span className="switch-label-text">Compact ledger</span>
            <span className="sandhya-switch-track" aria-hidden="true">
              <span className="sandhya-switch-thumb" />
            </span>
          </button>
        </div>

        <div
          className="underline-tabs-scroll"
          role="tablist"
          aria-label="Filter sections by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedChamber === "all"}
            className="underline-tab"
            onClick={() => setSelectedChamber("all")}
          >
            All categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedChamber === cat.id}
              className="underline-tab"
              onClick={() =>
                setSelectedChamber((prev) => (prev === cat.id ? "all" : cat.id))
              }
            >
              {cat.name}
            </button>
          ))}
        </div>

        {selectedChamber === "all" && (
          <div className="cat-directory-grid">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-cat={cat.id}
                className="cat-directory-item"
                onClick={() => {
                  const el = document.getElementById(`section-${cat.id}`);
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="arch-icon-frame is-sm">
                  <CategoryIcon
                    categoryId={cat.id}
                    size={20}
                    strokeWidth={1.75}
                  />
                </span>
                <span className="cat-directory-copy">
                  <span className="cat-directory-name">{cat.name}</span>
                  <span className="cat-directory-count tabular">
                    {cat.totalCount} tools
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  className="cat-directory-arrow"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 6. All 12 category sections with varied visual rhythm */}
      <CategorySections selectedChamber={selectedChamber} viewMode={viewMode} />

      {/* 7. Sandhya indigo footer (Section 9.7) */}
      <footer className="sandhya-footer">
        <div className="jali-strip footer-jali" aria-hidden="true" />
        <div className="sandhya-footer-body">
          <div className="footer-brand-row">
            <div className="footer-brand-left">
              <MirabiliaLogo size={40} />
              <div>
                <p className="footer-brand-name">Mirabilia</p>
                <p className="footer-brand-note">
                  Browser-local utility studio. Zero uploads, zero sign-up.
                </p>
              </div>
            </div>

            <div className="footer-diyas" aria-hidden="true">
              <DiyaIcon size={28} className="animate-flicker" />
              <DiyaIcon
                size={24}
                className="animate-flicker"
                style={{ animationDelay: "0.7s" }}
              />
              <DiyaIcon
                size={28}
                className="animate-flicker"
                style={{ animationDelay: "1.4s" }}
              />
            </div>
          </div>

          <nav className="footer-links-grid" aria-label="Footer category links">
            {CATEGORIES.map((cat) => (
              <Link key={cat.id} to={`/category/${cat.id}`}>
                {cat.name}
              </Link>
            ))}
          </nav>

          <p className="footer-legal">
            All processing runs inside your local browser session. 0 KB
            transmitted.
          </p>
        </div>
      </footer>
    </div>
  );
}
