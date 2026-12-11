import "./App.css";
import "./custom.css";
import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import { Students, type Student } from "./data/students";
import SortControls from "./components/SortControls";
import type { SortOption } from "./components/SortControls";
function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(Students);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Search students by name or major
  const filteredStudents = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.major.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  //dynamc document title
  useEffect(() => {
    const count = filteredStudents.length;
    document.title = `Dashboard - ${count}`;
  }, [filteredStudents.length]);

  //sorting
  const sortedStudents = [...filteredStudents];
  if (sortBy === "name") {
    sortedStudents.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortBy === "cgpa") {
    sortedStudents.sort((a, b) => b.cgpa - a.cgpa);
  }

  // Calculate average GPA dynamically
  const averageCGPA =
    students.length > 0
      ? (
          students.reduce((total, student) => total + student.cgpa, 0) /
          students.length
        ).toFixed(2)
      : "0.00";

  // Update favorite count
  const handleFavoriteChange = (isFavorite: boolean) => {
    setFavoriteCount((previousCount) =>
      isFavorite ? previousCount + 1 : Math.max(0, previousCount - 1),
    );
  };

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Welcome to our student portal"
        navItems={["Home", "Students", "Courses", "About"]}
        favoriteCount={favoriteCount}
      />

      <section className="stats-container">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Average CGPA" value={averageCGPA} />
      </section>

      <h2>Our Students</h2>

      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      ) : (
        <main className="student-grid">
          {filteredStudents.length > 0 ? (
            sortedStudents.map((student) => (
              <StudentCard
                key={student.id}
                {...student}
                onFavoriteChange={handleFavoriteChange}
              />
            ))
          ) : (
            <p className="no-results">No students found!</p>
          )}
        </main>
      )}

      <SortControls sortBy={sortBy} onSortChange={setSortBy} />
    </>
  );
}

export default App;
