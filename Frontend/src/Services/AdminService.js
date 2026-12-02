// Admin API calls — Bistro ke Services pattern jaisa.
// Seedha axios use hota hai, har call mein sessionStorage se token
// utha kar Authorization header mein bheja jata hai.
// Base URL aur 401 par token clear karne wala interceptor
// Services/http.js mein aik hi jagah hain.
import axios from "./http.js";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// single token key "trustflow_token" utha kar Authorization header banata hai.
// Token na ho to header nahi lagta.
function getAdminConfig() {
  const token = sessionStorage.getItem("trustflow_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth call — login par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function adminLogin(data) {
  return axios.post("/admin/login", data);
}

export function getAdminStats() {
  return axios.get("/admin/stats", getAdminConfig());
}

export function getAllFeedbacks() {
  return axios.get("/admin/feedbacks", getAdminConfig());
}

export function getAllDisputes() {
  return axios.get("/admin/disputes", getAdminConfig());
}

export function getAllUsers() {
  return axios.get("/admin/users", getAdminConfig());
}

export function deleteUser(role, userId) {
  return axios.delete(`/admin/delete-user/${role}/${userId}`, getAdminConfig());
}

export function updateDispute(disputeId, data) {
  return axios.put(`/admin/dispute/update/${disputeId}`, data, getAdminConfig());
}
