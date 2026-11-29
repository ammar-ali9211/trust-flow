import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api"
});

// Har request par JWT header mein laga do.
// Token login/register par "trustflow_token" key mein save hota hai.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("trustflow_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
