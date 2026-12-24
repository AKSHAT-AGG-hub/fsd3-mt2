import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import {
  getComplaint,
  updateComplaint,
  deleteComplaint,
} from "../services/complaint.service";

const STATUS_OPTIONS = ["Pending", "In Progress", "Resolved"];

const formatDateTime = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let active = true;

    const loadComplaint = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getComplaint(id);
        if (active) {
          setComplaint(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Complaint not found.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadComplaint();
    return () => {
      active = false;
    };
  }, [id]);

  const changeStatus = async (nextStatus) => {
    if (!complaint || nextStatus === complaint.status) return;

    try {
      setUpdating(true);
      setError("");
      setFeedback("");
      const updated = await updateComplaint(id, { status: nextStatus });
      setComplaint(updated);
      setFeedback(`Status updated to "${nextStatus}".`);
    } catch (err) {
      setError(err.message || "Failed to update status.");
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) {
      return;
    }

    try {
      setUpdating(true);
      await deleteComplaint(id);
      navigate("/complaints");
    } catch (err) {
      setError(err.message || "Failed to delete complaint.");
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="card loading-state">Loading complaint details...</div>
      </section>
    );
  }

  if (!complaint) {
    return (
      <section className="page-section">
        <div className="alert alert-error" role="alert">
          {error || "Complaint not found."}
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <Link to="/complaints" className="back-link">
            ← Back to All Complaints
          </Link>
          <h1>Complaint Details</h1>
        </div>
        <StatusBadge status={complaint.status} />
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

      <div className="card details-card">
        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Student Name</span>
            <span className="detail-value">{complaint.studentName}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Roll Number</span>
            <span className="detail-value mono">{complaint.rollNumber}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{complaint.email}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Category</span>
            <span className="detail-value">
              <span className="category-pill">{complaint.category}</span>
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">{complaint.location}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Submitted On</span>
            <span className="detail-value">
              {formatDateTime(complaint.createdAt)}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Last Updated</span>
            <span className="detail-value">
              {formatDateTime(complaint.updatedAt)}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Complaint ID</span>
            <span className="detail-value mono small-text">{complaint._id}</span>
          </div>
        </div>

        <div className="detail-description">
          <span className="detail-label">Description</span>
          <p>{complaint.description}</p>
        </div>

        <div className="details-actions">
          <div className="status-control">
            <label htmlFor="status-select">Update Status</label>
            <div className="status-btn-row">
              <select
                id="status-select"
                value={complaint.status}
                disabled={updating}
                onChange={(e) => changeStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              {STATUS_OPTIONS.filter((opt) => opt !== "Pending").map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={
                    complaint.status === opt
                      ? "btn btn-primary btn-sm"
                      : "btn btn-secondary btn-sm"
                  }
                  disabled={updating || complaint.status === opt}
                  onClick={() => changeStatus(opt)}
                >
                  Mark {opt}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn btn-danger"
            disabled={updating}
            onClick={handleDelete}
          >
            Delete Complaint
          </button>
        </div>
      </div>
    </section>
  );
}

export default ComplaintDetails;
