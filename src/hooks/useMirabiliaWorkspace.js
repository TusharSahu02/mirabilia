import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
} from "react";

const STORAGE_KEYS = {
  THEME: "mirabilia-theme",
  FAVORITES: "mirabilia-favorites",
  RECENT: "mirabilia-recent",
  SIDEBAR: "mirabilia-sidebar-collapsed",
  VIEW_MODE: "mirabilia-view-mode",
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const WorkspaceContext = createContext(null);

export function useWorkspaceState() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } catch {
      return "light";
    }
  });

  const [favorites, setFavorites] = useState(() =>
    readJson(STORAGE_KEYS.FAVORITES, []),
  );
  const [recentTools, setRecentTools] = useState(() =>
    readJson(STORAGE_KEYS.RECENT, []),
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() =>
    readJson(STORAGE_KEYS.SIDEBAR, false),
  );
  const [viewMode, setViewMode] = useState(() =>
    readJson(STORAGE_KEYS.VIEW_MODE, "editorial"),
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [droppedPayload, setDroppedPayload] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // Ignore storage quota issues
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    } catch {
      // Ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recentTools));
    } catch {
      // Ignore
    }
  }, [recentTools]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SIDEBAR,
        JSON.stringify(sidebarCollapsed),
      );
    } catch {
      // Ignore
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.VIEW_MODE, JSON.stringify(viewMode));
    } catch {
      // Ignore
    }
  }, [viewMode]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (
        e.key === "/" &&
        !commandOpen &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(
          document.activeElement?.tagName,
        )
      ) {
        e.preventDefault();
        setCommandOpen(true);
      } else if (e.key === "Escape") {
        if (commandOpen) setCommandOpen(false);
        if (browseOpen) setBrowseOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, browseOpen]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const toggleFavorite = useCallback((slug, toolName) => {
    setFavorites((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [slug, ...prev];
      setToast({
        message: exists
          ? `Unpinned ${toolName || slug} from Mirabilia tray`
          : `Pinned ${toolName || slug} to your local tray`,
        undoLabel: "Undo",
        onUndo: () => setFavorites(prev),
      });
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (slug) => favorites.includes(slug),
    [favorites],
  );

  const recordToolOpen = useCallback((slug, fileName = null) => {
    setRecentTools((prev) => {
      const filtered = prev.filter((entry) => entry.slug !== slug);
      return [{ slug, fileName, openedAt: Date.now() }, ...filtered].slice(
        0,
        12,
      );
    });
  }, []);

  const clearRecent = useCallback(() => {
    setRecentTools((prev) => {
      if (prev.length === 0) return prev;
      setToast({
        message: `Cleared ${prev.length} recent ${prev.length === 1 ? "instrument" : "instruments"}`,
        undoLabel: "Undo",
        onUndo: () => setRecentTools(prev),
      });
      return [];
    });
  }, []);

  return {
    theme,
    toggleTheme,
    favorites,
    toggleFavorite,
    isFavorite,
    recentTools,
    recordToolOpen,
    clearRecent,
    sidebarCollapsed,
    setSidebarCollapsed,
    viewMode,
    setViewMode,
    commandOpen,
    setCommandOpen,
    browseOpen,
    setBrowseOpen,
    toast,
    setToast,
    droppedPayload,
    setDroppedPayload,
  };
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error(
      "useWorkspace must be used inside WorkspaceContext.Provider",
    );
  }
  return ctx;
}
