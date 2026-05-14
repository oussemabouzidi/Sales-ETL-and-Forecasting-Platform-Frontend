// Dashboard page.
//
// Responsibilities:
// - fetch summary numbers (cards)
// - fetch monthly revenue series (chart)
// - update data (button)
// - refresh the next month estimate (button)
import { useEffect, useMemo, useState } from "react";
import EtlButton from "../components/EtlButton.jsx";
import ForecastChart from "../components/ForecastChart.jsx";
import KpiCard from "../components/KpiCard.jsx";
import RevenueChart from "../components/RevenueChart.jsx";
import { runEtl } from "../api/etlApi.js";
import { getKpiSummary, getMonthlyRevenue } from "../api/kpiApi.js";
import { getNextForecast, trainForecastModel } from "../api/forecastApi.js";

function formatCurrency(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "-";
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 2,
  }).format(Number(value));
}

function formatNumber(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "-";
  return new Intl.NumberFormat(undefined).format(Number(value));
}

export default function Dashboard({ csrfToken }) {
  // Data state returned by the backend
  const [kpis, setKpis] = useState(null);
  const [series, setSeries] = useState([]);
  const [nextForecast, setNextForecast] = useState(null);
  const [trainMeta, setTrainMeta] = useState({ mae: null });

  // UI state
  const [etlLoading, setEtlLoading] = useState(false);
  const [trainLoading, setTrainLoading] = useState(false);
  const [error, setError] = useState("");

  const growthLabel = useMemo(() => {
    if (!kpis) return "-";
    const g = Number(kpis.monthly_growth_percent);
    if (Number.isNaN(g)) return "-";
    const sign = g > 0 ? "+" : "";
    return `${sign}${g.toFixed(2)}%`;
  }, [kpis]);

  async function refreshAll() {
    setError("");
    try {
      const [summary, monthly, forecast] = await Promise.all([
        getKpiSummary().catch(() => null),
        getMonthlyRevenue().catch(() => []),
        getNextForecast().catch(() => null),
      ]);

      if (summary) setKpis(summary);
      if (monthly) setSeries(monthly);
      if (forecast?.next_period_prediction !== undefined) {
        setNextForecast(forecast.next_period_prediction);
      }
    } catch (e) {
      setError(e?.message || "Could not load the dashboard.");
    }
  }

  async function handleUpdateData() {
    setEtlLoading(true);
    setError("");
    try {
      await runEtl(csrfToken);
      await refreshAll();
    } catch (e) {
      setError(e?.message || "Update failed.");
    } finally {
      setEtlLoading(false);
    }
  }

  async function handleRefreshEstimate() {
    setTrainLoading(true);
    setError("");
    try {
      const result = await trainForecastModel(csrfToken);
      setTrainMeta({ mae: result?.metrics?.mae ?? null });
      const forecast = await getNextForecast();
      setNextForecast(forecast?.next_period_prediction ?? null);
    } catch (e) {
      setError(e?.message || "Could not refresh the estimate.");
    } finally {
      setTrainLoading(false);
    }
  }

  useEffect(() => {
    refreshAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid">
      <section className="panel kpi-row">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Your sales summary</h2>
            <p className="panel-subtitle">
              Update the numbers, then review revenue and the next month estimate.
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <EtlButton onClick={handleUpdateData} loading={etlLoading} />
          </div>
        </div>

        <div className="panel-body">
          <div className="kpi-cards">
            <KpiCard
              label="Total revenue"
              value={formatCurrency(kpis?.total_revenue)}
              foot="Sum of all months"
            />
            <KpiCard
              label="Orders"
              value={formatNumber(kpis?.total_orders)}
              foot="Unique invoices"
            />
            <KpiCard
              label="Average order"
              value={formatCurrency(kpis?.avg_order_value)}
              foot="Total revenue / orders"
            />
            <KpiCard
              label="Latest month change"
              value={growthLabel}
              foot="Compared to the month before"
            />
          </div>

          {error ? <div className="error">{error}</div> : null}
        </div>
      </section>

      <section className="panel row row-left">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Revenue over time</h2>
            <p className="panel-subtitle">Monthly totals from your data</p>
          </div>
          <span className="pill">Monthly view</span>
        </div>
        <div className="panel-body">
          <RevenueChart data={series} />
        </div>
      </section>

      <section className="panel row row-right">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Next month estimate</h2>
            <p className="panel-subtitle">
              Click refresh to update the estimate based on the latest numbers.
            </p>
          </div>
          <span className="pill">Estimate</span>
        </div>
        <div className="panel-body">
          <ForecastChart
            nextPrediction={nextForecast}
            onTrain={handleRefreshEstimate}
            training={trainLoading}
            modelMae={trainMeta.mae}
          />
        </div>
      </section>
    </div>
  );
}