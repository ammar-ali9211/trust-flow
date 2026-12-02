// Admin API calls — Bistro ke Services/AdminApi.js jaisa.
// Seedha axios use hota hai, har call mein sessionStorage se token
// utha kar Authorization header mein bheja jata hai.
// Base URL har file mein aik hi jagah se aata hai
// (VITE_API_URL ya http://localhost:3000/api).
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// apni role key "trustflow_admin_token" utha kar Authorization header banata hai.
// Token na ho to header nahi lagta.
function getAdminConfig() {
  const token = sessionStorage.getItem("trustflow_admin_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth call — login par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function adminLogin(data) {
  return axios.post(`${API_URL}/admin/login`, data);
}

export function getAdminStats() {
  return axios.get(`${API_URL}/admin/stats`, getAdminConfig());
}

export function getAllFeedbacks() {
  return axios.get(`${API_URL}/admin/feedbacks`, getAdminConfig());
}

export function getAllDisputes() {
  return axios.get(`${API_URL}/admin/disputes`, getAdminConfig());
}

export function getAllUsers() {
  return axios.get(`${API_URL}/admin/users`, getAdminConfig());
}

export function deleteUser(role, userId) {
  return axios.delete(`${API_URL}/admin/delete-user/${role}/${userId}`, getAdminConfig());
}

export function updateDispute(disputeId, data) {
  return axios.put(`${API_URL}/admin/dispute/update/${disputeId}`, data, getAdminConfig());
}
