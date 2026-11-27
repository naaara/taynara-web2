import { useState, type FormEvent } from "react";
import type { Album } from "../types/Album";
import type { Musica, MusicaDados } from "../types/Musica";
import Botao from "./Botao";
import { campo } from "./estilos";

interface MusicaFormProps {
  musicaEditando: Musica | null;
  albuns: Album[];
  onSalvar: (dados: MusicaDados) => Promise<void>;
  onCancelar: () => void;
}

function MusicaForm({
  musicaEditando,
  albuns,
  onSalvar,
  onCancelar,
}: MusicaFormProps) {
  const [titulo, setTitulo] = useState(musicaEditando?.titulo ?? "");
  const [artista, setArtista] = useState(musicaEditando?.artista ?? "");
  const [genero, setGenero] = useState(musicaEditando?.genero ?? "");
  const [albumId, setAlbumId] = useState<number | null>(
    musicaEditando?.album?.id ?? null,
  );

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ titulo, artista, genero, albumId });
  }

  return (
    <form
      className="mb-6 grid gap-3 rounded-lg border border-lilas/15 bg-indigo-fundo p-4 shadow md:grid-cols-4"
      onSubmit={handleSubmit}
    >
      <h3 className="text-lg font-semibold text-lavanda md:col-span-4">
        {musicaEditando ? "Editar música" : "Nova música"}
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
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
        placeholder="Gênero (opcional)"
      />
      <select
        className={campo}
        value={albumId ?? ""}
        onChange={(e) =>
          setAlbumId(e.target.value ? Number(e.target.value) : null)
        }
      >
        <option value="">Sem álbum</option>
        {albuns.map((a) => (
          <option key={a.id} value={a.id}>
            {a.titulo} — {a.artista}
          </option>
        ))}
      </select>
      <div className="flex gap-2 md:col-span-4">
        <Botao type="submit">
          {musicaEditando ? "Salvar alterações" : "Cadastrar"}
        </Botao>
        {musicaEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>
            Cancelar
          </Botao>
        )}
      </div>
    </form>
  );
}

export default MusicaForm;
