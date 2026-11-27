import type { Musica } from "../types/Musica";
import Botao from "./Botao";

interface MusicaItemProps {
  musica: Musica;
  onEditar: (musica: Musica) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function MusicaItem({
  musica,
  onEditar,
  onExcluir,
  podeEditar,
}: MusicaItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 p-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-lavanda">{musica.titulo}</span>
          {musica.genero && (
            <span className="rounded-full bg-menta/15 px-2 py-0.5 text-xs font-medium text-menta">
              {musica.genero}
            </span>
          )}
        </div>
        <p className="text-sm text-lilas/70">
          {musica.artista}
          {musica.album && ` · Álbum: ${musica.album.titulo}`}
        </p>
      </div>
      {podeEditar && (
        <div className="flex gap-2">
          <Botao variante="neutro" onClick={() => onEditar(musica)}>
            Editar
          </Botao>
          <Botao variante="perigo" onClick={() => onExcluir(musica.id)}>
            Excluir
          </Botao>
        </div>
      )}
    </li>
  );
}

export default MusicaItem;
