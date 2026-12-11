import PropTypes from "prop-types";

interface DashboardHeaderProps {
  title: string;
  tagline: string;
  navItems: string[];
  favoriteCount: number;
}

function DashboardHeader({
  title,
  tagline,
  navItems,
  favoriteCount,
}: DashboardHeaderProps) {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div>
          <h1>{title}</h1>
          <h2>{tagline}</h2>
        </div>

        <nav className="nav-list">
          {navItems.map((item, index) => (
            <a href="#" key={index}>
              {item}
            </a>
          ))}
        </nav>

        <div className="header-favorites">
          <span>❤️ Favorites</span>
          <strong>{favoriteCount}</strong>
        </div>
      </div>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(PropTypes.string.isRequired).isRequired,
  favoriteCount: PropTypes.number.isRequired,
};

export default DashboardHeader;
