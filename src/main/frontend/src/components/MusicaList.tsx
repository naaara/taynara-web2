import type { Musica } from "../types/Musica";
import MusicaItem from "./MusicaItem";
import { divisorLista } from "./estilos";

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
    return <p className="text-lilas/80">Nenhuma música cadastrada.</p>;

  return (
    <ol className={`border-t-2 border-lavanda/80 ${divisorLista} border-b border-b-lilas/15`}>
      {musicas.map((musica, i) => (
        <MusicaItem
          key={musica.id}
          numero={i + 1}
          musica={musica}
          onEditar={onEditar}
          onExcluir={onExcluir}
          podeEditar={podeEditar}
        />
      ))}
    </ol>
  );
}

export default MusicaList;
