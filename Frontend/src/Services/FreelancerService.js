// Freelancer API calls — Bistro ke Services pattern jaisa.
// Seedha axios use hota hai, har call mein sessionStorage se token
// utha kar Authorization header mein bheja jata hai.
// Base URL aur 401 par token clear karne wala interceptor
// Services/http.js mein aik hi jagah hain.
import axios from "./http.js";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// single token key "trustflow_token" utha kar Authorization header banata hai.
// Token na ho to header nahi lagta.
function getFreelancerConfig() {
  const token = sessionStorage.getItem("trustflow_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth calls — login/register par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function freelancerRegister(data) {
  return axios.post("/freelancer/register", data);
}

export function freelancerLogin(data) {
  return axios.post("/freelancer/login", data);
}

export function getFreelancerProfile(freelancerId) {
  return axios.get(`/freelancer/${freelancerId}`, getFreelancerConfig());
}

export function getFreelancerContracts(freelancerId) {
  return axios.get(`/freelancer/contracts/${freelancerId}`, getFreelancerConfig());
}

export function addContract(data) {
  return axios.post("/freelancer/contract", data, getFreelancerConfig());
}

export function updateContract(contractId, data) {
  return axios.put(`/freelancer/contract/${contractId}`, data, getFreelancerConfig());
}

export function deleteFreelancerProfile(freelancerId) {
  return axios.delete(`/freelancer/delete/${freelancerId}`, getFreelancerConfig());
}

export function requestWithdrawal(data) {
  return axios.post("/freelancer/withdrawal", data, getFreelancerConfig());
}

export function updateFreelancerProfile(freelancerId, payload) {
  return axios.put(`/freelancer/update/${freelancerId}`, payload, getFreelancerConfig());
}

export function submitWork(data) {
  return axios.post("/freelancer/submit-work", data, getFreelancerConfig());
}
