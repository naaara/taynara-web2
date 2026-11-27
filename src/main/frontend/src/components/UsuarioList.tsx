import type { Usuario } from "../types/Usuario";
import UsuarioItem from "./UsuarioItem";
import { painel, divisorLista } from "./estilos";

interface UsuarioListProps {
  usuarios: Usuario[];
  onEditar: (usuario: Usuario) => void;
  onExcluir: (id: number) => void;
}

function UsuarioList({ usuarios, onEditar, onExcluir }: UsuarioListProps) {
  if (usuarios.length === 0)
    return <p className="text-lilas/70">Nenhum usuário cadastrado.</p>;

  return (
    <ul className={`${painel} ${divisorLista} overflow-hidden`}>
      {usuarios.map((usuario) => (
        <UsuarioItem
          key={usuario.id}
          usuario={usuario}
          onEditar={onEditar}
          onExcluir={onExcluir}
        />
      ))}
    </ul>
  );
}

export default UsuarioList;
