import "./App.css";
import "./custom.css";
import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import { Students, type Student } from "./data/students";

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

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
            filteredStudents.map((student) => (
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
    </>
  );
}

export default App;
