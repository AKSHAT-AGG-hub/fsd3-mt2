import { useState } from "react";
import { Link } from "react-router-dom";
import { addComplaint } from "../services/complaint.service";

const CATEGORIES = [
  "Classroom",
  "Laboratory",
  "Library",
  "Washroom",
  "Electricity",
  "Internet",
  "Other",
];

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  category: "Classroom",
  location: "",
  description: "",
};

function ComplaintForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdComplaint, setCreatedComplaint] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCreatedComplaint(null);

    const trimmed = {
      studentName: form.studentName.trim(),
      rollNumber: form.rollNumber.trim(),
      email: form.email.trim(),
      category: form.category,
      location: form.location.trim(),
      description: form.description.trim(),
    };

    if (trimmed.studentName.length < 2) {
      setError("Student name must be at least 2 characters.");
      return;
    }
    if (trimmed.rollNumber.length < 2) {
      setError("Roll number must be at least 2 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (trimmed.location.length < 2) {
      setError("Location must be at least 2 characters.");
      return;
    }
    if (trimmed.description.length < 5) {
      setError("Description must be at least 5 characters.");
      return;
    }

    try {
      setSubmitting(true);
      const result = await addComplaint(trimmed);
      setCreatedComplaint(result);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message || "Failed to submit complaint.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card form-card">
      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {createdComplaint && (
        <div className="alert alert-success" role="status">
          <span>
            Complaint submitted successfully with status{" "}
            <strong>{createdComplaint.status}</strong>.
          </span>
          <div className="alert-actions">
            <Link to={`/complaints/${createdComplaint._id}`} className="link-inline">
              View complaint
            </Link>
            <Link to="/complaints" className="link-inline">
              All complaints
            </Link>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="complaint-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="e.g., Akshat Agarwal"
              value={form.studentName}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={100}
            />
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g., 2500320100136"
              value={form.rollNumber}
              onChange={handleChange}
              required
              minLength={2}
              maxLength={50}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="e.g., student@campus.edu"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            placeholder="e.g., Block B, Room 204"
            value={form.location}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={150}
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows={4}
            placeholder="Describe the facility issue clearly..."
            value={form.description}
            onChange={handleChange}
            required
            minLength={5}
            maxLength={1000}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Complaint"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setForm(INITIAL_FORM);
              setError("");
            }}
            disabled={submitting}
          >
            Reset Form
          </button>
        </div>
      </form>
    </div>
  );
}

export default ComplaintForm;
