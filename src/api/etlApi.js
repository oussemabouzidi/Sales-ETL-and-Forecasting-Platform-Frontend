// ETL API client (frontend -> backend).
//
// Why `API_BASE`?
// - By default it's empty, so we call `/api/...` and rely on Vite proxy (vite.config.js).
// - In production you can set `VITE_API_BASE_URL` to your backend host.
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function runEtl(csrfToken) {
  const { getCsrfFromCookie } = await import("./csrf.js");
  const token = csrfToken || getCsrfFromCookie();

  const res = await fetch(`${API_BASE}/api/etl/run`, {
    method: "POST",
    credentials: "include",
    headers: {
      "X-CSRF-TOKEN": token || "",
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`ETL failed (${res.status}): ${text}`);
  }
  return res.json();
}
