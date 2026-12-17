import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Search,
  Home,
  Clock,
  Star,
  Sun,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  LayoutGrid,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_MAP,
  TOOL_MAP,
  TOTAL_TOOLS_COUNT,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon, MirabiliaLogo } from "./CategoryIcon";
import CommandSearchModal from "./CommandSearchModal";
import BrowseDrawer from "./BrowseDrawer";
import UndoToast from "./UndoToast";
import "./AppShell.css";

export default function AppShell({ children }) {
  const {
    theme,
    toggleTheme,
    favorites,
    recentTools,
    sidebarCollapsed,
    setSidebarCollapsed,
    commandOpen,
    setCommandOpen,
    browseOpen,
    setBrowseOpen,
  } = useWorkspace();

  const overlayActive = commandOpen || browseOpen;
  const location = useLocation();
  const isHome = location.pathname === "/";

  const getBreadcrumbTitle = () => {
    if (isHome) return "Overview";
    if (location.pathname === "/recent") return "Recent activity";
    if (location.pathname === "/favorites") return "Pinned tools";
    if (location.pathname.startsWith("/category/")) {
      const catId = location.pathname.replace("/category/", "");
      return CATEGORY_MAP[catId]?.title || "Category";
    }
    if (location.pathname.startsWith("/tool/")) {
      const slug = location.pathname.replace("/tool/", "");
      return TOOL_MAP[slug]?.name || "Tool workbench";
    }
    return "Workspace";
  };

  return (
    <div className="shell">
      {/* Global SVG duotone filter (Sandhya Section 4.1) */}
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <filter id="duotone-sandhya" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0.33 0.59 0.11 0 0  0.33 0.59 0.11 0 0  0.33 0.59 0.11 0 0  0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.118 0.988" />
              <feFuncG type="table" tableValues="0.141 0.914" />
              <feFuncB type="table" tableValues="0.314 0.812" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <a href="#main-content" className="sr-only skip-link">
        Skip to content
      </a>

      {/* Mobile & Tablet Sticky Top Header */}
      <header className="mobile-header" inert={overlayActive ? "" : undefined}>
        <div className="mobile-header-bar">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link to="/" className="brand-link" aria-label="Mirabilia home">
              <MirabiliaLogo size={30} />
              <span className="brand-word-stack">
                <span className="brand-wordmark">Mirabilia</span>
                <span className="brand-sub-tag">Local utility studio</span>
              </span>
            </Link>
          </div>

          <div className="mobile-header-actions">
            <button
              type="button"
              className="icon-square-btn"
              onClick={() => setCommandOpen(true)}
              aria-label="Search tools"
            >
              <Search size={20} strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-square-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
            >
              {theme === "light" ? (
                <Moon size={20} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Sun size={20} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav className="mobile-cat-strip" aria-label="Tool categories">
          {CATEGORIES.map((cat) => {
            const active = location.pathname === `/category/${cat.id}`;
            return (
              <Link
                key={cat.id}
                to={`/category/${cat.id}`}
                data-cat={cat.id}
                className={`mobile-cat-pill ${active ? "is-active" : ""}`}
              >
                <span className="mobile-cat-swatch" aria-hidden="true" />
                <span>{cat.name}</span>
                <span className="mobile-cat-count tabular">
                  {cat.totalCount}
                </span>
              </Link>
            );
          })}
        </nav>

        {isHome && <div className="jali-strip" aria-hidden="true" />}
      </header>

      {/* Desktop Collapsible Sidebar Rail */}
      <aside
        className={`desktop-rail ${sidebarCollapsed ? "is-collapsed" : ""}`}
        aria-label="Workspace navigation"
        inert={overlayActive ? "" : undefined}
      >
        <div className="rail-top">
          {!sidebarCollapsed && (
            <Link to="/" className="brand-link" aria-label="Mirabilia home">
              <MirabiliaLogo size={30} />
              <span className="brand-word-stack">
                <span className="brand-wordmark">Mirabilia</span>
                <span className="brand-sub-tag">Local studio</span>
              </span>
            </Link>
          )}
          <button
            type="button"
            className="rail-collapse-btn"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={
              sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
            }
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen size={18} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={18} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="rail-search-wrap">
          <button
            type="button"
            className="rail-search-btn"
            onClick={() => setCommandOpen(true)}
            aria-label="Search tools (Command K)"
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Search size={16} strokeWidth={1.75} aria-hidden="true" />
              {!sidebarCollapsed && <span>Find a tool</span>}
            </span>
            {!sidebarCollapsed && (
              <span className="rail-kbd-pair" aria-hidden="true">
                <kbd className="kbd">⌘</kbd>
                <kbd className="kbd">K</kbd>
              </span>
            )}
          </button>
        </div>

        <div className="rail-scroll">
          <nav className="rail-group" aria-label="Workspace views">
            {!sidebarCollapsed && (
              <span className="rail-group-label">Workspace</span>
            )}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rail-nav-link ${isActive ? "is-active" : ""}`
              }
              title="Overview"
            >
              <span className="rail-nav-left">
                <Home size={18} strokeWidth={1.75} aria-hidden="true" />
                {!sidebarCollapsed && (
                  <span className="rail-nav-text">Overview</span>
                )}
              </span>
            </NavLink>

            <NavLink
              to="/recent"
              className={({ isActive }) =>
                `rail-nav-link ${isActive ? "is-active" : ""}`
              }
              title="Recent activity"
            >
              <span className="rail-nav-left">
                <Clock size={18} strokeWidth={1.75} aria-hidden="true" />
                {!sidebarCollapsed && (
                  <span className="rail-nav-text">Recent</span>
                )}
              </span>
              {!sidebarCollapsed && recentTools.length > 0 && (
                <span className="rail-count tabular">{recentTools.length}</span>
              )}
            </NavLink>

            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `rail-nav-link ${isActive ? "is-active" : ""}`
              }
              title="Pinned tools"
            >
              <span className="rail-nav-left">
                <Star size={18} strokeWidth={1.75} aria-hidden="true" />
                {!sidebarCollapsed && (
                  <span className="rail-nav-text">Pinned</span>
                )}
              </span>
              {!sidebarCollapsed && favorites.length > 0 && (
                <span className="rail-count tabular">{favorites.length}</span>
              )}
            </NavLink>
          </nav>

          <nav className="rail-group" aria-label="Tool categories">
            {!sidebarCollapsed && (
              <span className="rail-group-label">
                <span>Categories</span>
                <span className="tabular">{TOTAL_TOOLS_COUNT}</span>
              </span>
            )}
            {CATEGORIES.map((cat) => (
              <NavLink
                key={cat.id}
                to={`/category/${cat.id}`}
                data-cat={cat.id}
                className={({ isActive }) =>
                  `rail-nav-link ${isActive ? "is-active" : ""}`
                }
                title={`${cat.name} (${cat.totalCount})`}
              >
                <span className="rail-nav-left">
                  <span className="cat-badge rail-cat-badge">
                    <CategoryIcon
                      categoryId={cat.id}
                      size={14}
                      strokeWidth={1.75}
                    />
                  </span>
                  {!sidebarCollapsed && (
                    <span className="rail-nav-text">{cat.name}</span>
                  )}
                </span>
                {!sidebarCollapsed && (
                  <span className="rail-count tabular">{cat.totalCount}</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="rail-footer">
          <div className="rail-footer-row">
            {!sidebarCollapsed && (
              <span className="local-pill">
                <span className="local-dot" aria-hidden="true" />0 KB uploaded
              </span>
            )}
            <button
              type="button"
              className="rail-collapse-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to Night ghat dark theme"
                  : "Switch to light theme"
              }
              title={theme === "light" ? "Night ghat (dark)" : "Paper (light)"}
            >
              {theme === "light" ? (
                <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="shell-body" inert={overlayActive ? "" : undefined}>
        <header className="desktop-topbar">
          <nav className="topbar-crumb" aria-label="Breadcrumb">
            <Link to="/" className="topbar-crumb-link">
              Mirabilia
            </Link>
            <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
            <span className="topbar-crumb-current">{getBreadcrumbTitle()}</span>
          </nav>

          <div className="topbar-right">
            <button
              type="button"
              className="topbar-search-trigger"
              onClick={() => setCommandOpen(true)}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Search size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Jump to any tool</span>
              </span>
              <span className="rail-kbd-pair" aria-hidden="true">
                <kbd className="kbd">⌘</kbd>
                <kbd className="kbd">K</kbd>
              </span>
            </button>

            <span className="local-pill">
              <ShieldCheck size={14} strokeWidth={1.75} aria-hidden="true" />
              Local only
            </span>
          </div>
        </header>

        {isHome && (
          <div className="jali-strip desktop-home-jali" aria-hidden="true" />
        )}

        <main id="main-content" className="shell-main" tabIndex={-1}>
          {children}
        </main>
      </div>

      {/* Mobile 5-Slot Bottom Bar */}
      <nav
        className="mobile-bottom-nav"
        aria-label="Primary mobile navigation"
        inert={overlayActive ? "" : undefined}
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `bottom-nav-slot ${isActive ? "is-active" : ""}`
          }
        >
          <Home size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>Overview</span>
        </NavLink>

        <button
          type="button"
          className="bottom-nav-slot"
          onClick={() => setBrowseOpen(true)}
        >
          <LayoutGrid size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>Categories</span>
        </button>

        <button
          type="button"
          className="bottom-nav-slot"
          onClick={() => setCommandOpen(true)}
        >
          <Search size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>Search</span>
        </button>

        <NavLink
          to="/recent"
          className={({ isActive }) =>
            `bottom-nav-slot ${isActive ? "is-active" : ""}`
          }
        >
          <Clock size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>Recent</span>
          {recentTools.length > 0 && (
            <span className="bottom-nav-badge tabular">
              {recentTools.length}
            </span>
          )}
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `bottom-nav-slot ${isActive ? "is-active" : ""}`
          }
        >
          <Star size={20} strokeWidth={1.75} aria-hidden="true" />
          <span>Pinned</span>
          {favorites.length > 0 && (
            <span className="bottom-nav-badge tabular">{favorites.length}</span>
          )}
        </NavLink>
      </nav>

      <BrowseDrawer />
      <CommandSearchModal />
      <UndoToast />
    </div>
  );
}
