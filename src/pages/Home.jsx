// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { searchMovies } from "../services/movieApi";

function Home() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("iron"); // default search
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    if(!query) return;
    async function fetchMovies() {
      try {
        setLoading(true);
        setError("");
        const results = await searchMovies(query);
        setMovies(results);
      } catch (err) {
        setError(err.message);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [query]);

  return (
    <div className="container">
      <h1>Movie Explorer 🎬</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
        className="search-box"
      />

      {loading && <p className="loading">Loading...</p>}
      {!loading && error && movies.length === 0 && <p className="error">{error}</p>}
      <div className="movie-grid">
        {movies
        .map((movie) => (
          <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} className="movie-card">
            <img src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.png"} alt={movie.Title} />
            <div className="movie-info">
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
