// Freelancer API calls — Bistro ke Services/AdminApi.js, CustomerApi.js jaisa.
// Seedha axios use hota hai, har call mein sessionStorage se token
// utha kar Authorization header mein bheja jata hai.
// Base URL har file mein aik hi jagah se aata hai
// (VITE_API_URL ya http://localhost:3000/api).
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// apni role key "trustflow_freelancer_token" utha kar Authorization header banata hai.
// Token na ho to header nahi lagta.
function getFreelancerConfig() {
  const token = sessionStorage.getItem("trustflow_freelancer_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth calls — login/register par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function freelancerRegister(data) {
  return axios.post(`${API_URL}/freelancer/register`, data);
}

export function freelancerLogin(data) {
  return axios.post(`${API_URL}/freelancer/login`, data);
}

export function getFreelancerProfile(freelancerId) {
  return axios.get(`${API_URL}/freelancer/${freelancerId}`, getFreelancerConfig());
}

export function getFreelancerContracts(freelancerId) {
  return axios.get(`${API_URL}/freelancer/contracts/${freelancerId}`, getFreelancerConfig());
}

export function addContract(data) {
  return axios.post(`${API_URL}/freelancer/contract`, data, getFreelancerConfig());
}

export function updateContract(contractId, data) {
  return axios.put(`${API_URL}/freelancer/contract/${contractId}`, data, getFreelancerConfig());
}

export function deleteFreelancerProfile(freelancerId) {
  return axios.delete(`${API_URL}/freelancer/delete/${freelancerId}`, getFreelancerConfig());
}

export function requestWithdrawal(data) {
  return axios.post(`${API_URL}/freelancer/withdrawal`, data, getFreelancerConfig());
}

export function updateFreelancerProfile(freelancerId, payload) {
  return axios.put(`${API_URL}/freelancer/update/${freelancerId}`, payload, getFreelancerConfig());
}

export function submitWork(data) {
  return axios.post(`${API_URL}/freelancer/submit-work`, data, getFreelancerConfig());
}
