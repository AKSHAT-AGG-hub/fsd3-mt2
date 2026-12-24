import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const formatDate = (dateValue) => {
  if (!dateValue) return "—";
  return new Date(dateValue).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

function ComplaintList({ complaints, onDelete, onStatusChange, updatingId }) {
  if (!complaints.length) {
    return (
      <div className="card empty-state">
        <h3>No complaints found</h3>
        <p>Try adjusting your search or filter criteria, or submit a new complaint.</p>
        <Link to="/submit" className="btn btn-primary">
          Submit Complaint
        </Link>
      </div>
    );
  }

  return (
    <div className="card table-card">
      <div className="table-responsive">
        <table className="complaints-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Roll Number</th>
              <th>Category</th>
              <th>Location</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((item) => (
              <tr key={item._id}>
                <td>
                  <div className="cell-primary">{item.studentName}</div>
                  <div className="cell-secondary">{item.email}</div>
                </td>
                <td className="mono">{item.rollNumber}</td>
                <td>
                  <span className="category-pill">{item.category}</span>
                </td>
                <td>{item.location}</td>
                <td className="muted-cell">{formatDate(item.createdAt)}</td>
                <td>
                  <StatusBadge status={item.status} />
                </td>
                <td>
                  <div className="action-group">
                    {onStatusChange && (
                      <select
                        aria-label={`Update status for ${item.studentName}`}
                        className="status-select-inline"
                        value={item.status}
                        disabled={updatingId === item._id}
                        onChange={(e) => onStatusChange(item._id, e.target.value)}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    )}
                    <Link to={`/complaints/${item._id}`} className="btn btn-secondary btn-sm">
                      View
                    </Link>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(item._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplaintList;
