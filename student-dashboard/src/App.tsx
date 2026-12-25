import { useEffect } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import { useStudents } from "./context/StudentContext";

function App() {
  const { students, loading, sortedStudents } = useStudents();

  useEffect(() => {
    document.title = `Dashboard - ${sortedStudents.length}`;
  }, [sortedStudents.length]);

  // Calculate average CGPA
  const averageCGPA =
    students.length > 0
      ? (
          students.reduce((total, student) => total + student.cgpa, 0) /
          students.length
        ).toFixed(2)
      : "0.00";

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Welcome to our student portal"
        navItems={["Home", "Students", "Courses", "About"]}
      />

      <section className="stats-container">
        <StatBadge label="Total Students" value={students.length} />
        <StatBadge label="Average CGPA" value={averageCGPA} />
      </section>

      <h2>Our Students</h2>
      <AddStudentForm />

      <SearchBar />

      <SortControls />

      {loading ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      ) : (
        <main className="student-grid">
          {sortedStudents.length > 0 ? (
            sortedStudents.map((student) => (
              <StudentCard key={student.id} {...student} />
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
