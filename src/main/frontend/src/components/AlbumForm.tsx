import { useState, type FormEvent } from "react";
import type { Album, AlbumDados } from "../types/Album";
import Botao from "./Botao";
import { painel, campo } from "./estilos";

interface AlbumFormProps {
  albumEditando: Album | null;
  onSalvar: (dados: AlbumDados) => Promise<void>;
  onCancelar: () => void;
}

function AlbumForm({ albumEditando, onSalvar, onCancelar }: AlbumFormProps) {
  const [titulo, setTitulo] = useState(albumEditando?.titulo ?? "");
  const [artista, setArtista] = useState(albumEditando?.artista ?? "");
  const [anoLancamento, setAnoLancamento] = useState(
    albumEditando?.anoLancamento?.toString() ?? "",
  );

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ titulo, artista, anoLancamento });
  }

  return (
    <form
      className={`${painel} mb-8 grid gap-3 p-5 sm:p-6 md:grid-cols-3`}
      onSubmit={handleSubmit}
    >
      <h3 className="rotulo mb-1 text-menta md:col-span-3">
        {albumEditando ? "Editar álbum" : "Novo álbum"}
      </h3>
      <input
        className={campo}
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        placeholder="Título"
        required
      />
      <input
        className={campo}
        value={artista}
        onChange={(e) => setArtista(e.target.value)}
        placeholder="Artista"
        required
      />
      <input
        className={campo}
        type="number"
        value={anoLancamento}
        onChange={(e) => setAnoLancamento(e.target.value)}
        placeholder="Ano de lançamento (opcional)"
      />
      <div className="flex gap-2 md:col-span-3">
        <Botao type="submit">
          {albumEditando ? "Salvar alterações" : "Cadastrar"}
        </Botao>
        {albumEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>
            Cancelar
          </Botao>
        )}
      </div>
    </form>
  );
}

export default AlbumForm;
