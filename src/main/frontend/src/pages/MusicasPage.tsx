import { useEffect, useState } from "react";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Musica, MusicaDados } from "../types/Musica";
import MusicaList from "../components/MusicaList";
import MusicaForm from "../components/MusicaForm";
import Aviso from "../components/Aviso";
import { temPapel } from "../services/auth";

function MusicasPage() {
  const podeEditar = temPapel("ADMIN") || temPapel("CRIADOR");
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [editando, setEditando] = useState<Musica | null>(null);
  const [versaoForm, setVersaoForm] = useState(0);
  const [erro, setErro] = useState("");

  async function carregarMusicas() {
    try {
      const resposta = await api.get<Musica[]>("/musicas");
      setMusicas(resposta.data);
    } catch (e) {
      setErro(mensagemErro(e));
    }
  }

  useEffect(() => {
    carregarMusicas();
  }, []);

  async function salvar(dados: MusicaDados) {
    setErro("");
    try {
      if (editando) {
        await api.put(`/musicas/${editando.id}`, dados);
      } else {
        await api.post("/musicas", dados);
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
