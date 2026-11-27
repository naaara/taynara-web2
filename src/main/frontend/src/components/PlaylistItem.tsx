import type { Playlist } from "../types/Playlist";
import { OndaSonora } from "./graficos";

interface PlaylistItemProps {
  playlist: Playlist;
  onEditar: (playlist: Playlist) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

const acaoPapel =
  "rotulo rounded text-noite/70 underline-offset-4 transition-colors duration-200 hover:text-noite hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violeta";

function PlaylistItem({
  playlist,
  onEditar,
  onExcluir,
  podeEditar,
}: PlaylistItemProps) {
  const total = playlist.musicas.length;

  return (
    <li className="flex flex-col rounded-lg bg-creme p-5 text-noite">
      <div className="flex items-center justify-between">
        <span className="rotulo text-violeta-escuro">Playlist</span>
        <span className="rotulo text-noite/70">
          {total} {total === 1 ? "música" : "músicas"}
        </span>
      </div>

      <h3 className="display mt-5 text-3xl font-extrabold break-words">{playlist.nome}</h3>
      {playlist.descricao && (
        <p className="mt-2 text-sm text-noite/75">{playlist.descricao}</p>
      )}

      <OndaSonora className="my-4 h-5 w-full text-violeta/70" />

      {total > 0 ? (
        <ol className="space-y-1 text-sm">
          {playlist.musicas.map((m, i) => (
            <li key={m.id} className="flex gap-2">
              <span className="w-5 shrink-0 tabular-nums text-noite/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                {m.titulo} <span className="text-noite/65">— {m.artista}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm text-noite/65">Ainda sem músicas.</p>
      )}

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-noite/15 pt-3">
        <span className="text-xs text-noite/70">por {playlist.dono.nome}</span>
        {podeEditar && (
          <div className="flex gap-4">
            <button type="button" className={acaoPapel} onClick={() => onEditar(playlist)}>
              Editar
            </button>
            <button
              type="button"
              className={`${acaoPapel} hover:!text-red-700`}
              onClick={() => onExcluir(playlist.id)}
            >
              Excluir
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

export default PlaylistItem;
