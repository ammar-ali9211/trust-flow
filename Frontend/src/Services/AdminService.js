// Admin API calls — Bistro ke Services pattern jaisa.
// Har call shared `api` instance (Frontend/api.js) se hoti hai, is liye
// base URL (VITE_API_URL ya http://localhost:3000/api) aur 401 par
// token clear karne wala interceptor dono rehte hain.
// Bistro jaisa per-call config header bhi pass hota hai.
import api from "../../api.js";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// single token key "trustflow_token" utha kar Authorization header banata hai.
// Token na ho to header nahi lagta — interceptor bhi yehi karta hai.
function getAdminConfig() {
  const token = sessionStorage.getItem("trustflow_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth call — login par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function adminLogin(data) {
  return api.post("/admin/login", data);
}

export function getAdminStats() {
  return api.get("/admin/stats", getAdminConfig());
}

export function getAllFeedbacks() {
  return api.get("/admin/feedbacks", getAdminConfig());
}

export function getAllDisputes() {
  return api.get("/admin/disputes", getAdminConfig());
}

export function getAllUsers() {
  return api.get("/admin/users", getAdminConfig());
}

export function deleteUser(role, userId) {
  return api.delete(`/admin/delete-user/${role}/${userId}`, getAdminConfig());
}

export function updateDispute(disputeId, data) {
  return api.put(`/admin/dispute/update/${disputeId}`, data, getAdminConfig());
}
