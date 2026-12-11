export default function SearchBar({ value, onChange }) {
  return (
    <form className="search-form" onSubmit={(e) => e.preventDefault()}>
      <input
        className="search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies, like Inception"
        aria-label="Search movies"
      />
      <button className="search-btn" type="submit">Search</button>
    </form>
  );
}