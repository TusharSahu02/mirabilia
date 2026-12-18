import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Star,
  Shield,
  UserX,
  Cpu,
  WifiOff,
  CheckCircle2,
} from "lucide-react";
import { CATEGORIES, getToolsByCategory } from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "./CategoryIcon";

/**
 * Edge-to-edge halftone specimen strips inside featured panels (Sandhya palette).
 */
function ToolSpecimen({ tool }) {
  switch (tool.previewType) {
    case "image-adjust":
      return (
        <div className="specimen-strip halftone" aria-hidden="true">
          <div className="specimen-slider-row">
            <span>Exposure</span>
            <span className="tabular">+1.4 EV</span>
          </div>
          <div className="specimen-track">
            <div className="specimen-fill" style={{ width: "68%" }} />
          </div>
          <div className="specimen-slider-row" style={{ marginTop: "8px" }}>
            <span>Contrast</span>
            <span className="tabular">+8%</span>
          </div>
          <div className="specimen-track">
            <div className="specimen-fill" style={{ width: "54%" }} />
          </div>
        </div>
      );

    case "screenshot-frame":
      return (
        <div className="specimen-strip halftone" aria-hidden="true">
          <div className="specimen-window-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="specimen-window-body tabular">
            1440 x 900 at 2x scale
          </div>
        </div>
      );

    case "size-delta":
      return (
        <div
          className="specimen-strip halftone specimen-delta"
          aria-hidden="true"
        >
          <span className="specimen-size-old tabular">
            {tool.previewMeta?.before}
          </span>
          <span className="specimen-size-new tabular">
            {tool.previewMeta?.after}
          </span>
          <span className="specimen-savings tabular">
            {tool.previewMeta?.savings}
          </span>
        </div>
      );

    case "pdf-sign":
      return (
        <div
          className="specimen-strip halftone specimen-sign-box"
          aria-hidden="true"
        >
          <span className="sandhya-badge">Signature line</span>
          <span className="specimen-sign-script">Mirabilia Studio</span>
        </div>
      );

    case "pdf-pages":
      return (
        <div
          className="specimen-strip halftone specimen-pages-row"
          aria-hidden="true"
        >
          <span className="specimen-page-tile tabular">Page 1</span>
          <span className="specimen-page-tile tabular">Page 2</span>
          <span className="specimen-page-tile is-accent tabular">Page 3</span>
        </div>
      );

    case "csv-table":
      return (
        <div
          className="specimen-strip halftone specimen-table-wrap"
          aria-hidden="true"
        >
          <table className="specimen-mini-table">
            <thead>
              <tr>
                <th>Id</th>
                <th>Edition</th>
                <th>City</th>
                <th style={{ textAlign: "right" }}>Qty</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="tabular">01</td>
                <td>Halftone</td>
                <td>Varanasi</td>
                <td className="tabular" style={{ textAlign: "right" }}>
                  12
                </td>
              </tr>
              <tr>
                <td className="tabular">02</td>
                <td>Terracotta</td>
                <td>Jaipur</td>
                <td className="tabular" style={{ textAlign: "right" }}>
                  08
                </td>
              </tr>
              <tr>
                <td className="tabular">03</td>
                <td>Indigo</td>
                <td>Bengaluru</td>
                <td className="tabular" style={{ textAlign: "right" }}>
                  21
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    case "json-code":
      return (
        <pre
          className="specimen-strip halftone specimen-code"
          aria-hidden="true"
        >
          {`{\n  "studio": "mirabilia",\n  "local": true,\n  "uploads": 0\n}`}
        </pre>
      );

    case "regex-box":
      return (
        <div
          className="specimen-strip halftone specimen-regex"
          aria-hidden="true"
        >
          <code className="specimen-regex-pat">
            /\d&#123;4&#125;-\d&#123;2&#125;/g
          </code>
          <div className="specimen-regex-line">
            issued <mark>2026-03</mark> or <mark>2026-12</mark>
          </div>
        </div>
      );

    case "markdown-split":
      return (
        <div className="specimen-strip halftone specimen-md" aria-hidden="true">
          <code># Title, **bold**</code>
          <strong>Title, bold</strong>
        </div>
      );

    case "latex-formula":
      return (
        <div
          className="specimen-strip halftone specimen-code"
          aria-hidden="true"
        >
          <code>
            \sum_&#123;i=1&#125;^n i = \frac&#123;n(n+1)&#125;&#123;2&#125;
          </code>
        </div>
      );

    case "text-stats":
      return (
        <div
          className="specimen-strip halftone specimen-delta"
          aria-hidden="true"
        >
          <span className="tabular">42 lines</span>
          <span className="specimen-size-new tabular">31 unique</span>
        </div>
      );

    case "oklch-swatch":
      return (
        <div
          className="specimen-strip halftone specimen-color"
          aria-hidden="true"
        >
          <span
            className="specimen-color-chip"
            style={{ background: "var(--saffron-500)" }}
          />
          <div className="specimen-color-codes tabular">
            <span>#EA7424</span>
            <span>Saffron 500</span>
          </div>
        </div>
      );

    case "gradient-bar":
      return (
        <div className="specimen-strip halftone" aria-hidden="true">
          <div
            className="specimen-grad-strip"
            style={{ background: "var(--sky-dusk)" }}
          />
          <div className="specimen-slider-row" style={{ marginTop: "6px" }}>
            <span>Dusk horizon</span>
            <span>4 stops</span>
          </div>
        </div>
      );

    case "invoice-doc":
      return (
        <div
          className="specimen-strip halftone specimen-doc"
          aria-hidden="true"
        >
          <div className="specimen-doc-row">
            <strong>Invoice 001</strong>
            <span className="tabular">$3,480.00</span>
          </div>
          <div className="specimen-doc-sub">Local PDF export</div>
        </div>
      );

    case "receipt-doc":
      return (
        <div
          className="specimen-strip halftone specimen-doc"
          aria-hidden="true"
        >
          <div className="specimen-doc-row">
            <span>Paper, ink, print</span>
            <strong className="tabular">Paid $8.32</strong>
          </div>
          <div className="specimen-doc-sub">Thermal or A4 format</div>
        </div>
      );

    case "aspect-ratios":
      return (
        <div
          className="specimen-strip halftone specimen-ratios"
          aria-hidden="true"
        >
          <span className="specimen-ratio-pill tabular">1:1</span>
          <span className="specimen-ratio-pill tabular">9:16</span>
          <span className="specimen-ratio-pill tabular">16:9</span>
        </div>
      );

    case "social-limits":
      return (
        <div
          className="specimen-strip halftone specimen-delta"
          aria-hidden="true"
        >
          <strong className="tabular">1,248 characters</strong>
          <span>5 min read</span>
        </div>
      );

    case "waveform":
      return (
        <div
          className="specimen-strip halftone specimen-wave"
          aria-hidden="true"
        >
          {[32, 68, 92, 48, 84, 100, 60, 42, 78, 90, 52, 36].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </div>
      );

    case "trim-region":
      return (
        <div
          className="specimen-strip halftone specimen-trim"
          aria-hidden="true"
        >
          <span className="tabular">00:12.4</span>
          <span className="specimen-trim-bar" />
          <span className="tabular">00:48.0</span>
        </div>
      );

    case "filmstrip":
      return (
        <div
          className="specimen-strip halftone specimen-pages-row"
          aria-hidden="true"
        >
          <span className="specimen-page-tile tabular">00:01</span>
          <span className="specimen-page-tile is-accent tabular">00:05</span>
          <span className="specimen-page-tile tabular">00:10</span>
        </div>
      );

    default:
      return null;
  }
}

function FeaturedToolCard({ tool, category, isSpotlight = false }) {
  const { isFavorite, toggleFavorite, recordToolOpen } = useWorkspace();
  const pinned = isFavorite(tool.slug);

  return (
    <article
      data-cat={category.id}
      className={`feat-card ${isSpotlight ? "is-spotlight" : ""}`}
    >
      <div className="feat-card-top">
        <span
          className={`sandhya-badge ${isSpotlight ? "feat-badge-warm" : ""}`}
        >
          {isSpotlight ? "Featured" : category.name}
        </span>
        <button
          type="button"
          className="tile-star-btn"
          aria-pressed={pinned}
          aria-label={pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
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

      <ToolSpecimen tool={tool} />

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
          <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

function CompactToolRow({ tool }) {
  const { isFavorite, toggleFavorite, recordToolOpen } = useWorkspace();
  const pinned = isFavorite(tool.slug);

  return (
    <div className="compact-tool-row">
      <Link
        to={`/tool/${tool.slug}`}
        className="compact-tool-link"
        onClick={() => recordToolOpen(tool.slug)}
      >
        <div className="compact-tool-head">
          <span className="compact-tool-name">{tool.name}</span>
          {tool.badge && <span className="compact-tool-tag">{tool.badge}</span>}
        </div>
        <p className="compact-tool-desc">{tool.shortDesc}</p>
      </Link>
      <button
        type="button"
        className="tile-star-btn"
        aria-pressed={pinned}
        aria-label={pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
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
}

export default function CategorySections({
  selectedChamber = "all",
  viewMode = "editorial",
}) {
  const { recordToolOpen, isFavorite, toggleFavorite } = useWorkspace();

  const browserDiagnostics = useMemo(() => {
    const hasCrypto =
      typeof window !== "undefined" &&
      Boolean(window.crypto && window.crypto.subtle);
    const hasCanvas = typeof document !== "undefined";
    const hasStorage = (() => {
      try {
        return typeof window !== "undefined" && Boolean(window.localStorage);
      } catch {
        return false;
      }
    })();
    return { hasCrypto, hasCanvas, hasStorage };
  }, []);

  const visibleCategories = useMemo(() => {
    if (selectedChamber === "all") return CATEGORIES;
    return CATEGORIES.filter((c) => c.id === selectedChamber);
  }, [selectedChamber]);

  return (
    <div className="cat-sections-stack">
      {visibleCategories.map((cat) => {
        const tools = getToolsByCategory(cat.id);
        const featured = tools.filter((t) => t.featured);
        const rest = tools.filter((t) => !t.featured);

        if (viewMode === "compact") {
          return (
            <section
              key={cat.id}
              id={`section-${cat.id}`}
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
                {tools.map((tool) => (
                  <CompactToolRow key={tool.slug} tool={tool} />
                ))}
              </div>
            </section>
          );
        }

        if (cat.id === "security") {
          return (
            <div key={cat.id} className="ghat-band-wrapper">
              <div className="ghat-edge" aria-hidden="true" />
              <section
                id={`section-${cat.id}`}
                data-cat={cat.id}
                className="cat-section cat-section-indigo"
                aria-labelledby={`heading-${cat.id}`}
              >
                <header className="cat-section-header">
                  <div className="cat-header-left">
                    <span className="arch-icon-frame is-inverse">
                      <CategoryIcon
                        categoryId={cat.id}
                        size={22}
                        strokeWidth={1.75}
                      />
                    </span>
                    <div>
                      <h2
                        id={`heading-${cat.id}`}
                        className="cat-section-title"
                      >
                        Local execution verified in this tab
                      </h2>
                      <p className="cat-section-sub">{cat.tagline}</p>
                    </div>
                  </div>
                  <Link
                    to={`/category/${cat.id}`}
                    className="btn btn-primary btn-sm"
                  >
                    Browse security tools
                  </Link>
                </header>

                <div className="privacy-pillars-grid">
                  <div className="privacy-pillar-item">
                    <div className="pillar-top-row">
                      <Shield size={20} strokeWidth={1.75} aria-hidden="true" />
                      <span className="pillar-live-tag">
                        <CheckCircle2
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {browserDiagnostics.hasCanvas
                          ? "Canvas active"
                          : "Active"}
                      </span>
                    </div>
                    <h3>Zero uploads</h3>
                    <p>
                      Files remain in browser memory through Web APIs and are
                      never sent to a remote server.
                    </p>
                  </div>

                  <div className="privacy-pillar-item">
                    <div className="pillar-top-row">
                      <UserX size={20} strokeWidth={1.75} aria-hidden="true" />
                      <span className="pillar-live-tag">
                        <CheckCircle2
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {browserDiagnostics.hasStorage
                          ? "Local storage"
                          : "Session only"}
                      </span>
                    </div>
                    <h3>No account</h3>
                    <p>
                      Nothing to sign up for. Pinned tools and recent activity
                      stay inside this browser.
                    </p>
                  </div>

                  <div className="privacy-pillar-item">
                    <div className="pillar-top-row">
                      <Cpu size={20} strokeWidth={1.75} aria-hidden="true" />
                      <span className="pillar-live-tag">
                        <CheckCircle2
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        {browserDiagnostics.hasCrypto
                          ? "WebCrypto ready"
                          : "Active"}
                      </span>
                    </div>
                    <h3>Browser crypto</h3>
                    <p>
                      Passwords, hashes, and UUIDs run directly on native
                      browser cryptography APIs.
                    </p>
                  </div>

                  <div className="privacy-pillar-item">
                    <div className="pillar-top-row">
                      <WifiOff
                        size={20}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="pillar-live-tag">
                        <CheckCircle2
                          size={13}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        In-browser
                      </span>
                    </div>
                    <h3>Runs in your browser</h3>
                    <p>
                      Tools process inputs directly in your browser tab rather
                      than shipping files to a remote backend.
                    </p>
                  </div>
                </div>

                <div className="compact-tools-list is-inverse">
                  {tools.map((tool) => (
                    <CompactToolRow key={tool.slug} tool={tool} />
                  ))}
                </div>
              </section>
            </div>
          );
        }

        if (cat.layout === "snap-swimlane") {
          return (
            <section
              key={cat.id}
              id={`section-${cat.id}`}
              data-cat={cat.id}
              className="cat-section"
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
                    <p className="cat-section-sub">{cat.tagline}</p>
                  </div>
                </div>
                <Link
                  to={`/category/${cat.id}`}
                  className="btn btn-outline btn-sm"
                >
                  All <span className="tabular">{cat.totalCount}</span>{" "}
                  {cat.name.toLowerCase()} tools
                </Link>
              </header>

              <div className="snap-swimlane" role="list">
                {tools.map((tool, idx) => {
                  const pinned = isFavorite(tool.slug);
                  return (
                    <article
                      key={tool.slug}
                      role="listitem"
                      className="swimlane-card"
                    >
                      <div className="swimlane-card-top">
                        <span className="sandhya-badge tabular">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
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
                      <h3 className="feat-card-title">
                        <Link
                          to={`/tool/${tool.slug}`}
                          onClick={() => recordToolOpen(tool.slug)}
                        >
                          {tool.name}
                        </Link>
                      </h3>
                      <p className="feat-card-desc">{tool.shortDesc}</p>
                      <Link
                        to={`/tool/${tool.slug}`}
                        className="btn btn-outline btn-sm"
                        style={{ alignSelf: "flex-start" }}
                        onClick={() => recordToolOpen(tool.slug)}
                      >
                        <span>Open tool</span>
                        <ArrowRight
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        }

        const isTintedBand = cat.layout === "tinted-band";
        const isAsymmetricBento =
          cat.layout === "bento" && featured.length === 3;
        const isSplitTwo =
          cat.layout === "split-workbench" ||
          cat.layout === "swatch-stage" ||
          cat.layout === "document-specimen";

        return (
          <section
            key={cat.id}
            id={`section-${cat.id}`}
            data-cat={cat.id}
            className={`cat-section ${isTintedBand ? "cat-section-tinted" : ""}`}
            aria-labelledby={`heading-${cat.id}`}
          >
            {isTintedBand && (
              <div className="jali-strip band-top-jali" aria-hidden="true" />
            )}

            <div
              className={`cat-section-body ${isTintedBand ? "cat-tinted-inner" : ""}`}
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
                    <p className="cat-section-sub">{cat.tagline}</p>
                  </div>
                </div>

                <Link
                  to={`/category/${cat.id}`}
                  className="btn btn-outline btn-sm"
                >
                  All <span className="tabular">{cat.totalCount}</span>{" "}
                  {cat.name.toLowerCase()} tools
                </Link>
              </header>

              {featured.length > 0 && (
                <div
                  className={`featured-grid ${
                    isAsymmetricBento
                      ? "featured-grid-bento"
                      : isSplitTwo
                        ? "featured-grid-two"
                        : "featured-grid-three"
                  }`}
                >
                  {featured.map((tool, idx) => (
                    <FeaturedToolCard
                      key={tool.slug}
                      tool={tool}
                      category={cat}
                      isSpotlight={isAsymmetricBento && idx === 0}
                    />
                  ))}
                </div>
              )}

              {rest.length > 0 && (
                <div className="compact-tools-list">
                  {rest.slice(0, 6).map((tool) => (
                    <CompactToolRow key={tool.slug} tool={tool} />
                  ))}
                  {rest.length > 6 && (
                    <div className="compact-tool-row">
                      <Link
                        to={`/category/${cat.id}`}
                        className="compact-tool-link"
                      >
                        <div className="compact-tool-head">
                          <span className="compact-tool-name">
                            +{rest.length - 6} more {cat.name.toLowerCase()}{" "}
                            tools
                          </span>
                        </div>
                        <p className="compact-tool-desc">
                          Open the full {cat.name.toLowerCase()} directory to
                          view all {tools.length} tools in this category.
                        </p>
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
