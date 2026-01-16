// src/api/axios.ts
import axios, { AxiosError } from "axios";
import { useAuthStore } from "../shared/hooks/useAuthStore";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    const status = error.response?.status;
    const auth = useAuthStore.getState();

    if (status === 401) {
      auth.logout();
    }

    if (status === 403) {
      auth.setForbidden(
        "ليس لديك الصلاحية للوصول"
      );
    }

    return Promise.reject(error);
  }
);

export default api;