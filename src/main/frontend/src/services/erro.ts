import axios from "axios";

export function mensagemErro(erro: unknown): string {
  if (axios.isAxiosError(erro)) {
    const dados = erro.response?.data as { message?: string } | undefined;
    if (dados?.message) return dados.message;
    if (!erro.response) return "Não foi possível conectar ao servidor.";
    if (erro.response.status === 401 || erro.response.status === 403)
      return "Acesso negado. Confira se o back-end está atualizado e reiniciado.";
  }
  return "Ocorreu um erro inesperado.";
}
