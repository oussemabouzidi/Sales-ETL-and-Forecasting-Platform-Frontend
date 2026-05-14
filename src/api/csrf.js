// CSRF helper for Flask-JWT-Extended cookie protection.
//
// When JWT cookies are used with CSRF enabled:
// - backend sets a non-HttpOnly cookie called `csrf_access_token`
// - frontend must copy that value into the `X-CSRF-TOKEN` header for POST requests
export function getCsrfFromCookie() {
  const raw = document.cookie || "";
  const parts = raw.split(";").map((p) => p.trim());
  const match = parts.find((p) => p.startsWith("csrf_access_token="));
  if (!match) return "";
  return decodeURIComponent(match.split("=").slice(1).join("="));
}

