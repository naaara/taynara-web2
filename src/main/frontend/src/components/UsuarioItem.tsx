import { Link } from "react-router-dom";
import type { Usuario } from "../types/Usuario";
import Botao from "./Botao";
import { seloDiscreto } from "./estilos";

interface UsuarioItemProps {
  usuario: Usuario;
  onEditar: (usuario: Usuario) => void;
  onExcluir: (id: number) => void;
}

function UsuarioItem({ usuario, onEditar, onExcluir }: UsuarioItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 px-5 py-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={`/usuarios/${usuario.id}`}
            className="font-medium text-menta transition-colors hover:text-teal-200"
          >
            {usuario.nome}{" "}
            <span className="text-lilas/70">({usuario.username})</span>
          </Link>
          {usuario.permissoes?.map((p) => (
            <span
              key={p.id}
              className={seloDiscreto}
            >
              {p.nome}
            </span>
          ))}
        </div>
        <p className="text-sm text-lilas/70">{usuario.email}</p>
      </div>
      <div className="flex gap-2">
        <Botao variante="neutro" onClick={() => onEditar(usuario)}>
          Editar
        </Botao>
        <Botao variante="perigo" onClick={() => onExcluir(usuario.id)}>
          Excluir
        </Botao>
      </div>
    </li>
  );
}

export default UsuarioItem;
