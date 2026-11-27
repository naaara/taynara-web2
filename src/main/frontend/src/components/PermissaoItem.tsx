import { Link } from "react-router-dom";
import type { Permissao } from "../types/Permissao";
import Botao from "./Botao";

interface PermissaoItemProps {
  permissao: Permissao;
  onEditar: (permissao: Permissao) => void;
  onExcluir: (id: number) => void;
}

function PermissaoItem({ permissao, onEditar, onExcluir }: PermissaoItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 px-5 py-4">
      <div>
        <Link
          to={`/permissoes/${permissao.id}`}
          className="font-medium text-menta transition-colors hover:text-teal-200"
        >
          {permissao.nome}
        </Link>
        {permissao.descricao && (
          <p className="text-sm text-lilas/70">{permissao.descricao}</p>
        )}
      </div>
      <div className="flex gap-2">
        <Botao variante="neutro" onClick={() => onEditar(permissao)}>
          Editar
        </Botao>
        <Botao variante="perigo" onClick={() => onExcluir(permissao.id)}>
          Excluir
        </Botao>
      </div>
    </li>
  );
}

export default PermissaoItem;
