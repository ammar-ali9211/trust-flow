// Client API calls — Bistro ke Services pattern jaisa.
// Har call shared `api` instance (Frontend/api.js) se hoti hai, is liye
// base URL (VITE_API_URL ya http://localhost:3000/api) aur 401 par
// token clear karne wala interceptor dono rehte hain.
// Bistro jaisa per-call config header bhi pass hota hai.
import api from "../../api.js";

// Bistro ke getAdminConfig() jaisa helper: sessionStorage se
// single token key "trustflow_token" utha kar Authorization header banata hai.
// Token na ho (guest) to header nahi lagta — interceptor bhi yehi karta hai.
function getClientConfig() {
  const token = sessionStorage.getItem("trustflow_token");
  if (!token) return {};
  return { headers: { Authorization: `Bearer ${token}` } };
}

// Auth calls — login/register par token header nahi lagta,
// kyun ke token abhi hai hi nahi.
export function clientRegister(data) {
  return api.post("/client/register", data);
}

export function clientLogin(data) {
  return api.post("/client/login", data);
}

export function getClientProfile(clientId) {
  return api.get(`/client/${clientId}`, getClientConfig());
}

export function getClientContracts(clientId) {
  return api.get(`/client/contracts/${clientId}`, getClientConfig());
}

// decision: "accept" ya "reject" — POST /client/accept-contract ya /client/reject-contract
export function decideContract(decision, contractId) {
  return api.post(`/client/${decision}-contract`, { contractId }, getClientConfig());
}

export function deleteClientProfile(clientId) {
  return api.delete(`/client/delete/${clientId}`, getClientConfig());
}

export function addEscrowDeposit(data) {
  return api.post("/client/escrow-deposit", data, getClientConfig());
}

export function requestRefund(data) {
  return api.post("/client/request-refund", data, getClientConfig());
}

export function requestRevision(data) {
  return api.post("/client/request-revision", data, getClientConfig());
}

export function updateClientProfile(clientId, payload) {
  return api.put(`/client/update/${clientId}`, payload, getClientConfig());
}

export function approveWork(data) {
  return api.post("/client/approve-work", data, getClientConfig());
}

// Feedback / support ticket — WorkApprovalFeedback aur
// SupportTicket (guest + client) dono yehi use karte hain.
export function submitClientFeedback(data) {
  return api.post("/client/feedback", data, getClientConfig());
}
