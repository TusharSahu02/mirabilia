import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Movies from "./pages/Movies";
import Games from "./pages/Games";
import "./App.css";

/**
 * App Component
 * Root component that defines all routes and renders the Navbar.
 */
function App() {
  return (
    <div className="app">
      {/* Always-visible navigation bar */}
      <Navbar />

      {/* Route definitions */}
      <Routes>
        {/* Redirect root to /movies */}
        <Route path="/" element={<Navigate to="/movies" replace />} />

        {/* Movies page */}
        <Route path="/movies" element={<Movies />} />

        {/* Games page */}
        <Route path="/games" element={<Games />} />

        {/* 404 — Catch-all for unknown routes */}
        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404</h1>
              <p>Page not found</p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
