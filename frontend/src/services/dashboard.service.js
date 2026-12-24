const rawBaseUrl = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const API_BASE = rawBaseUrl.endsWith("/api") ? rawBaseUrl : `${rawBaseUrl}/api`;
const API = `${API_BASE}/dashboard`;

export const getDashboard = async () => {
  const res = await fetch(API);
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
