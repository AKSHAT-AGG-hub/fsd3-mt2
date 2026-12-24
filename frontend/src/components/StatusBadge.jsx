function StatusBadge({ status = "Pending" }) {
  const safeStatus = status || "Pending";
  const key = safeStatus.replace(/\s+/g, "").toLowerCase();

  return <span className={`status-badge status-${key}`}>{safeStatus}</span>;
}

export default StatusBadge;
