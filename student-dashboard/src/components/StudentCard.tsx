import PropTypes from "prop-types";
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
  gpa: number;
  major: string;
  courses: Courses[];
}
function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
}: StudentCardProp) {
  return (
    <>
      <div className="student-card">
        <section className="student-info">
          <div className="student-avatar" role="img" aria-label={name}>
            {avatar}
          </div>
          <p>Name: {name}</p>
          <p>ID: {id}</p>
          <p>Major: {major}</p>
        </section>

        <StatBadge label="Gpa: " value={gpa} />
        <section className="course-list">
          {courses.map((item, index) => (
            <CourseTag
              key={index}
              courseName={item.courseName}
              color={item.color}
            />
          ))}
        </section>
      </div>
    </>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};
export default StudentCard;
