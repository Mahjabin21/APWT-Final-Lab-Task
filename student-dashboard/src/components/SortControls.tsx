import { useStudents } from "../context/StudentContext";

function SortControls() {
  const { sortBy, setSortBy } = useStudents();

  return (
    <section className="sort-controls">
      <button
        className={sortBy === "default" ? "active" : ""}
        onClick={() => setSortBy("default")}
      >
        Default Order
      </button>

      <button
        className={sortBy === "name" ? "active" : ""}
        onClick={() => setSortBy("name")}
      >
        Name(A-Z)
      </button>

      <button
        className={sortBy === "cgpa" ? "active" : ""}
        onClick={() => setSortBy("cgpa")}
      >
        CGPA (High to Low)
      </button>
    </section>
  );
}

export default SortControls;
