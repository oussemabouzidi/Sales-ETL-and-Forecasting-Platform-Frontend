// Root UI shell.
//
// We keep routing simple: a single <Dashboard /> page that calls the backend APIs.
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Login from "./pages/Login.jsx";
import { useEffect, useState } from "react";
import { me, logout } from "./api/authApi.js";

export default function App() {
  // Auth state:
  // - `user` is null until you sign in
  // - `csrfToken` is kept in memory for POST requests (fallback to CSRF cookie exists)
  const [user, setUser] = useState(null);
  const [csrfToken, setCsrfToken] = useState("");
  const [checking, setChecking] = useState(true);

  async function refreshSession() {
    setChecking(true);
    try {
      const res = await me();
      setUser(res.user || null);
    } finally {
      setChecking(false);
    }
  }

  async function handleLogout() {
    try {
      await logout(csrfToken);
    } finally {
      setCsrfToken("");
      await refreshSession();
    }
  }

  useEffect(() => {
    // On first load, check if the user already has a valid session cookie.
    refreshSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="app-main">
        {user ? (
          <Dashboard csrfToken={csrfToken} />
        ) : (
          <Login
            checking={checking}
            onAuthed={({ user: nextUser, csrfToken: nextCsrf }) => {
              setUser(nextUser || null);
              setCsrfToken(nextCsrf || "");
            }}
          />
        )}
      </main>
    </div>
  );
}
