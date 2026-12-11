import PropTypes from "prop-types";

interface StatBadgeProp {
  label: string;
  value: number | string;
}
function StatBadge({ label, value }: StatBadgeProp) {
  return (
    <>
      <div className="stat-badge">
        <span>{label}: </span>
        <span>{value}</span>
      </div>
    </>
  );
}

StatBadge.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};
export default StatBadge;
