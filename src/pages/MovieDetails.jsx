import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovie, IMG } from "../api/tmdb.js";
import { useFavorites } from "../context/FavoritesContext.jsx";
import Loader from "../components/Loader.jsx";

export default function MovieDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setMovie(null);
    setError("");
    getMovie(id).then(setMovie).catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="state error">{error}</p>;
  if (!movie) return <Loader />;

  const backdrop = IMG(movie.backdrop_path, "w1280");
  const poster = IMG(movie.poster_path, "w342");
  const fav = isFavorite(movie.id);
  const cast = movie.credits?.cast?.slice(0, 8) || [];

  return (
    <div className="details">
      <Link to="/" className="back">← Back to movies</Link>
      {backdrop && <div className="backdrop" style={{ backgroundImage: `url(${backdrop})` }} />}
      <div className="details-body">
        {poster && <img className="details-poster" src={poster} alt={movie.title} />}
        <div>
          <h1>{movie.title}</h1>
          <p className="meta">
            {movie.release_date?.slice(0, 4)} · {movie.runtime} min · {movie.genres.map((g) => g.name).join(", ")}
          </p>
          <p className="score">★ {movie.vote_average.toFixed(1)} / 10</p>
          <button className="btn" onClick={() => toggleFavorite(movie)}>
            {fav ? "Remove from favorites" : "Add to favorites"}
          </button>
          <h3>Overview</h3>
          <p className="overview">{movie.overview || "No overview available."}</p>
          {cast.length > 0 && (
            <>
              <h3>Cast</h3>
              <ul className="cast">
                {cast.map((c) => (
                  <li key={c.id}>
                    {c.profile_path ? (
                      <img src={IMG(c.profile_path, "w185")} alt={c.name} loading="lazy" />
                    ) : (
                      <div className="no-poster small" />
                    )}
                    <span>{c.name}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}