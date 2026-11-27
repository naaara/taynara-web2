import type { Musica } from "../types/Musica";
import MusicaItem from "./MusicaItem";

interface MusicaListProps {
  musicas: Musica[];
  onEditar: (musica: Musica) => void;
  onExcluir: (id: number) => void;
  podeEditar: boolean;
}

function MusicaList({
  musicas,
  onEditar,
  onExcluir,
  podeEditar,
}: MusicaListProps) {
  if (musicas.length === 0)
    return <p className="text-lilas/70">Nenhuma música cadastrada.</p>;

  return (
    <ul className="divide-y divide-lilas/15 rounded-lg border border-lilas/15 bg-indigo-fundo shadow">
      {musicas.map((musica) => (
        <MusicaItem
          key={musica.id}
          musica={musica}
          onEditar={onEditar}
          onExcluir={onExcluir}
          podeEditar={podeEditar}
        />
      ))}
    </ul>
  );
}

export default MusicaList;
