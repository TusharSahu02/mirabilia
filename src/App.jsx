import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import {
  WorkspaceContext,
  useWorkspaceState,
} from "./hooks/useMirabiliaWorkspace";
import AppShell from "./components/AppShell";
import ErrorBoundary from "./components/ErrorBoundary";
import SplashScreen from "./components/SplashScreen";
import HomePage from "./pages/HomePage";

const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const ToolWorkbenchPage = lazy(() => import("./pages/ToolWorkbenchPage"));
const WorkspaceListsPage = lazy(() => import("./pages/WorkspaceListsPage"));
const AllToolsPage = lazy(() => import("./pages/AllToolsPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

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
          <Suspense
            fallback={
              <div className="wb-status-bar">
                <span>Loading view…</span>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/tools" element={<AllToolsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<InfoPage page="blog" />} />
              <Route path="/contact" element={<InfoPage page="contact" />} />
              <Route path="/privacy" element={<InfoPage page="privacy" />} />
              <Route path="/settings" element={<InfoPage page="settings" />} />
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
          </Suspense>
        </AppShell>
      </WorkspaceContext.Provider>
    </ErrorBoundary>
  );
}

export default App;
