import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Primary">
        <NavLink to="/" className="navbar-brand">
          <span className="brand-mark" aria-hidden="true">
            CF
          </span>
          <span className="brand-text">
            <strong>Campus Complaints</strong>
            <small>Facility Management</small>
          </span>
        </NavLink>

        <div className="navbar-links">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Dashboard
          </NavLink>
          <NavLink to="/submit" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            Submit Complaint
          </NavLink>
          <NavLink to="/complaints" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>
            All Complaints
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
