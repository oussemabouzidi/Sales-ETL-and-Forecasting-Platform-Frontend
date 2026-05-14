// Small KPI "card" used in the dashboard overview.
//
// Props:
// - label: title text (e.g. "Total Revenue")
// - value: main value (formatted in Dashboard)
// - foot: small helper explanation under the value
export default function KpiCard({ label, value, foot }) {
  return (
    <div className="kpi-card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {foot ? <div className="kpi-foot">{foot}</div> : null}
    </div>
  );
}
