// KPI API client (frontend -> backend).
//
// The backend exposes:
// - GET /api/kpis/summary (cards)
// - GET /api/kpis/monthly-revenue (chart series)
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function getKpiSummary() {
  const res = await fetch(`${API_BASE}/api/kpis/summary`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error(`KPI summary failed (${res.status})`);
  return res.json();
}

export async function getMonthlyRevenue() {
  const res = await fetch(`${API_BASE}/api/kpis/monthly-revenue`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error(`Monthly revenue failed (${res.status})`);
  return res.json();
}
