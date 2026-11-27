import { useState, type FormEvent } from "react";
import type { Musica } from "../types/Musica";
import type { Playlist, PlaylistDados } from "../types/Playlist";
import Botao from "./Botao";
import { campo } from "./estilos";

interface PlaylistFormProps {
  playlistEditando: Playlist | null;
  musicasDisponiveis: Musica[];
  onSalvar: (dados: PlaylistDados) => Promise<void>;
  onCancelar: () => void;
}

function PlaylistForm({
  playlistEditando,
  musicasDisponiveis,
  onSalvar,
  onCancelar,
}: PlaylistFormProps) {
  const [nome, setNome] = useState(playlistEditando?.nome ?? "");
  const [descricao, setDescricao] = useState(playlistEditando?.descricao ?? "");
  const [musicaIds, setMusicaIds] = useState<number[]>(
    playlistEditando?.musicas.map((m) => m.id) ?? [],
  );

  function alternar(id: number) {
    setMusicaIds((atuais) =>
      atuais.includes(id) ? atuais.filter((i) => i !== id) : [...atuais, id],
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ nome, descricao, musicaIds });
  }

  return (
    <form
      className="mb-6 grid gap-3 rounded-lg border border-lilas/15 bg-indigo-fundo p-4 shadow md:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <h3 className="text-lg font-semibold text-lavanda md:col-span-2">
        {playlistEditando ? "Editar playlist" : "Nova playlist"}
      </h3>
      <input
        className={campo}
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nome"
        required
      />
      <input
        className={campo}
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição (opcional)"
      />
      <fieldset className="md:col-span-2">
        <legend className="mb-1 text-sm text-lilas">Músicas da playlist</legend>
        {musicasDisponiveis.length === 0 ? (
          <p className="text-sm text-lilas/70">
            Cadastre músicas primeiro para adicioná-las a uma playlist.
          </p>
        ) : (
          <div className="grid max-h-48 gap-1 overflow-y-auto rounded-md border border-lilas/15 p-2 md:grid-cols-2">
            {musicasDisponiveis.map((m) => (
              <label key={m.id} className="flex items-center gap-2 text-sm text-lavanda">
                <input
                  type="checkbox"
                  checked={musicaIds.includes(m.id)}
                  onChange={() => alternar(m.id)}
                />
                {m.titulo} <span className="text-lilas/60">— {m.artista}</span>
              </label>
            ))}
          </div>
        )}
      </fieldset>
      <div className="flex gap-2 md:col-span-2">
        <Botao type="submit">
          {playlistEditando ? "Salvar alterações" : "Cadastrar"}
        </Botao>
        {playlistEditando && (
          <Botao type="button" variante="neutro" onClick={onCancelar}>
            Cancelar
          </Botao>
        )}
      </div>
    </form>
  );
}

export default PlaylistForm;
