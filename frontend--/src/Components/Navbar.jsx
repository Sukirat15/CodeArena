
import { Link } from "react-router-dom";

function Navbar({ isAuthenticated, onLogout }) {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <span className="logo-icon">&lt;/&gt;</span>
        CodeArena
      </div>

      <div className="navbar-links">
        {isAuthenticated && (
          <>
            <Link to="/">Dashboard</Link>
            <Link to="/problems">Problems</Link>
            <Link to="/submissions">Submissions</Link>
            <button
              className="logout-btn"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>

    </nav>
  );
}

export default Navbar;
