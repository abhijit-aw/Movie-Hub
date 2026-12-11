import { Link } from "react-router-dom";
import { IMG } from "../api/tmdb.js";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function MovieCard({ movie }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(movie.id);
  const poster = IMG(movie.poster_path);
  const year = movie.release_date?.slice(0, 4) || "N/A";

  return (
    <article className="card">
      <Link to={`/movie/${movie.id}`} className="poster-wrap">
        {poster ? (
          <img src={poster} alt={movie.title} loading="lazy" />
        ) : (
          <div className="no-poster">No poster</div>
        )}
        <span className="rating">{movie.vote_average?.toFixed(1)}</span>
      </Link>
      <div className="card-info">
        <div>
          <h3>{movie.title}</h3>
          <p>{year}</p>
        </div>
        <button
          className={`heart ${fav ? "on" : ""}`}
          onClick={() => toggleFavorite(movie)}
          aria-label={fav ? "Remove from favorites" : "Add to favorites"}
        >
          {fav ? "♥" : "♡"}
        </button>
      </div>
    </article>
  );
}