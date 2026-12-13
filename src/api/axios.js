import axios from "axios";
import { inicioPeticion, finPeticion } from "./estadoServidor";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  inicioPeticion();
  return config;
});

instance.interceptors.response.use(
  (response) => {
    finPeticion(true);
    return response;
  },
  (error) => {
    finPeticion(Boolean(error.response));
    return Promise.reject(error);
  }
);

export default instance;
