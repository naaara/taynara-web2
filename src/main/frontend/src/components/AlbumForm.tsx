import { useState, type FormEvent } from "react";
import type { Album, AlbumDados } from "../types/Album";
import Botao from "./Botao";
import { campo } from "./estilos";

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
      className="mb-6 grid gap-3 rounded-lg border border-lilas/15 bg-indigo-fundo p-4 shadow md:grid-cols-3"
      onSubmit={handleSubmit}
    >
      <h3 className="text-lg font-semibold text-lavanda md:col-span-3">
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
