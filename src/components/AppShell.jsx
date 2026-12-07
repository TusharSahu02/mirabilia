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
} from "lucide-react";
import { CATEGORIES, CATEGORY_MAP, TOOL_MAP, TOTAL_TOOLS_COUNT } from "../data/toolsCatalog";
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

  const getBreadcrumbTitle = () => {
    if (location.pathname === "/") return "Instrumentarium";
    if (location.pathname === "/recent") return "Recent activity";
    if (location.pathname === "/favorites") return "Pinned tray";
    if (location.pathname.startsWith("/category/")) {
      const catId = location.pathname.replace("/category/", "");
      return CATEGORY_MAP[catId]?.title || "Chamber";
    }
    if (location.pathname.startsWith("/tool/")) {
      const slug = location.pathname.replace("/tool/", "");
      return TOOL_MAP[slug]?.name || "Instrument Workbench";
    }
    return "Workspace";
  };

  return (
    <div className="shell">
      <a href="#main-content" className="sr-only skip-link">
        Skip to content
      </a>

      {/* Mobile & Tablet Sticky Top Header */}
      <header className="mobile-header" inert={overlayActive ? "" : undefined}>
        <div className="mobile-header-bar">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Link to="/" className="brand-link" aria-label="Mirabilia Home">
              <MirabiliaLogo size={28} />
              <span className="brand-word-stack">
                <span>Mirabilia</span>
                <span className="brand-sub-tag">Local Lab</span>
              </span>
            </Link>
            <span className="local-pill" title="Zero bytes leave this browser">
              <span className="local-dot" aria-hidden="true" />
              0 KB sent
            </span>
          </div>

          <div className="mobile-header-actions">
            <button
              type="button"
              className="icon-square-btn press"
              onClick={() => setCommandOpen(true)}
              aria-label="Search instruments"
            >
              <Search size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-square-btn press"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? "Switch to dark theme" : "Switch to light theme"
              }
            >
              {theme === "light" ? (
                <Moon size={18} aria-hidden="true" />
              ) : (
                <Sun size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <nav className="mobile-cat-strip" aria-label="Chambers">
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
                <span className="mobile-cat-count tabular">{cat.totalCount}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Desktop Collapsible Sidebar Rail */}
      <aside
        className={`desktop-rail ${sidebarCollapsed ? "is-collapsed" : ""}`}
        aria-label="Workspace navigation"
        inert={overlayActive ? "" : undefined}
      >
        <div className="rail-top">
          {!sidebarCollapsed && (
            <Link to="/" className="brand-link" aria-label="Mirabilia Home">
              <MirabiliaLogo size={28} />
              <span className="brand-word-stack">
                <span>Mirabilia</span>
                <span className="brand-sub-tag">Instrumentarium</span>
              </span>
            </Link>
          )}
          <button
            type="button"
            className="rail-collapse-btn press"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen size={16} aria-hidden="true" />
            ) : (
              <PanelLeftClose size={16} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="rail-search-wrap">
          <button
            type="button"
            className="rail-search-btn press"
            onClick={() => setCommandOpen(true)}
            aria-label="Search instruments (Command K)"
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <Search size={15} aria-hidden="true" />
              {!sidebarCollapsed && <span>Find instrument</span>}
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
          <nav className="rail-group" aria-label="Bench views">
            {!sidebarCollapsed && <span className="rail-group-label">Bench</span>}
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `rail-nav-link ${isActive ? "is-active" : ""}`
              }
              title="Instrumentarium"
            >
              <span className="rail-nav-left">
                <Home size={16} aria-hidden="true" />
                {!sidebarCollapsed && <span className="rail-nav-text">Overview</span>}
              </span>
            </NavLink>

            <NavLink
              to="/recent"
              className={({ isActive }) =>
                `rail-nav-link ${isActive ? "is-active" : ""}`
              }
              title="Recent"
            >
              <span className="rail-nav-left">
                <Clock size={16} aria-hidden="true" />
                {!sidebarCollapsed && <span className="rail-nav-text">Recent</span>}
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
              title="Pinned"
            >
              <span className="rail-nav-left">
                <Star size={16} aria-hidden="true" />
                {!sidebarCollapsed && <span className="rail-nav-text">Pinned</span>}
              </span>
              {!sidebarCollapsed && favorites.length > 0 && (
                <span className="rail-count tabular">{favorites.length}</span>
              )}
            </NavLink>
          </nav>

          <nav className="rail-group" aria-label="Tool chambers">
            {!sidebarCollapsed && (
              <span className="rail-group-label">
                <span>Chambers</span>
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
                    <CategoryIcon categoryId={cat.id} size={13} />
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
                <span className="local-dot" aria-hidden="true" />
                RAM-Only · 0 Uploads
              </span>
            )}
            <button
              type="button"
              className="rail-collapse-btn press"
              onClick={toggleTheme}
              aria-label={
                theme === "light" ? "Switch to dark theme" : "Switch to light theme"
              }
              title={theme === "light" ? "Dark theme" : "Light theme"}
            >
              {theme === "light" ? (
                <Moon size={15} aria-hidden="true" />
              ) : (
                <Sun size={15} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="shell-body" inert={overlayActive ? "" : undefined}>
        <header className="desktop-topbar">
          <div className="topbar-crumb">
            <Link to="/" style={{ opacity: 0.72 }}>
              Mirabilia
            </Link>
            <span aria-hidden="true">/</span>
            <span style={{ color: "var(--ink)", fontWeight: 800 }}>
              {getBreadcrumbTitle()}
            </span>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="topbar-search-trigger press"
              onClick={() => setCommandOpen(true)}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <Search size={14} aria-hidden="true" />
                <span>Jump to any instrument...</span>
              </span>
              <span className="rail-kbd-pair">
                <kbd className="kbd">⌘</kbd>
                <kbd className="kbd">K</kbd>
              </span>
            </button>

            <span className="local-pill">
              <ShieldCheck size={12} aria-hidden="true" />
              0 KB transmitted
            </span>
          </div>
        </header>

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
          <Home size={18} aria-hidden="true" />
          <span>Overview</span>
        </NavLink>

        <button
          type="button"
          className="bottom-nav-slot"
          onClick={() => setBrowseOpen(true)}
        >
          <LayoutGrid size={18} aria-hidden="true" />
          <span>Chambers</span>
        </button>

        <button
          type="button"
          className="bottom-nav-slot"
          onClick={() => setCommandOpen(true)}
        >
          <Search size={18} aria-hidden="true" />
          <span>Search</span>
        </button>

        <NavLink
          to="/recent"
          className={({ isActive }) =>
            `bottom-nav-slot ${isActive ? "is-active" : ""}`
          }
        >
          <Clock size={18} aria-hidden="true" />
          <span>Recent</span>
          {recentTools.length > 0 && (
            <span className="bottom-nav-badge tabular">{recentTools.length}</span>
          )}
        </NavLink>

        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `bottom-nav-slot ${isActive ? "is-active" : ""}`
          }
        >
          <Star size={18} aria-hidden="true" />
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
