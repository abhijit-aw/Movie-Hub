import { NavLink, Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext.jsx";

export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="logo-mark">AA</span>
          <span className="logo">MovieHub</span>
        </Link>

  
        <NavLink to="/favorites" className="fav-link">
          <span className="fav-heart">♥</span>
          <span>Favorites</span>
          <span className="badge">{favorites.length}</span>
        </NavLink>
      </div>
    </header>
  );
}