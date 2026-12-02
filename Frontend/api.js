import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api"
});

// Har request par JWT header mein laga do.
// Token login/register par "trustflow_token" key mein save hota hai.
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("trustflow_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Token expire ya galat ho (401) to purana token hata do, taake
// ProtectedRoute user ko dobara sign-in par bhej de. Login khud
// 401 deta hai jab password galat ho — tab bhi koi token nahi hota,
// is liye ye wahan kuch nahi bigadta.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      sessionStorage.removeItem("trustflow_token");
    }
    return Promise.reject(error);
  }
);

export default api;
