import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import {
  WorkspaceContext,
  useWorkspaceState,
} from "./hooks/useMirabiliaWorkspace";
import AppShell from "./components/AppShell";
import ErrorBoundary from "./components/ErrorBoundary";
import SplashScreen from "./components/SplashScreen";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ToolWorkbenchPage from "./pages/ToolWorkbenchPage";
import WorkspaceListsPage from "./pages/WorkspaceListsPage";
import NotFoundPage from "./pages/NotFoundPage";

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
    <ErrorBoundary>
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
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppShell>
      </WorkspaceContext.Provider>
    </ErrorBoundary>
  );
}

export default App;
