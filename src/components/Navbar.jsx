// Simple top navigation bar.
// This is purely UI (no data fetching here).
export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <span className="brand-badge" aria-hidden="true" />
          <span>Sales Dashboard</span>
        </div>

        {user ? (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span className="pill">{user.email}</span>
            <button className="btn" type="button" onClick={onLogout}>
              Sign out
            </button>
          </div>
        ) : (
          <span className="pill">Sign in to continue</span>
        )}
      </div>
    </header>
  );
}

