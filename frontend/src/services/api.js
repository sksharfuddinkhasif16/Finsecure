import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Helper to get auth header
const authHeader = () => {
  const token = localStorage.getItem('finsecure_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ===== AUTH SERVICES =====
export const registerUser = async (data) => {
  const res = await axios.post(`${API_URL}/auth/register`, data);
  return res.data;
};

export const loginUser = async (data) => {
  const res = await axios.post(`${API_URL}/auth/login`, data);
  return res.data;
};

export const getProfile = async () => {
  const res = await axios.get(`${API_URL}/auth/profile`, { headers: authHeader() });
  return res.data;
};

// ===== TRANSACTION SERVICES =====
export const addTransaction = async (data) => {
  const res = await axios.post(`${API_URL}/transactions`, data, { headers: authHeader() });
  return res.data;
};

export const getTransactions = async () => {
  const res = await axios.get(`${API_URL}/transactions`, { headers: authHeader() });
  return res.data;
};

export const getStats = async () => {
  const res = await axios.get(`${API_URL}/transactions/stats`, { headers: authHeader() });
  return res.data;
};
