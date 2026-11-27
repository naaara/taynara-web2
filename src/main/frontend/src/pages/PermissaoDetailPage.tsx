import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import { mensagemErro } from "../services/erro";
import type { Permissao } from "../types/Permissao";
import Botao from "../components/Botao";
import Aviso from "../components/Aviso";

function PermissaoDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [permissao, setPermissao] = useState<Permissao | null>(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    api
      .get<Permissao>(`/permissoes/${id}`)
      .then((resposta) => setPermissao(resposta.data))
      .catch((e) => setErro(mensagemErro(e)));
  }, [id]);

  if (erro) {
    return (
      <div className="max-w-md">
        <Aviso tipo="erro">{erro}</Aviso>
        <Botao variante="neutro" onClick={() => navigate("/permissoes")}>
          Voltar
        </Botao>
      </div>
    );
  }

  if (!permissao) {
    return <p className="text-lilas/70">Carregando...</p>;
  }

  return (
    <div className="max-w-md rounded-lg border border-lilas/15 bg-indigo-fundo p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold text-lavanda">{permissao.nome}</h1>
      <p className="mb-4 text-lavanda">
        <strong>Descrição:</strong> {permissao.descricao ?? "Sem descrição."}
      </p>
      <Botao variante="neutro" onClick={() => navigate("/permissoes")}>
        Voltar
      </Botao>
    </div>
  );
}

export default PermissaoDetailPage;
