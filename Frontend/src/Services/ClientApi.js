// Client API calls — Bistro ke Services/AdminApi.js, CustomerApi.js jaisa.
// Seedha axios use hota hai, har call mein sessionStorage se token
// utha kar Authorization header mein bheja jata hai.
// Base URL har file mein aik hi jagah se aata hai
// (VITE_API_URL ya http://localhost:3000/api).
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// apni role key "trustflow_client_token" utha kar Authorization header banata hai.
// Token na ho (guest) to header nahi lagta.
function getClientConfig() {
  const token = sessionStorage.getItem("trustflow_client_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth calls — login/register par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function clientRegister(data) {
  return axios.post(`${API_URL}/client/register`, data);
}

export function clientLogin(data) {
  return axios.post(`${API_URL}/client/login`, data);
}

export function getClientProfile(clientId) {
  return axios.get(`${API_URL}/client/${clientId}`, getClientConfig());
}

export function getClientContracts(clientId) {
  return axios.get(`${API_URL}/client/contracts/${clientId}`, getClientConfig());
}

// decision: "accept" ya "reject" — POST /client/accept-contract ya /client/reject-contract
export function decideContract(decision, contractId) {
  return axios.post(`${API_URL}/client/${decision}-contract`, { contractId }, getClientConfig());
}

export function deleteClientProfile(clientId) {
  return axios.delete(`${API_URL}/client/delete/${clientId}`, getClientConfig());
}

export function addEscrowDeposit(data) {
  return axios.post(`${API_URL}/client/escrow-deposit`, data, getClientConfig());
}

export function requestRefund(data) {
  return axios.post(`${API_URL}/client/request-refund`, data, getClientConfig());
}

export function requestRevision(data) {
  return axios.post(`${API_URL}/client/request-revision`, data, getClientConfig());
}

export function updateClientProfile(clientId, payload) {
  return axios.put(`${API_URL}/client/update/${clientId}`, payload, getClientConfig());
}

export function approveWork(data) {
  return axios.post(`${API_URL}/client/approve-work`, data, getClientConfig());
}

// Feedback / support ticket — WorkApprovalFeedback aur
// SupportTicket (guest + client) dono yehi use karte hain.
export function submitClientFeedback(data) {
  return axios.post(`${API_URL}/client/feedback`, data, getClientConfig());
}
