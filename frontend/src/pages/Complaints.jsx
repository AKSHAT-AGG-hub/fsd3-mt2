import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ComplaintList from "../components/ComplaintList";
import {
  getComplaints,
  deleteComplaint,
  updateComplaint,
} from "../services/complaint.service";

const CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  useEffect(() => {
    let active = true;

    const loadComplaints = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getComplaints();
        if (active) {
          setComplaints(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load complaints.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadComplaints();
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) {
      return;
    }

    try {
      setError("");
      setFeedback("");
      await deleteComplaint(id);
      setComplaints((prev) => prev.filter((item) => item._id !== id));
      setFeedback("Complaint deleted successfully.");
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
    }
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      setUpdatingId(id);
      setError("");
      setFeedback("");
      const updated = await updateComplaint(id, { status: nextStatus });
      setComplaints((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
      setFeedback(`Complaint status updated to "${nextStatus}".`);
    } catch (err) {
      setError(err.message || "Failed to update complaint status.");
    } finally {
      setUpdatingId("");
    }
  };

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return complaints.filter((item) => {
      const matchesRoll =
        !term || (item.rollNumber || "").toLowerCase().includes(term);
      const matchesCategory = !category || item.category === category;
      const matchesStatus = !status || item.status === status;
      return matchesRoll && matchesCategory && matchesStatus;
    });
  }, [complaints, search, category, status]);

  const hasFilters = Boolean(search.trim() || category || status);

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <h1>All Complaints</h1>
          <p className="page-subtitle">
            Search by roll number, filter by category or status, and manage complaints.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + New Complaint
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          {feedback}
        </div>
      )}

      <div className="card filter-bar">
        <div className="filter-group filter-search">
          <label htmlFor="search-roll">Search by Roll Number</label>
          <input
            id="search-roll"
            type="text"
            placeholder="Enter roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {hasFilters && (
          <div className="filter-reset">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setSearch("");
                setCategory("");
                setStatus("");
              }}
            >
              Clear
            </button>
          </div>
        )}
      </div>

      {!loading && (
        <p className="results-count">
          Showing <strong>{filtered.length}</strong> of{" "}
          <strong>{complaints.length}</strong> complaint
          {complaints.length === 1 ? "" : "s"}
        </p>
      )}

      {loading ? (
        <div className="card loading-state">Loading complaints...</div>
      ) : (
        <ComplaintList
          complaints={filtered}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
          updatingId={updatingId}
        />
      )}
    </section>
  );
}

export default Complaints;
