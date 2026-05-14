// Button that triggers the ETL backend endpoint.
//
// The parent (Dashboard) owns the state + does the API call.
export default function EtlButton({ onClick, loading }) {
  return (
    <button className="btn btn-primary" onClick={onClick} disabled={loading}>
      {loading ? "Updating..." : "Update data"}
    </button>
  );
}
