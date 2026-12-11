import { useState } from "react";
import PropTypes from "prop-types";
import type { FC } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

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
  onFavoriteChange: (isFavorite: boolean) => void;
}

const StudentCard: FC<StudentCardProp> = ({
  name,
  id,
  avatar,
  cgpa,
  major,
  courses,
  onFavoriteChange,
}) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = () => {
    const newFavoriteStatus = !isFavorite;

    setIsFavorite(newFavoriteStatus);
    onFavoriteChange(newFavoriteStatus);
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
  onFavoriteChange: PropTypes.func.isRequired,
};

export default StudentCard;
