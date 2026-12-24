const rawBaseUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const API_BASE = rawBaseUrl.endsWith("/api") ? rawBaseUrl : `${rawBaseUrl}/api`;
const API = `${API_BASE}/complaints`;

const handleResponse = async (res) => {
  let payload;
  try {
    payload = await res.json();
  } catch {
    payload = null;
  }

  if (!res.ok) {
    throw new Error(
      payload?.message || `Request failed with status ${res.status}`
    );
  }

  return payload;
};

export const getComplaints = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.rollNumber?.trim()) {
    params.set("rollNumber", filters.rollNumber.trim());
  }
  if (filters.category) {
    params.set("category", filters.category);
  }
  if (filters.status) {
    params.set("status", filters.status);
  }

  const query = params.toString();
  const res = await fetch(query ? `${API}?${query}` : API);
  return handleResponse(res);
};

export const addComplaint = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const getComplaint = async (id) => {
  const res = await fetch(`${API}/${id}`);
  return handleResponse(res);
};

export const updateComplaint = async (id, data) => {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

export const deleteComplaint = async (id) => {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
};
