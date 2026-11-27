import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { salvarSessao, type Sessao } from "../services/auth";
import Botao from "../components/Botao";
import Aviso from "../components/Aviso";
import { campo } from "../components/estilos";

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
    <div className="min-h-screen bg-noite px-4">
      <form
        onSubmit={entrar}
        className="mx-auto max-w-sm rounded-lg border border-lilas/15 bg-indigo-fundo p-6 shadow"
        style={{ marginTop: "12vh" }}
      >
        <h1 className="mb-1 text-2xl font-bold text-menta">
          Plataforma Musical
        </h1>
        <p className="mb-5 text-sm text-lilas/70">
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
        <Botao type="submit" className="w-full py-2">
          Entrar
        </Botao>
        <p className="mt-4 text-center text-sm text-lilas/70">
          Não tem conta?{" "}
          <Link to="/registrar" className="text-menta hover:underline">
            Criar conta
          </Link>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
