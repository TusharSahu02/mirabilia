import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo / Brand */}
        <NavLink to="/movies" className="navbar-brand">
          <span className="navbar-logo">📺</span>
          <span className="navbar-title">StreamHub</span>
        </NavLink>

        {/* Navigation Links */}
        <div className="navbar-links">
          <NavLink
            to="/movies"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Movies
          </NavLink>
          <NavLink
            to="/games"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Games
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
