// Minimal SVG line chart (no external charting libraries).
//
// Input `data` is a list like:
//   [{ period: "2011-01", total_revenue: 12345.67 }, ...]
function formatCompactCurrency(value) {
  if (Number.isNaN(value)) return "-";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "GBP",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

function buildLinePath(points) {
  if (!points.length) return "";
  return points
    .map((p, idx) => (idx === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(" ");
}

export default function RevenueChart({ data }) {
  const width = 640;
  const height = 220;
  const padding = 18;

  const values = (data || []).map((d) => Number(d.total_revenue) || 0);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = Math.max(max - min, 1);

  const points = (data || []).map((d, i) => {
    const x =
      padding +
      (i * (width - padding * 2)) / Math.max((data || []).length - 1, 1);
    const normalized = ((Number(d.total_revenue) || 0) - min) / span;
    const y = height - padding - normalized * (height - padding * 2);
    return { x, y, label: d.period, value: Number(d.total_revenue) || 0 };
  });

  const path = buildLinePath(points);

  return (
    <div>
      <svg
        className="svg-chart"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Monthly revenue chart"
      >
        <defs>
          <linearGradient id="revLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#35858E" />
            <stop offset="100%" stopColor="#7DA78C" />
          </linearGradient>
          <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(53,133,142,0.25)" />
            <stop offset="100%" stopColor="rgba(53,133,142,0.02)" />
          </linearGradient>
        </defs>

        {/* grid */}
        <line
          x1={padding}
          y1={height - padding}
          x2={width - padding}
          y2={height - padding}
          stroke="rgba(16,56,60,0.18)"
        />
        <line
          x1={padding}
          y1={padding}
          x2={padding}
          y2={height - padding}
          stroke="rgba(16,56,60,0.12)"
        />

        {/* area */}
        {path ? (
          <path
            d={`${path} L ${width - padding} ${height - padding} L ${padding} ${
              height - padding
            } Z`}
            fill="url(#revFill)"
          />
        ) : null}

        {/* line */}
        <path
          d={path}
          fill="none"
          stroke="url(#revLine)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* points */}
        {points.map((p) => (
          <circle
            key={p.label}
            cx={p.x}
            cy={p.y}
            r="3.5"
            fill="#35858E"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="1"
          />
        ))}
      </svg>

      <div className="legend">
        <span>
          <span className="dot" style={{ background: "#35858E" }} />
          Revenue range: {formatCompactCurrency(min)} →{" "}
          {formatCompactCurrency(max)}
        </span>
        <span className="status">
          {data?.length ? `${data.length} months` : "No data yet (run ETL)"}
        </span>
      </div>
    </div>
  );
}
