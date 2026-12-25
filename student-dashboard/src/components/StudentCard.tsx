import PropTypes from "prop-types";
import type { FC } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { useStudents } from "../context/StudentContext";

interface Courses {
  courseName: string;
  color: string;
}

interface StudentCardProp {
  name: string;
  id: string;
  avatar: string;
  cgpa: number;
  major: string;
  courses: Courses[];
}

const StudentCard: FC<StudentCardProp> = ({
  name,
  id,
  avatar,
  cgpa,
  major,
  courses,
}) => {
  const { favorites, toggleFavorite, removeStudent } = useStudents();
  const isFavorite = favorites.includes(id);

  const handleFavorite = () => {
    toggleFavorite(id);
  };

  return (
    <article className="student-card">
      <button
        className={`favorite-button ${isFavorite ? "active" : ""}`}
        onClick={handleFavorite}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
      >
        {isFavorite ? "❤️" : "♡"}
      </button>

      <section className="student-info">
        <div className="student-avatar" role="img" aria-label={name}>
          {avatar}
        </div>

        <p className="student-name">Name: {name}</p>
        <p>ID: {id}</p>
        <p>Major: {major}</p>

        <StatBadge label="CGPA" value={cgpa} />
      </section>

      <section className="course-list">
        {courses.map((item, index) => (
          <CourseTag
            key={index}
            courseName={item.courseName}
            color={item.color}
          />
        ))}
      </section>
      <button className="remove-button" onClick={() => removeStudent(id)}>
        Remove Student
      </button>
    </article>
  );
};

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  cgpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};

export default StudentCard;
