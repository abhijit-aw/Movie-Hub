import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";
import MovieGrid from "../components/MovieGrid.jsx";

export default function Favorites() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="state">
        <h2>No favorites yet</h2>
        <p>Tap the heart on any movie to save it here.</p>
        <Link to="/" className="btn">Browse movies</Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="section-title">Your favorites</h2>
      <MovieGrid movies={favorites} />
    </>
  );
}