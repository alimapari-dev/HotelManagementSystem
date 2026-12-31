import axios from "axios";
import { readStoredAuth, serverUrl } from "./session.js";

export { getApiErrorMessage, readStoredAuth, serverUrl, writeStoredAuth } from "./session.js";

export const api = axios.create({
  baseURL: serverUrl,
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const { token } = readStoredAuth();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
