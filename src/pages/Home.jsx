import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getMovies, getGenres, IMG } from "../api/tmdb.js";
import useDebounce from "../hooks/useDebounce.js";
import SearchBar from "../components/SearchBar.jsx";
import GenreFilter from "../components/GenreFilter.jsx";
import MovieGrid from "../components/MovieGrid.jsx";
import Loader from "../components/Loader.jsx";

const TITLES = {
  trending: "Trending this week",
  top_rated: "Top rated of all time",
  now_playing: "Now playing in theatres",
  upcoming: "Coming soon",
};

const CARDS = [
  { key: "trending", label: "Trending", sub: "This week", icon: "🔥", cls: "c-green" },
  { key: "top_rated", label: "Top rated", sub: "All-time best", icon: "⭐", cls: "c-blue" },
  { key: "now_playing", label: "Now playing", sub: "In theatres", icon: "🎬", cls: "c-orange" },
  { key: "upcoming", label: "Upcoming", sub: "Coming soon", icon: "📅", cls: "c-cyan" },
];

export default function Home() {
  const [params] = useSearchParams();
  const category = params.get("cat") || "trending";

  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedQuery = useDebounce(query.trim(), 500);

  useEffect(() => {
    getGenres().then((d) => setGenres(d.genres)).catch(() => {});
  }, []);

  useEffect(() => {
    setGenre("");
  }, [category]);

  useEffect(() => {
    setPage(1);
  }, [debouncedQuery, genre, category]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");
    getMovies({ query: debouncedQuery, genre, category, page })
      .then((data) => {
        if (cancelled) return;
        setMovies((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
        setTotalPages(data.total_pages);
      })
      .catch((e) => !cancelled && setError(e.message))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, genre, category, page]);

  const heading = debouncedQuery ? `Results for "${debouncedQuery}"` : TITLES[category] || TITLES.trending;
  const hero = !debouncedQuery && !genre ? movies.find((m) => m.backdrop_path) : null;

  return (
    <>
      <div className="cat-row">
        {CARDS.map((c) => (
          <Link
            key={c.key}
            to={`/?cat=${c.key}`}
            className={`cat-card ${c.cls} ${category === c.key ? "on" : ""}`}
          >
            <span className="cat-icon">{c.icon}</span>
            <span>
              <strong>{c.label}</strong>
              <small>{c.sub}</small>
            </span>
          </Link>
        ))}
      </div>

      {hero && (
        <section
          className="hero"
          style={{ backgroundImage: `url(${IMG(hero.backdrop_path, "w1280")})` }}
        >
          <div className="hero-content">
            <span className="tag">Movie</span>
            <h1>{hero.title}</h1>
            <p className="hero-meta">
              ★ {hero.vote_average.toFixed(1)} · {hero.release_date?.slice(0, 4)}
            </p>
            <p className="hero-overview">{hero.overview}</p>
            <Link to={`/movie/${hero.id}`} className="btn btn-solid">
              View details
            </Link>
          </div>
        </section>
      )}

      <SearchBar value={query} onChange={setQuery} />
      {!debouncedQuery && <GenreFilter genres={genres} selected={genre} onSelect={setGenre} />}
      <h2 className="section-title">{heading}</h2>

      {error && <p className="state error">{error}</p>}
      {!error && !loading && movies.length === 0 && (
        <p className="state">No movies found. Try another title.</p>
      )}

      {loading && movies.length === 0 && (
        <div className="grid">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="skeleton" />
          ))}
        </div>
      )}

      <MovieGrid movies={movies} />
      {loading && movies.length > 0 && <Loader />}

      {!loading && !error && page < totalPages && (
        <div className="center">
          <button className="btn" onClick={() => setPage((p) => p + 1)}>
            Load more
          </button>
        </div>
      )}
    </>
  );
}