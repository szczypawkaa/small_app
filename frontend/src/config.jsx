export const BACKEND_URL =
  window.__CONFIG__?.BACKEND_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  "http://localhost:5000";
