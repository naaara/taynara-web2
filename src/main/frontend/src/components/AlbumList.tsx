import type { Album } from "../types/Album";
import AlbumItem from "./AlbumItem";

interface AlbumListProps {
  albuns: Album[];
  onEditar: (album: Album) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function AlbumList({ albuns, onEditar, onExcluir, podeEditar }: AlbumListProps) {
  if (albuns.length === 0)
    return <p className="text-lilas/70">Nenhum álbum cadastrado.</p>;

  return (
    <ul className="divide-y divide-lilas/15 rounded-lg border border-lilas/15 bg-indigo-fundo shadow">
      {albuns.map((album) => (
        <AlbumItem
          key={album.id}
          album={album}
          onEditar={onEditar}
          onExcluir={onExcluir}
          podeEditar={podeEditar}
        />
      ))}
    </ul>
  );
}

export default AlbumList;
