import { useState, type FormEvent } from "react";
import type { Musica, MusicaDados } from "../types/Musica";
import Botao from "./Botao";
import { campo } from "./estilos";

interface MusicaFormProps {
  musicaEditando: Musica | null;
  onSalvar: (dados: MusicaDados) => Promise<void>;
  onCancelar: () => void;
}

function MusicaForm({ musicaEditando, onSalvar, onCancelar }: MusicaFormProps) {
  const [titulo, setTitulo] = useState(musicaEditando?.titulo ?? "");
  const [artista, setArtista] = useState(musicaEditando?.artista ?? "");
  const [genero, setGenero] = useState(musicaEditando?.genero ?? "");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    await onSalvar({ titulo, artista, genero });
  }

  return (
    <form
      className="mb-6 grid gap-3 rounded-lg border border-lilas/15 bg-indigo-fundo p-4 shadow md:grid-cols-3"
      onSubmit={handleSubmit}
    >
      <h3 className="text-lg font-semibold text-lavanda md:col-span-3">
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
      <div className="flex gap-2 md:col-span-3">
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
