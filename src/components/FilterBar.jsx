const FILTERS = ["all", "active", "done"];

export default function FilterBar({ filter, onChange }) {
  return (
    <div className="filter-bar">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={filter === f ? "active-filter" : ""}
          onClick={() => onChange(f)}
        >
          {f === "done"
            ? "Completed"
            : f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}