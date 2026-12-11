import PropTypes from "prop-types";
import type { FC } from "react";

export type SortOption = "default" | "name" | "cgpa";

interface SortControlProps {
  sortBy: SortOption;
  onSortChange: (option: SortOption) => void;
}

const SortControls: FC<SortControlProps> = ({ sortBy, onSortChange }) => {
  return (
    <section className="sort-controls">
      <button
        className={sortBy === "default" ? "active" : ""}
        onClick={() => onSortChange("default")}
      >
        Default Order
      </button>

      <button
        className={sortBy == "name" ? "active" : ""}
        onClick={() => onSortChange("name")}
      >
        Name(A-Z)
      </button>

      <button
        className={sortBy == "default" ? "active" : ""}
        onClick={() => onSortChange("cgpa")}
      >
        CGPA (High to Low)
      </button>
    </section>
  );
};
SortControls.propTypes = {
  sortBy: PropTypes.oneOf(["default", "name", "cgpa"]).isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;
