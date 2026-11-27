const TOKEN = "token";
const USUARIO = "usuario";

export interface Sessao {
  token: string;
  nome: string;
  permissoes: string[];
}

function lerSessao(): Sessao | null {
  try {
    const u = localStorage.getItem(USUARIO);
    return u ? (JSON.parse(u) as Sessao) : null;
  } catch {
    return null;
  }
}

export function salvarSessao(sessao: Sessao) {
  localStorage.setItem(TOKEN, sessao.token);
  localStorage.setItem(USUARIO, JSON.stringify(sessao));
}

export function obterToken() {
  return localStorage.getItem(TOKEN);
}

export function obterNome() {
  return lerSessao()?.nome ?? "";
}

export function temPapel(papel: string) {
  return lerSessao()?.permissoes.includes(papel) ?? false;
}

export function sair() {
  localStorage.removeItem(TOKEN);
  localStorage.removeItem(USUARIO);
}
