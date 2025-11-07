// frontend/src/api/axiosInstance.js
import axios from "axios";

const api = axios.create({
  baseURL: "/api", // when using proxy in package.json or dev proxy, or set full URL
  withCredentials: true,
});

export default api;
