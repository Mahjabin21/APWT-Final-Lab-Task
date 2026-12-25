import { useStudents } from "../context/StudentContext";

function SearchBar() {
  const { searchQuery, setSearchQuery } = useStudents();

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search by name or major..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
