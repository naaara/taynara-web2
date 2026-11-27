import type { Playlist } from "../types/Playlist";
import Botao from "./Botao";

interface PlaylistItemProps {
  playlist: Playlist;
  onEditar: (playlist: Playlist) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function PlaylistItem({
  playlist,
  onEditar,
  onExcluir,
  podeEditar,
}: PlaylistItemProps) {
  return (
    <li className="flex items-start justify-between gap-3 p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-lavanda">{playlist.nome}</span>
          <span className="rounded-full bg-menta/15 px-2 py-0.5 text-xs font-medium text-menta">
            {playlist.musicas.length}{" "}
            {playlist.musicas.length === 1 ? "música" : "músicas"}
          </span>
        </div>
        {playlist.descricao && (
          <p className="text-sm text-lilas/70">{playlist.descricao}</p>
        )}
        <p className="text-xs text-lilas/50">Dono: {playlist.dono.nome}</p>
        {playlist.musicas.length > 0 && (
          <ul className="mt-2 space-y-0.5 text-sm text-lilas">
            {playlist.musicas.map((m) => (
              <li key={m.id}>
                {m.titulo} <span className="text-lilas/60">— {m.artista}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {podeEditar && (
        <div className="flex gap-2">
          <Botao variante="neutro" onClick={() => onEditar(playlist)}>
            Editar
          </Botao>
          <Botao variante="perigo" onClick={() => onExcluir(playlist.id)}>
            Excluir
          </Botao>
        </div>
      )}
    </li>
  );
}

export default PlaylistItem;
