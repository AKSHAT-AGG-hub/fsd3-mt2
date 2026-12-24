import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadStats = async () => {
      try {
        setLoading(true);
        setError("");
        const stats = await getDashboard();
        if (active) {
          setData({
            total: stats.total ?? 0,
            pending: stats.pending ?? 0,
            inProgress: stats.inProgress ?? 0,
            resolved: stats.resolved ?? 0,
          });
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Could not load dashboard statistics.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadStats();
    return () => {
      active = false;
    };
  }, []);

  const percent = (value) =>
    data.total > 0 ? Math.round((value / data.total) * 100) : 0;

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Overview of campus facility complaints and resolution progress.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/submit" className="btn btn-primary">
            + Submit Complaint
          </Link>
          <Link to="/complaints" className="btn btn-secondary">
            View All Complaints
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card loading-state">Loading dashboard statistics...</div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card stat-total">
              <span className="stat-label">Total Complaints</span>
              <strong className="stat-value">{data.total}</strong>
              <span className="stat-meta">All submitted records</span>
            </div>

            <div className="stat-card stat-pending">
              <span className="stat-label">Pending</span>
              <strong className="stat-value">{data.pending}</strong>
              <span className="stat-meta">{percent(data.pending)}% of total</span>
            </div>

            <div className="stat-card stat-progress">
              <span className="stat-label">In Progress</span>
              <strong className="stat-value">{data.inProgress}</strong>
              <span className="stat-meta">{percent(data.inProgress)}% of total</span>
            </div>

            <div className="stat-card stat-resolved">
              <span className="stat-label">Resolved</span>
              <strong className="stat-value">{data.resolved}</strong>
              <span className="stat-meta">{percent(data.resolved)}% of total</span>
            </div>
          </div>

          <div className="card breakdown-card">
            <div className="breakdown-header">
              <h2>Resolution Breakdown</h2>
              <span className="muted-cell">
                {data.total === 0
                  ? "No complaints recorded yet"
                  : `${percent(data.resolved)}% resolved`}
              </span>
            </div>

            <div className="progress-track" aria-label="Complaint status distribution">
              <div
                className="progress-segment seg-pending"
                style={{ width: `${percent(data.pending)}%` }}
                title={`Pending: ${data.pending}`}
              />
              <div
                className="progress-segment seg-progress"
                style={{ width: `${percent(data.inProgress)}%` }}
                title={`In Progress: ${data.inProgress}`}
              />
              <div
                className="progress-segment seg-resolved"
                style={{ width: `${percent(data.resolved)}%` }}
                title={`Resolved: ${data.resolved}`}
              />
            </div>

            <div className="legend-row">
              <span>
                <i className="legend-dot seg-pending" /> Pending ({data.pending})
              </span>
              <span>
                <i className="legend-dot seg-progress" /> In Progress ({data.inProgress})
              </span>
              <span>
                <i className="legend-dot seg-resolved" /> Resolved ({data.resolved})
              </span>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
