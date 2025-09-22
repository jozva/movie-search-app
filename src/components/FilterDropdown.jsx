function FilterDropdown({ onChange }) {
  return (
    <select
      onChange={(e) => onChange(e.target.value)}
      className="bg-gray-700 text-white px-3 py-2 rounded"
    >
      <option value="">All</option>
      <option value="movie">Movies</option>
      <option value="series">Series</option>
      <option value="episode">Episodes</option>
    </select>
  );
}

export default FilterDropdown;
