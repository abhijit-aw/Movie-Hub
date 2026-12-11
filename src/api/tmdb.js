const BASE = "https://api.themoviedb.org/3";
const KEY = import.meta.env.VITE_TMDB_KEY;

export const IMG = (path, size = "w342") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

async function request(path, params = {}) {
  if (!KEY) throw new Error("Add your TMDB key in .env (VITE_TMDB_KEY).");
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", KEY);
  Object.entries(params).forEach(([k, v]) => v && url.searchParams.set(k, v));
  const res = await fetch(url);
  if (!res.ok) throw new Error("Couldn't load movies. Check your connection and key.");
  return res.json();
}

export function getMovies({ query, genre, category = "trending", page = 1 }) {
  if (query) return request("/search/movie", { query, page });
  if (genre) return request("/discover/movie", { with_genres: genre, page });
  if (category === "trending") return request("/trending/movie/week", { page });
  return request(`/movie/${category}`, { page });
}

export const getGenres = () => request("/genre/movie/list");
export const getMovie = (id) => request(`/movie/${id}`, { append_to_response: "credits" });