// Login page (shown first).
//
// This is a simple email/password screen:
// - "Sign in" uses POST /api/auth/login
// - "Create account" uses POST /api/auth/register
//
// On success, the backend sets an HttpOnly cookie and returns a `csrf_token`
// that we keep in memory for POST requests.

import { useState } from "react";
import { login, register } from "../api/authApi.js";

export default function Login({ onAuthed, checking }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data =
        mode === "login"
          ? await login(email, password)
          : await register(email, password);

      onAuthed?.({ user: data.user, csrfToken: data.csrf_token });
    } catch (err) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="panel row" style={{ maxWidth: 560, margin: "0 auto" }}>
      <div className="panel-header">
        <div>
          <h2 className="panel-title">
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="panel-subtitle">
            {mode === "login"
              ? "Sign in to see your dashboard."
              : "Use an email and a password you’ll remember."}
          </p>
        </div>
        <span className="pill">
          {mode === "login" ? "Sign in" : "Create account"}
        </span>
      </div>

      <div className="panel-body">
        {checking ? <div className="status">Checking your session…</div> : null}
        <form onSubmit={handleSubmit} className="auth-form">
          <label className="auth-label">
            Email
            <input
              className="auth-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="auth-label" style={{ marginTop: 12 }}>
            Password
            <input
              className="auth-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              placeholder="At least 8 characters"
              required
            />
          </label>

          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}
            </button>
            <button
              className="btn"
              type="button"
              onClick={() => setMode(mode === "login" ? "register" : "login")}
              disabled={loading}
            >
              {mode === "login" ? "Create account" : "I already have an account"}
            </button>
          </div>
        </form>

        {error ? <div className="error">{error}</div> : null}
      </div>
    </section>
  );
}
