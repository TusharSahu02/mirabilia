import { Link } from "react-router-dom";
import { X, ArrowUpRight } from "lucide-react";
import { CATEGORIES, TOTAL_TOOLS_COUNT } from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon } from "./CategoryIcon";

export default function BrowseDrawer() {
  const { browseOpen, setBrowseOpen } = useWorkspace();

  if (!browseOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setBrowseOpen(false);
      }}
    >
      <div
        className="browse-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Browse all Mirabilia chambers"
      >
        <div className="browse-drawer-header">
          <div>
            <span className="label">Chamber Index</span>
            <h2 className="browse-drawer-title">
              Browse <span className="tabular">{TOTAL_TOOLS_COUNT}</span> tools
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setBrowseOpen(false)}
            aria-label="Close categories drawer"
          >
            <X size={16} aria-hidden="true" />
            Close
          </button>
        </div>

        <div className="browse-drawer-grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              data-cat={cat.id}
              className="browse-drawer-card press"
              onClick={() => setBrowseOpen(false)}
            >
              <div className="browse-drawer-card-top">
                <span className="cat-badge browse-drawer-badge">
                  <CategoryIcon categoryId={cat.id} size={16} />
                </span>
                <span className="browse-drawer-index tabular">{cat.index}</span>
              </div>
              <div className="browse-drawer-name">{cat.name}</div>
              <div className="browse-drawer-meta">
                <span className="tabular">{cat.totalCount} tools</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
