// Client API calls — Bistro ke Services pattern jaisa.
// Seedha axios use hota hai, har call mein sessionStorage se token
// utha kar Authorization header mein bheja jata hai.
// Base URL aur 401 par token clear karne wala interceptor
// Services/http.js mein aik hi jagah hain.
import axios from "./http.js";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// single token key "trustflow_token" utha kar Authorization header banata hai.
// Token na ho (guest) to header nahi lagta.
function getClientConfig() {
  const token = sessionStorage.getItem("trustflow_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth calls — login/register par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function clientRegister(data) {
  return axios.post("/client/register", data);
}

export function clientLogin(data) {
  return axios.post("/client/login", data);
}

export function getClientProfile(clientId) {
  return axios.get(`/client/${clientId}`, getClientConfig());
}

export function getClientContracts(clientId) {
  return axios.get(`/client/contracts/${clientId}`, getClientConfig());
}

// decision: "accept" ya "reject" — POST /client/accept-contract ya /client/reject-contract
export function decideContract(decision, contractId) {
  return axios.post(`/client/${decision}-contract`, { contractId }, getClientConfig());
}

export function deleteClientProfile(clientId) {
  return axios.delete(`/client/delete/${clientId}`, getClientConfig());
}

export function addEscrowDeposit(data) {
  return axios.post("/client/escrow-deposit", data, getClientConfig());
}

export function requestRefund(data) {
  return axios.post("/client/request-refund", data, getClientConfig());
}

export function requestRevision(data) {
  return axios.post("/client/request-revision", data, getClientConfig());
}

export function updateClientProfile(clientId, payload) {
  return axios.put(`/client/update/${clientId}`, payload, getClientConfig());
}

export function approveWork(data) {
  return axios.post("/client/approve-work", data, getClientConfig());
}

// Feedback / support ticket — WorkApprovalFeedback aur
// SupportTicket (guest + client) dono yehi use karte hain.
export function submitClientFeedback(data) {
  return axios.post("/client/feedback", data, getClientConfig());
}
