import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Star, CornerDownLeft, X } from "lucide-react";
import {
  CATEGORIES,
  TOOLS,
  MOST_USED_TOOLS,
  CATEGORY_MAP,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "./CategoryIcon";
import "./CommandSearchModal.css";

export default function CommandSearchModal() {
  const {
    commandOpen,
    setCommandOpen,
    isFavorite,
    toggleFavorite,
    recordToolOpen,
  } = useWorkspace();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (commandOpen) {
      setActiveIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    }
  }, [commandOpen]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    let pool =
      selectedCategory === "all"
        ? TOOLS
        : TOOLS.filter((t) => t.category === selectedCategory);

    if (!q) {
      return selectedCategory === "all" ? MOST_USED_TOOLS.slice(0, 12) : pool;
    }

    return pool
      .map((tool) => {
        const nameLower = tool.name.toLowerCase();
        const descLower = tool.shortDesc.toLowerCase();
        const catLower = tool.category.toLowerCase();
        const tagsStr = (tool.tags || []).join(" ").toLowerCase();

        let score = 0;
        if (nameLower === q) score += 100;
        else if (nameLower.startsWith(q)) score += 60;
        else if (nameLower.includes(q)) score += 40;
        if (tagsStr.includes(q)) score += 25;
        if (catLower.includes(q)) score += 20;
        if (descLower.includes(q)) score += 12;

        return { tool, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.tool);
  }, [query, selectedCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, selectedCategory]);

  if (!commandOpen) return null;

  const launchTool = (tool) => {
    recordToolOpen(tool.slug);
    setCommandOpen(false);
    setQuery("");
    navigate(`/tool/${tool.slug}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filteredTools.length > 0 ? (prev + 1) % filteredTools.length : 0,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filteredTools.length > 0
          ? (prev - 1 + filteredTools.length) % filteredTools.length
          : 0,
      );
    } else if (e.key === "Enter" && filteredTools[activeIndex]) {
      e.preventDefault();
      launchTool(filteredTools[activeIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setCommandOpen(false);
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setCommandOpen(false);
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search browser-local tools"
        onKeyDown={handleKeyDown}
      >
        <div className="cmd-input-row">
          <Search size={18} className="cmd-input-icon" aria-hidden="true" />
          <label htmlFor="mirabilia-cmd-input" className="sr-only">
            Search tools by name, category, or file extension
          </label>
          <input
            id="mirabilia-cmd-input"
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search 540+ tools, file types (.pdf, .json, .webp), or actions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />
          {query && (
            <button
              type="button"
              className="cmd-clear-btn"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              Clear
            </button>
          )}
          <button
            type="button"
            className="cmd-close-btn"
            onClick={() => setCommandOpen(false)}
            aria-label="Close search"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div
          className="cmd-filter-strip"
          role="group"
          aria-label="Filter by category"
        >
          <button
            type="button"
            className="cmd-cat-chip"
            aria-pressed={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
          >
            All categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              data-cat={cat.id}
              className="cmd-cat-chip"
              aria-pressed={selectedCategory === cat.id}
              onClick={() =>
                setSelectedCategory((prev) =>
                  prev === cat.id ? "all" : cat.id,
                )
              }
            >
              <span className="cmd-cat-dot" aria-hidden="true" />
              {cat.name}
            </button>
          ))}
        </div>

        <div className="cmd-results" role="listbox" aria-label="Matching tools">
          <div className="cmd-section-label">
            <span>
              {query.trim()
                ? `Matches (${filteredTools.length})`
                : selectedCategory === "all"
                  ? "Most reached for"
                  : `${CATEGORY_MAP[selectedCategory]?.title} (${filteredTools.length})`}
            </span>
            <span>Runs locally</span>
          </div>

          {filteredTools.length === 0 ? (
            <div className="cmd-empty">
              <p className="cmd-empty-title">No matching tools for "{query}"</p>
              <p className="cmd-empty-sub">
                Try searching by format like PDF, CSV, JSON, SVG, EXIF, or UUID.
              </p>
            </div>
          ) : (
            filteredTools.map((tool, idx) => {
              const pinned = isFavorite(tool.slug);
              const cat = CATEGORY_MAP[tool.category];
              return (
                <div
                  key={tool.slug}
                  data-cat={tool.category}
                  className={`cmd-item ${idx === activeIndex ? "is-selected" : ""}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <button
                    type="button"
                    className="cmd-item-main"
                    onClick={() => launchTool(tool)}
                  >
                    <span className="cat-badge cmd-item-badge">
                      <CategoryIcon categoryId={tool.category} size={16} />
                    </span>
                    <span className="cmd-item-copy">
                      <span className="cmd-item-title-row">
                        <span className="cmd-item-name">{tool.name}</span>
                        <span className="cmd-item-cat-pill">{cat?.name}</span>
                      </span>
                      <span className="cmd-item-desc">{tool.shortDesc}</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="cmd-star-btn"
                    aria-pressed={pinned}
                    aria-label={
                      pinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`
                    }
                    onClick={() => toggleFavorite(tool.slug, tool.name)}
                  >
                    <Star
                      size={16}
                      fill={pinned ? "currentColor" : "none"}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="cmd-footer">
          <div className="cmd-footer-hints">
            <span>
              <kbd className="kbd">↑</kbd>
              <kbd className="kbd">↓</kbd> Navigate
            </span>
            <span>
              <kbd className="kbd">
                <CornerDownLeft size={10} />
              </kbd>{" "}
              Open tool
            </span>
            <span>
              <kbd className="kbd">Esc</kbd> Close
            </span>
          </div>
          <span>0 bytes leave this browser</span>
        </div>
      </div>
    </div>
  );
}
