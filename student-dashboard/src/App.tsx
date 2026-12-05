import "./App.css";
import "./custom.css";
//import CourseTag from "./components/CourseTag";
import DashboardHeader from "./components/DashboardHeader";
import StatBadge from "./components/StatBadge";
import StudentCard from "./components/StudentCard";

const students = [
  {
    name: "Maisha Mahjabin",
    id: "23-54978-3",
    avatar: "👩🏻‍💻",
    gpa: 3.77,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "NLP", color: "#048230" },
    ],
  },
  {
    name: "Israt Jahan Surovy",
    id: "23-54972-3",
    avatar: "👩🏻‍💻",
    gpa: 3.87,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "NLP", color: "#048230" },
    ],
  },
  {
    name: "Arnisha Ahmed Nourin",
    id: "23-52532-2",
    avatar: "👩🏻‍💻",
    gpa: 3.91,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "CVPR", color: "#048230" },
    ],
  },
  {
    name: "Mishal",
    id: "24-55979-1",
    avatar: "👨🏻‍💻",
    gpa: 3.61,
    major: "Software Engineering",
    courses: [
      { courseName: "APWT", color: "#318bff" },
      { courseName: "OS", color: "#048230" },
    ],
  },
];

function App() {
  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Welcome to our student portal"
        navItems={["Home | ", "Students | ", "Courses | ", "About"]}
      />

      <section>
        <StatBadge label="Total Students: " value={students.length} />
        <StatBadge label="Average GPA: " value="3.80" />
      </section>

      <h1>Our Students</h1>
      <main className="student-grid">
        {students.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))}
      </main>
    </>
  );
}

export default App;
