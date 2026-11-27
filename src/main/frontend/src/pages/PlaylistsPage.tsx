import { useEffect, useState } from "react";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Musica } from "../types/Musica";
import type { Playlist, PlaylistDados } from "../types/Playlist";
import PlaylistList from "../components/PlaylistList";
import PlaylistForm from "../components/PlaylistForm";
import Aviso from "../components/Aviso";
import { temPapel } from "../services/auth";
import Manchete from "../components/Manchete";

function PlaylistsPage() {
  const podeEditar = temPapel("ADMIN") || temPapel("CRIADOR");
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [editando, setEditando] = useState<Playlist | null>(null);
  const [versaoForm, setVersaoForm] = useState(0);
  const [erro, setErro] = useState("");

  async function carregar() {
    try {
      const [resPlaylists, resMusicas] = await Promise.all([
        api.get<Playlist[]>("/playlists"),
        api.get<Musica[]>("/musicas"),
      ]);
      setPlaylists(resPlaylists.data);
      setMusicas(resMusicas.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados: PlaylistDados) {
    setErro("");
    try {
      if (editando) {
        await api.put(`/playlists/${editando.id}`, dados);
      } else {
        await api.post("/playlists", dados);
      }
      setEditando(null);
      setVersaoForm((v) => v + 1);
      await carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Excluir esta playlist?")) return;
    setErro("");
    try {
      await api.delete(`/playlists/${id}`);
      if (editando?.id === id) setEditando(null);
      await carregar();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <Manchete numero="03" secao="Biblioteca · Seleções" titulo="Playlists" />
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      {podeEditar && (
        <PlaylistForm
          key={editando?.id ?? `novo-${versaoForm}`}
          playlistEditando={editando}
          musicasDisponiveis={musicas}
          onSalvar={salvar}
          onCancelar={() => setEditando(null)}
        />
      )}
      <PlaylistList
        playlists={playlists}
        onEditar={setEditando}
        onExcluir={excluir}
        podeEditar={podeEditar}
      />
    </section>
  );
}

export default PlaylistsPage;
