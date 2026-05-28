import api from "./axiosInstance";

const API_BASE = "/api/Customers";

// 🟢 Register API
export const registerCustomer = (data) => {
  return api.post(`${API_BASE}/RegisterCustomer`, data);
};

// 🔵 Login API
export const loginCustomer = (data) => {
  return api.post(`${API_BASE}/Login`, data);
};
