import axios from "axios";
import { API_BASE_URL, TOKEN_KEY } from "../utils/constants";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Let app handle 401 -> logout/redirect cleanly
    return Promise.reject(err);
  }
);
