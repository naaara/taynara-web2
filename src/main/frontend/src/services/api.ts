import axios from "axios";
import { obterToken, sair } from "./auth";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

api.interceptors.request.use((config) => {
  const token = obterToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


api.interceptors.response.use(
  (resposta) => resposta,
  (erro: unknown) => {
    if (
      axios.isAxiosError(erro) &&
      erro.response?.status === 401 &&
      obterToken() &&
      !erro.config?.url?.endsWith("/login")
    ) {
      sair();
      window.location.href = "/login";
    }
    return Promise.reject(erro);
  },
);

export default api;
