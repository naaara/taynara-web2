import { useEffect, useState } from "react";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Album, AlbumDados } from "../types/Album";
import AlbumList from "../components/AlbumList";
import AlbumForm from "../components/AlbumForm";
import Aviso from "../components/Aviso";
import { temPapel } from "../services/auth";
import Manchete from "../components/Manchete";

function AlbunsPage() {
  const podeEditar = temPapel("ADMIN") || temPapel("CRIADOR");
  const [albuns, setAlbuns] = useState<Album[]>([]);
  const [editando, setEditando] = useState<Album | null>(null);
  const [versaoForm, setVersaoForm] = useState(0);
  const [erro, setErro] = useState("");

  async function carregarAlbuns() {
    try {
      const resposta = await api.get<Album[]>("/albuns");
      setAlbuns(resposta.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregarAlbuns();
  }, []);

  async function salvar(dados: AlbumDados) {
    setErro("");
    const corpo = {
      titulo: dados.titulo,
      artista: dados.artista,
      anoLancamento: dados.anoLancamento ? Number(dados.anoLancamento) : null,
    };
    try {
      if (editando) {
        await api.put(`/albuns/${editando.id}`, corpo);
      } else {
        await api.post("/albuns", corpo);
      }
      setEditando(null);
      setVersaoForm((v) => v + 1);
      await carregarAlbuns();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  async function excluir(id: number) {
    if (!window.confirm("Excluir este álbum? As músicas dele continuam cadastradas.")) return;
    setErro("");
    try {
      await api.delete(`/albuns/${id}`);
      if (editando?.id === id) setEditando(null);
      await carregarAlbuns();
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  return (
    <section>
      <Manchete numero="02" secao="Biblioteca · Discografia" titulo="Álbuns" />
      {erro && <Aviso tipo="erro">{erro}</Aviso>}
      {podeEditar && (
        <AlbumForm
          key={editando?.id ?? `novo-${versaoForm}`}
          albumEditando={editando}
          onSalvar={salvar}
          onCancelar={() => setEditando(null)}
        />
      )}
      <AlbumList
        albuns={albuns}
        onEditar={setEditando}
        onExcluir={excluir}
        podeEditar={podeEditar}
      />
    </section>
  );
}

export default AlbunsPage;
