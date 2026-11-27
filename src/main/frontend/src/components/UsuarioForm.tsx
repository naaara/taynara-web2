import { useState, type FormEvent } from "react";
import type { Usuario, UsuarioDados } from "../types/Usuario";
import Botao from "./Botao";
import { campo } from "./estilos";

interface UsuarioFormProps {
  usuarioEditando: Usuario | null;
  onSalvar: (dados: UsuarioDados) => Promise<void>;
  onCancelar: () => void;
}

function UsuarioForm({
  usuarioEditando,
  onSalvar,
  onCancelar,
}: UsuarioFormProps) {
  const [nome, setNome] = useState(usuarioEditando?.nome ?? "");
  const [username, setUsername] = useState(usuarioEditando?.username ?? "");
  const [email, setEmail] = useState(usuarioEditando?.email ?? "");
  const [senha, setSenha] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ nome, username, email, senha });
  }

  return (
    <form
      className="mb-6 grid gap-3 rounded-lg border border-lilas/15 bg-indigo-fundo p-4 shadow md:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <h3 className="text-lg font-semibold text-lavanda md:col-span-2">
        {usuarioEditando ? "Editar usuário" : "Novo usuário"}
      </h3>
      <input
        className={campo}
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome"
        required
      />
      <input
        className={campo}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        required
      />
      <input
        className={campo}
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-mail"
        required
      />
      <input
        className={campo}
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        placeholder={
          usuarioEditando
            ? "Nova senha (deixe vazio para manter)"
            : "Senha (mín. 6 caracteres)"
        }
        required={!usuarioEditando}
      />
      <div className="flex gap-2 md:col-span-2">
        <Botao type="submit">
          {usuarioEditando ? "Salvar alterações" : "Cadastrar"}
        </Botao>
        {usuarioEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>
            Cancelar
          </Botao>
        )}
      </div>
    </form>
  );
}

export default UsuarioForm;
