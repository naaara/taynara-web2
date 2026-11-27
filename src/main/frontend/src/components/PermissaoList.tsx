import type { Permissao } from "../types/Permissao";
import PermissaoItem from "./PermissaoItem";

interface PermissaoListProps {
  permissoes: Permissao[];
  onEditar: (permissao: Permissao) => void;
  onExcluir: (id: number) => void;
}

function PermissaoList({
  permissoes,
  onEditar,
  onExcluir,
}: PermissaoListProps) {
  if (permissoes.length === 0)
    return <p className="text-lilas/70">Nenhuma permissão cadastrada.</p>;

  return (
    <ul className="divide-y divide-lilas/15 rounded-lg border border-lilas/15 bg-indigo-fundo shadow">
      {permissoes.map((permissao) => (
        <PermissaoItem
          key={permissao.id}
          permissao={permissao}
          onEditar={onEditar}
          onExcluir={onExcluir}
        />
      ))}
    </ul>
  );
}

export default PermissaoList;
