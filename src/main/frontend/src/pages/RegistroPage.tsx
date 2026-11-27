import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import { salvarSessao, type Sessao } from "../services/auth";
import Botao from "../components/Botao";
import CabecalhoMarca from "../components/CabecalhoMarca";
import Aviso from "../components/Aviso";
import { campo, painel } from "../components/estilos";

function RegistroPage() {
  const [nome, setNome] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  async function criarConta(e: FormEvent) {
    e.preventDefault();
    setErro("");
    try {
      const resposta = await api.post<Sessao>("/registrar", {
        nome,
        username,
        email,
        senha,
      });
      salvarSessao(resposta.data);
      navigate("/");
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <div className="min-h-screen px-4 pb-12 pt-[8vh]">
      <div className="mx-auto max-w-sm">
        <CabecalhoMarca />
        <form
          onSubmit={criarConta}
          className={`${painel} p-7 sm:p-8`}
        >
          <h1 className="display mb-2 text-3xl font-bold text-lavanda">Criar conta</h1>
          <p className="mb-6 text-sm text-lilas/70">
            Você entra como ouvinte e já pode explorar as músicas.
          </p>
          {erro && <Aviso tipo="erro">{erro}</Aviso>}
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome"
            required
            className={`${campo} mb-3 w-full`}
          />
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Usuário"
            autoComplete="username"
            required
            className={`${campo} mb-3 w-full`}
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
            required
            className={`${campo} mb-3 w-full`}
          />
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Senha (mín. 6 caracteres)"
            autoComplete="new-password"
            minLength={6}
            required
            className={`${campo} mb-4 w-full`}
          />
          <Botao type="submit" className="mt-1 w-full py-2.5">
            Criar conta
          </Botao>
          <p className="mt-5 text-center text-sm text-lilas/70">
            Já tem conta?{" "}
            <Link to="/login" className="text-menta transition-colors hover:text-teal-200">
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default RegistroPage;
