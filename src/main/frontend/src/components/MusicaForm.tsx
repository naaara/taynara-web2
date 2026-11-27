import { useState, type FormEvent } from "react";
import type { Album } from "../types/Album";
import type { Musica, MusicaDados } from "../types/Musica";
import Botao from "./Botao";
import { painel, campo } from "./estilos";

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
  const [audio, setAudio] = useState<File | null>(null);
  const [partitura, setPartitura] = useState<File | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ titulo, artista, genero, albumId, audio, partitura });
  }

  return (
    <form
      className={`${painel} mb-8 grid gap-3 p-5 sm:p-6 md:grid-cols-4`}
      onSubmit={handleSubmit}
    >
      <h3 className="rotulo mb-1 text-menta md:col-span-4">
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
      <label className="grid gap-1 text-sm text-lilas/80 md:col-span-2">
        <span>
          Áudio (MP3, WAV, OGG ou M4A)
          {musicaEditando?.temAudio && " · já enviado, escolha outro para trocar"}
        </span>
        <input
          className={campo}
          type="file"
          accept=".mp3,.wav,.ogg,.m4a,audio/*"
          onChange={(e) => setAudio(e.target.files?.[0] ?? null)}
        />
      </label>
      <label className="grid gap-1 text-sm text-lilas/80 md:col-span-2">
        <span>
          Partitura (PDF)
          {musicaEditando?.temPartitura && " · já enviada, escolha outra para trocar"}
        </span>
        <input
          className={campo}
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => setPartitura(e.target.files?.[0] ?? null)}
        />
      </label>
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
