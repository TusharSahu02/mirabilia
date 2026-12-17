import { useEffect } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import {
  WorkspaceContext,
  useWorkspaceState,
} from "./hooks/useMirabiliaWorkspace";
import AppShell from "./components/AppShell";
import SplashScreen from "./components/SplashScreen";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ToolWorkbenchPage from "./pages/ToolWorkbenchPage";
import WorkspaceListsPage from "./pages/WorkspaceListsPage";

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function App() {
  const workspace = useWorkspaceState();

  return (
    <WorkspaceContext.Provider value={workspace}>
      <SplashScreen />
      <ScrollManager />
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:categoryId" element={<CategoryPage />} />
          <Route path="/tool/:slug" element={<ToolWorkbenchPage />} />
          <Route
            path="/recent"
            element={<WorkspaceListsPage mode="recent" />}
          />
          <Route
            path="/favorites"
            element={<WorkspaceListsPage mode="favorites" />}
          />
          <Route
            path="*"
            element={
              <div className="section-block">
                <span className="label">404</span>
                <h1 className="hero-title">Page not found</h1>
                <p className="hero-lead">
                  That route does not exist in this local workspace.
                </p>
                <Link
                  to="/"
                  className="btn btn-primary press"
                  style={{ width: "fit-content" }}
                >
                  Back to dashboard
                </Link>
              </div>
            }
          />
        </Routes>
      </AppShell>
    </WorkspaceContext.Provider>
  );
}

export default App;
