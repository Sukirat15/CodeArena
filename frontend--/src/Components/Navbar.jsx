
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
            <a href="/">Dashboard</a>
            <a href="/problems">Problems</a>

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
