import { useState, type FormEvent } from "react";
import type { Permissao, PermissaoDados } from "../types/Permissao";
import Botao from "./Botao";
import { painel, campo } from "./estilos";

interface PermissaoFormProps {
  permissaoEditando: Permissao | null;
  onSalvar: (dados: PermissaoDados) => Promise<void>;
  onCancelar: () => void;
}

function PermissaoForm({
  permissaoEditando,
  onSalvar,
  onCancelar,
}: PermissaoFormProps) {
  const [nome, setNome] = useState(permissaoEditando?.nome ?? "");
  const [descricao, setDescricao] = useState(
    permissaoEditando?.descricao ?? "",
  );

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ nome, descricao });
  }

  return (
    <form
      className={`${painel} mb-8 grid gap-3 p-5 sm:p-6 md:grid-cols-2`}
      onSubmit={handleSubmit}
    >
      <h3 className="rotulo mb-1 text-menta md:col-span-2">
        {permissaoEditando ? "Editar permissão" : "Nova permissão"}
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
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição"
      />
      <div className="flex gap-2 md:col-span-2">
        <Botao type="submit">
          {permissaoEditando ? "Salvar alterações" : "Cadastrar"}
        </Botao>
        {permissaoEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>
            Cancelar
          </Botao>
        )}
      </div>
    </form>
  );
}

export default PermissaoForm;
