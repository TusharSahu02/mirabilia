import { useState, useCallback } from "react";
import LinkCard from "../components/LinkCard";
import SkeletonCard from "../components/SkeletonCard";
import linksData from "../data/links.js";
import "./Movies.css";

/**
 * Movies Page
 * Renders a responsive grid of streaming site cards from links.js
 * Shows skeleton loading states while images are loading
 */
function Movies() {
  const movies = linksData.movies;
  const [loadedCards, setLoadedCards] = useState(new Set());

  // Track when each card finishes loading
  const handleCardLoad = useCallback((id) => {
    setLoadedCards((prev) => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  }, []);

  // Check if all cards are loaded
  const allLoaded = loadedCards.size === movies.length;

  return (
    <main className="movies-page">
      <div className="page-header">
        <h1 className="page-title">Movies</h1>
        <p className="page-subtitle">
          Browse our curated collection of streaming sites
        </p>
      </div>

      {movies.length > 0 ? (
        <div className="cards-grid">
          {movies.map((movie) => {
            const isLoaded = loadedCards.has(movie.id);
            
            return (
              <div key={movie.id} className="card-wrapper">
                {/* Show skeleton while loading */}
                {!isLoaded && <SkeletonCard />}
                
                {/* Show actual card (hidden until loaded) */}
                <div className={`card-content ${isLoaded ? "visible" : "hidden"}`}>
                  <LinkCard
                    name={movie.name}
                    url={movie.url}
                    onLoad={() => handleCardLoad(movie.id)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <p>No movie links available yet. Check back soon!</p>
        </div>
      )}

      {/* Loading indicator */}
      {!allLoaded && (
        <div className="loading-indicator">
          <span>Loading previews...</span>
        </div>
      )}
    </main>
  );
}

export default Movies;
