import type { Usuario } from "../types/Usuario";
import UsuarioItem from "./UsuarioItem";

interface UsuarioListProps {
  usuarios: Usuario[];
  onEditar: (usuario: Usuario) => void;
  onExcluir: (id: number) => void;
}

function UsuarioList({ usuarios, onEditar, onExcluir }: UsuarioListProps) {
  if (usuarios.length === 0)
    return <p className="text-lilas/70">Nenhum usuário cadastrado.</p>;

  return (
    <ul className="divide-y divide-lilas/15 rounded-lg border border-lilas/15 bg-indigo-fundo shadow">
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
