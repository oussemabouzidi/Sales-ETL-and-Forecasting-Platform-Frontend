// Forecast API client (frontend -> backend).
//
// Workflow:
// - POST /api/forecast/train trains and saves the model file on the backend
// - GET  /api/forecast/next returns the next month revenue prediction
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function trainForecastModel(csrfToken) {
  const { getCsrfFromCookie } = await import("./csrf.js");
  const token = csrfToken || getCsrfFromCookie();

  const res = await fetch(`${API_BASE}/api/forecast/train`, {
    method: "POST",
    credentials: "include",
    headers: {
      "X-CSRF-TOKEN": token || "",
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Train failed (${res.status}): ${text}`);
  }
  return res.json();
}

export async function getNextForecast() {
  const res = await fetch(`${API_BASE}/api/forecast/next`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error(`Forecast failed (${res.status})`);
  return res.json();
}
