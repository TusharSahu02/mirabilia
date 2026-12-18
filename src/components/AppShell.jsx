import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Search,
  Home,
  Clock,
  Star,
  PanelLeftClose,
  PanelLeftOpen,
  LayoutGrid,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  Info,
  Menu,
  X,
  Coffee,
} from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_MAP,
  TOOL_MAP,
  TOTAL_TOOLS_COUNT,
  getToolsByCategory,
} from "../data/toolsCatalog";
import { useWorkspace } from "../hooks/useMirabiliaWorkspace";
import { CategoryIcon, MirabiliaLogo } from "./CategoryIcon";
import CommandSearchModal from "./CommandSearchModal";
import BrowseDrawer from "./BrowseDrawer";
import UndoToast from "./UndoToast";
import "./AppShell.css";

export default function AppShell({ children }) {
  const {
    favorites,
    recentTools,
    sidebarCollapsed,
    setSidebarCollapsed,
    commandOpen,
    setCommandOpen,
    browseOpen,
    setBrowseOpen,
  } = useWorkspace();

  const [openGroups, setOpenGroups] = useState({
    workspace: true,
    categories: true,
  });
  const [expandedCategories, setExpandedCategories] = useState({});
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  useEffect(() => {
    if (!siteMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSiteMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [siteMenuOpen]);

  const overlayActive = commandOpen || browseOpen || siteMenuOpen;
  const location = useLocation();
  const isHome = location.pathname === "/";
  const showWorkspaceItems = sidebarCollapsed || openGroups.workspace;
  const showCategoryItems = sidebarCollapsed || openGroups.categories;

  const getBreadcrumbTitle = () => {
    if (isHome) return "Home";
    if (location.pathname === "/tools") return "All tools";
    if (location.pathname === "/about") return "About";
    if (location.pathname === "/blog") return "Blog";
    if (location.pathname === "/contact") return "Contact";
    if (location.pathname === "/privacy") return "Privacy";
    if (location.pathname === "/settings") return "Settings";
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
              <span className="brand-wordmark">Mirabilia</span>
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
              <span className="brand-wordmark">Mirabilia</span>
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
              <span className="rail-group-label">
                <span>Workspace</span>
                <button
                  type="button"
                  className="rail-group-toggle"
                  onClick={() => toggleGroup("workspace")}
                  aria-expanded={openGroups.workspace}
                  aria-controls="workspace-nav-items"
                  aria-label={
                    openGroups.workspace
                      ? "Collapse workspace items"
                      : "Expand workspace items"
                  }
                >
                  <ChevronDown
                    size={14}
                    className={openGroups.workspace ? "is-open" : ""}
                    aria-hidden="true"
                  />
                </button>
              </span>
            )}
            {showWorkspaceItems && (
              <div id="workspace-nav-items" className="rail-group-items">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `rail-nav-link ${isActive ? "is-active" : ""}`
                  }
                  title="Home"
                >
                  <span className="rail-nav-left">
                    <Home size={18} strokeWidth={1.75} aria-hidden="true" />
                    {!sidebarCollapsed && (
                      <span className="rail-nav-text">Home</span>
                    )}
                  </span>
                </NavLink>

                <NavLink
                  to="/tools"
                  className={({ isActive }) =>
                    `rail-nav-link ${isActive ? "is-active" : ""}`
                  }
                  title="All tools"
                >
                  <span className="rail-nav-left">
                    <LayoutGrid
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {!sidebarCollapsed && (
                      <span className="rail-nav-text">All tools</span>
                    )}
                  </span>
                  {!sidebarCollapsed && (
                    <span className="rail-count tabular">
                      {TOTAL_TOOLS_COUNT}
                    </span>
                  )}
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
                    <span className="rail-count tabular">
                      {recentTools.length}
                    </span>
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
                    <span className="rail-count tabular">
                      {favorites.length}
                    </span>
                  )}
                </NavLink>

                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `rail-nav-link ${isActive ? "is-active" : ""}`
                  }
                  title="About"
                >
                  <span className="rail-nav-left">
                    <Info size={18} strokeWidth={1.75} aria-hidden="true" />
                    {!sidebarCollapsed && (
                      <span className="rail-nav-text">About</span>
                    )}
                  </span>
                </NavLink>
              </div>
            )}
          </nav>

          <nav className="rail-group" aria-label="Tool categories">
            {!sidebarCollapsed && (
              <span className="rail-group-label">
                <span>Categories</span>
                <span className="rail-group-head-right">
                  <span className="tabular">{TOTAL_TOOLS_COUNT}</span>
                  <button
                    type="button"
                    className="rail-group-toggle"
                    onClick={() => toggleGroup("categories")}
                    aria-expanded={openGroups.categories}
                    aria-controls="category-nav-items"
                    aria-label={
                      openGroups.categories
                        ? "Collapse category items"
                        : "Expand category items"
                    }
                  >
                    <ChevronDown
                      size={14}
                      className={openGroups.categories ? "is-open" : ""}
                      aria-hidden="true"
                    />
                  </button>
                </span>
              </span>
            )}
            {showCategoryItems && (
              <div id="category-nav-items" className="rail-group-items">
                {CATEGORIES.map((cat) => {
                  const tools = getToolsByCategory(cat.id);
                  const isOpen = Boolean(expandedCategories[cat.id]);

                  return (
                    <div key={cat.id} className="rail-cat-block">
                      <div className="rail-cat-row">
                        <NavLink
                          to={`/category/${cat.id}`}
                          data-cat={cat.id}
                          className={({ isActive }) =>
                            `rail-nav-link rail-cat-link ${isActive ? "is-active" : ""}`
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
                            <span className="rail-count tabular">
                              {cat.totalCount}
                            </span>
                          )}
                        </NavLink>
                        {!sidebarCollapsed && (
                          <button
                            type="button"
                            className="rail-cat-toggle"
                            onClick={() => toggleCategory(cat.id)}
                            aria-expanded={isOpen}
                            aria-controls={`rail-cat-tools-${cat.id}`}
                            aria-label={`${isOpen ? "Collapse" : "Expand"} ${cat.name}`}
                          >
                            <ChevronDown
                              size={14}
                              className={isOpen ? "is-open" : ""}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      {!sidebarCollapsed && isOpen && (
                        <div
                          id={`rail-cat-tools-${cat.id}`}
                          className="rail-cat-tools"
                        >
                          {tools.slice(0, 3).map((tool) => (
                            <NavLink
                              key={tool.slug}
                              to={`/tool/${tool.slug}`}
                              className={({ isActive }) =>
                                `rail-sub-link ${isActive ? "is-active" : ""}`
                              }
                              title={tool.name}
                            >
                              <span
                                className="rail-sub-dot"
                                aria-hidden="true"
                              />
                              <span className="rail-sub-text">{tool.name}</span>
                            </NavLink>
                          ))}
                          <NavLink
                            to={`/category/${cat.id}`}
                            className="rail-cat-all"
                          >
                            See all{" "}
                            <span className="tabular">{cat.totalCount}</span>
                            <ChevronRight size={12} aria-hidden="true" />
                          </NavLink>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </nav>
        </div>

        <div className="rail-footer">
          {!sidebarCollapsed ? (
            <a
              className="rail-coffee-btn"
              href="https://buymeacoffee.com/"
              target="_blank"
              rel="noreferrer"
            >
              <Coffee size={15} aria-hidden="true" />
              Buy me a coffee
            </a>
          ) : (
            <a
              className="rail-coffee-btn rail-coffee-collapsed"
              href="https://buymeacoffee.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Buy me a coffee"
              title="Buy me a coffee"
            >
              <Coffee size={15} aria-hidden="true" />
            </a>
          )}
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
          <span>Home</span>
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

      <button
        type="button"
        className="site-menu-fab press"
        onClick={() => setSiteMenuOpen(true)}
        aria-label="Open site menu"
        aria-haspopup="dialog"
        aria-expanded={siteMenuOpen}
        title="Open site menu"
      >
        <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>

      {siteMenuOpen && (
        <div
          className="site-drawer-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSiteMenuOpen(false);
          }}
        >
          <div
            className="site-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="site-drawer-header">
              <div>
                <span className="label">Mirabilia</span>
                <h2 className="site-drawer-title">Site menu</h2>
              </div>
              <button
                type="button"
                className="icon-square-btn"
                onClick={() => setSiteMenuOpen(false)}
                aria-label="Close site menu"
              >
                <X size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <nav className="site-drawer-links" aria-label="Site links">
              {[
                { to: "/about", label: "About" },
                { to: "/blog", label: "Blog" },
                { to: "/contact", label: "Contact" },
                { to: "/privacy", label: "Privacy" },
                { to: "/settings", label: "Settings" },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `site-drawer-link ${isActive ? "is-active" : ""}`
                  }
                  onClick={() => setSiteMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}

      <BrowseDrawer />
      <CommandSearchModal />
      <UndoToast />
    </div>
  );
}
