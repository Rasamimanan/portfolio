// src/lib/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";
const TOKEN_KEY = "portfolio_admin_token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Nisy olana (${res.status})`);
  }
  return data;
}

/* ---------- Public ---------- */
export const getProfile = () => request("/api/profile");
export const getProjects = () => request("/api/projects");
export const sendContactMessage = (payload) =>
  request("/api/contact", { method: "POST", body: payload });

/* ---------- Auth ---------- */
export const login = (password) =>
  request("/api/auth/login", { method: "POST", body: { password } });

/* ---------- Admin: profile ---------- */
export const updateProfile = (payload) =>
  request("/api/profile", { method: "PUT", body: payload, auth: true });

/* ---------- Admin: projects ---------- */
export const createProject = (payload) =>
  request("/api/projects", { method: "POST", body: payload, auth: true });
export const updateProject = (id, payload) =>
  request(`/api/projects/${id}`, { method: "PUT", body: payload, auth: true });
export const deleteProject = (id) =>
  request(`/api/projects/${id}`, { method: "DELETE", auth: true });

/* ---------- Admin: messages ---------- */
export const getMessages = () => request("/api/contact", { auth: true });
