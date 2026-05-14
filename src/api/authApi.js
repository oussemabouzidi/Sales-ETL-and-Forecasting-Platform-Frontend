// Auth API client (frontend -> backend).
//
// We use cookie-based JWT auth (HttpOnly cookies), so:
// - do NOT store tokens in localStorage
// - do send `credentials: "include"` so cookies are included

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function register(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Register failed (${res.status})`);
  return data; // { user, csrf_token }
}

export async function login(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Login failed (${res.status})`);
  return data; // { user, csrf_token }
}

export async function me() {
  const res = await fetch(`${API_BASE}/api/auth/me`, {
    credentials: "include",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Session check failed (${res.status})`);
  return data; // { user: null | {...} }
}

export async function logout(csrfToken) {
  // If caller didn't keep csrfToken in state, fall back to the CSRF cookie.
  const { getCsrfFromCookie } = await import("./csrf.js");
  const token = csrfToken || getCsrfFromCookie();

  const res = await fetch(`${API_BASE}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
    headers: { "X-CSRF-TOKEN": token || "" },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || `Logout failed (${res.status})`);
  return data;
}
