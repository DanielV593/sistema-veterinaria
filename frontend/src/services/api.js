import axios from "axios";

import useAuthStore from "../store/authStore";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
});

const origenAPI = new URL(
  import.meta.env.VITE_API_URL || "http://localhost:3000/api"
);

// Request Interceptor: agrega automáticamente el JWT a las peticiones privadas
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  const esRutaPublica =
    config.url === "/auth/login" ||
    config.url === "/auth/register" ||
    (typeof config.url === "string" && config.url.startsWith("/auth/confirm/"));

  if (token && !esRutaPublica) {
    const urlCompleta =
      typeof config.url === "string" && config.url.startsWith("http")
        ? config.url
        : (api.defaults.baseURL || origenAPI.href) + (config.url || "");

    try {
      const destino = new URL(urlCompleta);
      if (destino.origin === origenAPI.origin) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response Interceptor: gestiona errores de autenticación (401)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const tokenActual = useAuthStore.getState().token;
    if (error.response?.status === 401 && tokenActual) {
      useAuthStore.getState().cerrarSesion();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
