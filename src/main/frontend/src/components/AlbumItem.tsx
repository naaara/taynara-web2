import type { Album } from "../types/Album";
import Botao from "./Botao";

interface AlbumItemProps {
  album: Album;
  onEditar: (album: Album) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function AlbumItem({ album, onEditar, onExcluir, podeEditar }: AlbumItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-lavanda">{album.titulo}</span>
          {album.anoLancamento && (
            <span className="rounded-full bg-menta/15 px-2 py-0.5 text-xs font-medium text-menta">
              {album.anoLancamento}
            </span>
          )}
        </div>
        <p className="text-sm text-lilas/70">{album.artista}</p>
      </div>
      {podeEditar && (
        <div className="flex gap-2">
          <Botao variante="neutro" onClick={() => onEditar(album)}>
            Editar
          </Botao>
          <Botao variante="perigo" onClick={() => onExcluir(album.id)}>
            Excluir
          </Botao>
        </div>
      )}
    </li>
  );
}

export default AlbumItem;
