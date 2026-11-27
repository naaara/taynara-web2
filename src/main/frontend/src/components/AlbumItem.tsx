import type { Album } from "../types/Album";
import { acao, acaoPerigo, selo } from "./estilos";
import { Estrela } from "./graficos";

interface AlbumItemProps {
  album: Album;
  onEditar: (album: Album) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function AlbumItem({ album, onEditar, onExcluir, podeEditar }: AlbumItemProps) {
  return (
    <li className="flex min-h-56 flex-col rounded-lg border border-lilas/15 bg-indigo-fundo p-5">
      <div className="flex items-center justify-between">
        <span className="rotulo text-menta">Álbum</span>
        {album.anoLancamento && (
          <span className={selo}>{album.anoLancamento}</span>
        )}
      </div>

      <h3 className="display mt-6 text-3xl font-extrabold break-words text-lavanda">
        {album.titulo}
      </h3>
      <p className="mt-2 flex items-center gap-2 text-sm text-lilas">
        <Estrela className="h-2.5 w-2.5 shrink-0 text-violeta" />
        {album.artista}
      </p>

      {podeEditar && (
        <div className="mt-auto flex gap-4 border-t border-lilas/15 pt-4">
          <button
            type="button"
            className={acao}
            onClick={() => onEditar(album)}
          >
            Editar
          </button>
          <button
            type="button"
            className={acaoPerigo}
            onClick={() => onExcluir(album.id)}
          >
            Excluir
          </button>
        </div>
      )}
    </li>
  );
}

export default AlbumItem;
