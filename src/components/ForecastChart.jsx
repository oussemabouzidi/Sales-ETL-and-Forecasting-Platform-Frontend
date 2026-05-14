// Forecast panel: train the model and show the next month prediction.
//
// - `onTrain` calls POST /api/forecast/train (handled in Dashboard).
// - Then Dashboard fetches GET /api/forecast/next and passes the result here.
function formatCurrency(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "-";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 2,
  }).format(Number(value));
}

export default function ForecastChart({
  nextPrediction,
  onTrain,
  training,
  modelMae,
}) {
  return (
    <div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button
          className="btn btn-primary"
          onClick={onTrain}
          disabled={training}
          type="button"
        >
          {training ? "Updating..." : "Refresh estimate"}
        </button>
        <div className="status">
          Quality score:{" "}
          {modelMae !== null && modelMae !== undefined ? modelMae : "-"}
        </div>
      </div>

      <div style={{ marginTop: 14 }}>
        <div className="kpi-label">Next month estimate</div>
        <div className="kpi-value">{formatCurrency(nextPrediction)}</div>
        <div className="kpi-foot">
          This estimate updates when you refresh your data.
        </div>
      </div>
    </div>
  );
}
