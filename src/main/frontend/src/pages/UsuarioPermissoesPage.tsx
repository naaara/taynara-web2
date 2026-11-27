import { useEffect, useState } from "react";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Usuario } from "../types/Usuario";
import type { Permissao } from "../types/Permissao";
import Botao from "../components/Botao";
import Aviso from "../components/Aviso";
import { campo } from "../components/estilos";

function UsuarioPermissoesPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [usuarioId, setUsuarioId] = useState<number | null>(null);
  const [idsSelecionados, setIdsSelecionados] = useState<number[]>([]);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const [u, p] = await Promise.all([
          api.get<Usuario[]>("/usuarios"),
          api.get<Permissao[]>("/permissoes"),
        ]);
        setUsuarios(u.data);
        setPermissoes(p.data);
      } catch (e) {
        setErro(mensagemErro(e));
      }
    }
    carregar();
  }, []);

  async function selecionarUsuario(id: number | null) {
    setErro("");
    setMensagem("");
    setUsuarioId(id);
    if (id === null) {
      setIdsSelecionados([]);
      return;
    }
    try {
      const resposta = await api.get<Usuario>(`/usuarios/${id}/permissoes`);
      setIdsSelecionados(resposta.data.permissoes?.map((p) => p.id) ?? []);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  function alternarPermissao(id: number) {
    setMensagem("");
    setIdsSelecionados((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  }

  async function salvar() {
    if (usuarioId === null) return;
    setErro("");
    try {
      await api.put(`/usuarios/${usuarioId}/permissoes`, idsSelecionados);
      setMensagem("Permissões salvas!");
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <div className="rounded-lg border border-lilas/15 bg-indigo-fundo p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold text-lavanda">
        Atribuir permissões
      </h1>
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      {mensagem && <Aviso tipo="sucesso">{mensagem}</Aviso>}

      <label
        htmlFor="usuario"
        className="mb-1 block text-sm font-medium text-lavanda"
      >
        Usuário
      </label>
      <select
        id="usuario"
        className={`${campo} mb-4 w-full`}
        value={usuarioId ?? ""}
        onChange={(e) =>
          selecionarUsuario(
            e.target.value === "" ? null : Number(e.target.value),
          )
        }
      >
        <option value="">Selecione...</option>
        {usuarios.map((u) => (
          <option key={u.id} value={u.id}>
            {u.nome} ({u.username})
          </option>
        ))}
      </select>

      <fieldset className="mb-4 rounded-md border border-lilas/30 p-4">
        <legend className="px-2 text-sm font-medium text-lavanda">
          Permissões
        </legend>
        {permissoes.length === 0 && (
          <p className="text-lilas/70">
            Nenhuma permissão cadastrada. Crie na aba Permissões.
          </p>
        )}
        {permissoes.map((p) => (
          <label key={p.id} className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              className="accent-violeta"
              disabled={usuarioId === null}
              checked={idsSelecionados.includes(p.id)}
              onChange={() => alternarPermissao(p.id)}
            />
            <span>
              <strong>{p.nome}</strong>
              {p.descricao && <> — {p.descricao}</>}
            </span>
          </label>
        ))}
      </fieldset>

      <Botao variante="sucesso" onClick={salvar} disabled={usuarioId === null}>
        Salvar permissões
      </Botao>
    </div>
  );
}

export default UsuarioPermissoesPage;
