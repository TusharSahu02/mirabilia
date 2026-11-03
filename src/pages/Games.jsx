import "./Games.css";

/**
 * Games Page
 * Placeholder page — no games available yet.
 */
function Games() {
  return (
    <main className="games-page">
      <div className="page-header">
        <h1 className="page-title">Games</h1>
        <p className="page-subtitle">
          Game streaming sites and resources
        </p>
      </div>

      <div className="games-placeholder">
        <div className="placeholder-icon">🎮</div>
        <h2 className="placeholder-heading">No games available yet.</h2>
        <p className="placeholder-text">Coming soon!</p>
      </div>
    </main>
  );
}

export default Games;
