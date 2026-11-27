import type { Playlist } from "../types/Playlist";
import PlaylistItem from "./PlaylistItem";

interface PlaylistListProps {
  playlists: Playlist[];
  onEditar: (playlist: Playlist) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function PlaylistList({
  playlists,
  onEditar,
  onExcluir,
  podeEditar,
}: PlaylistListProps) {
  if (playlists.length === 0)
    return <p className="text-lilas/70">Nenhuma playlist cadastrada.</p>;

  return (
    <ul className="divide-y divide-lilas/15 rounded-lg border border-lilas/15 bg-indigo-fundo shadow">
      {playlists.map((playlist) => (
        <PlaylistItem
          key={playlist.id}
          playlist={playlist}
          onEditar={onEditar}
          onExcluir={onExcluir}
          podeEditar={podeEditar}
        />
      ))}
    </ul>
  );
}

export default PlaylistList;
