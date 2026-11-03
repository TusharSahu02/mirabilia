import LinkCard from "../components/LinkCard";
import linksData from "../data/links.json";
import "./Movies.css";

/**
 * Movies Page
 * Renders a responsive grid of streaming site cards from links.json
 */
function Movies() {
  const movies = linksData.movies;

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
          {movies.map((movie) => (
            <LinkCard key={movie.id} name={movie.name} url={movie.url} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>No movie links available yet. Check back soon!</p>
        </div>
      )}
    </main>
  );
}

export default Movies;
