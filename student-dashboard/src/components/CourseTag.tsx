import PropTypes from "prop-types";

interface CourseTagProp{
    courseName:string;
    color:string;
}
function CourseTag({courseName,color}:CourseTagProp){
    return(
        <>
          <span className="course-tag" style={{backgroundColor:color}}>{courseName}</span>
        </>
    );
}

CourseTag.propType={
    courseName:PropTypes.string.isRequired,
    color:PropTypes.string.isRequired,
};
export default CourseTag