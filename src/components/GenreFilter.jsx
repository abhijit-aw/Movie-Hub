export default function GenreFilter({ genres, selected, onSelect }) {
  return (
    <div className="chips">
      <button className={`chip ${!selected ? "active" : ""}`} onClick={() => onSelect("")}>
        All
      </button>
      {genres.map((g) => (
        <button
          key={g.id}
          className={`chip ${selected === String(g.id) ? "active" : ""}`}
          onClick={() => onSelect(String(g.id))}
        >
          {g.name}
        </button>
      ))}
    </div>
  );
}