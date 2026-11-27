import { useEffect, useState } from "react";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Album } from "../types/Album";
import type { Musica, MusicaDados } from "../types/Musica";
import MusicaList from "../components/MusicaList";
import MusicaForm from "../components/MusicaForm";
import Aviso from "../components/Aviso";
import { temPapel } from "../services/auth";

function MusicasPage() {
  const podeEditar = temPapel("ADMIN") || temPapel("CRIADOR");
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [albuns, setAlbuns] = useState<Album[]>([]);
  const [editando, setEditando] = useState<Musica | null>(null);
  const [versaoForm, setVersaoForm] = useState(0);
  const [erro, setErro] = useState("");

  async function carregarMusicas() {
    try {
      const [resMusicas, resAlbuns] = await Promise.all([
        api.get<Musica[]>("/musicas"),
        api.get<Album[]>("/albuns"),
      ]);
      setMusicas(resMusicas.data);
      setAlbuns(resAlbuns.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregarMusicas();
  }, []);

  async function salvar(dados: MusicaDados) {
    setErro("");
    const corpo = {
      titulo: dados.titulo,
      artista: dados.artista,
      genero: dados.genero,
      album: dados.albumId ? { id: dados.albumId } : null,
    };
    try {
      if (editando) {
        await api.put(`/musicas/${editando.id}`, corpo);
      } else {
        await api.post("/musicas", corpo);
      }
      setEditando(null);
      setVersaoForm((v) => v + 1);
      await carregarMusicas();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Excluir esta música?")) return;
    setErro("");
    try {
      await api.delete(`/musicas/${id}`);
      if (editando?.id === id) setEditando(null);
      await carregarMusicas();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-lavanda">
        Músicas cadastradas
      </h1>
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      {podeEditar && (
        <MusicaForm
          key={editando?.id ?? `novo-${versaoForm}`}
          musicaEditando={editando}
          albuns={albuns}
          onSalvar={salvar}
          onCancelar={() => setEditando(null)}
        />
      )}
      <MusicaList
        musicas={musicas}
        onEditar={setEditando}
        onExcluir={excluir}
        podeEditar={podeEditar}
      />
    </section>
  );
}

export default MusicasPage;
