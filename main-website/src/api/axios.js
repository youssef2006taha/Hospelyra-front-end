import axios from "axios";

const apiInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

apiInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

const api = {
  get: (url, config = {}) =>
    apiInstance.get(url, config).then((res) => res.data),
  post: (url, data, config = {}) =>
    apiInstance.post(url, data, config).then((res) => res.data),
  patch: (url, data, config = {}) =>
    apiInstance.patch(url, data, config).then((res) => res.data),
  put: (url, data, config = {}) =>
    apiInstance.put(url, data, config).then((res) => res.data),
  delete: (url, config = {}) =>
    apiInstance.delete(url, config).then((res) => res.data),
};

export default api;
