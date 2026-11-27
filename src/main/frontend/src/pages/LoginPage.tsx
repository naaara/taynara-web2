import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { salvarSessao, type Sessao } from "../services/auth";
import Botao from "../components/Botao";
import CabecalhoMarca from "../components/CabecalhoMarca";
import Aviso from "../components/Aviso";
import { campo, painel } from "../components/estilos";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function entrar(e: FormEvent) {
    e.preventDefault();
    setErro("");
    try {
      const resposta = await api.post<Sessao>("/login", { username, senha });
      salvarSessao(resposta.data);
      navigate("/");
    } catch {
      setErro("Usuário ou senha inválidos");
    }
  }

  return (
    <div className="min-h-screen px-4 pb-12 pt-[8vh]">
      <div className="mx-auto max-w-sm">
        <CabecalhoMarca />
        <form
          onSubmit={entrar}
          className={`${painel} p-7 sm:p-8`}
        >
          <h1 className="display mb-2 text-3xl font-bold text-lavanda">Entrar</h1>
          <p className="mb-6 text-sm text-lilas/70">
            Entre para compartilhar e organizar suas músicas.
          </p>
          {erro && <Aviso tipo="erro">{erro}</Aviso>}
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Usuário"
            autoComplete="username"
            required
            className={`${campo} mb-3 w-full`}
          />
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Senha"
            autoComplete="current-password"
            required
            className={`${campo} mb-4 w-full`}
          />
          <Botao type="submit" className="mt-1 w-full py-2.5">
            Entrar
          </Botao>
          <p className="mt-5 text-center text-sm text-lilas/70">
            Não tem conta?{" "}
            <Link to="/registrar" className="text-menta transition-colors hover:text-teal-200">
              Criar conta
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
