// Freelancer API calls — Bistro ke Services pattern jaisa.
// Har call shared `api` instance (Frontend/api.js) se hoti hai, is liye
// base URL (VITE_API_URL ya http://localhost:3000/api) aur 401 par
// token clear karne wala interceptor dono rehte hain.
// Bistro jaisa per-call config header bhi pass hota hai.
import api from "../../api.js";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// single token key "trustflow_token" utha kar Authorization header banata hai.
// Token na ho to header nahi lagta — interceptor bhi yehi karta hai.
function getFreelancerConfig() {
  const token = sessionStorage.getItem("trustflow_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth calls — login/register par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function freelancerRegister(data) {
  return api.post("/freelancer/register", data);
}

export function freelancerLogin(data) {
  return api.post("/freelancer/login", data);
}

export function getFreelancerProfile(freelancerId) {
  return api.get(`/freelancer/${freelancerId}`, getFreelancerConfig());
}

export function getFreelancerContracts(freelancerId) {
  return api.get(`/freelancer/contracts/${freelancerId}`, getFreelancerConfig());
}

export function addContract(data) {
  return api.post("/freelancer/contract", data, getFreelancerConfig());
}

export function updateContract(contractId, data) {
  return api.put(`/freelancer/contract/${contractId}`, data, getFreelancerConfig());
}

export function deleteFreelancerProfile(freelancerId) {
  return api.delete(`/freelancer/delete/${freelancerId}`, getFreelancerConfig());
}

export function requestWithdrawal(data) {
  return api.post("/freelancer/withdrawal", data, getFreelancerConfig());
}

export function updateFreelancerProfile(freelancerId, payload) {
  return api.put(`/freelancer/update/${freelancerId}`, payload, getFreelancerConfig());
}

export function submitWork(data) {
  return api.post("/freelancer/submit-work", data, getFreelancerConfig());
}
