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
    return <p className="text-lilas/80">Nenhum álbum cadastrado.</p>;

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
